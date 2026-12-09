"""品牌/集團設定。酒店歸屬靠關鍵字比對名稱、品牌、營運商，可自行增刪。

name / name_en 分別是中文版和英文版介面顯示的名稱，兩者都會寫進 docs/data/meta.json。
"""

GROUPS = {
    "galaxy": {
        "name": "銀河娛樂",
        "name_en": "Galaxy Entertainment",
        "color": "#c99700",
        "keywords": [
            "galaxy", "銀河", "银河", "starworld", "星際", "星际",
            "banyan tree", "悅榕莊", "悦榕庄", "ritz-carlton", "麗思卡爾頓", "丽思卡尔顿",
            "jw marriott", "okura", "大倉", "大仓", "broadway", "百老匯", "百老汇",
            "andaz", "raffles", "萊佛士", "莱佛士",
        ],
    },
    "sands": {
        "name": "金沙中國",
        "name_en": "Sands China",
        "color": "#1f5aa6",
        "keywords": [
            "venetian", "威尼斯人", "parisian", "巴黎人", "londoner", "倫敦人", "伦敦人",
            "sands", "金沙", "conrad", "康萊德", "康莱德", "four seasons", "四季",
            "sheraton", "喜來登", "喜来登", "st. regis", "st regis", "瑞吉",
        ],
    },
    "melco": {
        "name": "新濠博亞",
        "name_en": "Melco Resorts",
        "color": "#57068c",
        "keywords": [
            "city of dreams", "新濠", "morpheus", "摩珀斯", "nüwa", "nuwa",
            "grand hyatt", "君悅", "君悦", "studio city", "altira", "melco",
        ],
    },
    "mgm": {
        "name": "美高梅中國",
        "name_en": "MGM China",
        "color": "#b5121b",
        "keywords": ["mgm", "美高梅"],
    },
    "wynn": {
        "name": "永利澳門",
        "name_en": "Wynn Macau",
        "color": "#d36b00",
        "keywords": ["wynn", "永利", "encore"],
    },
    "sjm": {
        "name": "澳門博彩控股",
        "name_en": "SJM Holdings",
        "color": "#00857c",
        "keywords": [
            "lisboa", "葡京", "sjm", "澳博", "karl lagerfeld",
            "versace", "范思哲", "ponte 16", "十六浦",
        ],
        # 澳門葡京人 (Lisboeta) 不屬於澳博，名稱卻含「葡京」
        "exclude": ["lisboeta", "葡京人"],
    },
}

# 英文維基百科條目 -> 集團。其他語言的標題會透過維基百科的跨語言連結自動查出
WIKI_ARTICLES = {
    "The_Venetian_Macao": "sands",
    "The_Parisian_Macao": "sands",
    "The_Londoner_Macao": "sands",
    "Galaxy_Macau": "galaxy",
    "City_of_Dreams_(Macau)": "melco",
    "Studio_City_(Macau)": "melco",
    "Altira_Macau": "melco",
    "MGM_Macau": "mgm",
    "MGM_Cotai": "mgm",
    "Wynn_Macau": "wynn",
    "Wynn_Palace": "wynn",
    "Grand_Lisboa": "sjm",
    "Hotel_Lisboa": "sjm",
    "Grand_Lisboa_Palace": "sjm",
}

# 要比較的維基百科語言版本。代碼必須與維基百科子域名一致（例如 zh-yue 是粵語維基）
WIKI_LANGS = {
    "en": {"name": "英文", "name_en": "English", "color": "#57068c"},
    "zh": {"name": "中文", "name_en": "Chinese", "color": "#b5121b"},
    "zh-yue": {"name": "粵語", "name_en": "Cantonese", "color": "#d36b00"},
    "ja": {"name": "日文", "name_en": "Japanese", "color": "#1f5aa6"},
    "ko": {"name": "韓文", "name_en": "Korean", "color": "#00857c"},
    "pt": {"name": "葡文", "name_en": "Portuguese", "color": "#c99700"},
}

# Google News RSS 查詢（主要的媒體聲量來源）。詞組用雙引號，多個詞組用 OR 連接。
# 中文詞組盡量帶「澳門」，避免混入其他城市的同名酒店
NEWS_QUERIES = {
    "galaxy": {
        "en": '"Galaxy Macau" OR "Galaxy Entertainment" OR "StarWorld Macau"',
        "zh": '"澳門銀河" OR "銀河娛樂" OR "澳門星際酒店"',
    },
    "sands": {
        "en": '"Sands China" OR "Venetian Macao" OR "Parisian Macao" OR "Londoner Macao"',
        "zh": '"金沙中國" OR "澳門威尼斯人" OR "澳門巴黎人" OR "澳門倫敦人"',
    },
    "melco": {
        "en": '"Melco Resorts" OR "City of Dreams Macau" OR "Studio City Macau"',
        "zh": '"新濠博亞" OR "新濠天地" OR "新濠影滙"',
    },
    "mgm": {
        "en": '"MGM China" OR "MGM Macau" OR "MGM Cotai"',
        "zh": '"美高梅中國" OR "澳門美高梅" OR "美獅美高梅"',
    },
    "wynn": {
        "en": '"Wynn Macau" OR "Wynn Palace"',
        "zh": '"永利澳門" OR "永利皇宮"',
    },
    "sjm": {
        "en": '"SJM Holdings" OR "SJM Resorts" OR "Grand Lisboa"',
        "zh": '"澳博控股" OR "新葡京" OR "上葡京"',
    },
}

# Google News 的語言版本
NEWS_EDITIONS = {
    "en": {"hl": "en-US", "gl": "US", "ceid": "US:en"},
    "zh": {"hl": "zh-HK", "gl": "HK", "ceid": "HK:zh-Hant"},
}

# GDELT 查詢（只用來取得新聞語調，可選）。語法：詞組用雙引號，OR 連接並放在括號內
GDELT_QUERIES = {
    "galaxy": '("Galaxy Macau" OR "Galaxy Entertainment" OR "StarWorld Macau" OR "Broadway Macau")',
    "sands": '("Sands China" OR "Venetian Macao" OR "Venetian Macau" OR "Parisian Macao" OR "Londoner Macao")',
    "melco": '("Melco Resorts" OR "City of Dreams Macau" OR "Studio City Macau" OR "Morpheus Macau")',
    "mgm": '("MGM China" OR "MGM Macau" OR "MGM Cotai")',
    "wynn": '("Wynn Macau" OR "Wynn Palace")',
    "sjm": '("SJM Holdings" OR "SJM Resorts" OR "Grand Lisboa")',
}

# Yahoo Finance 代號 -> 集團。股價和年度財報都用這份列表
TICKERS = {
    "1928.HK": "sands",
    "0027.HK": "galaxy",
    "2282.HK": "mgm",
    "1128.HK": "wynn",
    "0880.HK": "sjm",
    "MLCO": "melco",
}

# 財報的申報貨幣。Yahoo 有提供 financialCurrency 時以 Yahoo 為準，這裡只是後備
FIN_CURRENCY = {
    "1928.HK": "USD",
    "0027.HK": "HKD",
    "2282.HK": "HKD",
    "1128.HK": "HKD",
    "0880.HK": "HKD",
    "MLCO": "USD",
}

# 1 美元可兌換多少該貨幣。港元聯繫匯率區間為 7.75 至 7.85，取中間值
FX_TO_USD = {"USD": 1.0, "HKD": 7.8, "MOP": 8.03}

# 在美國 SEC 申報的母公司（可選，需要設定 SEC_CONTACT）
SEC_COMPANIES = {
    "LVS": {"group": "sands", "name": "Las Vegas Sands"},
    "WYNN": {"group": "wynn", "name": "Wynn Resorts"},
    "MGM": {"group": "mgm", "name": "MGM Resorts"},
    "MLCO": {"group": "melco", "name": "Melco Resorts"},
}


# ============================================================
# ESG（人工整理的 Excel，無需上網）
# ============================================================

# Excel 位置，相對於倉庫根目錄，依次嘗試。也可用環境變數 ESG_FILE 指定。
# 都找不到時，會在 data/ 和根目錄尋找檔名含 esg 的 .xlsx
ESG_FILE_CANDIDATES = [
    "data/Macao_ESG_Dashboard_2021_2025.xlsx",
    "data/esg.xlsx",
    "Macao_ESG_Dashboard_2021_2025.xlsx",
]

# 三大支柱的顯示名稱
ESG_PILLARS = {
    "E": {"name": "環境", "name_en": "Environment"},
    "S": {"name": "社會", "name_en": "Social"},
    "G": {"name": "治理", "name_en": "Governance"},
}

# Excel 的公司名 -> 集團代碼。GROUPS 的 name / name_en 已自動比對，這裡只補其他寫法
ESG_COMPANY_ALIASES = {
    "金沙中國有限公司": "sands", "金沙中国": "sands", "sands china ltd": "sands",
    "las vegas sands": "sands", "lvs": "sands", "威尼斯人": "sands",
    "銀河娛樂集團": "galaxy", "银河娱乐": "galaxy", "galaxy entertainment group": "galaxy",
    "geg": "galaxy", "澳門銀河": "galaxy",
    "新濠博亞娛樂": "melco", "新濠博亚": "melco", "melco": "melco",
    "melco resorts & entertainment": "melco", "新濠國際": "melco",
    "美高梅中國控股": "mgm", "美高梅": "mgm", "mgm china holdings": "mgm", "mgm": "mgm",
    "永利澳門有限公司": "wynn", "永利": "wynn", "wynn macau ltd": "wynn",
    "wynn resorts": "wynn", "wynn": "wynn",
    "澳博控股": "sjm", "澳門博彩股份有限公司": "sjm", "sjm holdings": "sjm",
    "sjm resorts": "sjm", "sjm": "sjm",
}

# 指標的中文名稱。鍵是 Excel 裡的英文指標名，找不到對應時中英文都用原文，
# 並在執行日誌列出，方便補充
ESG_METRIC_LABELS = {
    # 環境
    "Scope 1 emissions": "範圍一排放",
    "Scope 2 emissions": "範圍二排放",
    "Scope 3 emissions": "範圍三排放",
    "GHG emissions": "溫室氣體排放",
    "Emission intensity": "排放強度",
    "Energy consumption": "能源消耗",
    "Electricity consumption": "電力消耗",
    "Energy intensity": "能源強度",
    "Renewable electricity": "可再生電力佔比",
    "Solar generation": "太陽能發電量",
    "Solar capacity": "太陽能裝機容量",
    "Water withdrawal": "取水量",
    "Water consumption": "耗水量",
    "Water discharge": "排水量",
    "Water intensity": "用水強度",
    "Hazardous waste": "有害廢棄物",
    "Nonhazardous waste": "無害廢棄物",
    "Waste diversion": "廢棄物回收率",
    "Food waste diversion": "廚餘回收率",
    "Food donated": "捐出食物",
    "Cage-free eggs": "非籠養雞蛋比例",
    "Sustainable seafood": "可持續海鮮比例",
    "Annualized energy savings": "年化節能量",
    "Annualized water savings": "年化節水量",
    "Single-use plastics removed": "減少一次性塑膠",
    "Green building certifications": "綠色建築認證",
    "EV charging points": "電動車充電樁",
    # 社會
    "Employees": "員工人數",
    "Local employees": "本地員工比例",
    "Female employees": "女性員工比例",
    "Women in management": "管理層女性比例",
    "Women in junior management": "初級管理層女性比例",
    "Employee turnover": "員工流失率",
    "Training hours": "培訓總時數",
    "Training per employee": "人均培訓時數",
    "Training participants": "培訓人次",
    "Work injuries": "工傷個案",
    "Work fatalities": "工亡人數",
    "Lost days": "因工傷損失工作日",
    "Volunteer hours": "義工服務時數",
    "Volunteer activities": "義工活動次數",
    "Volunteers": "義工人數",
    "Community support": "社區投入金額",
    "Local procurement": "本地採購比例",
    "SME procurement": "中小企採購比例",
    "New SME partnerships": "新增中小企合作",
    "Responsible gaming training": "負責任博彩培訓",
    "Employee satisfaction": "員工滿意度",
    "Customer satisfaction": "顧客滿意度",
    # 治理
    "Female directors": "女性董事比例",
    "Independent directors": "獨立董事比例",
    "Board size": "董事會人數",
    "Board meetings": "董事會會議次數",
    "Board ESG committee": "董事會轄下ESG委員會",
    "ESG linked pay": "ESG 掛鈎薪酬",
    "ESG report assurance": "ESG 報告外部核證",
    "Anti-corruption training": "反貪培訓",
    "Corruption cases": "貪腐個案",
    "Data breaches": "資料洩露事件",
    "Whistleblower reports": "舉報個案",
    "Supplier ESG assessments": "供應商 ESG 評估",
}
