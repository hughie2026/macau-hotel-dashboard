/* ===========================================================
   澳門酒店業品牌分析面板 — 中英雙語
   =========================================================== */

const VIOLET = "#57068c";
const VIOLET_DARK = "#330662";
const VIOLET_LIGHT = "#b8a4d4";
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

const WIKI_LANG_ZH = {
  en: "英文", zh: "中文", "zh-yue": "粵文",
  ja: "日文", ko: "韓文", pt: "葡文",
};

// ESG 為內嵌數據，不列入狀態徽章
const SOURCE_KEYS = [
  ["osm", "src.osm"],
  ["pageviews", "src.pageviews"],
  ["news", "src.news"],
  ["stocks", "src.stocks"],
  ["financials", "src.financials"],
  ["gdelt", "src.gdelt"],
  ["sec", "src.sec"],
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
    "finance.ni.note": "單位：{unit}。負值表示虧損。來源：Yahoo Finance。",
    "finance.sec": "美國母公司季度收入",
    "finance.sec.note": "單位：{unit}。來源：SEC EDGAR 的 companyfacts 介面。",

    "esg.title": "ESG 披露",
    "esg.intro": "六大博企公開披露的環境、社會及管治量化數據，來自企業 ESG 報告、可持續發展報告及年度報告。本區塊按年更新，與頁面其他每 6 小時刷新的數據不同。",
    "esg.caveat": "跨公司比較前請留意：各集團披露邊界並不一致。銀河為博彩及娛樂業務口徑，不含建築材料分部；新濠為全球合併口徑，含澳門以外項目；澳博以澳門業務為主，部分歷史數據採重列值。範圍二排放亦有地點法與市場法之分，圖表採用各公司報告列示值。",
    "esg.stats": "{companies} 家上市博企 · {from} 至 {to} 報告年度 · 資料整理於 {time}",

    "esg.e.head": "環境（E）· 碳排放",
    "esg.e.fig": "圖 E1　六家博企碳排放量變化趨勢",
    "esg.e.fig.sub": "2021–2025 年｜範圍 1 及範圍 2 排放量合計（tCO₂e）",
    "esg.e.fig.note": "統計邊界與排放方法存在差異，跨企業比較宜結合報告口徑解讀。澳博 2021 年範圍一為異常高值，須核對邊界與方法。",
    "esg.e.tab": "表 E1　2025 年碳排放關鍵指標比較",
    "esg.e.tab.sub": "單位：tCO₂e",
    "esg.e.tab.note": "範圍 1+2 為合計值；破折號表示未取得可核實數據。範圍三各公司涵蓋的類別不同，不宜直接比較絕對值。",

    "esg.s.head": "社會（S）· 員工規模",
    "esg.s.fig": "圖 S1　2025 年員工規模比較",
    "esg.s.fig.sub": "按員工總數排序（人）",
    "esg.s.fig.note": "新濠採全球永久員工口徑；銀河採博彩及娛樂業務口徑，並非完全同質樣本。",
    "esg.s.tab": "表 S1　2025 年員工規模與女性員工披露情況",
    "esg.s.tab.sub": "單位：人；比例為 %",
    "esg.s.tab.note": "女性員工比例僅在可核實披露時列示。各公司對員工口徑（永久員工、全職／兼職、地區範圍）定義不同，使用時需留意。",

    "esg.g.head": "管治（G）· 董事會結構",
    "esg.g.fig": "圖 G1　董事獨立性與性別多元化比較",
    "esg.g.fig.sub": "2025 年度披露｜以董事會佔比計",
    "esg.g.fig.note": "此圖反映治理結構的兩項核心橫向比較指標，不等於公司治理質量的完整評價。",
    "esg.g.tab": "表 G1　董事會結構比較（2025 年度披露）",
    "esg.g.tab.sub": "單位：人；比例為 %",
    "esg.g.tab.note": "本表為上市公司層級的董事會結構，不等同澳門博彩承批公司的董事會，與環境、社會兩節的澳門營運口徑並不一致。比例由人數換算。金沙董事會總人數由已披露的獨立董事人數及其比例推算；新濠為 20-F 披露時點，非年末快照。各公司改選時間不同，並非同一日期。",
    "esg.g.indep": "獨立董事比例",
    "esg.g.fdir": "女性董事比例",

    "esg.th.company": "企業名稱",
    "esg.th.s1": "2025 範圍 1",
    "esg.th.s2": "2025 範圍 2",
    "esg.th.s12": "2025 範圍 1+2",
    "esg.th.s3": "2025 範圍 3",
    "esg.th.chg": "2025 較 2021 變化率",
    "esg.th.staff": "2025 員工總數",
    "esg.th.fstaff": "2025 女性員工",
    "esg.th.fstaffpct": "2025 女性員工比例",
    "esg.th.remark": "說明",
    "esg.th.board": "董事會總人數",
    "esg.th.indep": "獨立董事人數",
    "esg.th.indeppct": "獨立董事比例",
    "esg.th.fdir": "女性董事人數",
    "esg.th.fdirpct": "女性董事比例",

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
    "about.esg": "六大博企 ESG 報告、可持續發展報告及年報的量化披露，人工提取後整理。按年更新。各公司披露邊界與統計口徑不同，比較時以圖表標示的口徑為準。",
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
    "change.tip": "{name}<br>一年變化 {v}%",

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
    "nav.hotels": "Hotels",
    "nav.about": "About the data",

    "hero.title": "Macau Hotel Brand Analytics",
    "hero.lead": "Bringing together OpenStreetMap, Wikipedia pageviews in six languages, Chinese and English news coverage, share prices, listed-company financials and ESG disclosure to track the six integrated resort groups in Macau.",

    "overview.title": "Key figures",
    "map.title": "Hotel locations",
    "map.intro": "Large dots are hotels belonging to the six groups; small grey dots are other or independent hotels. Click a dot for details.",

    "groups.title": "Group comparison",
    "groups.count": "Hotels per group",
    "groups.count.note": "Source: OpenStreetMap. Group attribution is matched on name keywords; see scripts/config.py.",
    "groups.brands": "International hotel brands",
    "groups.brands.note": "Source: the OpenStreetMap brand tag, counting only hotels where it is filled in.",
    "groups.change": "One-year share price change",
    "source.yahoo": "Source: Yahoo Finance.",

    "attention.title": "Global attention",
    "attention.intro": "Wikipedia pageviews for each group's resorts. Readers of different language editions roughly correspond to different source markets. Wikipedia is not accessible from mainland China, so Chinese pageviews come mainly from Hong Kong, Macau, Taiwan and overseas Chinese readers.",
    "attention.views": "Daily pageviews, English Wikipedia (7-day average)",
    "attention.langs": "Pageviews by language, last 30 days",
    "attention.langmix": "Reader language mix by group",
    "attention.langmix.note": "Each language as a percentage of the group's total pageviews over the last 30 days.",

    "media.title": "Media coverage",
    "media.intro": "Every 6 hours, Chinese and English articles mentioning the groups' brands are collected from Google News and accumulated, kept for up to 90 days.",
    "media.volume": "Articles per day (7-day average)",
    "media.sov": "Share of voice",
    "media.sov.note": "Each group's share of articles over the period. An article mentioning several groups is counted for each.",
    "media.latest": "Latest coverage",

    "stocks.title": "Listed group share prices",
    "stocks.intro": "Indexed to 100 at the closing price one year ago, so stocks in different currencies and price ranges can be compared.",
    "stocks.note": "Source: Yahoo Finance, adjusted for dividends and splits.",

    "finance.title": "Listed company financials",
    "finance.intro": "Annual income statements for the listed entities of the six concessionaires, converted to US dollars from the reporting currency. Hong Kong dollars are converted at US$1 = HK$7.8.",
    "finance.rev": "Annual revenue",
    "finance.ni": "Annual net income",
    "finance.ni.note": "Unit: {unit}. Negative values are losses. Source: Yahoo Finance.",
    "finance.sec": "US parent quarterly revenue",
    "finance.sec.note": "Unit: {unit}. Source: the SEC EDGAR companyfacts API.",

    "esg.title": "ESG disclosure",
    "esg.intro": "Environmental, social and governance figures disclosed by the six operators, taken from their ESG reports, sustainability reports and annual reports. This section is updated annually, unlike the rest of the page.",
    "esg.caveat": "Before comparing across companies: reporting boundaries differ. Galaxy's figures cover gaming and entertainment only, excluding its construction materials division. Melco reports on a global consolidated basis, including projects outside Macau. SJM is Macau-focused and some historical figures are restated. Scope 2 is reported on a location or market basis depending on the company; charts use the figures as published.",
    "esg.stats": "{companies} listed operators · reporting years {from}–{to} · compiled {time}",

    "esg.e.head": "Environmental · carbon emissions",
    "esg.e.fig": "Figure E1　Emissions trend, six operators",
    "esg.e.fig.sub": "2021–2025 · Scope 1 and 2 combined (tCO₂e)",
    "esg.e.fig.note": "Boundaries and emission factors differ between companies; read alongside each report's basis. SJM's 2021 Scope 1 is an outlier and its boundary and method need checking.",
    "esg.e.tab": "Table E1　Key emission figures, 2025",
    "esg.e.tab.sub": "Unit: tCO₂e",
    "esg.e.tab.note": "Scope 1+2 is a total. A dash means no verifiable figure was found. Scope 3 covers different categories at each company, so absolute values are not comparable.",

    "esg.s.head": "Social · workforce",
    "esg.s.fig": "Figure S1　Workforce size, 2025",
    "esg.s.fig.sub": "Ranked by headcount",
    "esg.s.fig.note": "Melco reports global permanent employees; Galaxy reports its gaming and entertainment segment. The sample is not fully comparable.",
    "esg.s.tab": "Table S1　Workforce and female headcount disclosure, 2025",
    "esg.s.tab.sub": "Unit: people; shares in %",
    "esg.s.tab.note": "Female share is shown only where a verifiable figure was disclosed. Definitions of headcount (permanent, full or part time, geography) differ between companies.",

    "esg.g.head": "Governance · board structure",
    "esg.g.fig": "Figure G1　Board independence and gender diversity",
    "esg.g.fig.sub": "2025 disclosure · share of board seats",
    "esg.g.fig.note": "These are two headline structural measures, not a full assessment of governance quality.",
    "esg.g.tab": "Table G1　Board structure, 2025 disclosure",
    "esg.g.tab.sub": "Unit: people; shares in %",
    "esg.g.tab.note": "Board composition at the listed-company level, which is not the board of the Macau concessionaire; the boundary differs from the Macau operating basis used in the environmental and social sections. Shares are derived from headcounts. Sands China's board size is inferred from its disclosed independent director count and share; Melco's figures are as at the date of its 20-F rather than year end. Election dates differ between companies.",
    "esg.g.indep": "Independent directors",
    "esg.g.fdir": "Female directors",

    "esg.th.company": "Company",
    "esg.th.s1": "Scope 1, 2025",
    "esg.th.s2": "Scope 2, 2025",
    "esg.th.s12": "Scope 1+2, 2025",
    "esg.th.s3": "Scope 3, 2025",
    "esg.th.chg": "Change, 2025 vs 2021",
    "esg.th.staff": "Employees, 2025",
    "esg.th.fstaff": "Female employees, 2025",
    "esg.th.fstaffpct": "Female share, 2025",
    "esg.th.remark": "Note",
    "esg.th.board": "Board size",
    "esg.th.indep": "Independent directors",
    "esg.th.indeppct": "Independent share",
    "esg.th.fdir": "Female directors",
    "esg.th.fdirpct": "Female share",

    "hotels.title": "Hotel directory",
    "hotels.search": "Search",
    "hotels.search.ph": "Hotel name, group or brand",
    "th.name": "Name",
    "th.name_en": "English name",
    "th.group": "Group",
    "th.stars": "Stars",
    "th.brand": "Brand",
    "th.osm": "OSM",
    "table.view": "View →",
    "table.count": "Showing {n} of {total} hotels",

    "about.title": "About the data",
    "about.osm": "Every place in Macau tagged as a hotel, with name, coordinates, star rating and brand. Licence: ODbL.",
    "about.pageviews": "Daily pageviews for each integrated resort on the English, Chinese, Cantonese, Japanese, Korean and Portuguese Wikipedias. Excludes mainland China.",
    "about.news": "Chinese and English news articles. Each run fetches the last 7 days and accumulates them. Each query returns at most 100 articles per run, so coverage of the busiest groups may be understated.",
    "about.yahoo": "Daily closing prices and annual income statements for the listed entities of the six concessionaires. An unofficial API, for research reference only.",
    "about.esg.title": "ESG disclosure",
    "about.esg": "Quantitative disclosures from the six operators' ESG reports, sustainability reports and annual reports, extracted manually. Updated annually. Reporting boundaries and definitions differ between companies; the basis shown on each chart applies.",
    "about.gdelt.title": "GDELT (optional)",
    "about.gdelt": "News tone scores, machine-generated and best read as a trend. If the fetch fails, the chart shows top publishers instead.",
    "about.sec.title": "SEC EDGAR (optional)",
    "about.sec": "Quarterly revenue for US-listed parent companies. Only fetched when SEC_CONTACT is set in the repository secrets.",

    "footer.credits": "Map and hotel data © OpenStreetMap contributors (ODbL); Wikimedia Pageviews; Google News; Yahoo Finance; The GDELT Project; SEC EDGAR; corporate ESG reports. Headlines link to the original publishers.",
    "footer.disclaimer": "An independent research project, not affiliated with any hotel group. For research reference only; not investment advice.",

    "src.osm": "OpenStreetMap",
    "src.pageviews": "Pageviews",
    "src.news": "News",
    "src.stocks": "Shares",
    "src.financials": "Financials",
    "src.gdelt": "GDELT tone",
    "src.sec": "SEC filings",
    "status.pending": "Data is being prepared and will appear after the first update completes.",
    "status.ok": "{label} · updated {time}",
    "status.fail": "{label} · last fetch failed",
    "status.failStale": "{label} · last fetch failed, showing data from {time}",

    "kpi.hotels": "Hotels in OpenStreetMap",
    "kpi.hotels.unit": "hotels",
    "kpi.groups": "Belonging to the six groups",
    "kpi.groups.unit": "hotels, {pct}% of the total",
    "kpi.news": "Articles collected in {days} days",
    "kpi.news.unit": "articles, Chinese and English",
    "kpi.up": "Listed groups up over one year",
    "kpi.up.unit": "groups",

    "axis.views": "Daily pageviews",
    "axis.news": "Articles / day",
    "tooltip.sov": "{b}<br>{c} articles ({d}%)",
    "tone.title": "Average news tone",
    "tone.note": "Source: GDELT, averaged over daily tone for the past three months. 0 is neutral, positive is more favourable, negative less. Machine-scored, best read as a trend.",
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
    "change.tip": "{name}<br>One-year change {v}%",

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

const locale = () => (LANG === "zh" ? "zh-HK" : "en-GB");

const fmtTime = (iso) =>
  iso
    ? new Date(iso).toLocaleString(locale(), { timeZone: "Asia/Macau", hour12: false })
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
  color: [VIOLET, "#8900e1", VIOLET_DARK, VIOLET_LIGHT, "#6d6d6d"],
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
  LANG === "en"
    ? l?.name_en || WIKI_LANG_EN[code] || l?.name || code
    : l?.name || WIKI_LANG_ZH[code] || code;

const localName = (n) => (n === "(未命名)" ? t("unnamed") : n || "");
const hotelName = (h) => (LANG === "en" ? h.name_en || localName(h.name) : h.name);

function hotelAlt(h) {
  const other = LANG === "en" ? localName(h.name) : h.name_en;
  return other && other !== hotelName(h) ? other : "";
}

/* ---------------------- 啟動 ---------------------- */

(async function init() {
  const names = ["meta", "osm_hotels", "pageviews", "stocks", "financials", "news", "gdelt", "sec"];
  const [meta, osm, views, stocks, fin, news, gdelt, sec] = await Promise.all(names.map(load));
  DATA = { meta, osm, views, stocks, fin, news, gdelt, sec };

  document.getElementById("search")
    ?.addEventListener("input", (e) => drawTable(e.target.value));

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
  document.title = t("page.title");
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

  ["status", "kpis", "map-legend", "news-list"].forEach((id) => {
    document.getElementById(id)?.replaceChildren();
  });
  ["#table tbody", "#esg-e-table tbody", "#esg-s-table tbody", "#esg-g-table tbody"]
    .forEach((sel) => document.querySelector(sel)?.replaceChildren());
  ["views-note", "langs-note", "news-note", "tone-note", "fin-note", "table-count", "esg-stats"]
    .forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    });
}

function render() {
  applyStaticText();
  teardown();

  const { meta, osm, views, stocks, fin, news, gdelt, sec } = DATA;

  // 固定單位說明
  const niNote = document.getElementById("fin-ni-note");
  if (niNote) niNote.textContent = t("finance.ni.note", { unit: t("unit.fin") });
  const secNote = document.getElementById("sec-note");
  if (secNote) secNote.textContent = t("finance.sec.note", { unit: t("unit.fin") });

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
    run(() => renderLangs(views), () => hideCard("chart-langs"));
    run(() => renderLangMix(views), () => hideCard("chart-langmix"));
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
  run(() => renderToneOrPublishers(gdelt, hasNews ? news : null),
      () => hideCard("chart-tone"));

  if (stocks?.tickers && Object.keys(stocks.tickers).length) {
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

  run(() => renderEsg(), () => hideSection("esg"));
}

/* ---------------------- 狀態與指標 ---------------------- */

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
    items.push([t("kpi.hotels"), n.toLocaleString(locale()), t("kpi.hotels.unit")]);
    items.push([
      t("kpi.groups"),
      inGroups.toLocaleString(locale()),
      t("kpi.groups.unit", { pct: Math.round((inGroups / n) * 100) }),
    ]);
  }

  if (news?.groups) {
    const total = Object.values(news.groups).reduce((s, g) => s + (g.total || 0), 0);
    if (total) {
      items.push([
        t("kpi.news", { days: news.days }),
        total.toLocaleString(locale()),
        t("kpi.news.unit"),
      ]);
    }
  }

  if (stocks?.tickers) {
    const list = Object.values(stocks.tickers).filter((s) => s.change_1y_pct != null);
    if (list.length) {
      const up = list.filter((s) => s.change_1y_pct >= 0).length;
      items.push([t("kpi.up"), `${up} / ${list.length}`, t("kpi.up.unit")]);
    }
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

/* ---------------------- 地圖 ---------------------- */

function renderMap(hotels, keys) {
  MAP = L.map("map", { scrollWheelZoom: false }).setView([22.165, 113.56], 13);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap contributors",
  }).addTo(MAP);

  // 集團酒店畫在上層
  const sorted = hotels.slice().sort((a, b) => (a.group ? 1 : 0) - (b.group ? 1 : 0));
  for (const h of sorted) {
    if (h.lat == null || h.lon == null) continue;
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

/* ---------------------- 集團比較 ---------------------- */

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
  barChart("chart-count",
    keys.map((k) => gInfo(k).name), counts, keys.map((k) => gInfo(k).color));
}

function renderBrands(hotels) {
  const m = new Map();
  for (const h of hotels) if (h.brand) m.set(h.brand, (m.get(h.brand) || 0) + 1);
  const top = [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);
  if (!top.length) return hideCard("chart-brands");
  barChart("chart-brands", top.map((x) => x[0]), top.map((x) => x[1]), top.map(() => VIOLET));
}

function renderChange(tickers) {
  const rows = Object.entries(tickers)
    .filter(([, s]) => s.change_1y_pct != null)
    .sort((a, b) => b[1].change_1y_pct - a[1].change_1y_pct);
  if (!rows.length) return hideCard("chart-change");

  chart("chart-change", {
    tooltip: {
      trigger: "item",
      formatter: (p) => t("change.tip", { name: p.name, v: p.value.toFixed(1) }),
    },
    grid: { left: 170, right: 60, top: 10, bottom: 30 },
    xAxis: { type: "value", axisLabel: { formatter: "{value}%" } },
    yAxis: {
      type: "category", inverse: true,
      data: rows.map(([tk, s]) => `${gInfo(s.group).name} ${tk}`),
    },
    series: [{
      type: "bar",
      barMaxWidth: 22,
      data: rows.map(([tk, s]) => ({
        name: `${gInfo(s.group).name} ${tk}`,
        value: +s.change_1y_pct.toFixed(2),
        itemStyle: { color: s.change_1y_pct >= 0 ? gInfo(s.group).color : RED },
      })),
      label: {
        show: true, color: "#222", fontWeight: 600,
        position: (p) => (p.value >= 0 ? "right" : "left"),
        formatter: (p) => `${p.value > 0 ? "+" : ""}${p.value.toFixed(1)}%`,
      },
    }],
  });
}

/* ---------------------- 國際關注度 ---------------------- */

function renderViews(pv) {
  const byGroup = {};
  for (const a of Object.values(pv.articles)) {
    const pts = a.views?.en;
    if (!pts?.length) continue;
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
  const missing = pv.missing || [];
  if (missing.length) note += t("views.missing", { list: joinList(missing) });
  document.getElementById("views-note").textContent = note;
}

// 取各語言最近 30 日的瀏覽量合計，並統計有該語言條目的度假村數
function langTotals(pv) {
  const cutoff = (() => {
    let latest = "";
    for (const a of Object.values(pv.articles)) {
      for (const pts of Object.values(a.views || {})) {
        const last = pts.at(-1)?.[0];
        if (last && last > latest) latest = last;
      }
    }
    if (!latest) return "";
    const d = new Date(`${latest}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - 29);
    return d.toISOString().slice(0, 10);
  })();

  const totals = new Map();
  const coverage = new Map();
  const byGroupLang = {};

  for (const a of Object.values(pv.articles)) {
    for (const [code, pts] of Object.entries(a.views || {})) {
      if (!pts?.length) continue;
      const sum = pts
        .filter(([d]) => !cutoff || d >= cutoff)
        .reduce((s, [, v]) => s + v, 0);
      totals.set(code, (totals.get(code) || 0) + sum);
      coverage.set(code, (coverage.get(code) || 0) + 1);
      const g = (byGroupLang[a.group] ??= new Map());
      g.set(code, (g.get(code) || 0) + sum);
    }
  }
  return { totals, coverage, byGroupLang, from: cutoff, to: pv.until || "" };
}

function renderLangs(pv) {
  const { totals, coverage, from, to } = langTotals(pv);
  const rows = [...totals.entries()].filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  if (!rows.length) return hideCard("chart-langs");

  barChart("chart-langs",
    rows.map(([code]) => langName(code, pv.langs?.[code])),
    rows.map(([, v]) => v),
    rows.map((_, i) => (i === 0 ? VIOLET : VIOLET_LIGHT)),
    (v) => v.toLocaleString(locale()));

  const covText = joinList(
    rows.map(([code]) => `${langName(code, pv.langs?.[code])} ${coverage.get(code) || 0}`));
  document.getElementById("langs-note").textContent =
    t("langs.note", { from: from || "—", to: to || "—", coverage: covText });
}

function renderLangMix(pv) {
  const { totals, byGroupLang } = langTotals(pv);
  const codes = [...totals.entries()].filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1]).map(([c]) => c);
  const groups = Object.keys(byGroupLang)
    .filter((g) => [...byGroupLang[g].values()].some((v) => v > 0));
  if (!codes.length || !groups.length) return hideCard("chart-langmix");

  const palette = [VIOLET, "#8900e1", VIOLET_DARK, VIOLET_LIGHT, "#6d6d6d", "#cfc0e0"];

  chart("chart-langmix", {
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      valueFormatter: (v) => (v == null ? "—" : `${v.toFixed(1)}%`),
    },
    legend: { type: "scroll", top: 0 },
    grid: { left: 110, right: 30, top: 50, bottom: 30 },
    xAxis: { type: "value", max: 100, axisLabel: { formatter: "{value}%" } },
    yAxis: { type: "category", inverse: true, data: groups.map((g) => gInfo(g).name) },
    series: codes.map((code, i) => ({
      name: langName(code, pv.langs?.[code]),
      type: "bar",
      stack: "mix",
      barMaxWidth: 26,
      color: palette[i % palette.length],
      data: groups.map((g) => {
        const m = byGroupLang[g];
        const total = [...m.values()].reduce((s, v) => s + v, 0);
        return total ? +(((m.get(code) || 0) / total) * 100).toFixed(2) : 0;
      }),
    })),
  });
}

/* ---------------------- 媒體聲量 ---------------------- */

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
      tooltip: {
        trigger: "item",
        formatter: (p) => t("tone.tip", { name: p.name, v: p.value.toFixed(2) }),
      },
      grid: { left: 150, right: 60, top: 10, bottom: 30 },
      xAxis: { type: "value" },
      yAxis: { type: "category", inverse: true, data: toneRows.map(([g]) => gInfo(g).name) },
      series: [{
        type: "bar",
        barMaxWidth: 22,
        data: toneRows.map(([g, d]) => ({
          name: gInfo(g).name,
          value: +d.avg_tone.toFixed(2),
          itemStyle: { color: d.avg_tone >= 0 ? gInfo(g).color : RED },
        })),
        label: {
          show: true, color: "#222", fontWeight: 600,
          position: (p) => (p.value >= 0 ? "right" : "left"),
          formatter: (p) => p.value.toFixed(2),
        },
      }],
    });
    return;
  }

  if (!news?.groups) return hideCard("chart-tone");

  const m = new Map();
  for (const d of Object.values(news.groups)) {
    for (const a of d.articles || []) {
      if (a.source) m.set(a.source, (m.get(a.source) || 0) + 1);
    }
  }
  const top = [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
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

/* ---------------------- 股價與財務 ---------------------- */

function renderStocks(tickers) {
  const series = Object.entries(tickers)
    .filter(([, s]) => s.data?.length)
    .map(([tk, s]) => {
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

// financials.json 的 revenue / net_income 可能是 [[date, v]]，也可能是 { annual: [[date, v]] }
const finSeries = (c, field) => {
  const v = c?.[field];
  return Array.isArray(v) ? v : v?.annual || null;
};

function renderFin(fin, field, id) {
  const cos = Object.entries(fin?.companies || {})
    .filter(([, c]) => finSeries(c, field)?.length);
  if (!cos.length) return hideCard(id);

  const years = [...new Set(
    cos.flatMap(([, c]) => finSeries(c, field).map(([d]) => String(d).slice(0, 4))))].sort();

  chart(id, {
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" }, valueFormatter: finValue },
    legend: { type: "scroll", top: 0 },
    grid: { left: 70, right: 30, top: 50, bottom: 30 },
    xAxis: { type: "category", data: years },
    yAxis: { type: "value" },
    series: cos.map(([tk, c]) => {
      const byYear = new Map(
        finSeries(c, field).map(([d, v]) => [String(d).slice(0, 4), toFin(v)]));
      return {
        name: `${gInfo(c.group).name} ${tk}`,
        type: "bar",
        barMaxWidth: 18,
        color: gInfo(c.group).color,
        data: years.map((y) => byYear.get(y) ?? null),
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
  const withQ = Object.entries(sec?.companies || {})
    .filter(([, c]) => c.revenue?.quarterly?.length);
  if (!withQ.length) return hideCard("chart-sec-rev");

  chart("chart-sec-rev", {
    tooltip: { trigger: "axis", valueFormatter: finValue },
    legend: lineLegend,
    grid: { left: 60, right: 30, top: 50, bottom: 40 },
    xAxis: { type: "time" },
    yAxis: { type: "value" },
    series: withQ.map(([tk, c]) => ({
      name: `${c.name} (${tk})`, type: "line", symbolSize: 5,
      lineStyle: { width: 2.5 }, color: gInfo(c.group).color,
      data: c.revenue.quarterly.map(([e, v]) => [e, toFin(v)]),
    })),
  });
}

/* ---------------------- 酒店清單 ---------------------- */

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
      [h.name, h.name_en, h.brand, gInfo(h.group).name]
        .join(" ").toLowerCase().includes(query));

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
  draw(searchEl?.value || "");
}

/* ===========================================================
   ESG 披露
   數據按年更新，直接內嵌，不經 data/esg.json
   E / S 來源：macau_esg_panel_2021_2025.xlsx
   G 來源：gov.latest.csv（各公司 2025 年報、ESG 報告、20-F）
   =========================================================== */

const ESG_DATA = {
  compiled: "2026-12-09T00:00:00Z",
  years: [2021, 2022, 2023, 2024, 2025],

  // 顯示名以 ESG 報告的披露主體為準，可能與股價、財務區塊的主體不同
  companies: {
    sands:  { zh: "金沙中國",   en: "Sands China" },
    galaxy: { zh: "銀河娛樂",   en: "Galaxy Entertainment" },
    wynn:   { zh: "永利澳門",   en: "Wynn Macau" },
    mgm:    { zh: "美高梅中國", en: "MGM China" },
    sjm:    { zh: "澳博控股",   en: "SJM Holdings" },
    melco:  { zh: "新濠博亞",   en: "Melco Resorts" },
  },

  env: {
    unit: "tCO₂e",
    // 範圍 1+2 合計，依序對應 years
    trend: {
      sands:  [541785, 380194, 465705, 381832, 401330],
      galaxy: [267543, 189042, 234840.55, 256959.99, 265759.46],
      wynn:   [204464, 147817, 160758, 160327, 163234],
      mgm:    [157986, 111640, 125573, 131387, 136620],
      sjm:    [391468.45, 180674.87, 190416.37, 188022.46, 184602.03],
      melco:  [226953, 227505, 272557, 293317, 301393],
    },
    // 2025 年。chg 為 2025 對 2021 的變化率（%），由面板的 2021=100 指數換算
    latest: {
      sands:  { s1: 132689,   s2: 268641,    s12: 401330,    s3: 1000178,  chg: -25.92 },
      galaxy: { s1: 18531.18, s2: 247228.28, s12: 265759.46, s3: null,     chg: -0.67 },
      wynn:   { s1: 12284,    s2: 150950,    s12: 163234,    s3: null,     chg: -20.16 },
      mgm:    { s1: 12327,    s2: 124293,    s12: 136620,    s3: null,     chg: -13.52 },
      sjm:    { s1: 9902.67,  s2: 174699.36, s12: 184602.03, s3: 93517.46, chg: -52.84 },
      melco:  { s1: 31038,    s2: 270355,    s12: 301393,    s3: 519755,   chg: 32.80 },
    },
  },

  social: {
    latest: {
      sands:  { total: 28098, female: 14303,
                remark: { zh: "披露女性員工數", en: "Female headcount disclosed" } },
      galaxy: { total: 20422, female: null,
                remark: { zh: "博彩及娛樂業務員工；未取得可核實女性員工數",
                          en: "Gaming and entertainment segment; no verifiable female figure" } },
      wynn:   { total: 11620, female: 5791,
                remark: { zh: "年初與年末員工人數平均值",
                          en: "Average of year-start and year-end headcount" } },
      mgm:    { total: 13793, female: null,
                remark: { zh: "永久全職及兼職員工；未取得可核實女性員工數",
                          en: "Permanent full and part time; no verifiable female figure" } },
      sjm:    { total: 19312, female: null,
                remark: { zh: "未取得可核實女性員工數",
                          en: "No verifiable female figure found" } },
      melco:  { total: 22972, female: null,
                remark: { zh: "全球永久員工；未取得可核實女性員工數",
                          en: "Global permanent employees; no verifiable female figure" } },
    },
  },

  // 上市公司層級董事會，不等同澳門博彩承批公司董事會。比例由人數換算。
  // 金沙：ESG 報告 2025 第 92 頁披露 5 名獨立董事、佔 50%，董事會總人數據此推算為 10。
  // 銀河：年報 2025 第 39 / 47 頁，4 名執行 + 1 名非執行 + 4 名 INED = 9 人。
  // 新濠：Form 20-F 2025 第 154–159 頁，為報告披露時點，非年末快照。
  gov: {
    latest: {
      sands:  { board: 10, indep: 5, female: null },
      galaxy: { board: 9,  indep: 4, female: 2 },
      wynn:   { board: 10, indep: 5, female: 4 },
      mgm:    { board: 12, indep: 4, female: 4 },
      sjm:    { board: 9,  indep: 3, female: 4 },
      melco:  { board: 7,  indep: 4, female: 1 },
    },
  },
};

const ESG_ORDER = ["sands", "galaxy", "wynn", "mgm", "sjm", "melco"];

const esgNum = (v) =>
  v == null ? "—" : v.toLocaleString(locale(), { maximumFractionDigits: 2 });

const esgPct = (v) => (v == null ? "—" : `${v.toFixed(2)}%`);

const esgSigned = (v) =>
  v == null ? "—" : `${v < 0 ? "−" : v > 0 ? "+" : ""}${Math.abs(v).toFixed(2)}%`;

// 只填人數，比例一律由程式算，避免與人數不一致
const esgShare = (part, whole) =>
  part == null || !whole ? null : (part / whole) * 100;

const esgLabel = (o, fallback) =>
  (LANG === "en" ? o?.en || o?.zh : o?.zh || o?.en) || fallback || "";

const esgName = (key) => esgLabel(ESG_DATA.companies[key], gInfo(key).name);

const esgKeys = (pool) => ESG_ORDER.filter((k) => pool?.[k] != null);

// 某個支柱整組沒有數據時，連同標題一起收起來
function esgHideGroup(headId, ids) {
  ids.forEach(hideCard);
  hide(document.getElementById(headId));   // 標題缺少 id 時安全略過
}

function esgTable(tableId, keys, cols) {
  const tbody = document.querySelector(`#${tableId} tbody`);
  if (!tbody) return;
  tbody.replaceChildren(...keys.map((k) => {
    const tr = document.createElement("tr");
    const head = document.createElement("td");
    const tag = document.createElement("span");
    tag.className = "group-tag";
    tag.style.borderColor = gInfo(k).color;
    tag.textContent = esgName(k);
    head.appendChild(tag);
    tr.appendChild(head);
    for (const col of cols) {
      const td = document.createElement("td");
      td.textContent = col.get(k);
      if (!col.text) td.className = "num";
      tr.appendChild(td);
    }
    return tr;
  }));
}

function renderEsg() {
  const esg = ESG_DATA;
  const years = esg.years || [];

  const stats = document.getElementById("esg-stats");
  if (stats) {
    stats.textContent = t("esg.stats", {
      companies: Object.keys(esg.companies).length,
      from: years[0] ?? "",
      to: years.at(-1) ?? "",
      time: fmtTime(esg.compiled),
    });
  }

  run(() => renderEsgEnv(esg),
      () => esgHideGroup("esg-head-e", ["chart-esg-e-trend", "esg-e-table"]));
  run(() => renderEsgSocial(esg),
      () => esgHideGroup("esg-head-s", ["chart-esg-s", "esg-s-table"]));
  run(() => renderEsgGov(esg),
      () => esgHideGroup("esg-head-g", ["chart-esg-g", "esg-g-table"]));
}

function renderEsgEnv(esg) {
  const { years } = esg;
  const { trend, latest, unit } = esg.env;
  const tKeys = esgKeys(trend);
  const lKeys = esgKeys(latest);

  if (!tKeys.length && !lKeys.length) {
    return esgHideGroup("esg-head-e", ["chart-esg-e-trend", "esg-e-table"]);
  }

  if (tKeys.length) {
    chart("chart-esg-e-trend", {
      tooltip: {
        trigger: "axis",
        valueFormatter: (v) => (v == null ? "—" : `${esgNum(v)} ${unit}`),
      },
      legend: { type: "scroll", top: 0, data: tKeys.map(esgName) },
      grid: { left: 88, right: 28, top: 58, bottom: 32 },
      xAxis: { type: "category", data: years, boundaryGap: false },
      yAxis: { type: "value", axisLabel: { formatter: (v) => v.toLocaleString("en-GB") } },
      series: tKeys.map((k) => ({
        name: esgName(k),
        type: "line",
        symbolSize: 8,
        lineStyle: { width: 2.5 },
        color: gInfo(k).color,
        data: years.map((_, i) => trend[k][i] ?? null),
      })),
    });
  } else {
    hideCard("chart-esg-e-trend");
  }

  if (lKeys.length) {
    esgTable("esg-e-table", lKeys, [
      { get: (k) => esgNum(latest[k].s1) },
      { get: (k) => esgNum(latest[k].s2) },
      { get: (k) => esgNum(latest[k].s12) },
      { get: (k) => esgNum(latest[k].s3) },
      { get: (k) => esgSigned(latest[k].chg) },
    ]);
  } else {
    hideCard("esg-e-table");
  }
}

function renderEsgSocial(esg) {
  const { latest } = esg.social;
  const keys = esgKeys(latest);
  if (!keys.length) {
    return esgHideGroup("esg-head-s", ["chart-esg-s", "esg-s-table"]);
  }

  const ranked = keys
    .filter((k) => latest[k].total != null)
    .sort((a, b) => latest[b].total - latest[a].total);

  if (ranked.length) {
    chart("chart-esg-s", {
      tooltip: { trigger: "item", valueFormatter: esgNum },
      grid: { left: 110, right: 78, top: 16, bottom: 28 },
      xAxis: { type: "value", axisLabel: { formatter: (v) => v.toLocaleString("en-GB") } },
      yAxis: { type: "category", inverse: true, data: ranked.map(esgName) },
      series: [{
        type: "bar",
        barMaxWidth: 26,
        label: {
          show: true, position: "right", color: "#222", fontWeight: 600,
          formatter: (p) => esgNum(p.value),
        },
        data: ranked.map((k) => ({
          value: latest[k].total,
          itemStyle: { color: gInfo(k).color },
        })),
      }],
    });
  } else {
    hideCard("chart-esg-s");
  }

  esgTable("esg-s-table", keys, [
    { get: (k) => esgNum(latest[k].total) },
    { get: (k) => esgNum(latest[k].female) },
    { get: (k) => esgPct(esgShare(latest[k].female, latest[k].total)) },
    { text: true, get: (k) => esgLabel(latest[k].remark) },
  ]);
}

function renderEsgGov(esg) {
  const latest = esg.gov?.latest || {};
  const keys = esgKeys(latest);
  if (!keys.length) {
    return esgHideGroup("esg-head-g", ["chart-esg-g", "esg-g-table"]);
  }

  const indepPct = (k) => esgShare(latest[k].indep, latest[k].board);
  const femalePct = (k) => esgShare(latest[k].female, latest[k].board);

  // 只有一兩家有數據時，橫向比較圖意義不大，只出表格
  if (keys.length < 3) {
    hideCard("chart-esg-g");
  } else {
    const label = {
      show: true, position: "top", color: "#404040",
      formatter: (p) => (p.value == null ? "" : `${p.value.toFixed(1)}%`),
    };
    const maxPct = Math.max(
      ...keys.flatMap((k) => [indepPct(k) ?? 0, femalePct(k) ?? 0]));

    chart("chart-esg-g", {
      tooltip: { trigger: "axis", axisPointer: { type: "shadow" }, valueFormatter: esgPct },
      legend: { top: 0 },
      grid: { left: 60, right: 24, top: 56, bottom: 32 },
      xAxis: { type: "category", data: keys.map(esgName) },
      yAxis: {
        type: "value",
        max: Math.min(100, Math.ceil((maxPct + 10) / 10) * 10),
        axisLabel: { formatter: "{value}%" },
      },
      series: [
        {
          name: t("esg.g.indep"), type: "bar", barMaxWidth: 28,
          color: VIOLET, label,
          data: keys.map((k) => {
            const v = indepPct(k);
            return v == null ? null : +v.toFixed(2);
          }),
        },
        {
          name: t("esg.g.fdir"), type: "bar", barMaxWidth: 28,
          color: VIOLET_LIGHT, label,
          data: keys.map((k) => {
            const v = femalePct(k);
            return v == null ? null : +v.toFixed(2);
          }),
        },
      ],
    });
  }

  esgTable("esg-g-table", keys, [
    { get: (k) => esgNum(latest[k].board) },
    { get: (k) => esgNum(latest[k].indep) },
    { get: (k) => esgPct(indepPct(k)) },
    { get: (k) => esgNum(latest[k].female) },
    { get: (k) => esgPct(femalePct(k)) },
  ]);
}
