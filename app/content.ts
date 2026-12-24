export type Locale = "en" | "zh" | "ja";
export type LocalizedText = Record<Locale, string>;

export const localize = (en: string, zh: string, ja: string): LocalizedText => ({ en, zh, ja });

/* ------------------------------------------------------------------ */
/* Identity — every fact below is aligned with the October 2026 CV.     */
/* ------------------------------------------------------------------ */

export const profile = {
  englishName: "Jixiao Li",
  nativeName: localize("Jixiao Li, PhD", "李继潇", "李 継瀟"),
  role: localize("Postdoctoral Researcher", "博士后研究员", "学術研究員"),
  roleDetail: localize("Postdoctoral Researcher", "博士后研究员（学術研究員）", "学術研究員（博士研究員）"),
  affiliation: localize(
    "Experimental Farm, Field Science Center for Northern Biosphere, Hokkaido University",
    "北海道大学北方生物圈领域科学中心 生物生产研究农场",
    "北海道大学 北方生物圏フィールド科学センター 生物生産研究農場",
  ),
  affiliationShort: localize(
    "Field Science Center for Northern Biosphere, Hokkaido University",
    "北海道大学北方生物圈领域科学中心",
    "北海道大学 北方生物圏フィールド科学センター",
  ),
  location: localize("Sapporo, Japan", "日本札幌", "札幌"),
  email: "jixiao.li@elms.hokudai.ac.jp",
  orcid: "0000-0003-2377-1011",
  orcidUrl: "https://orcid.org/0000-0003-2377-1011",
  scholarUrl: "https://scholar.google.com/citations?user=m2FLOrUAAAAJ&hl=en",
  researchmapUrl: "https://researchmap.jp/lijixiao",
  wosUrl: "https://www.webofscience.com/wos/author/record/D-8799-2015",
  githubUrl: "https://github.com/yuriljx",
  updated: localize("Updated December 2026", "更新于 2026 年 12 月", "2026年12月更新"),
};

/* ------------------------------------------------------------------ */
/* Latest activity                                                      */
/* ------------------------------------------------------------------ */

export const latest = [
  {
    date: "2026-12",
    label: localize("Dec 2026", "2026.12", "2026年12月"),
    kind: localize("Accepted", "论文录用", "掲載決定"),
    text: localize(
      "My co-authors and I used leaf and stomatal traits to identify blueberry cultivars. The Horticulture Journal accepted the study.",
      "我与合作者利用叶片和气孔性状鉴别蓝莓品种，论文获 The Horticulture Journal 接收。",
      "葉と気孔の形質からブルーベリーの品種を識別した共同研究が、The Horticulture Journal に掲載決定しました。",
    ),
    href: "#publications",
  },
  {
    date: "2026-12",
    label: localize("Dec 2026", "2026.12", "2026年12月"),
    kind: localize("Accepted", "论文录用", "掲載決定"),
    text: localize(
      "Plant, Cell & Environment accepted our study showing how TTM3 promotes PIN cycling in Arabidopsis.",
      "我们揭示了 TTM3 促进拟南芥 PIN 蛋白循环的机制，论文获 Plant, Cell & Environment 接收。",
      "シロイヌナズナでTTM3がPINタンパク質の循環を促す仕組みを調べた共同研究が、Plant, Cell & Environment に掲載決定しました。",
    ),
    href: "#publications",
  },
  {
    date: "2026-11",
    label: localize("Nov 2026", "2026.11", "2026年11月"),
    kind: localize("Teaching", "教学", "教育"),
    text: localize(
      "I designed and taught three hands-on image analysis classes in English. The videos, slides and Colab notebooks are open to everyone.",
      "我独立设计并用英语讲授了三讲图像分析实操课，已公开全部课程视频、讲义和 Colab 练习。",
      "英語で全3回の画像解析実習を企画し、講師を務めました。動画、スライド、Colabノートブックを公開しています。",
    ),
    href: "#teaching",
  },
  {
    date: "2026-10",
    label: localize("Oct 2026", "2026.10", "2026年10月"),
    kind: localize("Preprint", "预印本", "プレプリント"),
    text: localize(
      "My single-author preprint shows how phenotyping a subset of a rice family improves genomic prediction within that family. I released the data and code on Zenodo.",
      "我的独著预印本显示，测定目标水稻家系中部分个体的表型，可提高该家系内的基因组预测准确度。数据和代码已在 Zenodo 公开。",
      "イネの対象家系の一部で表現型を測ると、家系内のゲノム予測精度が向上することを単著プレプリントで示しました。データとコードをZenodoで公開しています。",
    ),
    href: "https://doi.org/10.21203/rs.3.rs-11533831/v1",
  },
  {
    date: "2026-10-08",
    label: localize("8 Oct 2026", "2026.10.08", "2026年10月8日"),
    kind: localize("News", "报道", "研究紹介"),
    text: localize(
      "Hokkaido University featured my first-author study on measuring grape growth from field photographs with YOLOv8.",
      "北海道大学专题报道了我的第一作者研究，介绍如何用 YOLOv8 从田间照片中测量葡萄果粒生长。",
      "北海道大学が、圃場写真とYOLOv8でブドウ果粒の生長を測定した私の筆頭著者論文を紹介しました。",
    ),
    href: "https://www.hokudai.ac.jp/news/2026/10/ai-13.html",
  },
  {
    date: "2026-10",
    label: localize("Oct 2026", "2026.10", "2026年10月"),
    kind: localize("Appointment", "任职", "着任"),
    text: localize(
      "I joined Hokkaido University’s Experimental Farm as a postdoctoral researcher in plant breeding.",
      "我加入北海道大学北方生物圈领域科学中心生物生产研究农场，开展植物育种博士后研究。",
      "北海道大学北方生物圏フィールド科学センターの生物生産研究農場に博士研究員として着任し、植物育種の研究に取り組んでいます。",
    ),
  },
  {
    date: "2026-09",
    label: localize("Sep 2026", "2026.09", "2026年9月"),
    kind: localize("Proposal", "基金申请", "研究費申請"),
    text: localize(
      "I submitted a JSPS KAKENHI Early-Career Scientists proposal as principal investigator to predict shoot formation in rice cultures from time-series images.",
      "我作为项目负责人提交了 JSPS 科研费青年研究申请，提出利用时序图像预测水稻培养组织的绿苗分化。",
      "培養中のイネの時系列画像からシュート形成を予測する研究を、研究代表者として科研費・若手研究に申請しました。",
    ),
    href: "#research",
  },
  {
    date: "2026",
    label: localize("2026", "2026", "2026年"),
    kind: localize("Teaching", "教学", "教育"),
    text: localize(
      "I created three Japanese video lectures on deep learning in agriculture for Hokkaido University’s Smart Agriculture Education Hub, commissioned by Japan’s Ministry of Agriculture, Forestry and Fisheries.",
      "我为北海道大学智慧农业教育基地独立制作了三部日语课程视频，讲解深度学习在农业中的应用，课程由日本农林水产省委托开发。",
      "農林水産省委託事業の一環として、北海道大学のスマート農業教育拠点で、農業における深層学習を解説する日本語の講義動画を3本制作しました。",
    ),
    href: "#teaching",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Research                                                             */
/* ------------------------------------------------------------------ */

export const researchThread = localize(
  "A photograph captures the size of a berry. A season of photographs reveals when it grows fastest.",
  "一张照片能测出果粒有多大。一个生长季的照片能揭示它何时长得最快。",
  "1枚の写真で果粒の大きさが分かります。ひとシーズン撮り続けると、いつ最も速く生長するかが見えてきます。",
);

export const researchThemes = [
  {
    id: "rice",
    index: "01",
    status: localize("Current", "当前", "現在"),
    title: localize("Rice breeding methods", "水稻育种方法", "イネ育種法"),
    question: localize(
      "Tracking rice regeneration and improving prediction within breeding families",
      "逐个追踪水稻再生过程，提高家系内基因组预测准确度",
      "イネの再分化を追跡し、家系内のゲノム予測精度を高める",
    ),
    body: localize(
      "I built CallusTrack to follow individual rice calli across images and study early signs of green shoot formation in anther culture. In a separate analysis of rice NAM families, I showed that measuring traits in a subset of the target family improved genomic prediction accuracy within that family.",
      "我开发了 CallusTrack，在花药培养的连续图像中追踪每一块愈伤组织，研究绿苗分化的早期信号。在另一项水稻 NAM 群体研究中，我发现测定目标家系中部分个体的表型，能提高该家系内的基因组预测准确度。",
      "葯培養で生じたカルスを個体ごとに追跡するCallusTrackを開発し、緑色シュート形成の初期兆候を調べています。別の研究では、イネのNAM集団を用い、予測対象の家系の一部で表現型を測定すると、その家系内のゲノム予測精度が向上することを示しました。",
    ),
    evidence: [
      { value: "4,940", label: localize("Prediction cells evaluated", "个预测单元纳入评估", "評価した予測セル数") },
      { value: "1", label: localize("Single-author preprint", "篇独著预印本", "単著プレプリント") },
      { value: "DOI", label: localize("Data and code on Zenodo", "数据与代码已在 Zenodo 公开", "データとコードをZenodoで公開") },
    ],
    links: [
      { label: localize("Prediction toolkit", "预测评估工具包", "予測評価ツール"), href: "#software-rice-gs" },
      { label: "CallusTrack", href: "#tool-callustrack" },
      { label: "Rice DH Record System", href: "#tool-rice-dh-record" },
    ],
    tags: [
      localize("Anther culture", "花药培养", "葯培養"),
      localize("Doubled haploids", "双单倍体", "倍加半数体"),
      localize("Time-series imaging", "时序成像", "時系列撮影"),
      localize("Genomic prediction", "基因组预测", "ゲノム予測"),
    ],
    images: [
      { src: "/research/anther-culture.webp", width: 1600, height: 1067, alt: localize("Rice anther-culture material in a Petri dish with a scale reference", "培养皿中带尺度参照的水稻花药培养材料", "スケール参照を含むシャーレ内のイネ葯培養材料"), caption: localize("Anther-culture material", "花药培养材料", "葯培養材料") },
      { src: "/research/microspore-fluorescence.webp", width: 640, height: 480, alt: localize("Fluorescence micrograph of isolated rice microspores", "分离水稻小孢子的荧光显微图", "単離イネ小胞子の蛍光顕微鏡像"), caption: localize("Isolated microspores, fluorescence", "分离小孢子荧光观察", "単離小胞子の蛍光観察") },
      { src: "/research/rice-greenhouse.webp", width: 1400, height: 1000, alt: localize("Rice plants growing in a greenhouse", "温室中的水稻植株", "温室で栽培中のイネ"), caption: localize("Donor plants in the greenhouse", "温室中的供体植株", "温室の供試植物") },
    ],
  },
  {
    id: "field",
    index: "02",
    status: localize("Published", "已发表", "発表済み"),
    title: localize("Non-destructive phenotyping in the field", "田间无损表型", "圃場における非破壊表現型評価"),
    question: localize(
      "Tracing a season of grape growth from vineyard photographs",
      "用田间照片还原葡萄果粒整个生长季的变化",
      "圃場写真からブドウ果粒の生長をシーズンを通して追跡",
    ),
    body: localize(
      "I combined YOLOv8, scale calibration and biology-informed smoothing to fit double-sigmoid growth curves. Against caliper measurements of 89 detached berries, image estimates achieved R² = 0.97 with a mean absolute error of 0.8 mm. I also collaborated on image analysis for haskap fruit quality, apple cultivar identification and blueberry leaf and stomatal traits.",
      "我用 YOLOv8 识别果粒，将像素换算成毫米，再根据生长规律平滑时序数据，拟合双 S 型生长曲线。用 89 颗离体果实的卡尺实测值验证，图像测量的 R² 达到 0.97，平均绝对误差为 0.8 毫米。我还参与了蓝靛果品质估测、苹果品种识别和蓝莓叶片及气孔表型研究。",
      "YOLOv8で果粒を検出し、画素数をミリメートルに換算して、生長特性に沿って平滑化した時系列に二重シグモイド曲線を当てはめる手法を開発しました。採取した89粒のノギス実測値との比較で、決定係数は0.97、平均絶対誤差は0.8 mmでした。ハスカップの品質推定、リンゴの品種識別、ブルーベリーの葉と気孔の画像解析にも携わりました。",
    ),
    evidence: [
      { value: "0.931", label: localize("Detection mAP50 (validation set)", "检测 mAP50（验证集）", "検出 mAP50（検証用データ）") },
      { value: "0.97", label: localize("R² against caliper measurements", "与卡尺实测值对比的 R²", "ノギス実測値との決定係数") },
      { value: "0.8 mm", label: localize("Mean absolute error", "平均绝对误差", "平均絶対誤差") },
    ],
    links: [
      { label: localize("Hortic. J. 2026 (first author)", "Hortic. J. 2026（第一作者）", "Hortic. J. 2026（筆頭）"), href: "https://doi.org/10.2503/hortj.SZD-110" },
      { label: "Grape_Length", href: "#software-grape-length" },
    ],
    tags: [
      "YOLOv8",
      localize("Scale calibration", "尺度校准", "スケール補正"),
      localize("Time series", "时间序列", "時系列"),
      localize("Double-sigmoid growth", "双 S 型生长", "二重シグモイド生長曲線"),
    ],
    images: [
      { src: "/research/grape-field.webp", width: 1400, height: 1000, alt: localize("Grape berries photographed in the field with a scale reference", "带尺度参照拍摄的田间葡萄果粒", "スケール参照とともに撮影した圃場のブドウ果粒"), caption: localize("Field photograph with scale reference", "带尺度参照的田间照片", "スケール参照付きの圃場写真") },
      { src: "/software/grape/detection-results.webp", width: 1600, height: 720, alt: localize("YOLO detections of individual grape berries", "逐颗葡萄果粒的 YOLO 检测框", "ブドウ果粒ごとのYOLO検出枠"), caption: localize("Berry-level detections", "逐果粒检测", "果粒単位の検出") },
      { src: "/software/grape/growth-curve.webp", width: 1334, height: 780, alt: localize("Time series of mean grape berry diameter with smoothing", "葡萄平均果粒直径时间序列与平滑曲线", "ブドウ平均果粒径の時系列と平滑化曲線"), caption: localize("Growth curve after smoothing", "平滑后的生长曲线", "平滑化後の成長曲線") , fit: "contain" },
    ],
  },
  {
    id: "ploidy",
    index: "03",
    status: localize("PhD series", "博士系列研究", "博士論文研究"),
    title: localize("Ploidy, phenotype and fruit quality", "倍性、表型与果实品质", "倍数性・表現型・果実品質"),
    question: localize(
      "Connecting chromosome variation to fruit quality in haskap",
      "揭示蓝靛果染色体变异与果实品质的联系",
      "ハスカップの染色体数の変異と果実品質の関係を解明",
    ),
    body: localize(
      "Across three first-author papers, I linked ploidy in haskap to plant form, reproduction and fruit quality. I used flow cytometry to characterize polyploid and aneuploid plants and their offspring, then compared fruit sugars, organic acids and phenolics across ploidy levels.",
      "我以三篇第一作者论文系统阐明蓝靛果倍性与植株形态、繁殖性状及果实品质的联系。我用流式细胞术鉴定多倍体、非整倍体及其后代的倍性，并比较不同倍性果实的糖、有机酸和酚类成分。",
      "筆頭著者論文3報で、ハスカップの倍数性と植物体の形態、繁殖特性、果実品質との関係を明らかにしました。フローサイトメトリーで倍数体・異数体とその後代の倍数性を調べ、果実中の糖、有機酸、フェノール類を倍数性別に比較しました。",
    ),
    evidence: [
      { value: "3", label: localize("First-author papers from my PhD", "篇博士期间的第一作者论文", "博士論文の基となった筆頭著者論文") },
      { value: "GC–MS", label: localize("Sugars, organic acids and phenolics", "糖、有机酸与酚类", "糖・有機酸・フェノール類") },
      { value: "FCM", label: localize("Ploidy by flow cytometry", "流式细胞术测定倍性", "フローサイトメトリーによる倍数性判定") },
    ],
    links: [
      { label: "Euphytica 2023", href: "https://doi.org/10.1007/s10681-023-03181-6" },
      { label: "Sci. Hortic. 2024", href: "https://doi.org/10.1016/j.scienta.2023.112831" },
      { label: "Euphytica 2025", href: "https://doi.org/10.1007/s10681-025-03532-5" },
    ],
    tags: [
      localize("Polyploidy", "多倍性", "倍数性"),
      localize("Aneuploidy", "非整倍性", "異数性"),
      localize("Fruit quality", "果实品质", "果実品質"),
      "GC–MS",
    ],
    images: [
      { src: "/research/haskap-field.webp", width: 1600, height: 1200, alt: localize("Haskap fruit on the plant in the field", "田间植株上的蓝靛果果实", "圃場で結実したハスカップ"), caption: localize("Haskap in the field", "田间蓝靛果", "圃場のハスカップ") },
      { src: "/research/haskap-fruit.webp", width: 1600, height: 1200, alt: localize("Harvested haskap fruit", "采收的蓝靛果果实", "収穫したハスカップ果実"), caption: localize("Fruit for quality assessment", "用于品质评价的果实", "品質評価用の果実") },
      { src: "/publications/haskap-flow-cytometry.webp", width: 1000, height: 800, alt: localize("Flow cytometry histograms of haskap plants", "蓝靛果植株的流式细胞直方图", "ハスカップのフローサイトメトリー・ヒストグラム"), caption: localize("Flow cytometry of plants and progeny", "植株及后代流式细胞分析", "植物と後代のフローサイトメトリー") , fit: "contain" },
    ],
  },
] as const;

/* ------------------------------------------------------------------ */
/* Publications                                                         */
/* ------------------------------------------------------------------ */

export type PublicationTopic = "phenotyping" | "ploidy" | "atmospheric";

export const publicationTopics: Array<{ id: PublicationTopic; label: LocalizedText }> = [
  { id: "phenotyping", label: localize("Phenotyping & vision", "表型与视觉", "表現型・画像") },
  { id: "ploidy", label: localize("Ploidy & fruit quality", "倍性与果实品质", "倍数性・果実品質") },
  { id: "atmospheric", label: localize("Atmospheric chemistry", "大气化学", "大気化学") },
];

export const publications = [
  {
    id: "pbt-2026",
    year: "2026",
    authors: ["Zhang, J.", "Li, J.", "Meng, X.", "Yang, Y.", "Lyu, Y.", "Hoshino, Y."],
    self: 1,
    title: "Feature extraction based on RGB images for rapid and non-destructive estimation of haskap fruit quality attributes",
    journal: "Postharvest Biology and Technology",
    details: "240, 114416",
    doi: "10.1016/j.postharvbio.2026.114416",
    topic: "phenotyping",
    thumb: "/publications/rgb-haskap.webp",
    thumbAlt: localize("RGB feature extraction and haskap quality modelling figure", "蓝靛果 RGB 特征提取与品质建模图", "ハスカップのRGB特徴抽出と品質モデル図"),
  },
  {
    id: "hortj-grape-2026",
    year: "2026",
    authors: ["Li, J.", "Sone, T.", "Meng, X.", "Hirayama, K.", "Ikuta, M.", "Inose, Y.", "Hoshino, Y."],
    self: 0,
    title: "Monitoring relative grape berry growth in the field with YOLOv8 and biology-informed smoothing",
    journal: "The Horticulture Journal",
    details: "95(3), 378–388",
    doi: "10.2503/hortj.SZD-110",
    topic: "phenotyping",
    code: "https://github.com/yuriljx/Grape_Length",
    thumb: "/publications/grape-detection.webp",
    thumbAlt: localize("YOLOv8 detections on field grape images", "葡萄田间图像的 YOLOv8 检测结果", "圃場ブドウ画像のYOLOv8検出結果"),
  },
  {
    id: "hortj-apple-2026",
    year: "2026",
    authors: ["Zhang, J.", "Meng, X.", "Li, J.", "Hoshino, Y."],
    self: 2,
    title: "YOLO-APPLE: Accurate identification of apple cultivars using an improved YOLOv7 framework",
    journal: "The Horticulture Journal",
    details: "95(3), 407–418",
    doi: "10.2503/hortj.SZD-115",
    topic: "phenotyping",
    thumb: "/publications/yolo-apple-framework.webp",
    thumbAlt: localize("YOLO-APPLE model framework figure", "YOLO-APPLE 模型框架图", "YOLO-APPLEモデルの構成図"),
  },
  {
    id: "euphytica-2025",
    year: "2025",
    authors: ["Li, J.", "Hoshino, Y."],
    self: 0,
    title: "Exploring the impact of ploidy levels on fruit attributes of haskap (*Lonicera caerulea* L. subsp. *edulis* (Turcz. ex Herder) Hultén)",
    journal: "Euphytica",
    details: "221, 74",
    doi: "10.1007/s10681-025-03532-5",
    topic: "ploidy",
    thumb: "/publications/haskap-pca.webp",
    thumbAlt: localize("Principal component analysis of haskap fruit attributes", "蓝靛果果实性状主成分分析图", "ハスカップ果実形質の主成分分析図"),
  },
  {
    id: "scihortic-2024",
    year: "2024",
    authors: ["Li, J.", "Hoshino, Y."],
    self: 0,
    title: "Elucidating the impact of ploidy level on biochemical content accumulation in haskap (*Lonicera caerulea* L. subsp. *edulis* (Turcz. ex Herder) Hultén) fruits: A comprehensive approach for fruit assessment",
    journal: "Scientia Horticulturae",
    details: "327, 112831",
    doi: "10.1016/j.scienta.2023.112831",
    topic: "ploidy",
    thumb: "/publications/haskap-biochemistry.webp",
    thumbAlt: localize("Biochemical profiles of haskap fruit by ploidy", "不同倍性蓝靛果的生化谱图", "倍数性別ハスカップ果実の生化学プロファイル"),
  },
  {
    id: "euphytica-2023",
    year: "2023",
    authors: ["Li, J.", "Suzuki, Y.", "Hoshino, Y."],
    self: 0,
    title: "Phenotypic analysis of polyploid and aneuploid haskap (*Lonicera caerulea* L. subsp. *edulis* (Turcz. ex Herder) Hultén) plants and their progeny production",
    journal: "Euphytica",
    details: "219, 52",
    doi: "10.1007/s10681-023-03181-6",
    topic: "ploidy",
    thumb: "/publications/haskap-flow-cytometry.webp",
    thumbAlt: localize("Flow cytometry profiles of haskap plants and progeny", "蓝靛果植株及后代的流式细胞分析图", "ハスカップ植物と後代のフローサイトメトリー図"),
  },
  {
    id: "atmosenv-2016",
    year: "2016",
    authors: ["Ladino, L. A.", "Yakobi-Hancock, J. D.", "Kilthau, W. P.", "Mason, R. H.", "Si, M.", "Li, J.", "et al."],
    self: 5,
    title: "Addressing the ice nucleating abilities of marine aerosol: A combination of deposition mode laboratory and field measurements",
    journal: "Atmospheric Environment",
    details: "132, 1–10",
    doi: "10.1016/j.atmosenv.2016.02.028",
    topic: "atmospheric",
    thumb: "/publications/marine-aerosol-map.webp",
    thumbAlt: localize("Marine aerosol sampling and measurement locations", "海洋气溶胶采样与测量位置图", "海洋エアロゾルの採取・測定地点図"),
  },
  {
    id: "acp-2015",
    year: "2015",
    authors: ["Mason, R. H.", "Si, M.", "Li, J.", "Chou, C.", "Dickie, R.", "Toom-Sauntry, D.", "et al."],
    self: 2,
    title: "Ice nucleating particles at a coastal marine boundary layer site: Correlations with aerosol type and meteorological conditions",
    journal: "Atmospheric Chemistry and Physics",
    details: "15(21), 12547–12566",
    doi: "10.5194/acp-15-12547-2015",
    topic: "atmospheric",
    thumb: "/publications/ice-nuclei-microscopy.webp",
    thumbAlt: localize("Microscopy figure of ice-nucleating aerosol particles", "冰核气溶胶颗粒显微图", "氷核エアロゾル粒子の顕微鏡図"),
  },
] as const;

export const acceptedManuscripts = [
  {
    id: "M1",
    authors: ["Liu, Z.", "Wei, X.", "Zhang, B.", "Li, J.", "Hao, C.", "Guo, H.", "Zhu, S.", "Wang, X.", "Dong, T.", "Zheng, S.", "Bai, J.", "Li, B."],
    self: 3,
    title: "*Arabidopsis* TTM3 facilitates PIN cycling by modulating clathrin-mediated trafficking",
    journal: "Plant, Cell & Environment",
    status: localize("Accepted · Dec 2026", "已接收 · 2026 年 12 月", "採択済み・2026年12月"),
    extra: { label: localize("DOI", "DOI", "DOI"), href: "https://doi.org/10.1111/pce.71144" },
  },
  {
    id: "M2",
    authors: ["Meng, X.", "Nakano, A.", "Zhang, J.", "Li, J.", "Guo, W.", "Li, J.", "Hoshino, Y."],
    self: 3,
    title: "Foundation-model-assisted leaf and stomatal phenotyping for cultivar classification in field-grown young blueberries",
    journal: "The Horticulture Journal",
    status: localize("Accepted · Dec 2026", "已接收 · 2026 年 12 月", "採択済み・2026年12月"),
  },
] as const;

export const manuscripts = [
  {
    id: "M3",
    authors: ["Meng, X.", "Zhang, J.", "Li, J.", "Nakano, A.", "Yamagishi, M.", "Hoshino, Y."],
    self: 2,
    title: "From pixels to spatial patterns: deep learning-enabled phenotyping shows that chromosome doubling scales up stomatal spatial patterns in *Lilium leichtlinii*",
    journal: "Plant Phenomics",
    status: localize("Revised manuscript under review · Nov 2026", "修改稿在审 · 2026 年 11 月", "修正稿審査中・2026年11月"),
  },
  {
    id: "M4",
    authors: ["Li, J."],
    self: 0,
    title: "Phenotyping part of the target family improves within-family genomic prediction in rice nested association mapping families",
    journal: "Research Square",
    status: localize("Preprint · Oct 2026 · sole author", "预印本 · 2026 年 10 月 · 独著", "査読前プレプリント・2026年10月・単著"),
    preprint: { label: localize("Preprint (DOI)", "预印本（DOI）", "プレプリント（DOI）"), href: "https://doi.org/10.21203/rs.3.rs-11533831/v1" },
    extra: { label: localize("Reproduction package", "复现软件包", "再現パッケージ"), href: "https://doi.org/10.5281/zenodo.23438608" },
  },
] as const;

/* ------------------------------------------------------------------ */
/* Software                                                             */
/* ------------------------------------------------------------------ */

export type Visual = {
  src: string;
  width: number;
  height: number;
  alt: LocalizedText;
  caption: LocalizedText;
};

const v = (src: string, width: number, height: number, alt: LocalizedText, caption: LocalizedText): Visual => ({ src, width, height, alt, caption });

export const callusVisuals = [
  v(
    "/software/callustrack/annotation-workspace.webp", 1446, 950,
    localize(
      "CallusTrack outlines two rice calli in green for review",
      "CallusTrack 用绿色轮廓标出两块水稻愈伤组织，供逐一复核",
      "CallusTrackで2つのイネカルスの輪郭を緑色で表示した確認画面",
    ),
    localize("Callus segmentation and review", "愈伤组织分割与复核", "カルスの領域分割と確認"),
  ),
  v(
    "/research/rice-callus.jpg", 638, 638,
    localize("Close-up of a rice callus before annotation", "标注前的水稻愈伤组织特写", "アノテーション前のイネカルスの拡大写真"),
    localize("Original callus photograph", "愈伤组织原始照片", "カルスの原画像"),
  ),
];

export const openSoftware = [
  {
    slug: "grape-length",
    title: "Grape_Length",
    meta: localize("Companion code · Hortic. J. 2026", "论文配套代码 · Hortic. J. 2026", "論文付属コード・Hortic. J. 2026"),
    summary: localize(
      "Grape_Length converts vineyard photographs into growth curves so researchers can compare how quickly berries grow across the season.",
      "Grape_Length 把葡萄园的连续照片转化为生长曲线，便于比较不同样本在各阶段的果粒生长速度。",
      "Grape_Lengthはブドウ園で撮影した写真を生長曲線に変換し、時期ごとの果粒の生長速度を試料間で比較できるようにします。",
    ),
    points: [
      localize("Detect individual berries and convert pixels to millimetres", "自动识别果粒，按比例尺将像素换算为毫米", "果粒を個別に検出し、画素数をミリメートルに換算"),
      localize("Trace each sample’s growth across dates", "按样本串联每次拍摄的测量结果", "撮影日ごとに各試料の生長を追跡"),
      localize("Smooth growth curves using berry development patterns", "依据果粒发育规律平滑生长曲线", "果粒の発育特性に沿って生長曲線を平滑化"),
    ],
    stack: [
      "Python",
      "YOLOv8",
      localize("Time series", "时间序列", "時系列"),
    ],
    links: [
      { label: "GitHub", href: "https://github.com/yuriljx/Grape_Length" },
      { label: localize("Paper", "论文", "論文"), href: "https://doi.org/10.2503/hortj.SZD-110" },
    ],
    visuals: [
      v("/software/grape/detection-results.webp", 1600, 720, localize("YOLO detections of individual grape berries", "逐颗葡萄果粒的 YOLO 检测框", "ブドウ果粒ごとのYOLO検出枠"), localize("Berry-level detections with confidence labels", "带置信度标签的逐果粒检测", "信頼度ラベル付きの果粒単位検出")),
      v("/software/grape/growth-curve.webp", 1334, 780, localize("Time series of mean grape berry diameter", "葡萄平均果粒直径时间序列", "ブドウ平均果粒径の時系列"), localize("Mean diameter and biology-informed smoothing", "平均直径与生物学约束平滑", "平均果粒径と生物学的制約付き平滑化")),
      v("/software/grape/mature-stage.webp", 1600, 1067, localize("Mature-stage field image of a grape sample", "葡萄样本成熟期田间图像", "ブドウ試料の成熟期圃場画像"), localize("Mature-stage image with scale and colour references", "带尺度与色彩参照的成熟期图像", "スケール・色参照を含む成熟期画像")),
    ],
  },
  {
    slug: "rice-gs",
    title: "Rice genomic prediction toolkit",
    meta: localize("v1.0.0 · Zenodo DOI · MIT", "v1.0.0 · Zenodo DOI · MIT", "v1.0.0・Zenodo DOI・MIT"),
    summary: localize(
      "I built this Python package to compare genomic prediction accuracy across rice NAM, MAGIC and IRRI analyses. It calculates the study’s metrics directly from archived predictions.",
      "我开发了这套 Python 工具，直接从已保存的预测结果计算研究指标，比较水稻 NAM、MAGIC 和 IRRI 分析中的基因组预测准确度。",
      "イネのNAM、MAGIC、IRRIの解析でゲノム予測精度を比較するPythonパッケージを開発しました。保存した予測値から研究で用いた評価指標を算出します。",
    ),
    points: [
      localize("Score 4,940 prediction cells in a single workflow", "一次评估 4,940 个预测单元", "4,940セルの予測結果を一括評価"),
      localize("Generate 9,240 rows of metrics for comparison", "输出 9,240 行可直接比较的指标", "比較用の評価指標を9,240行出力"),
      localize("Check that inputs match before scoring", "计算前自动核对输入文件", "計算前に入力データの整合性を自動確認"),
    ],
    stack: [
      "Python 3.12",
      "NumPy",
      "MIT · CC BY 4.0",
      localize("Reproducibility", "结果复现", "再現性"),
    ],
    links: [
      { label: "GitHub", href: "https://github.com/yuriljx/rice-genomic-selection-validation" },
      { label: "doi.org/10.5281/zenodo.23438608", href: "https://doi.org/10.5281/zenodo.23438608" },
    ],
    visuals: [
      v(
        "/software/rice-gs/prediction-results.png", 1232, 754,
        localize("RESULTS.json shows 4,940 prediction cells, 9,240 metric rows and 41,676 reference checks", "RESULTS.json 显示 4,940 个预测单元、9,240 行指标和 41,676 次参考值核对", "RESULTS.jsonに記録された4,940セルの予測結果、9,240行の評価指標、41,676件の参照値との照合"),
        localize("RESULTS.json · 41,676 reference checks", "RESULTS.json · 41,676 次参考值核对", "RESULTS.json・参照値との照合41,676件"),
      ),
    ],
  },
  {
    slug: "callustrack",
    title: "CallusTrack",
    meta: localize("v0.7.0 · Zenodo DOI", "v0.7.0 · Zenodo DOI", "v0.7.0・Zenodo DOI"),
    summary: localize(
      "I built CallusTrack so researchers can follow the same callus from one photograph to the next. A single workspace brings together segmentation, manual refinement and quality control.",
      "我开发的 CallusTrack 能在连续图像中追踪同一块愈伤组织，让研究者在一个界面完成分割、轮廓精修和质量检查。",
      "連続撮影した画像で同じカルスを追跡できるよう、CallusTrackを開発しました。領域分割、輪郭の修正、品質確認を一つの画面で行えます。",
    ),
    points: [
      localize("Keep the same ID for each callus across dates", "跨日期保持每块愈伤组织的唯一编号", "撮影日をまたいで各カルスのIDを維持"),
      localize("Refine outlines and record review decisions", "逐个修正轮廓并记录复核结果", "輪郭を修正し、確認結果を記録"),
      localize("Export masks, tables and quality control overlays", "导出掩膜、数据表和质检叠加图", "マスク、表、確認用の重ね合わせ画像を出力"),
    ],
    stack: [
      localize("Browser-based", "浏览器端", "ブラウザ対応"),
      localize("Annotation", "图像标注", "画像アノテーション"),
      localize("Quality control", "质量控制", "品質管理"),
    ],
    links: [
      { label: "DOI · v0.7.0", href: "https://doi.org/10.5281/zenodo.23949162" },
      { label: localize("Explore the workflow", "查看操作流程", "操作の流れを見る"), href: "https://github.com/yuriljx/callustrack-showcase" },
    ],
    visuals: callusVisuals,
  },

] as const;

export const keyNumbers = [
  { value: publications.length, label: localize("Peer-reviewed articles published", "篇已发表期刊论文", "掲載済み査読論文") },
  { value: publications.filter((paper) => paper.self === 0).length, label: localize("First-author articles", "篇第一作者论文", "筆頭著者論文") },
  { value: acceptedManuscripts.length, label: localize("Additional articles accepted", "篇已接收论文", "掲載決定の論文") },
  { value: openSoftware.length, label: localize("Open software projects", "个公开软件项目", "公開ソフトウェア") },
] as const;

export const researchTools = [
  {
    slug: "rice-dh-record",
    title: "Rice DH Record System",
    version: "v0.7.2",
    summary: localize(
      "Trace each rice line from sowing through anther culture to regeneration and ploidy testing. Link every step to its source material and compare planned and observed values side by side.",
      "从播种、取穗到花药培养、植株再生和倍性鉴定，逐步追溯每个水稻品系的来源，并排对照计划与实测结果。",
      "播種、穂の採取、葯培養、植物体再生、倍数性判定まで、各系統の由来と処理履歴をたどり、計画値と実測値を比較できます。",
    ),
    features: [
      localize("Experiment planning", "实验计划", "実験計画"),
      localize("Lineage tracking", "谱系追踪", "系譜管理"),
      localize("Local SQLite", "本地 SQLite", "ローカルSQLite"),
    ],
    link: "https://github.com/yuriljx/rice-dh-record-system-showcase",
    visuals: [
      v(
        "/software/rice-dh/cultivar-registry.png", 1536, 902,
        localize("The cultivar entry form in Rice DH Record System with the Kitaake example", "水稻双单倍体育种记录系统的品种登记表，以 Kitaake 为例", "イネ倍加半数体育成記録システムの品種登録画面に「Kitaake」を入力した例"),
        localize("Registering a rice cultivar · Kitaake", "水稻品种登记 · Kitaake", "イネの品種登録・Kitaake"),
      ),
    ],
  },
  {
    slug: "genome-finder",
    title: "Rice Genome Resource Finder",
    version: "v7.14.0",
    summary: localize(
      "Find rice genome resources across NCBI Assembly, SRA, BioSample, ENA and DDBJ using cultivar names and aliases. Merge duplicate accessions and export a workbook with links back to each source.",
      "输入品种名和别名，一次检索 NCBI Assembly、SRA、BioSample、ENA 和 DDBJ，合并重复登录号，导出可追溯到原始数据库的工作簿。",
      "品種名と別名でNCBI Assembly、SRA、BioSample、ENA、DDBJを横断検索し、重複するアクセッションを統合して、出典をたどれるワークブックにまとめます。",
    ),
    features: [
      localize("Cultivar aliases", "品种别名", "品種の別名"),
      localize("Database search", "跨库检索", "横断検索"),
      localize("Workbook export", "工作簿导出", "表形式で出力"),
    ],
    link: "https://github.com/yuriljx/rice-genome-resource-finder-showcase",
    visuals: [
      v(
        "/software/genome/archive-connectors.png", 636, 330,
        localize("ENA and DDBJ search connectors enabled in Rice Genome Resource Finder", "Rice Genome Resource Finder 中启用的 ENA 与 DDBJ 检索选项", "Rice Genome Resource FinderでENAとDDBJの検索を有効にした画面"),
        localize("Genome search settings · ENA and DDBJ", "基因组检索设置 · ENA 与 DDBJ", "ゲノム検索の設定・ENAとDDBJ"),
      ),
    ],
  },
  {
    slug: "trait-explorer",
    title: "Rice Trait Evidence Explorer",
    version: "v0.8.4",
    summary: localize(
      "Search rice cultivars by trait, compare two varieties side by side and trace each measurement back to its original source.",
      "按性状查找水稻品种，并排比较两个品种的表现，逐项追溯每个测量值的原始出处。",
      "形質からイネ品種を検索し、2品種の測定値を並べて比較できます。各値から原典をたどれます。",
    ),
    features: [
      localize("Cultivar profiles", "品种档案", "品種情報"),
      localize("Trait comparison", "性状对照", "形質比較"),
      localize("Source tracking", "来源追溯", "出典確認"),
    ],
    link: "https://github.com/yuriljx/rice-trait-evidence-explorer-showcase",
    visuals: [
      v(
        "/software/trait/variety-comparison.png", 1176, 648,
        localize("Yumepirika and Koshihikari entered in the rice variety comparison form", "水稻品种比较界面，已输入 Yumepirika 和 Koshihikari", "イネの品種比較画面にゆめぴりかとコシヒカリを入力した例"),
        localize("Choosing two varieties for comparison", "品种对比 · 选择两个水稻品种", "比較するイネ2品種の選択"),
      ),
    ],
  },
  {
    slug: "riceperturbnet",
    title: "RicePerturbNet",
    version: "v0.16.0.dev2",
    summary: localize(
      "RicePerturbNet connects public datasets to sample metadata and experimental conditions. Researchers can check sample groupings with principal component analysis and trace each analysis back to its source.",
      "RicePerturbNet 将公共数据集与样本信息、实验条件关联起来。研究者可以通过主成分分析检查样本分组，并追溯每项分析的数据来源。",
      "RicePerturbNetは公開データセットに試料情報と実験条件を結び付けます。主成分分析で試料のまとまりを確認し、解析ごとに元のデータをたどれます。",
    ),
    features: [
      localize("Dataset catalogue", "数据集目录", "データ一覧"),
      localize("Sample metadata", "样本信息", "試料情報"),
      localize("Sample PCA", "主成分分析", "主成分分析"),
    ],
    link: "https://github.com/yuriljx/riceperturbnet-showcase",
    visuals: [
      v("/software/riceperturb/pca-qc-public-data.webp", 1800, 1414, localize("Principal component analysis of GSE191268 samples by genotype and temperature", "GSE191268 样本按基因型与温度标记的主成分分析图", "遺伝子型と温度別に示したGSE191268試料の主成分分析図"), localize("GSE191268 · Sample quality control by PCA", "GSE191268 · 用主成分分析检查样本分组", "GSE191268・主成分分析による試料の品質確認")),
    ],
  },
] as const;

/* ------------------------------------------------------------------ */
/* Talks & teaching                                                     */
/* ------------------------------------------------------------------ */

export const invitedTalk = {
  date: localize("26 Sep 2025", "2025-09-26", "2025年9月26日"),
  title: "Beyond disciplinary boundaries: Learning in a changing world",
  event: localize(
    "Invited alumni talk · Homecoming Day 2025, Graduate School of Environmental Science, Hokkaido University",
    "受邀校友报告 · 北海道大学环境科学院 Homecoming Day 2025",
    "招待講演（卒業生）・北海道大学大学院環境科学院 Homecoming Day 2025",
  ),
  quote: localize(
    "A degree is a toolbox, not a wall.",
    "专业是工具箱，而不是围墙。",
    "専攻は道具箱であって、壁ではない。",
  ),
};

export const presentations = [
  {
    year: "2025",
    title: localize("An end-to-end AI pipeline for computational metabolomics in food-quality assessment", "食品品质评价的端到端 AI 计算代谢组学流程", "食品品質評価のためのエンドツーエンドAI計算メタボロミクス"),
    event: localize("10th China International Artificial Intelligence Summit (CIAI)", "第十届中国国际人工智能峰会暨算力算法大会（CIAI）", "第10回中国国際人工知能サミット（CIAI）"),
  },
  {
    year: "2024",
    title: localize("Multimodal machine learning of fruit soluble solids and organic acids from field images and time series", "基于田间图像与时间序列的果实可溶性固形物及有机酸多模态机器学习预测", "圃場画像と時系列による果実可溶性固形物・有機酸のマルチモーダル機械学習"),
    event: localize("15th International Conference on Computational Systems Biology (ISB)", "第十五届国际计算系统生物学会议（ISB）", "第15回国際計算システム生物学会議（ISB）"),
  },
  {
    year: "2022",
    title: localize("Analysis of sugar and organic acid contents in polyploid haskap (Lonicera caerulea L. subsp. edulis (Turcz. ex Herder) Hultén) fruits by GC-MS", "Analysis of sugar and organic acid contents in polyploid haskap (Lonicera caerulea L. subsp. edulis (Turcz. ex Herder) Hultén) fruits by GC-MS", "Analysis of sugar and organic acid contents in polyploid haskap (Lonicera caerulea L. subsp. edulis (Turcz. ex Herder) Hultén) fruits by GC-MS"),
    event: localize("Japanese Society for Horticultural Science, Autumn Meeting", "日本园艺学会秋季大会", "園芸学会 秋季大会"),
  },
] as const;

export const earlierPresentations = [
  {
    year: "2018",
    title: localize("Rapid HPLC–MS quantification of free amino acids in tea infusions: method optimization and validation", "茶汤中游离氨基酸的快速 HPLC–MS 定量：方法优化与验证", "茶抽出液中遊離アミノ酸の迅速HPLC–MS定量：分析法の最適化と妥当性確認"),
    event: localize("31st Chinese Chemical Society Congress (CCS)", "第 31 届中国化学会年会（CCS）", "第31回中国化学会年会（CCS）"),
  },
  {
    year: "2017",
    title: localize("Headspace GC determination of benzene-series VOCs released from cigarette filters: equilibrium kinetics and sensitivity", "顶空气相色谱法测定卷烟滤嘴释放的苯系挥发性有机物：平衡动力学与灵敏度", "たばこフィルターから放出されるベンゼン系VOCのヘッドスペースGC定量：平衡動力学と感度"),
    event: localize("3rd International Conference on Chemical Materials and Process (ICCMP)", "第三届化学材料与工艺国际会议（ICCMP）", "第3回化学材料・プロセス国際会議（ICCMP）"),
  },
  {
    year: "2015",
    title: localize("Multi-instrument characterization of marine bioaerosols and their links to cloud and precipitation processes", "多仪器表征海洋生物气溶胶及其与云和降水过程的联系", "複数機器による海洋バイオエアロゾルの特性評価と雲・降水過程との関連"),
    event: localize("249th ACS National Meeting", "第 249 届美国化学会全国会议", "第249回米国化学会全国大会"),
  },
  {
    year: "2014",
    title: localize("A controlled pollen aerosolization apparatus for laboratory ice nucleation and optical measurements (poster)", "用于实验室冰成核与光学测量的可控花粉气溶胶发生装置（海报）", "実験室での氷核形成・光学測定のための制御型花粉エアロゾル発生装置（ポスター）"),
    event: localize("247th ACS National Meeting", "第 247 届美国化学会全国会议", "第247回米国化学会全国大会"),
  },
] as const;

export const lectureVideos = [
  {
    id: "tVO-jczRqH4",
    index: "01",
    titleEn: "From AI to deep learning: tracing its evolution",
    title: "AIから深層学習へ、その進化の軌跡",
    topic: localize("Deep learning foundations", "深度学习基础", "深層学習の基礎"),
    motif: "network",
  },
  {
    id: "vgzPPp1OPFU",
    index: "02",
    titleEn: "Implementing deep learning and computer vision in agriculture",
    title: "農業現場における深層学習とコンピュータビジョンの実装",
    topic: localize("Computer vision on the farm", "农业图像与计算机视觉", "農業現場のコンピュータビジョン"),
    motif: "vision",
  },
  {
    id: "hOwTLg4ojQg",
    index: "03",
    titleEn: "Hands-on deep learning: a comprehensive guide to Teachable Machine",
    title: "深層学習の実践授業：Teachable Machine操作徹底ガイド",
    topic: localize("Hands-on tutorial", "实践教学", "実践チュートリアル"),
    motif: "hands-on",
  },
] as const;

export const imageAnalysisSessions = [
  {
    id: "XSqU3dVJU50",
    index: "01",
    title: "From images to testable questions",
    date: "2026-11-02",
    dateLabel: localize("2 Nov", "11.02", "11月2日"),
    participants: 8,
    motif: "images",
  },
  {
    id: "WTwphNsX9ks",
    index: "02",
    title: "Harder images: when one threshold is not enough",
    date: "2026-11-03",
    dateLabel: localize("3 Nov", "11.03", "11月3日"),
    participants: 9,
    motif: "segmentation",
  },
  {
    id: "EXxXOhhZKSE",
    index: "03",
    title: "From curves to conclusions",
    date: "2026-11-06",
    dateLabel: localize("6 Nov", "11.06", "11月6日"),
    participants: 14,
    motif: "curves",
  },
] as const;

export type TeachingItem = {
  period: string;
  title: LocalizedText;
  text: LocalizedText;
  links?: readonly { label: string | LocalizedText; href: string }[];
};

export const teaching: readonly TeachingItem[] = [
  {
    period: "2026.11",
    title: localize("From images to testable questions: online image-analysis series", "从图像到可检验问题：在线图像分析系列课程", "画像データから検証可能な問いを立てる：画像解析オンライン連続講座"),
    text: localize(
      "I designed and taught three online classes in English for graduate students. Participants learned to turn research questions into image measurements, segment complex images and interpret growth curves. I published the videos, slides and Colab notebooks.",
      "我独立设计并用英语为研究生讲授三讲在线课程，带领学员从研究问题出发，量化图像、分割复杂目标并解读生长曲线。课程视频、讲义和 Colab 练习均已公开。",
      "大学院生向けに全3回の英語のオンライン講座を企画し、講師を務めました。研究の問いに沿った画像の計測、複雑な画像の領域分割、生長曲線の読み方を実習で教え、動画、スライド、Colabノートブックを公開しました。",
    ),
    links: [
      { label: localize("YouTube playlist", "YouTube 播放列表", "YouTube 再生リスト"), href: "https://www.youtube.com/playlist?list=PLSVeszjLI4ZQ" },
      { label: "Zenodo (DOI)", href: "https://doi.org/10.5281/zenodo.24011041" },
    ],
  },
  {
    period: "2025–2026",
    title: localize("Open educational resources (MAFF-commissioned)", "开放教学资源（农林水产省委托）", "オープン教材（農林水産省委託事業）"),
    text: localize(
      "I wrote, produced and edited three Japanese video lectures on deep learning in agriculture for Hokkaido University’s Smart Agriculture Education Hub. Japan’s Ministry of Agriculture, Forestry and Fisheries features the series (49 min 51 s) in its online course materials.",
      "我为北海道大学智慧农业教育基地独立策划、撰稿、制作并剪辑了三部日语课程视频，讲解深度学习在农业中的应用。全系列共 49 分 51 秒，已入选日本农林水产省智慧农业在线教材。",
      "北海道大学のスマート農業教育拠点で、農業における深層学習を解説する日本語の講義動画3本を企画し、脚本から制作、編集まで一人で担当しました。全49分51秒の動画は農林水産省のスマート農業オンライン教材に採用されています。",
    ),
  },
  {
    period: "2021–",
    title: localize("Graduate mentoring at Hoshino Laboratory", "星野研究室研究生指导", "星野研究室での大学院生の研究支援"),
    text: localize(
      "Since 2021, I have mentored master’s students on research projects at Hoshino Laboratory. I designed a grape imaging study and am conducting it with a master’s student.",
      "自 2021 年起，我在星野研究室为硕士生提供科研指导。我设计了葡萄成像研究课题，正与一名硕士生共同开展研究。",
      "2021年から星野研究室で修士課程の学生に研究の助言をしています。ブドウの画像計測をテーマにした研究を立案し、修士課程の学生と共同で進めています。",
    ),
  },
  {
    period: "2023",
    title: localize(
      "Co-instructor for JSPS “Hirameki☆Tokimeki Science”",
      "JSPS「ひらめき☆ときめきサイエンス」联合讲师",
      "日本学術振興会「ひらめき☆ときめきサイエンス」共同講師",
    ),
    text: localize(
      "I developed teaching materials and guided secondary school students through hands-on plant science and agriculture activities at Hokkaido University.",
      "我在北海道大学编写教学材料，带领中学生动手开展植物科学和农业实验。",
      "北海道大学で教材を作成し、中高生を対象に植物科学と農学の実習を指導しました。",
    ),
  },
  {
    period: "2021–2024",
    title: localize("Teaching assistant, graduate seminars", "研究生研讨课助教", "大学院セミナーTA"),
    text: localize("Hokkaido University, about 10–20 students per class.", "北海道大学，每班约 10–20 人。", "北海道大学（1クラス約10–20名）。"),
  },
  {
    period: "2013–2015",
    title: localize("Graduate teaching assistant, University of Denver", "研究生教学助理，丹佛大学", "大学院TA（デンバー大学）"),
    text: localize(
      "For three academic years, I independently taught undergraduate chemistry labs in English to classes of about 30 students. My courses covered general, organic, analytical and inorganic chemistry and biochemistry.",
      "我连续三个学年用英语独立讲授本科实验课，每班约 30 人，涵盖普通化学、有机化学、分析化学、无机化学和生物化学。",
      "3学年にわたり、1クラス約30名の学部生を対象に、一般化学、有機化学、分析化学、無機化学、生化学の実験を英語で単独担当しました。",
    ),
  },
] as const;

/* ------------------------------------------------------------------ */
/* Background                                                           */
/* ------------------------------------------------------------------ */

export type Track = "plant" | "industry" | "chemistry";

export const pathway = [
  { start: 2007.67, end: 2011.5, track: "chemistry", label: localize("BEng, Chemical Engineering and Technology", "化学工程与工艺工学学士", "学士（化学工学）"), place: localize("Hebei University of Technology", "河北工业大学", "河北工業大学") },
  { start: 2009, end: 2012, track: "chemistry", label: localize("BS, Chemistry", "化学理学学士", "学士（化学）"), place: localize("Winona State University", "Winona State University", "ウィノナ州立大学") },
  { start: 2012, end: 2015, track: "chemistry", label: localize("MS, Chemistry · bioaerosols", "化学硕士 · 生物气溶胶", "修士（化学）・バイオエアロゾル"), place: localize("University of Denver", "丹佛大学", "デンバー大学") },
  { start: 2016, end: 2017.25, track: "industry", label: localize("Quality-control manager", "质量控制经理", "品質管理マネージャー"), place: localize("YIBO Inc., USA", "YIBO Inc.（美国）", "YIBO Inc.（米国）") },
  { start: 2017.25, end: 2020.55, track: "industry", label: localize("Co-founder · technical manager", "共同创始人 · 技术负责人", "共同創業者・技術責任者"), place: localize("Food-testing laboratory, China", "食品检测实验室（中国）", "食品検査ラボ（中国）") },
  { start: 2020.6, end: 2024.72, track: "plant", label: localize("PhD · ploidy & fruit quality", "博士 · 倍性与果实品质", "博士課程・倍数性と果実品質"), place: localize("Hokkaido University", "北海道大学", "北海道大学") },
  { start: 2024.75, end: 2026.83, track: "plant", label: localize("Postdoc · phenotyping & rice", "博士后 · 表型与水稻", "学術研究員・表現型とイネ"), place: localize("Hokkaido University", "北海道大学", "北海道大学"), current: true },
] as const;

export const pathwayRange = { start: 2007, end: 2027 };

export const trackLabels: Record<Track, LocalizedText> = {
  chemistry: localize("Chemistry & analysis", "化学与分析", "化学・分析"),
  industry: localize("Testing industry", "检测行业", "検査業界"),
  plant: localize("Plant science & breeding", "植物科学与育种", "植物科学・育種"),
};

export const appointments = [
  {
    period: localize("Oct 2026 – present", "2026.10 – 至今", "2026年10月 – 現在"),
    title: localize("Postdoctoral Researcher", "博士后研究员（学術研究員）", "学術研究員"),
    place: localize("Experimental Farm, Field Science Center for Northern Biosphere, Hokkaido University", "北海道大学北方生物圈领域科学中心 生物生产研究农场", "北海道大学 北方生物圏フィールド科学センター 生物生産研究農場"),
  },
  {
    period: localize("Apr – Sep 2026", "2026.04 – 2026.09", "2026年4月 – 9月"),
    title: localize("Postdoctoral Researcher", "博士后研究员（学術研究員）", "学術研究員"),
    place: localize("Research Faculty of Agriculture, Hokkaido University", "北海道大学农学研究院", "北海道大学大学院農学研究院"),
  },
  {
    period: localize("Oct 2024 – Mar 2026", "2024.10 – 2026.03", "2024年10月 – 2026年3月"),
    title: localize("Postdoctoral Researcher", "博士后研究员（専門研究員、学術研究員）", "専門研究員・学術研究員"),
    place: localize("Field Science Center for Northern Biosphere, Hokkaido University", "北海道大学北方生物圈领域科学中心", "北海道大学 北方生物圏フィールド科学センター"),
  },
] as const;

export const education = [
  {
    year: "2024",
    degree: localize("PhD, Environmental Science", "环境科学博士", "博士（環境科学）"),
    place: localize("Graduate School of Environmental Science, Hokkaido University", "北海道大学大学院环境科学院", "北海道大学大学院環境科学院"),
    note: localize(
      "Thesis: Study on the impact of ploidy levels in shaping morphological and biochemical traits in haskap (Lonicera caerulea L. subsp. edulis). Supervisor: Prof. Yoichiro Hoshino",
      "学位论文：Study on the impact of ploidy levels in shaping morphological and biochemical traits in haskap (Lonicera caerulea L. subsp. edulis)；导师：星野洋一郎 教授",
      "博士論文：Study on the impact of ploidy levels in shaping morphological and biochemical traits in haskap (Lonicera caerulea L. subsp. edulis)（指導教員：星野洋一郎 教授）",
    ),
  },
  {
    year: "2015",
    degree: localize("MS, Chemistry", "化学硕士", "修士（化学）"),
    place: localize("University of Denver, USA", "丹佛大学（美国）", "デンバー大学（米国）"),
    note: localize(
      "Thesis: Fluorescent Biological Aerosol Particles in Coastal Canada and the Link to Atmospheric Ice Nuclei",
      "学位论文：加拿大沿海荧光生物气溶胶颗粒及其与大气冰核的关联",
      "修士論文：カナダ沿岸における蛍光性生物エアロゾル粒子と大気氷晶核との関連",
    ),
  },
  {
    year: "2012",
    degree: localize("BS, Chemistry", "化学理学学士", "学士（化学）"),
    place: localize("Winona State University, USA", "Winona State University（美国）", "ウィノナ州立大学（米国）"),
  },
  {
    year: "2011",
    degree: localize("BEng, Chemical Engineering and Technology", "化学工程与工艺工学学士", "学士（化学工学）"),
    place: localize("Hebei University of Technology, China", "河北工业大学（中国）", "河北工業大学（中国）"),
  },
] as const;

export const industry = [
  {
    period: localize("Apr 2017 – Jul 2020", "2017.04 – 2020.07", "2017年4月 – 2020年7月"),
    title: localize("Co-founder, Laboratory Technical Manager and Authorized Report Signatory", "共同创始人、实验室技术负责人、检测报告授权签字人", "共同創業者・試験所技術責任者・報告書授権署名者"),
    place: localize("Hebei Tongbiao Testing Technology Co., Ltd., China", "河北通标检测技术有限公司", "河北通標検測技術有限公司（中国）"),
    text: localize(
      "I led method validation for a laboratory covering about 1,480 food and chemical test parameters. I authorized analysts, reviewed results and signed off on technical reports. I prepared the laboratory for technical assessment under a quality system based on ISO/IEC 17025.",
      "我牵头建立了覆盖约 1,480 项食品及相关化学检测参数的技术体系，负责方法验证、人员授权和检测报告终审签发，并参照 ISO/IEC 17025 组织技术评审准备工作。",
      "試験所を共同で立ち上げ、食品および関連する化学分析の約1,480項目に対応する体制を整えました。分析法の妥当性確認、担当者の承認、試験報告書の最終審査と署名を担い、ISO/IEC 17025を参照した品質システムのもとで技術審査の準備を統括しました。",
    ),
  },
  {
    period: localize("2016 – 2017", "2016 – 2017", "2016 – 2017"),
    title: localize("Quality Control Manager", "质量控制经理", "品質管理マネージャー"),
    place: localize("YIBO Inc., USA", "YIBO Inc.（美国）", "YIBO Inc.（米国）"),
    text: localize("I managed quality control for food testing and performed chemical analyses.", "我负责食品检测质量控制，开展食品化学分析与质量保证工作。", "食品検査の品質管理を担当し、食品の化学分析と品質保証に取り組みました。"),
  },
] as const;

export const funding = {
  underReview: [
    {
      year: "2026",
      title: localize(
        "JSPS KAKENHI, Grant-in-Aid for Early-Career Scientists (FY2027)",
        "日本学术振兴会（JSPS）科研费 若手研究（2027 年度）",
        "科学研究費助成事業 若手研究（2027年度）",
      ),
      project: "イネ培養組織の時系列画像によるシュート形成可能性の非破壊的早期判定",
      gloss: localize(
        "Non-destructive early prediction of shoot-formation potential in rice culture tissues from time-series images",
        "基于时间序列图像的水稻培养组织成苗可能性无损早期判定",
        "",
      ),
    },
    {
      year: "2026",
      title: localize(
        "Amway Japan Foundation, research grant for sustainable agriculture (FY2027)",
        "日本安利财团 可持续农业研究资助（2027 年度）",
        "日本アムウェイ財団 持続可能な農業の未来づくり研究助成金（2027年度）",
      ),
      project: "水稲の品質選抜を支える収穫後の追加測定配分法の開発",
      gloss: localize(
        "Allocating additional post-harvest measurements to support quality selection in rice",
        "支撑水稻品质选择的收获后追加测定分配方法",
        "",
      ),
    },
  ],
  received: [
    { period: localize("Oct 2021 – Mar 2022", "2021.10 – 2022.03", "2021年10月 – 2022年3月"), title: localize("Hokkaido University DX Doctoral Fellowship", "北海道大学 DX 博士人才 Fellowship", "北海道大学 DX博士人材フェローシップ") },
    { period: localize("2020", "2020", "2020"), title: localize("JASSO Scholarship", "日本学生支援机构（JASSO）奖学金", "日本学生支援機構（JASSO）奨学金") },
    { period: localize("2012", "2012", "2012"), title: localize("University of Denver Dean's Doctoral Fellowship (autumn quarter 2012)", "丹佛大学 Dean's Doctoral Fellowship（2012 年秋季学季）", "デンバー大学 Dean's Doctoral Fellowship（2012年秋学期）") },
  ],
};

export const service = [
  { label: localize("Peer review", "同行评审", "査読"), text: localize("In 2026, I delivered 13 peer reviews of 12 manuscripts for six journals. Web of Science verified all 13 reports. I reviewed for BMC Plant Biology, Scientific Reports, Postharvest Biology and Technology, Discover Plants, Smart Agricultural Technology, and The Horticulture Journal.", "2026 年，我为 6 本期刊的 12 篇稿件完成 13 份审稿报告，全部通过 Web of Science 核验。审稿期刊包括 BMC Plant Biology、Scientific Reports、Postharvest Biology and Technology、Discover Plants、Smart Agricultural Technology 和 The Horticulture Journal。", "2026年に6誌の投稿論文12編を査読し、査読報告13件すべてがWeb of Scienceで認証されました。査読誌は BMC Plant Biology、Scientific Reports、Postharvest Biology and Technology、Discover Plants、Smart Agricultural Technology、The Horticulture Journal です。") },
  { label: localize("Memberships", "学会", "所属学会"), text: localize("Japanese Society for Horticultural Science; International Society for Horticultural Science; Japanese Society of Breeding", "日本园艺学会（JSHS）；国际园艺学会（ISHS）；日本育种学会（JSB）", "園芸学会（JSHS）、国際園芸学会（ISHS）、日本育種学会（JSB）") },
  { label: localize("Languages", "语言", "言語"), text: localize("Chinese (native); English (fluent); Japanese (everyday communication)", "中文（母语）；英语（流利）；日语（日常交流）", "中国語（母語）、英語（流暢）、日本語（日常会話と文書の読解）") },
] as const;

export const patents = [
  {
    year: "2021",
    title: localize("Rapid detection device for histamine in food", "一种食品中组胺成分的快速检测装置", "食品中ヒスタミン成分の迅速検出装置"),
    kind: "utility",
    number: "CN212808065U",
    highlight: true,
  },
  {
    year: "2019",
    title: localize("Tool and process for removing scale from the inner wall of a circular pipe", "一种圆管内壁除垢工具及除垢工艺", "円管内壁のスケール除去工具および除去方法"),
    kind: "application",
    number: "CN109201659A",
  },
  {
    year: "2015",
    title: localize("Indoor air purifier", "室内空气净化器", "室内空気清浄機"),
    kind: "utility",
    number: "CN204460473U",
  },
  {
    year: "2015",
    title: localize("Solar street light with camera", "带摄像头的太阳能路灯", "カメラ付き太陽光街路灯"),
    kind: "utility",
    number: "CN204420843U",
  },
  {
    year: "2014",
    title: localize("Fully automatic pharmaceutical bottle inspection instrument", "全自动药瓶检测仪器", "全自動薬瓶検査装置"),
    kind: "utility",
    number: "CN203396717U",
  },
] as const;

export const patentKinds = {
  utility: localize("Granted utility model", "授权实用新型", "実用新案（登録）"),
  application: localize("Published invention-patent application", "已公开发明专利申请", "特許出願（公開）"),
};
