"use strict";

window.fieldnotesEditions["zh-Hant"] = {
  language: "繁體中文", short: "繁中", brand: "Fieldnotes", siteTitle: "Fieldnotes｜我的田野筆記",
  description: "一本關於求學、研究、工作與志願服務的個人筆記，用文字、照片和影片記下沿途的經歷。",
  skip: "跳至主要內容", home: "首頁", collection: "主題索引", media: "影像筆記",
  navigation: "主要導覽", languageMenu: "切換語言",
  tagline: "個人作品集", heroTitle: "我的", heroEmphasis: "田野筆記",
  intro: "這裡記下我在學些什麼、做過哪些工作，以及和社區夥伴一起參與的事。",
  browse: "瀏覽主題", photoTitle: "山與海的交界",
  photoAlt: "薄霧中，層層青山沿著海岸向遠方延伸，山腳下是湛藍的海面。",
  enlarge: "放大海岸照片", close: "關閉", collectionLabel: "依主題瀏覽",
  collectionTitle: "主題索引", layout: "主題顯示方式", grid: "以格狀顯示", list: "以清單顯示",
  mediaLabel: "照片與影片", mediaTitle: "影像筆記", photoTab: "照片手記", filmTab: "影片",
  photoCredit: "示意圖像，由 AI 生成",
  photoText: [
    "沿著山稜從左往右看，近處山坡的草木和陰影清晰可見。視線漸漸移向遠方，一層層山勢變得柔和，最遠的岬角幾乎融進天色裡。",
    "再沿著海岸線往回看。山腳的轉折、前景的草葉，這些第一眼容易略過的細節，這時就浮現了出來。"
  ],
  filmTitle: "從太空看海洋", filmCredit: "外部影片｜NASA 戈達德太空飛行中心",
  filmText: "在《Our Oceans from Space》中，NASA 戈達德太空飛行中心帶我們從太空俯瞰海洋，看看科學家如何運用衛星觀測海洋。",
  play: "播放影片", watch: "在 YouTube 觀看", source: "NASA 影片介紹", restart: "回到首頁",
  film: window.fieldnotesEditions.en.film,
  footer: "一本個人田野筆記。",
};

window.fieldnotesChapterLabels["zh-Hant"] = {
  back: "返回主題索引", imageCredit: "AI 生成示意圖",
  externalVideo: "在 YouTube 觀看", video: "YouTube 影片", resource: "查看相關資料",
};

window.fieldnotesChapters["zh-Hant"] = {
  education: {
    title: "學歷", summary: "從修過的課與做過的專題，回看求學歷程。",
    intro: "每個求學階段都有一些值得記下的問題。課堂是起點，專題則讓原本抽象的想法慢慢變得具體。",
    image: "media/education.jpg", alt: "陽光灑進大學圖書館，照亮閱覽室的長桌與書架。", caption: "閱覽室一景",
    essayTitle: "課綱之外",
    essay: [
      "課程名稱讓人知道這門課讀了些什麼。至於哪些想法真正留了下來，線索有時在書頁邊的一句註記，有時在期末專題反覆追問的那個問題裡。",
      "這裡把課堂與專題之間的關聯記下來，也收錄各階段的學位與修業資料。"
    ],
    recordsTitle: "學位與學程", empty: "就讀學校與學位資料待補。",
    fields: { institution: "學校", degree: "學位", subject: "主修領域", period: "修業期間", project: "學位論文或畢業專題" },
    records: [],
  },
  research: {
    title: "研究發表", summary: "從研究問題讀起，看看不同論文之間的關聯。",
    intro: "每篇論文背後都有一個想弄清楚的問題。這裡收錄研究發表，也為研究方法與關鍵證據留一點篇幅。",
    image: "media/research.jpg", alt: "一支筆擱在攤開的研究筆記本上，紙頁間寫滿註記與圖解。", caption: "研究桌上的筆記",
    essayTitle: "一篇論文，從哪裡讀起？",
    essay: [
      "初讀一篇論文，可以先找出作者想回答的問題，再挑一張圖、一段文字，或一項改變作者看法的觀察，順著證據讀下去。",
      "一則短短的研究筆記就能勾勒出這條思路。想再深入一些，可以循著引用資料回到論文原文。"
    ],
    recordsTitle: "精選著作", empty: "論文書目與原文連結待補。",
    fields: { authors: "作者", venue: "期刊或研討會", year: "發表年份", publicationType: "發表類型", doi: "DOI" },
    records: [],
  },
  work: {
    title: "工作經歷", summary: "透過專案裡的選擇與分工，認識每個職務的實際工作。",
    intro: "從團隊遇到的問題，到推動專案前進的幾個決定，這些細節讓一份工作的面貌更清楚。",
    image: "media/work.jpg", alt: "窗外的自然光照進工作室，灑在書桌和座椅上。", caption: "工作室一角",
    essayTitle: "職稱背後的工作",
    essay: [
      "職稱交代了一個人在專案中的位置。一份需求說明、一張初稿，或是資源有限時做的取捨，則能讓人看見工作實際如何進行。",
      "寫下專案的來龍去脈時，也值得交代哪些部分由我負責，哪些成果來自團隊合作，讓每個人的付出都有跡可循。"
    ],
    recordsTitle: "職務與專案", empty: "任職單位、職務與專案資料待補。",
    fields: { role: "職務", organization: "任職單位", period: "任職期間", team: "團隊", contribution: "負責項目", outcome: "成果" },
    records: [],
  },
  volunteering: {
    title: "志願服務", summary: "記下社區關心的事，以及夥伴們一起投入的行動。",
    intro: "一段服務經驗，往往始於在地居民提出的需求，以及願意聚在一起回應這個需求的人。",
    image: "media/volunteering.jpg", alt: "一雙戴著手套的手，在園圃裡捧著一株幼苗。", caption: "園圃裡的一雙手",
    essayTitle: "先聽社區怎麼說",
    essay: [
      "寫下一次服務經驗，可以先聽聽社區最關心什麼。是誰最早注意到這個需求？居民希望得到什麼樣的協助？",
      "了解這些背景，就能看見每件小事在整體行動中的作用。回顧時，也值得記下參與者從中學到什麼，以及社區決定繼續做哪些事。"
    ],
    recordsTitle: "服務參與", empty: "志願服務經歷與社區合作紀錄待補。",
    fields: { initiative: "服務計畫", organization: "社區合作夥伴", role: "擔任角色", period: "服務期間", contribution: "服務內容", reflection: "心得與反思" },
    records: [],
  },
};
