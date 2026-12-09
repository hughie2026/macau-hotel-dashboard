"""把人工整理的 ESG Excel 轉成 docs/data/esg.json。

Excel 每一行是一個數據點，欄位可用中英文表頭，或按以下順序排列：
    公司 / 年份 / 支柱(E,S,G) / 指標 / 單位 / 數值 / 備註

數值留空或填 Pending 代表「尚未錄入」，寫成 null，不等於企業沒有披露。
yes/no 類指標會轉成 1 / 0。所有工作表都會掃描，認不出表頭時按欄位順序讀。
"""

from __future__ import annotations

import datetime as dt
import json
import os
import re
from pathlib import Path

from openpyxl import load_workbook

from config import (
    ESG_COMPANY_ALIASES, ESG_FILE_CANDIDATES, ESG_METRIC_LABELS, ESG_PILLARS, GROUPS,
)

ROOT = Path(__file__).resolve().parent.parent

FIELDS = ("company", "year", "pillar", "metric", "unit", "value", "note")

HEADER_ALIASES = {
    "company": {"company", "公司", "集團", "集团", "group", "operator", "concessionaire", "企業"},
    "year": {"year", "年份", "年度", "年", "fy"},
    "pillar": {"pillar", "支柱", "維度", "维度", "category", "esg", "類別", "类别"},
    "metric": {"metric", "指標", "指标", "indicator", "kpi", "項目", "项目"},
    "unit": {"unit", "單位", "单位", "uom"},
    "value": {"value", "數值", "数值", "數據", "数据", "reported value", "value (reported)", "amount"},
    "note": {"note", "notes", "備註", "备注", "remark", "remarks", "comment", "comments", "source"},
}

PENDING = {
    "", "pending", "n/a", "na", "n.a.", "nd", "tbd", "tba", "-", "--", "—", "–",
    "null", "none", "待補", "待补", "待錄入", "待录入", "尚未錄入", "尚未录入", "未錄入",
}
YES = {"yes", "y", "true", "有", "是", "設有", "设有"}
NO = {"no", "n", "false", "沒有", "没有", "否", "無", "无"}

CJK = re.compile(r"[\u4e00-\u9fff]")
YEAR_RE = re.compile(r"(19|20)\d{2}")


def _text(v) -> str:
    if v is None:
        return ""
    if isinstance(v, dt.datetime):
        return v.strftime("%Y-%m-%d")
    return str(v).strip()


def _norm(v) -> str:
    return re.sub(r"\s+", "", _text(v)).lower()


# ---------- 找檔案 ----------
def find_esg_file(explicit: str | None = None) -> Path | None:
    names = []
    if explicit:
        names.append(explicit)
    env = os.environ.get("ESG_FILE", "").strip()
    if env:
        names.append(env)
    names += list(ESG_FILE_CANDIDATES)

    for name in names:
        p = Path(name)
        p = p if p.is_absolute() else ROOT / p
        if p.is_file():
            return p

    for folder in (ROOT / "data", ROOT, ROOT / "docs" / "data"):
        if not folder.is_dir():
            continue
        hits = sorted(
            f for f in folder.glob("*.xlsx")
            if not f.name.startswith("~$") and "esg" in f.name.lower()
        )
        if hits:
            return hits[0]
    return None


# ---------- 解析欄位 ----------
def _header_map(row) -> dict | None:
    """認出表頭那一行，返回 {欄位名: 欄序}。至少要對上 4 個欄位才算。"""
    found = {}
    for i, cell in enumerate(row):
        key = _norm(cell)
        if not key:
            continue
        for field, names in HEADER_ALIASES.items():
            if field in found:
                continue
            if key in names or any(n and n in key for n in names):
                found[field] = i
                break
    need = {"company", "year", "metric", "value"}
    return found if need.issubset(found) and len(found) >= 4 else None


def _parse_year(raw) -> int | None:
    if isinstance(raw, dt.datetime):
        return raw.year
    if isinstance(raw, (int, float)) and 1900 < float(raw) < 2200:
        return int(raw)
    m = YEAR_RE.search(_text(raw))
    return int(m.group(0)) if m else None


def _parse_pillar(raw) -> str | None:
    s = _text(raw)
    if not s:
        return None
    first = s[0].upper()
    if first in ESG_PILLARS:
        return first
    low = s.lower()
    for key, names in (("E", ("環境", "环境", "environment")),
                       ("S", ("社會", "社会", "social")),
                       ("G", ("治理", "governance"))):
        if any(n in low or n in s for n in names):
            return key
    return None


def _parse_value(raw):
    """返回 (數值或 None, 是否有看不懂的內容)。"""
    if raw is None:
        return None, False
    if isinstance(raw, bool):
        return (1 if raw else 0), False
    if isinstance(raw, (int, float)):
        v = float(raw)
        return (int(v) if v.is_integer() else round(v, 4)), False

    s = _text(raw)
    low = s.lower()
    if low in PENDING:
        return None, False
    if low in YES:
        return 1, False
    if low in NO:
        return 0, False

    cleaned = s.replace(",", "").replace("，", "").replace("%", "").replace(" ", "")
    cleaned = cleaned.replace("（", "(").replace("）", ")")
    if cleaned.startswith("(") and cleaned.endswith(")"):   # 會計負數寫法
        cleaned = "-" + cleaned[1:-1]
    try:
        v = float(cleaned)
    except ValueError:
        return None, True
    return (int(v) if v.is_integer() else round(v, 4)), False


def _metric_key(name: str, used: dict) -> str:
    if name in used:
        return used[name]
    slug = re.sub(r"[^a-z0-9]+", "_", name.lower()).strip("_")
    if not slug:
        slug = f"metric_{len(used) + 1}"
    base, n = slug, 2
    while slug in used.values():
        slug = f"{base}_{n}"
        n += 1
    used[name] = slug
    return slug


def _group_lookup() -> dict:
    m = {}
    for key, g in GROUPS.items():
        m[_norm(key)] = key
        m[_norm(g["name"])] = key
        if g.get("name_en"):
            m[_norm(g["name_en"])] = key
    for alias, key in ESG_COMPANY_ALIASES.items():
        m[_norm(alias)] = key
    return m


def _group_key(raw: str, lookup: dict) -> str | None:
    key = _norm(raw)
    if not key:
        return None
    if key in lookup:
        return lookup[key]
    for alias, g in lookup.items():     # 「金沙中國有限公司」之類的長寫法
        if len(alias) >= 2 and alias in key:
            return g
    return None


# ---------- 讀取 ----------
def read_rows(path: Path) -> list[dict]:
    wb = load_workbook(path, data_only=True, read_only=True)
    rows = []
    try:
        for ws in wb.worksheets:
            mapping, started = None, False
            for raw in ws.iter_rows(values_only=True):
                if raw is None or all(c is None or _text(c) == "" for c in raw):
                    continue
                cells = list(raw)
                if mapping is None and not started:
                    found = _header_map(cells)
                    if found:
                        mapping = found
                        continue
                started = True
                idx = mapping or {f: i for i, f in enumerate(FIELDS)}
                get = lambda f: cells[idx[f]] if f in idx and idx[f] < len(cells) else None
                rows.append({
                    "company": _text(get("company")),
                    "year": get("year"),
                    "pillar": get("pillar"),
                    "metric": _text(get("metric")),
                    "unit": _text(get("unit")),
                    "value": get("value"),
                    "note": _text(get("note")),
                    "sheet": ws.title,
                })
    finally:
        wb.close()
    return rows


def _save(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(path)


def build_esg(out_dir: Path, path: str | Path | None = None) -> dict:
    src = Path(path) if path else find_esg_file()
    if src is None or not Path(src).is_file():
        raise RuntimeError("找不到 ESG Excel，請放在 data/ 底下或設定 ESG_FILE")
    src = Path(src)

    lookup = _group_lookup()
    metrics, values = {}, {}
    keys, years = {}, set()
    unmatched, unlabeled, unparsed = set(), set(), 0
    total = filled = 0

    for row in read_rows(src):
        metric_name = row["metric"]
        year = _parse_year(row["year"])
        group = _group_key(row["company"], lookup)
        if not metric_name or year is None:
            continue
        if group is None:
            if row["company"]:
                unmatched.add(row["company"])
            continue

        key = _metric_key(metric_name, keys)
        pillar = _parse_pillar(row["pillar"]) or metrics.get(key, {}).get("pillar") or "G"
        if key not in metrics:
            zh = ESG_METRIC_LABELS.get(metric_name)
            if zh is None and not CJK.search(metric_name):
                unlabeled.add(metric_name)
            metrics[key] = {
                "key": key,
                "pillar": pillar,
                "name": zh or metric_name,
                "name_en": metric_name,
                "unit": row["unit"],
                "order": len(metrics),
            }
        elif row["unit"] and not metrics[key]["unit"]:
            metrics[key]["unit"] = row["unit"]

        value, bad = _parse_value(row["value"])
        unparsed += 1 if bad else 0
        years.add(year)
        total += 1
        if value is not None:
            filled += 1
        values.setdefault(key, {}).setdefault(group, {})[str(year)] = value

    if not metrics:
        raise RuntimeError(f"{src.name} 裡沒有可用的數據行")

    pillar_order = list(ESG_PILLARS)
    ordered = sorted(
        metrics.values(),
        key=lambda m: (pillar_order.index(m["pillar"]) if m["pillar"] in pillar_order else 99,
                       m["order"]),
    )
    for m in ordered:
        m.pop("order", None)

    groups = [g for g in GROUPS if any(g in values.get(m["key"], {}) for m in ordered)]
    by_group = {
        g: sum(1 for m in ordered for v in [values.get(m["key"], {}).get(g, {})]
               for x in v.values() if x is not None)
        for g in groups
    }
    by_pillar = {
        p: sum(1 for m in ordered if m["pillar"] == p
               for g in groups
               for x in values.get(m["key"], {}).get(g, {}).values() if x is not None)
        for p in pillar_order
    }

    payload = {
        "updated": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
        "source": "各集團年度可持續發展報告，人工整理",
        "source_file": src.name,
        "years": sorted(years),
        "groups": groups,
        "pillars": ESG_PILLARS,
        "metrics": ordered,
        "values": values,
        "coverage": {
            "total": total,
            "filled": filled,
            "by_group": by_group,
            "by_pillar": by_pillar,
        },
        "unmatched_companies": sorted(unmatched),
        "unlabeled_metrics": sorted(unlabeled),
    }
    _save(out_dir / "esg.json", payload)

    if unmatched:
        print(f"  [esg] 認不出的公司名：{'、'.join(sorted(unmatched))}", flush=True)
    if unlabeled:
        print(f"  [esg] 未翻譯的指標（可加入 ESG_METRIC_LABELS）：{'、'.join(sorted(unlabeled))}", flush=True)
    if unparsed:
        print(f"  [esg] 有 {unparsed} 個數值看不懂，當作尚未錄入", flush=True)

    return {
        "file": src.name,
        "metrics": len(ordered),
        "groups": len(groups),
        "years": len(years),
        "data_points": total,
        "filled": filled,
        "unmatched": sorted(unmatched),
        "unlabeled": sorted(unlabeled),
    }


if __name__ == "__main__":
    info = build_esg(ROOT / "docs" / "data")
    print(info)
