/*
 * Career-Path Neural Network 資料檔
 * ------------------------------------------------------------
 * 修改這個檔案即可增減節點與連線，不需要動 index.html。
 *
 * 節點欄位：
 *   id     唯一代號（連線用）
 *   type   edu＝學歷、work＝經歷、event＝事件、know＝知識
 *   title  主標題（提示框與「顯示全部」時使用）
 *   short  簡短標籤（「顯示全部」時顯示在節點旁，可省略）
 *   sub    副標題，例如學位或作者（可省略）
 *   year   顯示用年份文字
 *   start  數值年份（時間軸模式用來排位置）
 *   desc   一句說明
 *   image  圖片路徑，例如 "images/ncku.jpg"（可省略）
 *
 * 連線欄位：
 *   source / target  節點 id
 *   label            關係說明
 */
window.CAREER_DATA = {
  nodes: [
    // ── 學歷 ──
    { id: "e1", type: "edu", title: "國立成功大學機械工程學系", short: "成大機械系", sub: "學士畢業", year: "1974", start: 1974,
      desc: "工程訓練的起點，奠定理性分析與結構思考的基礎。" },
    { id: "e2", type: "edu", title: "國立臺灣師範大學美術學系", short: "師大美術系", sub: "學士畢業", year: "1984", start: 1984,
      desc: "從工程轉向藝術，完成第二個學士學位。" },
    { id: "e3", type: "edu", title: "國立臺灣師範大學美術研究所", short: "師大美術所", sub: "碩士畢業", year: "1987", start: 1987,
      desc: "深化藝術研究，邁向學術之路。" },
    { id: "e4", type: "edu", title: "文化大學戲劇研究所", short: "文化戲劇所", sub: "碩士肄業", year: "1988–1989", start: 1988,
      desc: "延續寫作與戲劇的興趣，後因赴法留學而中止。" },
    { id: "e5", type: "edu", title: "法國巴黎第一大學藝術及藝術科學研究所", short: "巴黎第一大學", sub: "博士", year: "1989–1998", start: 1989,
      desc: "赴法攻讀博士，將演算法思維帶入藝術分析。" },

    // ── 經歷 ──
    { id: "w1", type: "work", title: "Electro Magnetic Devices Inc.", short: "EMD 機械工程師", sub: "機械工程師", year: "1977–1980", start: 1977,
      desc: "以機械工程師身分投入職場，累積實務經驗。" },
    { id: "w2", type: "work", title: "中華語言教育中心", short: "工業設計師", sub: "工業設計師", year: "1980–1983", start: 1980,
      desc: "從工程走向設計，工程能力轉化為設計能力。" },
    { id: "w3", type: "work", title: "幼獅文化事業公司", short: "百科全書編輯", sub: "百科全書編輯", year: "1983–1984", start: 1983,
      desc: "整理與編寫知識，開啟文字工作的一條線。" },
    { id: "w4", type: "work", title: "中時晚報", short: "副刊編輯", sub: "副刊編輯", year: "1988–1989", start: 1988,
      desc: "編輯副刊，寫作與文藝的實踐。" },
    { id: "w5", type: "work", title: "師大美術研究所", short: "指導教授", sub: "指導教授", year: "1999–2021", start: 1999,
      desc: "回到師大美術所指導研究生，傳承所學。" },

    // ── 事件 ──
    { id: "v1", type: "event", title: "訂閱《雄獅美術》", short: "訂閱雄獅美術", year: "1972", start: 1972,
      desc: "藝術興趣的種子，在工程學習之外悄悄萌芽。" },
    { id: "v2", type: "event", title: "成大成立工業設計系", short: "成大成立工設系", year: "1973", start: 1973,
      desc: "第一次接觸到工程與設計結合的可能。" },
    { id: "v3", type: "event", title: "North Carolina State University, Master of Industrial Design", short: "NC State 工設錄取", sub: "錄取，未赴美", year: "1978", start: 1978,
      desc: "申請到入學許可，因故未能赴美，卻確立了走向設計的方向。" },
    { id: "v4", type: "event", title: "National Taiwan Normal University, Dept. of Fine Arts", short: "考上師大美術系", sub: "考取", year: "1979", start: 1979,
      desc: "考上師大美術系，正式轉向藝術。" },
    { id: "v5", type: "event", title: "青輔會編劇班", short: "青輔會編劇班", sub: "撰寫劇本《情節》", year: "1985", start: 1985,
      desc: "參加編劇班，撰寫劇本《情節》，寫作從編輯延伸到戲劇。" },
    { id: "v6", type: "event", title: "參加成大文藝營", short: "成大文藝營", sub: "撰寫小說《唐博士的邏輯》", year: "1987", start: 1987,
      desc: "回到成大參加文藝營，撰寫小說《唐博士的邏輯》。" },
    { id: "v7", type: "event", title: "公費留法考試", short: "公費留法考試", year: "1988", start: 1988,
      desc: "通過公費留學考試，開啟赴法留學之路。" },
    { id: "v8", type: "event", title: "完成博士論文《Ligne Algorithme Analyse》", short: "博士論文", year: "1998", start: 1998,
      desc: "以演算法分析線條，工程與藝術在此交會。" },
    { id: "v9", type: "event", title: "出版《色彩創意與生活》", short: "出版《色彩創意與生活》", year: "2012", start: 2012,
      desc: "將色彩與創意的研究寫成書，與大眾分享。" },
    { id: "v10", type: "event", title: "Digital Reading Device Capable of Reconstructing Digital Content and Reading Method for File Format of Digital Reading", short: "數位閱讀裝置專利", sub: "申請專利", year: "2013", start: 2013,
      desc: "申請數位閱讀裝置與檔案格式的專利，工程背景再次發揮。" },
    { id: "v11", type: "event", title: "翻譯《La Technique de la Peinture à l'Huile》", short: "翻譯油畫技法專書", sub: "Xavier de Langlais 著，經典油畫技法專書", year: "2024", start: 2024,
      desc: "翻譯法文經典油畫技法專書，結合留法所學與藝術教學。" },

    // ── 知識 ──
    { id: "k1", type: "know", title: "《應用想像力》", short: "應用想像力", sub: "Applied Imagination, Alex F. Osborn", year: "1968 閱讀", start: 1968,
      desc: "創意方法的啟蒙。" },
    { id: "k2", type: "know", title: "《知識誕生的奧秘》", short: "知識誕生的奧秘", sub: "梅棹忠夫", year: "1970 閱讀", start: 1970,
      desc: "知識整理與研究方法的啟發。" },
    { id: "k3", type: "know", title: "《Algorithmic Aesthetics》", short: "Algorithmic Aesthetics", sub: "George Stiny, 1978", year: "1986 閱讀", start: 1986,
      desc: "以規則與演算法描述美學。" },
    { id: "k4", type: "know", title: "A Rule System for Analysis in the Visual Arts", short: "A Rule System…", sub: "Lauzzana, 1988", year: "1990 閱讀", start: 1990,
      desc: "以規則系統分析視覺藝術。" }
  ],

  links: [
    // 創意與知識的種子
    { source: "k1", target: "v1", label: "創意的種子" },
    { source: "k1", target: "v2", label: "對設計的好奇" },
    { source: "k2", target: "w3", label: "知識整理的方法" },

    // 工程走向設計
    { source: "e1", target: "w1", label: "專業延續" },
    { source: "e1", target: "v2", label: "同在成大" },
    { source: "v2", target: "v3", label: "工業設計的啟蒙" },
    { source: "w1", target: "v3", label: "工程走向設計" },
    { source: "v3", target: "w2", label: "確立設計方向" },
    { source: "v3", target: "v4", label: "未赴美的動機：轉而報考美術" },
    { source: "v4", target: "w2", label: "轉換軌道：設計與藝術並行" },
    { source: "w1", target: "w2", label: "工程能力轉為設計能力" },

    // 藝術這條線
    { source: "v1", target: "v4", label: "藝術興趣，七年後轉向" },
    { source: "v4", target: "e2", label: "入學到畢業" },
    { source: "e2", target: "e3", label: "藝術研究的延續" },

    // 寫作與戲劇
    { source: "w3", target: "v5", label: "從編輯到編劇" },
    { source: "v5", target: "v6", label: "寫作與戲劇" },
    { source: "v6", target: "e4", label: "走進戲劇研究" },
    { source: "v6", target: "w4", label: "文藝實踐" },
    { source: "e4", target: "w4", label: "同一時期" },

    // 留法與演算法美學
    { source: "e3", target: "v7", label: "藝術研究的延續" },
    { source: "v7", target: "e5", label: "赴法留學" },
    { source: "e5", target: "v8", label: "博士研究成果" },
    { source: "k3", target: "v8", label: "演算法美學" },
    { source: "k4", target: "v8", label: "規則系統分析" },

    // 傳承
    { source: "e5", target: "w5", label: "傳承" },
    { source: "e3", target: "w5", label: "回到師大美術所" },

    // 之後的成果
    { source: "w5", target: "v9", label: "教學與研究的累積" },
    { source: "k1", target: "v9", label: "創意方法" },
    { source: "w3", target: "v9", label: "編輯與出版經驗" },
    { source: "e1", target: "v10", label: "工程背景再次發揮" },
    { source: "w3", target: "v10", label: "從百科全書到數位閱讀" },
    { source: "v8", target: "v10", label: "演算法思維" },
    { source: "e5", target: "v11", label: "留法的法文能力" },
    { source: "w5", target: "v11", label: "油畫技法的教學傳承" }
  ]
};
