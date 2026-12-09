/* ===========================================================
   澳門酒店業品牌分析面板 — 中英雙語
   =========================================================== */

const VIOLET = "#57068c";
const VIOLET_DARK = "#330662";
const RED = "#b5121b";
const OTHER_COLOR = "#9a9a9a";

const SUPPORTED = ["zh", "en"];

// 數據未重新抓取時的英文備援（meta.json / pageviews.json 有 name_en 就優先用）
const GROUP_EN = {
  galaxy: "Galaxy Entertainment",
  sands: "Sands China",
  melco: "Melco Resorts",
  mgm: "MGM China",
  wynn: "Wynn Macau",
  sjm: "SJM Holdings",
};
const WIKI_LANG_EN = {
  en: "English", zh: "Chinese", "zh-yue": "Cantonese",
  ja: "Japanese", ko: "Korean", pt: "Portuguese",
};

const SOURCE_KEYS = [
  ["osm", "src.osm"],
  ["pageviews", "src.pageviews"],
  ["news", "src.news"],
  ["stocks", "src.stocks"],
  ["financials", "src.financials"],
  ["gdelt", "src.gdelt"],
  ["sec", "src.sec"],
  ["esg", "src.esg"],
];

/* ---------------------- 字典 ---------------------- */

const I18N = {
  zh: {
    "page.title": "澳門酒店業品牌分析 | Macau Hotel Brand Analytics",
    "skip": "跳到主要內容",
    "utility.project": "開放數據研究項目",
    "utility.update": "數據每 6 小時自動更新",
    "lang.switch": "語言",
    "nav.label": "主導覽",
    "nav.overview": "概覽",
    "nav.map": "地圖",
    "nav.groups": "集團比較",
    "nav.attention": "國際關注度",
    "nav.media": "媒體聲量",
    "nav.stocks": "股價",
    "nav.finance": "財務",
    "nav.esg": "ESG",
    "nav.hotels": "酒店清單",
    "nav.about": "數據說明",

    "hero.title": "澳門酒店業品牌分析",
    "hero.lead": "整合 OpenStreetMap、多語言維基百科瀏覽量、中英文新聞報導、股價、上市公司財報與 ESG 披露，追蹤六大綜合度假村集團在澳門的酒店佈局、品牌關注度與市場表現。",

    "overview.title": "關鍵指標",
    "map.title": "酒店分佈",
    "map.intro": "大圓點為六大集團旗下酒店，小灰點為其他或獨立酒店。點擊圓點查看詳情。",

    "groups.title": "集團比較",
    "groups.count": "各集團酒店數量",
    "groups.count.note": "來源：OpenStreetMap。歸屬按名稱關鍵字判斷，見 scripts/config.py。",
    "groups.brands": "國際酒店品牌",
    "groups.brands.note": "來源：OpenStreetMap 的 brand 標籤，只統計有填寫此標籤的酒店。",
    "groups.change": "上市集團一年漲跌",
    "source.yahoo": "來源：Yahoo Finance。",

    "attention.title": "國際關注度",
    "attention.intro": "各集團旗下度假村在維基百科的瀏覽量。不同語言版本的讀者大致對應不同客源市場。中國內地無法訪問維基百科，中文瀏覽量主要來自港澳台和海外華人。",
    "attention.views": "英文維基百科日瀏覽量（7 日平均）",
    "attention.langs": "過去 30 日各語言瀏覽量",
    "attention.langmix": "各集團的讀者語言結構",
    "attention.langmix.note": "各語言佔該集團過去 30 日總瀏覽量的百分比。",

    "media.title": "媒體聲量",
    "media.intro": "每 6 小時從 Google News 收集提及各集團旗下品牌的中英文報導，逐次累積，最長保留 90 日。",
    "media.volume": "每日報導量（7 日平均）",
    "media.sov": "媒體聲量佔比",
    "media.sov.note": "各集團在統計期間內的報導數比例。同一篇報導提及多個集團時會分別計算。",
    "media.latest": "最新報導",

    "stocks.title": "上市集團股價",
    "stocks.intro": "以一年前收市價為 100 的指數走勢，方便比較不同貨幣和價位的股票。",
    "stocks.note": "來源：Yahoo Finance，經除權息調整。",

    "finance.title": "上市公司財務數據",
    "finance.intro": "六大承批公司上市主體的年度損益表。各公司按申報貨幣換算為美元，港元按 1 美元 = 7.8 港元換算。",
    "finance.rev": "年度收入",
    "finance.ni": "年度淨利潤",
    "finance.sec": "美國母公司季度收入",
    "finance.ni.note": "單位：{unit}。來源：Yahoo Finance。",
    "finance.sec.note": "單位：{unit}。來源：SEC EDGAR。母公司全球合併數字，包括澳門以外的業務。",

    "esg.title": "ESG 披露",
    "esg.intro": "六大博企公開披露的環境、社會及管治量化數據，來自企業 ESG 報告、可持續發展報告及年度報告。本區塊按年更新，與頁面其他每 6 小時刷新的數據不同。",
    "esg.caveat": "跨公司比較前請留意：各集團披露邊界並不一致，銀河的集團口徑包含建築材料分部，新濠為全球合併口徑，澳博以澳門業務為主；部分年度的數值沿用上一年度報告；範圍二排放亦有地點法與市場法之分。每張圖下方會標示所選指標的實際口徑。",
    "esg.stats": "{metrics} 個指標 · {rows} 筆記錄 · {from} 至 {to} 年度 · 更新於 {time}",
    "esg.coverage": "披露覆蓋度",
    "esg.coverage.note": "格內數字為該公司該年度已提取的實際數據筆數（含分項）。數值偏低或為空白代表本資料集未提取到，不等於企業沒有披露。",
    "esg.pillar.all": "全部",
    "esg.pillar.E": "環境 E",
    "esg.pillar.S": "社會 S",
    "esg.pillar.G": "管治 G",
    "esg.browser": "指標比較",
    "esg.metric": "指標",
    "esg.basis": "口徑",
    "esg.basis.group": "報告集團口徑",
    "esg.basis.gaming": "博彩及娛樂業務",
    "esg.unit": "單位：{unit}。",
    "esg.boundary": "披露邊界：{list}。",
    "esg.scope2": "範圍二方法：{list}。",
    "esg.carried": "半透明柱為與上一年度的數值及來源報告都相同，可能是沿用上年度披露，不宜視為當年新數據。",
    "esg.none": "此指標沒有可比較的年度數據。",
    "esg.breakdown": "分項結構",
    "esg.breakdown.dim": "維度",
    "esg.breakdown.company": "公司",
    "esg.breakdown.year": "年度",
    "esg.breakdown.note": "分項之和應等於該指標的合計值，因此分項與合計不可重複加總。",
    "esg.breakdown.none": "本資料集沒有可用的分項數據。",
    "esg.targets": "目標與基準",
    "esg.targets.note": "只有部分公司披露量化目標。進度按基準年與目標年之間的線性達成率計算，僅供參考。",
    "esg.targets.none": "本資料集沒有量化目標數據。",
    "esg.th.company": "公司",
    "esg.th.metric": "指標",
    "esg.th.year": "年度",
    "esg.th.value": "數值",
    "esg.th.entity": "披露實體",
    "esg.th.basis": "數據基礎",
    "esg.th.source": "來源",
    "esg.th.baseline": "基準",
    "esg.th.target": "目標",
    "esg.th.latest": "最新實際",
    "esg.th.progress": "進度",
    "esg.view": "原文 →",

    "hotels.title": "酒店清單",
    "hotels.search": "搜尋",
    "hotels.search.ph": "輸入酒店名稱、集團或品牌",
    "th.name": "名稱",
    "th.name_en": "英文名",
    "th.group": "集團",
    "th.stars": "星級",
    "th.brand": "品牌",
    "th.osm": "OSM",
    "table.view": "查看 →",
    "table.count": "顯示 {n} / {total} 間酒店",

    "about.title": "數據說明",
    "about.osm": "澳門所有標記為酒店的地點，包括名稱、座標、星級和品牌。授權：ODbL。",
    "about.pageviews": "各綜合度假村在英、中、粵、日、韓、葡文維基百科的每日瀏覽量。不含中國內地讀者。",
    "about.news": "中英文新聞報導，每次抓取最近 7 日並累積保存。每個查詢每次最多返回 100 篇，熱門集團的報導量可能被低估。",
    "about.yahoo": "六大承批公司上市主體的日收市價和年度損益表。非官方介面，僅供研究參考。",
    "about.esg.title": "ESG 披露數據",
    "about.esg": "六大博企 ESG 報告、可持續發展報告及年報的量化披露，人工提取後整理成長表。按年更新。各公司披露邊界與統計口徑不同，比較時以圖表標示的口徑為準。",
    "about.gdelt.title": "GDELT（可選）",
    "about.gdelt": "新聞語調分數，由機器自動評分，適合看趨勢。抓取失敗時改為顯示主要報導媒體。",
    "about.sec.title": "SEC EDGAR（可選）",
    "about.sec": "美國上市母公司的季度收入。需要在倉庫 Secrets 設定 SEC_CONTACT 才會抓取。",

    "footer.credits": "地圖與酒店數據 © OpenStreetMap contributors (ODbL)；Wikimedia Pageviews；Google News；Yahoo Finance；The GDELT Project；SEC EDGAR；企業 ESG 報告。新聞標題連結至原出處。",
    "footer.disclaimer": "本站為獨立研究項目，與任何酒店集團均無關聯。數據僅供研究參考，不構成投資建議。",

    "src.osm": "OpenStreetMap",
    "src.pageviews": "維基瀏覽量",
    "src.news": "新聞",
    "src.stocks": "股價",
    "src.financials": "財報",
    "src.gdelt": "GDELT 語調",
    "src.sec": "SEC 財報",
    "src.esg": "ESG 披露",
    "status.pending": "數據準備中，首次更新完成後會自動顯示。",
    "status.ok": "{label} · 更新於 {time}",
    "status.fail": "{label} · 最近一次抓取失敗",
    "status.failStale": "{label} · 最近一次抓取失敗，顯示 {time} 的數據",

    "kpi.hotels": "OSM 收錄酒店",
    "kpi.hotels.unit": "間",
    "kpi.groups": "六大集團旗下",
    "kpi.groups.unit": "間，佔 {pct}%",
    "kpi.news": "近 {days} 日收集報導",
    "kpi.news.unit": "篇，中英文",
    "kpi.up": "一年上漲的上市集團",
    "kpi.up.unit": "家",

    "axis.views": "日瀏覽量",
    "axis.news": "篇 / 日",
    "tooltip.sov": "{b}<br>{c} 篇（{d}%）",
    "tone.title": "平均新聞語調",
    "tone.note": "來源：GDELT，過去 3 個月每日語調的平均值。0 為中性，正數偏正面，負數偏負面。由機器自動評分，適合看趨勢。",
    "tone.tip": "{name}<br>平均語調 {v}",
    "pub.title": "主要報導媒體",
    "pub.note": "統計期間內報導六大集團最多的媒體，按報導篇數排列。來源：Google News RSS。",

    "views.note": "來源：Wikimedia Pageviews API。",
    "views.missing": " 以下條目不存在，已跳過：{list}",
    "langs.note": "統計期間：{from} 至 {to}。有對應語言條目的度假村數量：{coverage}。",
    "news.note": "統計期間：{from} 至 {to}，共 {days} 日，自開始收集起累積。",
    "news.short": "收集時間尚短，走勢會隨每次更新逐步完整。",
    "news.failed": " 本次部分查詢失敗：{list}。",
    "fin.note": "單位：{unit}。申報貨幣：{cur}。來源：Yahoo Finance。",
    "fin.stale": " {list} 本次更新失敗，顯示上次的數據。",

    "unit.fin": "億美元",
    "unit.finValue": "{v} 億美元",
    "other.group": "其他 / 獨立",
    "unnamed": "(未命名)",
    "lang.en": "英文",
    "lang.zh": "中文",
    "popup.brand": "品牌",
    "popup.stars": "星級",
    "list.sep": "、",
  },

  en: {
    "page.title": "Macau Hotel Brand Analytics",
    "skip": "Skip to main content",
    "utility.project": "Open data research project",
    "utility.update": "Data refreshed every 6 hours",
    "lang.switch": "Language",
    "nav.label": "Main navigation",
    "nav.overview": "Overview",
    "nav.map": "Map",
    "nav.groups": "Groups",
    "nav.attention": "Attention",
    "nav.media": "Media",
    "nav.stocks": "Shares",
    "nav.finance": "Financials",
    "nav.esg": "ESG",
    "nav.hotels": "Directory",
    "nav.about": "Data",

    "hero.title": "Macau Hotel Brand Analytics",
    "hero.lead": "Combining OpenStreetMap, multilingual Wikipedia pageviews, Chinese and English news coverage, share prices, listed-company financials and ESG disclosures to track how Macau's six integrated resort groups compare on footprint, brand attention and market performance.",

    "overview.title": "Key metrics",
    "map.title": "Where the hotels are",
    "map.intro": "Large dots are hotels belonging to the six groups; small grey dots are other or independent hotels. Click a dot for details.",

    "groups.title": "Group comparison",
    "groups.count": "Hotels per group",
    "groups.count.note": "Source: OpenStreetMap. Group attribution is keyword-based; see scripts/config.py.",
    "groups.brands": "International hotel brands",
    "groups.brands.note": "Source: the OpenStreetMap brand tag; only hotels carrying that tag are counted.",
    "groups.change": "One-year share price change",
    "source.yahoo": "Source: Yahoo Finance.",

    "attention.title": "Global attention",
    "attention.intro": "Wikipedia pageviews for each group's resorts. Language editions roughly correspond to different source markets. Wikipedia is not accessible from mainland China, so Chinese pageviews come mainly from Hong Kong, Macau, Taiwan and overseas Chinese readers.",
    "attention.views": "Daily pageviews, English Wikipedia (7-day average)",
    "attention.langs": "Pageviews by language, past 30 days",
    "attention.langmix": "Reader language mix by group",
    "attention.langmix.note": "Each language as a share of the group's total pageviews over the past 30 days.",

    "media.title": "Media coverage",
    "media.intro": "Chinese and English articles mentioning each group's brands, collected from Google News every 6 hours, accumulated and kept for up to 90 days.",
    "media.volume": "Articles per day (7-day average)",
    "media.sov": "Share of voice",
    "media.sov.note": "Each group's share of articles over the period. An article mentioning several groups is counted for each.",
    "media.latest": "Latest coverage",

    "stocks.title": "Share prices",
    "stocks.intro": "Indexed to 100 at the closing price one year ago, so stocks in different currencies and price ranges can be compared.",
    "stocks.note": "Source: Yahoo Finance, adjusted for dividends and splits.",

    "finance.title": "Listed company financials",
    "finance.intro": "Annual income statements for the listed entities of the six concessionaires, converted to US dollars from the reporting currency (HKD at US$1 = HK$7.8).",
    "finance.rev": "Annual revenue",
    "finance.ni": "Annual net income",
    "finance.sec": "US parent quarterly revenue",
    "finance.ni.note": "Unit: {unit}. Source: Yahoo Finance.",
    "finance.sec.note": "Unit: {unit}. Source: SEC EDGAR. Consolidated group figures, including operations outside Macau.",

    "esg.title": "ESG disclosure",
    "esg.intro": "Environmental, social and governance figures disclosed by the six operators, taken from their ESG reports, sustainability reports and annual reports. This section is updated annually, unlike the rest of the page.",
    "esg.caveat": "Before comparing across companies: reporting boundaries differ. Galaxy's group figures include its construction materials division, Melco reports on a global consolidated basis, and SJM is Macau-focused. Some years repeat the previous year's report, and Scope 2 is reported on a location or market basis depending on the company. Each chart states the boundary behind the metric shown.",
    "esg.stats": "{metrics} metrics · {rows} records · reporting years {from}–{to} · updated {time}",
    "esg.coverage": "Disclosure coverage",
    "esg.coverage.note": "Each cell is the number of actual data points extracted for that company and year, including breakdowns. A low or empty cell means nothing was extracted, not that the company disclosed nothing.",
    "esg.pillar.all": "All",
    "esg.pillar.E": "Environmental",
    "esg.pillar.S": "Social",
    "esg.pillar.G": "Governance",
    "esg.browser": "Compare a metric",
    "esg.metric": "Metric",
    "esg.basis": "Boundary",
    "esg.basis.group": "As reported, group level",
    "esg.basis.gaming": "Gaming and entertainment only",
    "esg.unit": "Unit: {unit}. ",
    "esg.boundary": "Reporting boundaries: {list}. ",
    "esg.scope2": "Scope 2 method: {list}. ",
    "esg.carried": "Faded bars repeat the previous year's value from the same report, so they may be carried forward rather than newly disclosed.",
    "esg.none": "No comparable annual figures for this metric.",
    "esg.breakdown": "Breakdowns",
    "esg.breakdown.dim": "Dimension",
    "esg.breakdown.company": "Company",
    "esg.breakdown.year": "Year",
    "esg.breakdown.note": "Breakdowns sum to the metric total, so do not add breakdowns and totals together.",
    "esg.breakdown.none": "No breakdown data available.",
    "esg.targets": "Targets and baselines",
    "esg.targets.note": "Only some companies disclose quantified targets. Progress is a straight-line reading between the baseline and target years, for reference only.",
    "esg.targets.none": "No quantified targets in this dataset.",
    "esg.th.company": "Company",
    "esg.th.metric": "Metric",
    "esg.th.year": "Year",
    "esg.th.value": "Value",
    "esg.th.entity": "Reporting entity",
    "esg.th.basis": "Data basis",
    "esg.th.source": "Source",
    "esg.th.baseline": "Baseline",
    "esg.th.target": "Target",
    "esg.th.latest": "Latest actual",
    "esg.th.progress": "Progress",
    "esg.view": "Report →",

    "hotels.title": "Hotel directory",
    "hotels.search": "Search",
    "hotels.search.ph": "Hotel name, group or brand",
    "th.name": "Local name",
    "th.name_en": "English name",
    "th.group": "Group",
    "th.stars": "Stars",
    "th.brand": "Brand",
    "th.osm": "OSM",
    "table.view": "View →",
    "table.count": "Showing {n} of {total} hotels",

    "about.title": "About the data",
    "about.osm": "Every place in Macau tagged as a hotel, with name, coordinates, star rating and brand. Licence: ODbL.",
    "about.pageviews": "Daily pageviews for each integrated resort on the English, Chinese, Cantonese, Japanese, Korean and Portuguese Wikipedias. Excludes readers in mainland China.",
    "about.news": "Chinese and English news coverage. Each run fetches the past 7 days and adds to the archive. A query returns at most 100 items per run, so the busiest groups may be understated.",
    "about.yahoo": "Daily closing prices and annual income statements for the listed entities of the six concessionaires. Unofficial interface, for research only.",
    "about.esg.title": "ESG disclosure",
    "about.esg": "Quantified disclosures from the operators' ESG, sustainability and annual reports, extracted manually into a long-format table. Updated annually. Boundaries and definitions differ by company; read the boundary stated on each chart.",
    "about.gdelt.title": "GDELT (optional)",
    "about.gdelt": "Machine-scored news tone, best read as a trend. Falls back to top publishers when the fetch fails.",
    "about.sec.title": "SEC EDGAR (optional)",
    "about.sec": "Quarterly revenue of the US-listed parent companies. Only fetched when SEC_CONTACT is set in the repository secrets.",

    "footer.credits": "Map and hotel data © OpenStreetMap contributors (ODbL); Wikimedia Pageviews; Google News; Yahoo Finance; The GDELT Project; SEC EDGAR; company ESG reports. Headlines link to the original source.",
    "footer.disclaimer": "An independent research project, not affiliated with any hotel group. Data is for research only and is not investment advice.",

    "src.osm": "OpenStreetMap",
    "src.pageviews": "Wikipedia pageviews",
    "src.news": "News",
    "src.stocks": "Share prices",
    "src.financials": "Financials",
    "src.gdelt": "GDELT tone",
    "src.sec": "SEC filings",
    "src.esg": "ESG disclosure",
    "status.pending": "Data is being prepared and will appear after the first update.",
    "status.ok": "{label} · updated {time}",
    "status.fail": "{label} · last fetch failed",
    "status.failStale": "{label} · last fetch failed, showing data from {time}",

    "kpi.hotels": "Hotels in OpenStreetMap",
    "kpi.hotels.unit": "hotels",
    "kpi.groups": "Run by the six groups",
    "kpi.groups.unit": "hotels, {pct}% of the total",
    "kpi.news": "Articles collected in {days} days",
    "kpi.news.unit": "articles, English and Chinese",
    "kpi.up": "Groups up over one year",
    "kpi.up.unit": "listed groups",

    "axis.views": "Pageviews / day",
    "axis.news": "Articles / day",
    "tooltip.sov": "{b}<br>{c} articles ({d}%)",
    "tone.title": "Average news tone",
    "tone.note": "Source: GDELT, average of daily tone over the past 3 months. 0 is neutral, positive is more favourable, negative less. Machine-scored, best read as a trend.",
    "tone.tip": "{name}<br>Average tone {v}",
    "pub.title": "Top publishers",
    "pub.note": "Outlets publishing the most articles about the six groups over the period, ranked by article count. Source: Google News RSS.",

    "views.note": "Source: Wikimedia Pageviews API.",
    "views.missing": " These articles do not exist and were skipped: {list}",
    "langs.note": "Period: {from} to {to}. Resorts with an article in each language: {coverage}.",
    "news.note": "Period: {from} to {to}, {days} days, accumulated since collection began.",
    "news.short": "Collection has just started, so the trend will fill in with each update.",
    "news.failed": " Some queries failed this run: {list}.",
    "fin.note": "Unit: {unit}. Reporting currency: {cur}. Source: Yahoo Finance.",
    "fin.stale": " {list} failed to update this run; the previous figures are shown.",

    "unit.fin": "US$ billion",
    "unit.finValue": "US${v}bn",
    "other.group": "Other / independent",
    "unnamed": "(unnamed)",
    "lang.en": "English",
    "lang.zh": "Chinese",
    "popup.brand": "Brand",
    "popup.stars": "Stars",
    "list.sep": ", ",
  },
};

/* ---------------------- 語言工具 ---------------------- */

function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch (e) {
    /* 隱私模式下忽略 */
  }
  return null;
}

function detectLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (SUPPORTED.includes(q)) return q;
  const saved = store("lang");
  if (SUPPORTED.includes(saved)) return saved;
  return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
}

let LANG = detectLang();

function t(key, vars) {
  let s = I18N[LANG][key] ?? I18N.zh[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(v);
  return s;
}

const joinList = (arr) => arr.join(t("list.sep"));

/* ---------------------- 通用工具 ---------------------- */

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const fmtTime = (iso) =>
  iso
    ? new Date(iso).toLocaleString(LANG === "zh" ? "zh-HK" : "en-GB", {
        timeZone: "Asia/Macau",
        hour12: false,
      })
    : "";

// 中文用億美元，英文用十億美元，避免讀者換算
const finScale = () => (LANG === "zh" ? 1e8 : 1e9);
const toFin = (v) => +(v / finScale()).toFixed(2);
const finValue = (v) => (v == null ? "—" : t("unit.finValue", { v }));

const lineLegend = { type: "scroll", icon: "rect", itemWidth: 14, itemHeight: 4 };

const movingAvg = (points, n, digits = 0) =>
  points.map((p, i) => {
    const win = points.slice(Math.max(0, i - n + 1), i + 1);
    return [p[0], +(win.reduce((s, x) => s + x[1], 0) / win.length).toFixed(digits)];
  });

const sortedPoints = (m) => [...m.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1));

async function load(name) {
  try {
    const r = await fetch(`data/${name}.json?t=${Date.now()}`);
    if (!r.ok) throw new Error(r.status);
    return await r.json();
  } catch (e) {
    console.warn(`載入 ${name} 失敗`, e);
    return null;
  }
}

/* ---------------------- ECharts 主題 ---------------------- */

const FONT = getComputedStyle(document.body).fontFamily;
const axisBase = {
  axisLine: { lineStyle: { color: "#b3b3b3" } },
  axisTick: { show: false },
  axisLabel: { color: "#404040" },
  splitLine: { show: false },
};
echarts.registerTheme("nyu", {
  color: [VIOLET, "#8900e1", VIOLET_DARK, "#b8a4d4", "#6d6d6d"],
  backgroundColor: "transparent",
  textStyle: { fontFamily: FONT, color: "#222" },
  categoryAxis: axisBase,
  timeAxis: axisBase,
  valueAxis: {
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: "#6d6d6d" },
    splitLine: { lineStyle: { color: "#e6e6e6" } },
  },
  legend: { textStyle: { color: "#404040" } },
  tooltip: { backgroundColor: VIOLET_DARK, borderWidth: 0, textStyle: { color: "#fff" } },
});

/* ---------------------- 狀態 ---------------------- */

let DATA = null;
const CHARTS = [];
const HIDDEN = new Set();
let MAP = null;
let drawTable = () => {};

// ESG 的選擇在語言切換後要保留
const ESG_SEL = { pillar: "total", metric: null, basis: "group", bd: {} };

function chart(id, option) {
  const el = document.getElementById(id);
  if (!el) return null;
  const c = echarts.init(el, "nyu");
  c.setOption(option);
  CHARTS.push(c);
  return c;
}
window.addEventListener("resize", () => CHARTS.forEach((c) => c.resize()));

function hide(el) {
  if (el) {
    el.hidden = true;
    HIDDEN.add(el);
  }
}

function hideSection(id) {
  const s = document.getElementById(id);
  if (!s) return;
  hide(s);
  document.querySelectorAll(`.site-nav a[href="#${id}"]`).forEach(hide);
}

function hideCard(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const card = el.closest(".card");
  if (!card) return;
  hide(card);
  const section = card.closest("section.band");
  if (section && [...section.querySelectorAll(".card")].every((c) => c.hidden)) {
    hideSection(section.id);
  }
}

function run(fn, onError) {
  try {
    fn();
  } catch (e) {
    console.error(e);
    onError?.();
  }
}

/* ---------------------- 集團與語言名稱 ---------------------- */

function gInfo(key) {
  const g = (DATA?.meta?.groups ?? {})[key];
  if (!g) return { name: t("other.group"), color: OTHER_COLOR };
  const name = LANG === "en" ? g.name_en || GROUP_EN[key] || g.name : g.name;
  return { name, color: g.color || OTHER_COLOR };
}

const langName = (code, l) =>
  LANG === "en" ? l?.name_en || WIKI_LANG_EN[code] || l?.name || code : l?.name || code;

const localName = (n) => (n === "(未命名)" ? t("unnamed") : n || "");
const hotelName = (h) => (LANG === "en" ? h.name_en || localName(h.name) : h.name);
function hotelAlt(h) {
  const other = LANG === "en" ? localName(h.name) : h.name_en;
  return other && other !== hotelName(h) ? other : "";
}

/* ---------------------- 啟動 ---------------------- */

(async function init() {
  const names = ["meta", "osm_hotels", "pageviews", "stocks", "financials", "news", "gdelt", "sec", "esg"];
  const [meta, osm, views, stocks, fin, news, gdelt, sec, esg] = await Promise.all(names.map(load));
  DATA = { meta, osm, views, stocks, fin, news, gdelt, sec, esg };

  const searchEl = document.getElementById("search");
  searchEl.addEventListener("input", (e) => drawTable(e.target.value));

  document.getElementById("lang-switch").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-lang]");
    if (!btn || btn.dataset.lang === LANG) return;
    LANG = btn.dataset.lang;
    store("lang", LANG);
    render();
  });

  render();
})();

function applyStaticText() {
  document.documentElement.lang = LANG === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  document.querySelectorAll("#lang-switch button[data-lang]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === LANG));
  });
}

function teardown() {
  CHARTS.splice(0).forEach((c) => c.dispose());
  if (MAP) {
    MAP.remove();
    MAP = null;
  }
  HIDDEN.forEach((el) => (el.hidden = false));
  HIDDEN.clear();
  ["status", "kpis", "map-legend", "news-list",
   "esg-cov-controls", "esg-controls", "esg-bd-controls"].forEach((id) => {
    document.getElementById(id)?.replaceChildren();
  });
  document.querySelector("#table tbody")?.replaceChildren();
  document.querySelector("#esg-detail tbody")?.replaceChildren();
  document.querySelector("#esg-targets tbody")?.replaceChildren();
  ["views-note", "langs-note", "news-note", "tone-note", "fin-note", "table-count",
   "esg-stats", "esg-metric-note", "esg-bd-note", "esg-targets-note"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = "";
  });
}

function render() {
  applyStaticText();
  teardown();

  const { meta, osm, views, stocks, fin, news, gdelt, sec, esg } = DATA;

  // 固定單位說明
  document.getElementById("fin-ni-note").textContent =
    t("finance.ni.note", { unit: t("unit.fin") });
  document.getElementById("sec-note").textContent =
    t("finance.sec.note", { unit: t("unit.fin") });

  const groupKeys = [...Object.keys(meta?.groups ?? {}), null];

  run(() => renderStatus(meta));
  run(() => renderKpis(osm, stocks, news), () => hideSection("overview"));

  if (osm?.hotels?.length) {
    run(() => renderMap(osm.hotels, groupKeys), () => hideSection("map-section"));
    run(() => renderCount(osm.hotels, groupKeys), () => hideCard("chart-count"));
    run(() => renderBrands(osm.hotels), () => hideCard("chart-brands"));
    run(() => renderTable(osm.hotels), () => hideSection("hotels"));
  } else {
    hideSection("map-section");
    hideSection("hotels");
    hideCard("chart-count");
    hideCard("chart-brands");
  }

  if (views?.articles) {
    run(() => renderViews(views), () => hideCard("chart-views"));
    run(() => renderLangs(views), () => ["chart-langs", "chart-langmix"].forEach(hideCard));
  } else {
    ["chart-views", "chart-langs", "chart-langmix"].forEach(hideCard);
  }

  const hasNews = news?.groups && Object.values(news.groups).some((g) => g.total > 0);
  if (hasNews) {
    run(() => renderNewsVolume(news), () => hideCard("chart-news"));
    run(() => renderSov(news), () => hideCard("chart-sov"));
    run(() => renderNewsList(news), () => hideCard("news-list"));
  } else {
    ["chart-news", "chart-sov", "news-list"].forEach(hideCard);
  }
  run(() => renderToneOrPublishers(gdelt, hasNews ? news : null), () => hideCard("chart-tone"));

  if (stocks?.tickers) {
    run(() => renderStocks(stocks.tickers), () => hideCard("chart-stocks"));
    run(() => renderChange(stocks.tickers), () => hideCard("chart-change"));
  } else {
    hideCard("chart-stocks");
    hideCard("chart-change");
  }

  run(() => renderFin(fin, "revenue", "chart-fin-rev"), () => hideCard("chart-fin-rev"));
  run(() => renderFin(fin, "net_income", "chart-fin-ni"), () => hideCard("chart-fin-ni"));
  run(() => renderFinNote(fin));
  run(() => renderSec(sec), () => hideCard("chart-sec-rev"));

  if (esg?.series && Object.keys(esg.series).length) {
    run(() => renderEsg(esg), () => hideSection("esg"));
  } else {
    hideSection("esg");
  }
}

/* ---------------------- 各區塊 ---------------------- */

function renderStatus(meta) {
  const el = document.getElementById("status");
  if (!meta) {
    el.textContent = t("status.pending");
    return;
  }
  for (const [key, labelKey] of SOURCE_KEYS) {
    const m = meta[key];
    if (!m || m.disabled) continue;
    const label = t(labelKey);
    const span = document.createElement("span");
    span.className = "badge " + (m.ok ? "ok" : "bad");
    span.textContent = m.ok
      ? t("status.ok", { label, time: fmtTime(m.updated) })
      : m.updated
      ? t("status.failStale", { label, time: fmtTime(m.updated) })
      : t("status.fail", { label });
    if (!m.ok && m.last_error) span.title = m.last_error;
    el.appendChild(span);
  }
}

function renderKpis(osm, stocks, news) {
  const items = [];
  if (osm?.hotels?.length) {
    const n = osm.hotels.length;
    const inGroups = osm.hotels.filter((h) => h.group).length;
    items.push([t("kpi.hotels"), n.toLocaleString(), t("kpi.hotels.unit")]);
    items.push([
      t("kpi.groups"),
      inGroups.toLocaleString(),
      t("kpi.groups.unit", { pct: Math.round((inGroups / n) * 100) }),
    ]);
  }
  if (news?.groups) {
    const total = Object.values(news.groups).reduce((s, g) => s + (g.total || 0), 0);
    if (total) {
      items.push([
        t("kpi.news", { days: news.days }),
        total.toLocaleString(),
        t("kpi.news.unit"),
      ]);
    }
  }
  if (stocks?.tickers) {
    const list = Object.values(stocks.tickers);
    const up = list.filter((s) => s.change_1y_pct >= 0).length;
    items.push([t("kpi.up"), `${up} / ${list.length}`, t("kpi.up.unit")]);
  }
  if (!items.length) return hideSection("overview");

  const box = document.getElementById("kpis");
  for (const [label, value, unit] of items) {
    const div = document.createElement("div");
    div.className = "kpi";
    for (const [cls, text] of [["kpi-label", label], ["kpi-value", value], ["kpi-unit", unit]]) {
      const d = document.createElement("div");
      d.className = cls;
      d.textContent = text;
      div.appendChild(d);
    }
    box.appendChild(div);
  }
}

function renderMap(hotels, keys) {
  MAP = L.map("map", { scrollWheelZoom: false }).setView([22.165, 113.56], 13);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap contributors",
  }).addTo(MAP);

  const sorted = hotels.slice().sort((a, b) => (a.group ? 1 : 0) - (b.group ? 1 : 0));
  for (const h of sorted) {
    const g = gInfo(h.group);
    const alt = hotelAlt(h);
    L.circleMarker([h.lat, h.lon], {
      radius: h.group ? 8 : 4,
      color: "#fff",
      weight: h.group ? 1.5 : 0.5,
      fillColor: g.color,
      fillOpacity: h.group ? 0.95 : 0.7,
    })
      .bindPopup(
        `<div class="popup-group" style="border-color:${g.color}">${esc(g.name)}</div>` +
        `<strong>${esc(hotelName(h))}</strong>` +
        (alt ? `<br>${esc(alt)}` : "") +
        (h.brand ? `<br>${t("popup.brand")}：${esc(h.brand)}` : "") +
        (h.stars ? `<br>${t("popup.stars")}：${esc(h.stars)}` : ""))
      .addTo(MAP);
  }

  const legend = document.getElementById("map-legend");
  for (const k of keys) {
    const g = gInfo(k);
    const item = document.createElement("span");
    item.className = "legend-item";
    const dot = document.createElement("span");
    dot.className = "legend-dot";
    dot.style.background = g.color;
    item.append(dot, document.createTextNode(g.name));
    legend.appendChild(item);
  }
}

function barChart(id, labels, values, colors, valueFmt) {
  chart(id, {
    tooltip: valueFmt ? { valueFormatter: valueFmt } : {},
    grid: { left: 150, right: 50, top: 10, bottom: 30 },
    xAxis: { type: "value" },
    yAxis: { type: "category", data: labels, inverse: true },
    series: [{
      type: "bar",
      barMaxWidth: 22,
      data: values.map((v, i) => ({ value: v, itemStyle: { color: colors[i] } })),
      label: { show: true, position: "right", color: "#222", fontWeight: 600 },
    }],
  });
}

function renderCount(hotels, keys) {
  const counts = keys.map((k) => hotels.filter((h) => (h.group ?? null) === k).length);
  barChart("chart-count", keys.map((k) => gInfo(k).name), counts, keys.map((k) => gInfo(k).color));
}

function renderBrands(hotels) {
  const m = new Map();
  for (const h of hotels) if (h.brand) m.set(h.brand, (m.get(h.brand) || 0) + 1);
  const top = [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);
  if (!top.length) return hideCard("chart-brands");
  barChart("chart-brands", top.map((x) => x[0]), top.map((x) => x[1]), top.map(() => VIOLET));
}

function renderViews(pv) {
  const byGroup = {};
  for (const a of Object.values(pv.articles)) {
    const pts = a.views?.en;
    if (!pts) continue;
    const m = (byGroup[a.group] ??= new Map());
    for (const [d, v] of pts) m.set(d, (m.get(d) || 0) + v);
  }
  const series = Object.entries(byGroup).map(([g, m]) => ({
    name: gInfo(g).name, type: "line", showSymbol: false, smooth: true,
    lineStyle: { width: 2.5 }, color: gInfo(g).color,
    data: movingAvg(sortedPoints(m), 7),
  }));
  if (!series.length) return hideCard("chart-views");
  chart("chart-views", {
    tooltip: { trigger: "axis" },
    legend: lineLegend,
    grid: { left: 70, right: 30, top: 50, bottom: 40 },
    xAxis: { type: "time" },
    yAxis: { type: "value", name: t("axis.views"), nameTextStyle: { color: "#6d6d6d" } },
    series,
  });

  let note = t("views.note");
  if (pv.missing?.length) note += t("views.missing", { list: joinList(pv.missing) });
  document.getElementById("views-note").textContent = note;
}

function renderLangs(pv) {
  const langs = Object.entries(pv.langs || {});
  const articles = Object.values(pv.articles);

  let latest = "";
  for (const a of articles)
    for (const pts of Object.values(a.views || {}))
      for (const [d] of pts) if (d > latest) latest = d;
  if (!latest || !langs.length) {
    hideCard("chart-langs");
    hideCard("chart-langmix");
    return;
  }
  const cutDate = new Date(`${latest}T00:00:00Z`);
  cutDate.setUTCDate(cutDate.getUTCDate() - 29);
  const cut = cutDate.toISOString().slice(0, 10);

  const totals = {};
  for (const a of articles) {
    const tot = (totals[a.group] ??= {});
    for (const [lang, pts] of Object.entries(a.views || {}))
      for (const [d, v] of pts) if (d >= cut) tot[lang] = (tot[lang] || 0) + v;
  }
  const gKeys = Object.keys(totals);
  const base = {
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    legend: { top: 0, type: "scroll" },
    grid: { left: 130, right: 30, top: 40, bottom: 30 },
    yAxis: { type: "category", data: gKeys.map((k) => gInfo(k).name), inverse: true },
  };

  chart("chart-langs", {
    ...base,
    xAxis: { type: "value" },
    series: langs.map(([code, l]) => ({
      name: langName(code, l), type: "bar", stack: "v", color: l.color, barMaxWidth: 26,
      data: gKeys.map((g) => totals[g][code] || 0),
    })),
  });

  chart("chart-langmix", {
    ...base,
    tooltip: { ...base.tooltip, valueFormatter: (v) => `${v}%` },
    xAxis: { type: "value", max: 100, axisLabel: { formatter: "{value}%" } },
    series: langs.map(([code, l]) => ({
      name: langName(code, l), type: "bar", stack: "p", color: l.color, barMaxWidth: 26,
      data: gKeys.map((g) => {
        const sum = Object.values(totals[g]).reduce((s, x) => s + x, 0);
        return sum ? +(((totals[g][code] || 0) / sum) * 100).toFixed(1) : 0;
      }),
    })),
  });

  const coverage = joinList(
    langs.map(([code, l]) =>
      `${langName(code, l)} ${articles.filter((a) => a.titles?.[code]).length}/${articles.length}`));
  document.getElementById("langs-note").textContent =
    t("langs.note", { from: cut, to: latest, coverage });
}

function renderNewsVolume(news) {
  const entries = Object.entries(news.groups).filter(([, d]) => d.volume?.length);
  if (!entries.length) return hideCard("chart-news");
  chart("chart-news", {
    tooltip: { trigger: "axis" },
    legend: lineLegend,
    grid: { left: 60, right: 30, top: 50, bottom: 40 },
    xAxis: { type: "time" },
    yAxis: { type: "value", name: t("axis.news"), nameTextStyle: { color: "#6d6d6d" } },
    series: entries.map(([g, d]) => ({
      name: gInfo(g).name, type: "line", showSymbol: false, smooth: true,
      lineStyle: { width: 2.5 }, color: gInfo(g).color,
      data: movingAvg(d.volume, 7, 1),
    })),
  });

  let note = t("news.note", { from: news.since, to: news.until, days: news.days });
  if (news.days < 14) note += t("news.short");
  const failed = Object.keys(news.errors || {});
  if (failed.length) note += t("news.failed", { list: joinList(failed) });
  document.getElementById("news-note").textContent = note;
}

function renderSov(news) {
  const entries = Object.entries(news.groups).filter(([, d]) => d.total > 0);
  if (!entries.length) return hideCard("chart-sov");
  chart("chart-sov", {
    tooltip: { trigger: "item", formatter: t("tooltip.sov") },
    legend: { bottom: 0, type: "scroll" },
    series: [{
      type: "pie",
      radius: ["45%", "70%"],
      center: ["50%", "45%"],
      itemStyle: { borderColor: "#fff", borderWidth: 2 },
      label: { formatter: "{d}%", fontWeight: 600 },
      data: entries.map(([g, d]) => ({
        name: gInfo(g).name, value: d.total, itemStyle: { color: gInfo(g).color },
      })),
    }],
  });
}

// 有 GDELT 語調就顯示語調；沒有就改為顯示主要報導媒體
function renderToneOrPublishers(gdelt, news) {
  const title = document.getElementById("tone-title");
  const note = document.getElementById("tone-note");

  const toneRows = Object.entries(gdelt?.groups || {})
    .filter(([, d]) => d.avg_tone != null)
    .sort((a, b) => b[1].avg_tone - a[1].avg_tone);

  if (toneRows.length) {
    title.textContent = t("tone.title");
    note.textContent = t("tone.note");
    chart("chart-tone", {
      tooltip: { formatter: (p) => t("tone.tip", { name: p.name, v: p.value }) },
      grid: { left: 150, right: 60, top: 10, bottom: 30 },
      xAxis: { type: "value" },
      yAxis: { type: "category", inverse: true, data: toneRows.map(([g]) => gInfo(g).name) },
      series: [{
        type: "bar",
        barMaxWidth: 22,
        data: toneRows.map(([, d]) => ({
          value: d.avg_tone,
          itemStyle: { color: d.avg_tone >= 0 ? VIOLET : RED },
        })),
        label: { show: true, position: "right", color: "#222", fontWeight: 600 },
      }],
    });
    return;
  }

  const pubs = new Map();
  for (const d of Object.values(news?.groups || {}))
    for (const [name, n] of d.publishers || []) pubs.set(name, (pubs.get(name) || 0) + n);
  const top = [...pubs.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
  if (!top.length) return hideCard("chart-tone");

  title.textContent = t("pub.title");
  note.textContent = t("pub.note");
  barChart("chart-tone", top.map((x) => x[0]), top.map((x) => x[1]), top.map(() => VIOLET));
}

function renderNewsList(news) {
  const ul = document.getElementById("news-list");
  const items = Object.entries(news.groups)
    .flatMap(([g, d]) => (d.articles || []).map((a) => ({ ...a, group: g })))
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  const seen = new Set();
  const list = items
    .filter((a) => /^https?:\/\//i.test(a.url) && !seen.has(a.url) && seen.add(a.url))
    .slice(0, 24);
  if (!list.length) return hideCard("news-list");

  ul.replaceChildren(...list.map((a) => {
    const g = gInfo(a.group);
    const li = document.createElement("li");
    const tag = document.createElement("span");
    tag.className = "group-tag";
    tag.style.borderColor = g.color;
    tag.textContent = g.name;
    const link = document.createElement("a");
    link.href = a.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = a.title || a.url;
    const info = document.createElement("span");
    info.className = "news-meta";
    const langLabel = a.lang === "zh" ? t("lang.zh") : a.lang === "en" ? t("lang.en") : "";
    info.textContent = [a.source, langLabel, fmtTime(a.date)].filter(Boolean).join(" · ");
    li.append(tag, link, info);
    return li;
  }));
}

function renderStocks(tickers) {
  const series = Object.entries(tickers).map(([tk, s]) => {
    const base = s.data[0][1];
    return {
      name: `${gInfo(s.group).name} ${tk}`, type: "line", showSymbol: false,
      lineStyle: { width: 2.5 }, color: gInfo(s.group).color,
      data: s.data.map(([d, p]) => [d, +((p / base) * 100).toFixed(2)]),
    };
  });
  if (!series.length) return hideCard("chart-stocks");
  chart("chart-stocks", {
    tooltip: { trigger: "axis" },
    legend: lineLegend,
    grid: { left: 60, right: 30, top: 50, bottom: 40 },
    xAxis: { type: "time" },
    yAxis: { type: "value", scale: true },
    series,
  });
}

function renderChange(tickers) {
  const rows = Object.entries(tickers).sort((a, b) => b[1].change_1y_pct - a[1].change_1y_pct);
  if (!rows.length) return hideCard("chart-change");
  chart("chart-change", {
    tooltip: { formatter: (p) => `${p.name}<br>${p.value}%` },
    grid: { left: 170, right: 60, top: 10, bottom: 30 },
    xAxis: { type: "value", axisLabel: { formatter: "{value}%" } },
    yAxis: {
      type: "category", inverse: true,
      data: rows.map(([tk, s]) => `${gInfo(s.group).name} ${tk}`),
    },
    series: [{
      type: "bar",
      barMaxWidth: 22,
      data: rows.map(([, s]) => ({
        value: s.change_1y_pct,
        itemStyle: { color: s.change_1y_pct >= 0 ? VIOLET : RED },
      })),
      label: { show: true, position: "right", formatter: "{c}%", color: "#222", fontWeight: 600 },
    }],
  });
}

function renderFin(fin, field, id) {
  const cos = Object.entries(fin?.companies || {}).filter(([, c]) => c[field]?.length);
  if (!cos.length) return hideCard(id);
  const years = [...new Set(cos.flatMap(([, c]) => c[field].map(([d]) => d.slice(0, 4))))].sort();
  chart(id, {
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" }, valueFormatter: finValue },
    legend: { type: "scroll", top: 0 },
    grid: { left: 60, right: 20, top: 50, bottom: 30 },
    xAxis: { type: "category", data: years },
    yAxis: { type: "value" },
    series: cos.map(([tk, c]) => {
      const m = new Map(c[field].map(([d, v]) => [d.slice(0, 4), toFin(v)]));
      return {
        name: `${gInfo(c.group).name} ${tk}`, type: "bar", barMaxWidth: 14,
        color: gInfo(c.group).color,
        data: years.map((y) => m.get(y) ?? null),
      };
    }),
  });
}

function renderFinNote(fin) {
  const cos = Object.entries(fin?.companies || {});
  if (!cos.length) return;
  const cur = joinList(cos.map(([, c]) => `${gInfo(c.group).name} ${c.currency}`));
  const stale = cos.filter(([, c]) => c.stale).map(([tk]) => tk);
  let text = t("fin.note", { unit: t("unit.fin"), cur });
  if (stale.length) text += t("fin.stale", { list: joinList(stale) });
  document.getElementById("fin-note").textContent = text;
}

function renderSec(sec) {
  const withQ = Object.entries(sec?.companies || {}).filter(([, c]) => c.revenue?.quarterly?.length);
  if (!withQ.length) return hideCard("chart-sec-rev");
  chart("chart-sec-rev", {
    tooltip: { trigger: "axis", valueFormatter: finValue },
    legend: lineLegend,
    grid: { left: 60, right: 30, top: 50, bottom: 40 },
    xAxis: { type: "time" },
    yAxis: { type: "value" },
    series: withQ.map(([tk, c]) => ({
      name: `${c.name}（${tk}）`, type: "line", symbolSize: 5,
      lineStyle: { width: 2.5 }, color: gInfo(c.group).color,
      data: c.revenue.quarterly.map(([e, v]) => [e, toFin(v)]),
    })),
  });
}

function renderTable(hotels) {
  const tbody = document.querySelector("#table tbody");
  const countEl = document.getElementById("table-count");
  const searchEl = document.getElementById("search");
  const collator = LANG === "en" ? "en" : "zh-Hant";

  const rows = hotels.slice().sort(
    (a, b) =>
      (a.group ? 0 : 1) - (b.group ? 0 : 1) ||
      String(hotelName(a)).localeCompare(String(hotelName(b)), collator));

  function draw(q) {
    const query = (q || "").trim().toLowerCase();
    const list = rows.filter((h) =>
      !query ||
      [h.name, h.name_en, h.brand, gInfo(h.group).name].join(" ").toLowerCase().includes(query));
    countEl.textContent = t("table.count", { n: list.length, total: rows.length });
    tbody.replaceChildren(...list.map((h) => {
      const tr = document.createElement("tr");
      const g = gInfo(h.group);
      const cells = [localName(h.name), h.name_en, g.name, h.stars, h.brand];
      for (const [i, v] of cells.entries()) {
        const td = document.createElement("td");
        if (i === 2) {
          const tag = document.createElement("span");
          tag.className = "group-tag";
          tag.style.borderColor = g.color;
          tag.textContent = v;
          td.appendChild(tag);
        } else {
          td.textContent = v ?? "";
        }
        tr.appendChild(td);
      }
      const td = document.createElement("td");
      const a = document.createElement("a");
      a.href = `https://www.openstreetmap.org/${h.osm}`;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = t("table.view");
      td.appendChild(a);
      tr.appendChild(td);
      return tr;
    }));
  }

  drawTable = draw;
  draw(searchEl.value);
}

/* ---------------------- ESG ---------------------- */

const PILLAR_ORDER = ["E", "S", "G"];
const ESG_BASES = ["group", "gaming"];

const esgNum = (v) =>
  v == null ? "—" : v.toLocaleString(LANG === "zh" ? "zh-HK" : "en-GB", {
    maximumFractionDigits: Math.abs(v) < 100 ? 2 : 0,
  });

// 指標與分項成員同時有中英文；主題只有英文鍵加中文翻譯
const esgLabel = (o, fallback) =>
  (LANG === "en" ? o?.en || o?.zh : o?.zh || o?.en) || fallback || "";

const topicLabel = (esg, topic) =>
  LANG === "en" ? topic : esg.topics?.[topic]?.zh || topic;

// 選項消失時（例如換了指標）退回第一個可用值
const pick = (list, want) => (list.includes(want) ? want : list[0]);

function esgOption(o) {
  const el = document.createElement("option");
  el.value = o.value;
  el.textContent = o.label;
  return el;
}

function esgSelect(parent, labelText, options, value, onChange) {
  const wrap = document.createElement("label");
  wrap.className = "control";
  const span = document.createElement("span");
  span.textContent = labelText;
  const sel = document.createElement("select");
  for (const o of options) {
    if (o.children) {
      const g = document.createElement("optgroup");
      g.label = o.label;
      o.children.forEach((c) => g.appendChild(esgOption(c)));
      sel.appendChild(g);
    } else {
      sel.appendChild(esgOption(o));
    }
  }
  sel.value = value;
  sel.addEventListener("change", () => onChange(sel.value));
  wrap.append(span, sel);
  parent.appendChild(wrap);
  return sel;
}

function esgChips(parent, items, value, onChange) {
  const box = document.createElement("div");
  box.className = "chips";
  const buttons = items.map((it) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = it.label;
    b.setAttribute("aria-pressed", String(it.value === value));
    b.addEventListener("click", () => {
      buttons.forEach((x, i) => x.setAttribute("aria-pressed", String(items[i].value === it.value)));
      onChange(it.value);
    });
    box.appendChild(b);
    return b;
  });
  parent.appendChild(box);
}

function renderEsg(esg) {
  const st = esg.stats || {};
  const years = esg.years || [];
  document.getElementById("esg-stats").textContent = t("esg.stats", {
    metrics: (st.metrics ?? 0).toLocaleString(),
    rows: (st.rows ?? 0).toLocaleString(),
    from: years[0] ?? "",
    to: years[years.length - 1] ?? "",
    time: fmtTime(esg.updated),
  });

  run(() => renderEsgCoverage(esg), () => hideCard("chart-esg-coverage"));
  run(() => renderEsgMetric(esg), () => hideCard("chart-esg-metric"));
  run(() => renderEsgBreakdown(esg), () => hideCard("chart-esg-breakdown"));
  run(() => renderEsgTargets(esg), () => hideCard("esg-targets"));
}

function renderEsgCoverage(esg) {
  const years = (esg.years || []).filter((y) =>
    Object.values(esg.coverage || {}).some((c) => c[y]));
  const groups = Object.keys(esg.coverage || {});
  if (!years.length || !groups.length) return hideCard("chart-esg-coverage");

  const c = chart("chart-esg-coverage", {});
  if (!c) return;

  const draw = () => {
    const field = ESG_SEL.pillar;
    const data = [];
    let max = 0;
    groups.forEach((g, gi) => {
      years.forEach((y, yi) => {
        const n = esg.coverage[g]?.[y]?.[field] ?? 0;
        max = Math.max(max, n);
        data.push([yi, gi, n]);
      });
    });
    c.setOption({
      tooltip: {
        formatter: (p) =>
          `${gInfo(groups[p.value[1]]).name} ${years[p.value[0]]}<br>${p.value[2]}`,
      },
      grid: { left: 150, right: 30, top: 10, bottom: 70 },
      xAxis: { type: "category", data: years, splitArea: { show: true } },
      yAxis: {
        type: "category", inverse: true,
        data: groups.map((g) => gInfo(g).name), splitArea: { show: true },
      },
      visualMap: {
        min: 0, max: max || 1, calculable: false, orient: "horizontal",
        left: "center", bottom: 0, itemWidth: 18, itemHeight: 140,
        inRange: { color: ["#f7f3fa", "#d2bfe3", "#9a62c4", VIOLET, VIOLET_DARK] },
        textStyle: { color: "#6d6d6d" },
      },
      series: [{
        type: "heatmap",
        data,
        label: { show: true, formatter: (p) => (p.value[2] ? p.value[2] : ""), fontWeight: 600 },
        itemStyle: { borderColor: "#fff", borderWidth: 2 },
        emphasis: { itemStyle: { borderColor: VIOLET_DARK, borderWidth: 2 } },
      }],
    }, true);
  };

  esgChips(
    document.getElementById("esg-cov-controls"),
    [["total", "esg.pillar.all"], ["E", "esg.pillar.E"], ["S", "esg.pillar.S"], ["G", "esg.pillar.G"]]
      .map(([value, key]) => ({ value, label: t(key) })),
    ESG_SEL.pillar,
    (v) => {
      ESG_SEL.pillar = v;
      draw();
    });
  draw();
}

function esgMetricOptions(esg, ids) {
  const byTopic = new Map();
  for (const id of ids) {
    const m = esg.metrics[id];
    if (!m) continue;
    const key = `${m.pillar}|${m.topic}`;
    if (!byTopic.has(key)) byTopic.set(key, []);
    byTopic.get(key).push([id, m]);
  }
  const out = [];
  for (const p of PILLAR_ORDER) {
    const keys = [...byTopic.keys()]
      .filter((k) => k.startsWith(`${p}|`))
      .sort((a, b) => a.localeCompare(b));
    for (const key of keys) {
      const topic = key.slice(2);
      out.push({
        label: `${t(`esg.pillar.${p}`)} · ${topicLabel(esg, topic)}`,
        children: byTopic.get(key)
          .map(([id, m]) => ({ value: id, label: esgLabel(m, id) }))
          .sort((a, b) => a.label.localeCompare(b.label)),
      });
    }
  }
  return out;
}

function renderEsgMetric(esg) {
  const ids = Object.keys(esg.series).filter((id) =>
    ESG_BASES.some((b) => Object.keys(esg.series[id][b] || {}).length));
  if (!ids.length) return hideCard("chart-esg-metric");

  ESG_SEL.metric = pick(ids, ESG_SEL.metric || esg.default_metric);
  const box = document.getElementById("esg-controls");
  const c = chart("chart-esg-metric", {});
  if (!c) return;

  const metricSel = esgSelect(box, t("esg.metric"), esgMetricOptions(esg, ids),
    ESG_SEL.metric, (v) => { ESG_SEL.metric = v; draw(); });
  const basisSel = esgSelect(box, t("esg.basis"),
    ESG_BASES.map((b) => ({ value: b, label: t(`esg.basis.${b}`) })),
    ESG_SEL.basis, (v) => { ESG_SEL.basis = v; draw(); });

  function draw() {
    const id = ESG_SEL.metric;
    const m = esg.metrics[id] || {};
    const available = ESG_BASES.filter((b) => Object.keys(esg.series[id][b] || {}).length);
    ESG_SEL.basis = pick(available, ESG_SEL.basis);
    metricSel.value = id;
    basisSel.value = ESG_SEL.basis;

    const byGroup = esg.series[id][ESG_SEL.basis] || {};
    const groups = Object.keys(byGroup);
    const years = [...new Set(groups.flatMap((g) => byGroup[g].map((p) => p.y)))].sort();
    const note = document.getElementById("esg-metric-note");
    const tbody = document.querySelector("#esg-detail tbody");

    if (!groups.length || !years.length) {
      c.clear();
      note.textContent = t("esg.none");
      tbody.replaceChildren();
      return;
    }

    let anyCarried = false;
    const series = groups.map((g) => {
      const byYear = new Map(byGroup[g].map((p) => [p.y, p]));
      return {
        name: gInfo(g).name, type: "bar", barMaxWidth: 18, color: gInfo(g).color,
        data: years.map((y) => {
          const p = byYear.get(y);
          if (!p) return null;
          if (p.c) anyCarried = true;
          return {
            value: p.v,
            itemStyle: p.c
              ? { color: gInfo(g).color, opacity: 0.4, borderColor: gInfo(g).color,
                  borderWidth: 1, borderType: "dashed" }
              : undefined,
          };
        }),
      };
    });

    c.setOption({
      tooltip: {
        trigger: "axis", axisPointer: { type: "shadow" },
        valueFormatter: (v) => `${esgNum(v)} ${m.unit || ""}`.trim(),
      },
      legend: { type: "scroll", top: 0 },
      grid: { left: 80, right: 30, top: 50, bottom: 30 },
      xAxis: { type: "category", data: years },
      yAxis: { type: "value" },
      series,
    }, true);

    // 把所選指標的口徑、方法與資料基礎如實寫出來
    const metas = groups.flatMap((g) => byGroup[g].map((p) => esg.meta[p.m] || {}));
    const uniq = (key) => [...new Set(metas.map((x) => x[key]).filter(Boolean))];
    let text = t("esg.unit", { unit: m.unit || "—" });
    const bounds = uniq("boundary");
    if (bounds.length) text += t("esg.boundary", { list: joinList(bounds) });
    const scope2 = uniq("scope2");
    if (scope2.length) text += t("esg.scope2", { list: joinList(scope2) });
    if (anyCarried) text += ` ${t("esg.carried")}`;
    note.textContent = text;

    const rows = [];
    for (const g of groups) for (const p of byGroup[g]) rows.push([g, p]);
    rows.sort((a, b) => b[1].y - a[1].y || a[0].localeCompare(b[0]));

    tbody.replaceChildren(...rows.map(([g, p]) => {
      const md = esg.meta[p.m] || {};
      const tr = document.createElement("tr");
      if (p.c) tr.className = "carried";

      const tdCo = document.createElement("td");
      const tag = document.createElement("span");
      tag.className = "group-tag";
      tag.style.borderColor = gInfo(g).color;
      tag.textContent = gInfo(g).name;
      tdCo.appendChild(tag);
      tr.appendChild(tdCo);

      for (const v of [String(p.y), `${esgNum(p.v)} ${md.unit || m.unit || ""}`.trim(),
                       md.entity || "", md.basis || ""]) {
        const td = document.createElement("td");
        td.textContent = v;
        tr.appendChild(td);
      }

      const tdSrc = document.createElement("td");
      if (md.url) {
        const a = document.createElement("a");
        a.href = md.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = md.src || t("esg.view");
        if (md.note) a.title = md.note;
        tdSrc.appendChild(a);
      } else {
        tdSrc.textContent = md.src || "";
      }
      tr.appendChild(tdSrc);
      return tr;
    }));
  }

  draw();
}

function renderEsgBreakdown(esg) {
  const ids = Object.keys(esg.breakdowns || {}).filter((id) =>
    Object.keys(esg.breakdowns[id]).length);
  const note = document.getElementById("esg-bd-note");
  if (!ids.length) {
    note.textContent = t("esg.breakdown.none");
    return hideCard("chart-esg-breakdown");
  }

  const box = document.getElementById("esg-bd-controls");
  const c = chart("chart-esg-breakdown", {});
  if (!c) return;
  const sel = ESG_SEL.bd;
  sel.metric = pick(ids, sel.metric);

  function rebuild() {
    box.replaceChildren();
    const id = sel.metric;
    const companies = Object.keys(esg.breakdowns[id]);
    sel.company = pick(companies, sel.company);
    const yearList = Object.keys(esg.breakdowns[id][sel.company]).sort();
    sel.year = pick(yearList, sel.year);
    const dims = Object.keys(esg.breakdowns[id][sel.company][sel.year]);
    sel.dim = pick(dims, sel.dim);

    esgSelect(box, t("esg.metric"), esgMetricOptions(esg, ids), id,
      (v) => { sel.metric = v; rebuild(); });
    esgSelect(box, t("esg.breakdown.company"),
      companies.map((g) => ({ value: g, label: gInfo(g).name })), sel.company,
      (v) => { sel.company = v; rebuild(); });
    esgSelect(box, t("esg.breakdown.year"),
      yearList.map((y) => ({ value: y, label: y })), sel.year,
      (v) => { sel.year = v; rebuild(); });
    if (dims.length > 1) {
      esgSelect(box, t("esg.breakdown.dim"),
        dims.map((d) => ({ value: d, label: d })), sel.dim,
        (v) => { sel.dim = v; rebuild(); });
    }
    draw();
  }

  function draw() {
    const members = esg.breakdowns[sel.metric][sel.company][sel.year][sel.dim] || {};
    const rows = Object.entries(members)
      .map(([key, d]) => [esgLabel(d, key), d.v])
      .sort((a, b) => b[1] - a[1]);
    const m = esg.metrics[sel.metric] || {};
    const first = Object.values(members)[0];
    const unit = esg.meta[first?.m]?.unit || m.unit || "";

    c.setOption({
      tooltip: { valueFormatter: (v) => `${esgNum(v)} ${unit}`.trim() },
      grid: { left: 150, right: 60, top: 10, bottom: 30 },
      xAxis: { type: "value" },
      yAxis: { type: "category", inverse: true, data: rows.map((r) => r[0]) },
      series: [{
        type: "bar", barMaxWidth: 22,
        data: rows.map((r) => r[1]),
        itemStyle: { color: gInfo(sel.company).color },
        label: { show: true, position: "right", formatter: (p) => esgNum(p.value),
                 color: "#222", fontWeight: 600 },
      }],
    }, true);

    note.textContent =
      `${esgLabel(m, sel.metric)} · ${gInfo(sel.company).name} · ${sel.year} · ` +
      `${t("esg.unit", { unit: unit || "—" })}${t("esg.breakdown.note")}`;
  }

  rebuild();
}

function renderEsgTargets(esg) {
  const tbody = document.querySelector("#esg-targets tbody");
  const note = document.getElementById("esg-targets-note");
  const list = esg.targets || [];
  const targets = list.filter((x) => x.kind === "target");
  if (!targets.length) {
    note.textContent = t("esg.targets.none");
    return hideCard("esg-targets");
  }

  const baselines = new Map();
  for (const b of list.filter((x) => x.kind === "baseline")) {
    const key = `${b.group}|${b.metric}`;
    const cur = baselines.get(key);
    if (!cur || b.year < cur.year) baselines.set(key, b);   // 取最早的基準年
  }

  const latestActual = (group, metric) => {
    const byBasis = esg.series[metric] || {};
    const pts = byBasis.group?.[group] || byBasis.gaming?.[group] || [];
    return pts.length ? pts[pts.length - 1] : null;
  };

  const rows = targets
    .map((tg) => {
      const base = baselines.get(`${tg.group}|${tg.metric}`) || null;
      const last = latestActual(tg.group, tg.metric);
      let pct = null;
      if (base && last && base.value !== tg.value) {
        pct = Math.round(((last.v - base.value) / (tg.value - base.value)) * 100);
      }
      return { tg, base, last, pct };
    })
    .sort((a, b) =>
      gInfo(a.tg.group).name.localeCompare(gInfo(b.tg.group).name) ||
      a.tg.metric.localeCompare(b.tg.metric));

  tbody.replaceChildren(...rows.map(({ tg, base, last, pct }) => {
    const m = esg.metrics[tg.metric] || {};
    const unit = tg.unit || m.unit || "";
    const tr = document.createElement("tr");

    const tdCo = document.createElement("td");
    const tag = document.createElement("span");
    tag.className = "group-tag";
    tag.style.borderColor = gInfo(tg.group).color;
    tag.textContent = gInfo(tg.group).name;
    tdCo.appendChild(tag);
    tr.appendChild(tdCo);

    const cells = [
      esgLabel(m, tg.metric),
      base ? `${base.year} · ${esgNum(base.value)} ${unit}`.trim() : "—",
      `${tg.year} · ${esgNum(tg.value)} ${unit}`.trim(),
      last ? `${last.y} · ${esgNum(last.v)} ${unit}`.trim() : "—",
      pct == null ? "—" : `${pct}%`,
    ];
    for (const v of cells) {
      const td = document.createElement("td");
      td.textContent = v;
      tr.appendChild(td);
    }
    return tr;
  }));

  note.textContent = t("esg.targets.note");
}
