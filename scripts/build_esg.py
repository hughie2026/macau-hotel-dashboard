#!/usr/bin/env python3
"""澳門六大博企 ESG 原始資料 → docs/data/esg.json

ESG 按年更新，所以不進 fetch_all.py 的 6 小時排程，手動執行：

    python scripts/build_esg.py --src data_raw

輸入兩個檔案（說明文件寫 CSV，實際是 Tab 分隔，notes_zh 欄位內含換行，
這裡會自動修補被換行切斷的記錄）：
    macau_six_gaming_operators_esg_2021_2025.csv
    macau_six_gaming_operators_esg_coverage.csv
"""

import argparse
import datetime as dt
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "data"

MAIN_FILE = "macau_six_gaming_operators_esg_2021_2025.csv"
COV_FILE = "macau_six_gaming_operators_esg_coverage.csv"
EXPECTED_ROWS = 1764      # 資料集說明記載的記錄數，用來核對解析結果

# 上市代碼 -> 現有面板的集團鍵，顏色與中英文名稱沿用 meta.json 的 groups
GROUP_BY_CODE = {
    "HKEX:1928": "sands",
    "HKEX:0027": "galaxy",
    "HKEX:2282": "mgm",
    "HKEX:1128": "wynn",
    "HKEX:0880": "sjm",
    "NASDAQ:MLCO": "melco",
}

# 主檔案的 topic 只有英文，這裡補中文；未收錄的直接顯示英文原文
TOPIC_ZH = {
    "Air emissions": "空氣污染物",
    "Climate": "氣候與溫室氣體",
    "Energy": "能源",
    "Water": "水資源",
    "Waste": "廢棄物",
    "Materials": "物料與包裝",
    "Biodiversity": "生物多樣性",
    "Workforce": "員工結構",
    "Employment": "僱傭",
    "Training": "培訓與發展",
    "Health and safety": "職業健康與安全",
    "Turnover": "員工流失",
    "Community": "社區投入",
    "Responsible gaming": "負責任博彩",
    "Supply chain": "供應鏈",
    "Board": "董事會",
    "Governance": "管治架構",
    "Anti-corruption": "反貪污",
    "Compliance": "合規",
    "Data privacy": "資訊安全與隱私",
}

# 分項成員的中文標籤，未收錄的顯示原文
MEMBER_ZH = {
    "male": "男性", "female": "女性", "all": "全部", "total": "合計",
    "macao": "澳門", "macau": "澳門", "hong kong": "香港",
    "mainland china": "中國內地", "china": "中國", "others": "其他",
    "overseas": "海外", "asia": "亞洲",
    "under 30": "30 歲以下", "30-50": "30 至 50 歲", "31-50": "31 至 50 歲",
    "over 50": "50 歲以上", "above 50": "50 歲以上", "51 and above": "51 歲及以上",
    "senior management": "高級管理層", "middle management": "中級管理層",
    "general staff": "一般員工", "full-time": "全職", "part-time": "兼職",
    "diesel": "柴油", "petrol": "汽油", "gasoline": "汽油",
    "natural gas": "天然氣", "lpg": "液化石油氣", "towngas": "煤氣",
}

PILLARS = ("E", "S", "G")


# ---------- 解析 ----------
def read_table(path: Path) -> list[dict]:
    """讀 Tab 分隔檔。欄位內含裸換行時，把後續行併回同一筆記錄。"""
    text = path.read_text("utf-8-sig").replace("\r\n", "\n").replace("\r", "\n")
    lines = text.split("\n")
    header = [h.strip() for h in lines[0].split("\t")]
    width = len(header)

    rows, buf, repaired, overflow = [], None, 0, 0
    for line in lines[1:]:
        parts = line.split("\t")
        if buf is None:
            if not line.strip():
                continue
            buf = parts
        else:
            repaired += 1
            buf[-1] = f"{buf[-1]} {parts[0]}".strip()
            buf.extend(parts[1:])
        if len(buf) >= width:
            if len(buf) > width:
                overflow += 1
            rows.append(dict(zip(header, (c.strip() for c in buf[:width]))))
            buf = None
    if buf is not None:
        print(f"  警告：{path.name} 末尾有不完整的記錄，已丟棄", file=sys.stderr)
    print(f"  {path.name}：{len(rows)} 列，{width} 欄"
          f"（修補換行 {repaired} 次，欄位溢出 {overflow} 列）")
    return rows


def num(s):
    s = (s or "").replace(",", "").replace("%", "").strip()
    if not s:
        return None
    try:
        return float(s)
    except ValueError:
        m = re.search(r"-?\d+(?:\.\d+)?", s)
        return float(m.group()) if m else None


def value_unit(r: dict):
    """優先用換算後的 standard_value，沒有才用原披露值。"""
    v, u = num(r.get("standard_value")), (r.get("standard_unit") or "").strip()
    if v is None:
        v, u = num(r.get("value")), (r.get("unit") or "").strip()
    return (None if v is None else round(v, 3)), u


def zh_member(s: str) -> str:
    return MEMBER_ZH.get((s or "").strip().lower(), s)


def is_point_period(r: dict) -> bool:
    """累計值不能和年度值畫在同一條線上。"""
    return "cumulative" not in (r.get("period_type") or "").lower()


def entity_bases(r: dict) -> list[tuple[str, int]]:
    """這一列可以代表哪些口徑，以及優先級（數字小者優先）。"""
    level = (r.get("entity_level") or "").strip().lower()
    entity = (r.get("entity_en") or "").lower()
    if level == "group":
        return [("group", 1), ("gaming", 2)]   # 沒有分部資料時，集團值也當博彩口徑
    if level == "division" and "gaming" in entity:
        return [("gaming", 1)]                 # 有博彩分部就蓋掉集團值
    return []                                  # 物業、地區、運輸層級不進比較圖


# ---------- 組裝 ----------
def build(src: Path) -> dict:
    main = read_table(src / MAIN_FILE)
    cov = read_table(src / COV_FILE)
    if len(main) != EXPECTED_ROWS:
        print(f"  警告：主檔案解析出 {len(main)} 列，說明文件記載 {EXPECTED_ROWS} 列，"
              f"差 {EXPECTED_ROWS - len(main)} 列，請檢查原始檔", file=sys.stderr)

    unknown_codes = {r["stock_code"] for r in main} - set(GROUP_BY_CODE)
    if unknown_codes:
        print(f"  警告：未知的上市代碼 {sorted(unknown_codes)}，相關記錄已跳過", file=sys.stderr)

    metrics, metas, meta_idx = {}, [], {}
    best = {}            # (metric, group, basis, year) -> (優先級, 來源, 數值, meta)
    breakdowns = defaultdict(lambda: defaultdict(lambda: defaultdict(dict)))
    targets = []
    counts = defaultdict(int)

    def meta_ref(r: dict, unit: str) -> int:
        key = (
            unit, r.get("data_basis", ""), r.get("assurance_level", ""),
            r.get("reporting_boundary", ""), r.get("geo_scope", ""),
            r.get("scope2_method", ""), r.get("entity_zh", ""), r.get("entity_en", ""),
            r.get("source_title", ""), r.get("source_url", ""), r.get("notes_zh", ""),
        )
        if key not in meta_idx:
            meta_idx[key] = len(metas)
            metas.append({
                "unit": unit,
                "basis": r.get("data_basis", ""),
                "assurance": r.get("assurance_level", ""),
                "boundary": r.get("reporting_boundary", ""),
                "geo": r.get("geo_scope", ""),
                "scope2": r.get("scope2_method", ""),
                "entity": r.get("entity_zh", "") or r.get("entity_en", ""),
                "entity_en": r.get("entity_en", ""),
                "src": r.get("source_title", ""),
                "url": r.get("source_url", "") or r.get("extraction_url", ""),
                "note": r.get("notes_zh", ""),
            })
        return meta_idx[key]

    for r in main:
        group = GROUP_BY_CODE.get(r.get("stock_code", ""))
        mid = (r.get("metric_id") or "").strip()
        year = num(r.get("year"))
        if not group or not mid or year is None:
            continue
        year = int(year)
        value, unit = value_unit(r)
        if value is None:
            continue
        rtype = (r.get("record_type") or "actual").strip().lower()
        counts[rtype] += 1

        topic = (r.get("topic") or "").strip()
        m = metrics.setdefault(mid, {
            "pillar": (r.get("esg_pillar") or "").strip().upper(),
            "topic": topic,
            "zh": (r.get("metric_zh") or mid).strip(),
            "en": (r.get("metric_en") or mid).strip(),
            "unit": unit,
            "cover": {},
        })
        if not m["unit"]:
            m["unit"] = unit

        if rtype in ("target", "baseline"):
            targets.append({
                "group": group, "metric": mid, "kind": rtype, "year": year,
                "value": value, "unit": unit, "m": meta_ref(r, unit),
            })
            continue
        if rtype != "actual":
            continue

        dim = (r.get("breakdown_dimension") or "").strip().lower()
        member = (r.get("breakdown_member") or "").strip()
        if dim and dim not in ("total", "all", "none"):
            if not entity_bases(r):
                continue
            slot = breakdowns[mid][group].setdefault(year, {}).setdefault(dim, {})
            slot[member] = {"v": value, "zh": zh_member(member), "en": member,
                            "m": meta_ref(r, unit)}
            continue
        if not is_point_period(r):
            continue

        src_title = r.get("source_title", "")
        for basis, prio in entity_bases(r):
            key = (mid, group, basis, year)
            cur = best.get(key)
            if cur is None or (prio, src_title) < (cur[0], cur[1]) or prio < cur[0]:
                best[key] = (prio, src_title, value, meta_ref(r, unit))
            m["cover"][group] = m["cover"].get(group, 0)

    # 組成序列，並標出與上一年度數值及來源報告都相同的點（疑似沿用上年度披露）
    series = defaultdict(lambda: defaultdict(dict))
    for (mid, group, basis, year), (_, src_title, value, mref) in sorted(best.items()):
        series[mid][basis].setdefault(group, []).append(
            {"y": year, "v": value, "m": mref, "_s": src_title})
    for mid, by_basis in series.items():
        for basis, by_group in by_basis.items():
            for group, pts in by_group.items():
                pts.sort(key=lambda p: p["y"])
                prev = None
                for p in pts:
                    p["c"] = int(prev is not None
                                 and p["v"] == prev["v"]
                                 and p["_s"] == prev["_s"])
                    prev = {"v": p["v"], "_s": p["_s"]}
                    del p["_s"]
                if basis == "group":
                    metrics[mid]["cover"][group] = len(pts)

    # 覆蓋情況
    coverage, years = {}, set()
    for r in cov:
        group = GROUP_BY_CODE.get(r.get("stock_code", ""))
        year = num(r.get("year"))
        if not group or year is None:
            continue
        year = int(year)
        years.add(year)
        coverage.setdefault(group, {})[year] = {
            "E": int(num(r.get("E_records")) or 0),
            "S": int(num(r.get("S_records")) or 0),
            "G": int(num(r.get("G_records")) or 0),
            "total": int(num(r.get("actual_records")) or 0),
            "metrics": int(num(r.get("unique_metrics")) or 0),
        }
    years |= {p["y"] for bb in series.values() for bg in bb.values()
              for pts in bg.values() for p in pts}

    # 預設顯示覆蓋面最廣的環境指標
    def rank(mid):
        m = metrics[mid]
        pts = sum(len(p) for p in series[mid].get("group", {}).values())
        return (-len(m["cover"]), -pts, 0 if m["pillar"] == "E" else 1, mid)

    plottable = [mid for mid in series if series[mid].get("group")]
    default_metric = sorted(plottable, key=rank)[0] if plottable else None

    topics = {}
    for m in metrics.values():
        if m["topic"]:
            topics[m["topic"]] = {"pillar": m["pillar"],
                                  "zh": TOPIC_ZH.get(m["topic"], m["topic"])}

    return {
        "updated": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
        "source": "企業 ESG 報告、可持續發展報告及年度報告（公開披露）",
        "years": sorted(years),
        "stats": {
            "rows": len(main),
            "metrics": len(metrics),
            "plottable": len(plottable),
            "companies": len(coverage),
            "actual": counts["actual"],
            "target": counts["target"],
            "baseline": counts["baseline"],
        },
        "default_metric": default_metric,
        "topics": topics,
        "metrics": {k: {kk: vv for kk, vv in v.items() if kk != "cover"} | {"cover": v["cover"]}
                    for k, v in metrics.items()},
        "series": {k: dict(v) for k, v in series.items()},
        "breakdowns": {k: {g: {str(y): d for y, d in yy.items()} for g, yy in v.items()}
                       for k, v in breakdowns.items()},
        "targets": targets,
        "meta": metas,
        "coverage": coverage,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default=str(ROOT / "data_raw"), help="兩個原始檔所在目錄")
    ap.add_argument("--check", action="store_true", help="只解析並列印摘要，不寫檔")
    args = ap.parse_args()

    src = Path(args.src).expanduser().resolve()
    for f in (MAIN_FILE, COV_FILE):
        if not (src / f).exists():
            sys.exit(f"找不到 {src / f}")

    print(f"[esg] 讀取 {src}")
    payload = build(src)
    s = payload["stats"]
    print(f"[esg] 指標 {s['metrics']} 個（可畫圖 {s['plottable']} 個）、"
          f"實際值 {s['actual']} 筆、目標 {s['target']} 筆、基準 {s['baseline']} 筆、"
          f"年度 {payload['years'][0]}–{payload['years'][-1]}")
    print(f"[esg] 預設指標：{payload['default_metric']}")
    if args.check:
        return

    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / "esg.json"
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(path)
    print(f"[esg] 已寫入 {path}（{path.stat().st_size // 1024} KB）")

    # 同步 meta.json，讓頁面頂部的狀態列顯示 ESG 的更新時間
    meta_path = OUT / "meta.json"
    try:
        meta = json.loads(meta_path.read_text("utf-8"))
    except (FileNotFoundError, ValueError):
        meta = {}
    meta["esg"] = {"ok": True, "updated": payload["updated"], "annual": True, "info": s}
    meta_path.write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"[esg] 已更新 {meta_path} 的 esg 節點")


if __name__ == "__main__":
    main()
