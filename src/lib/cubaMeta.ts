export type CategoryId = "history" | "daily" | "culture" | "recent";
export type EraId =
  | "pre-1959"
  | "1959-1969"
  | "1970-1989"
  | "1990-2007"
  | "2008-2020"
  | "2021-2026";

export type EpisodeStatus = "planning" | "scripting" | "filming" | "published";

export type FigureRoleTag =
  | "历史关键人物"
  | "冷战博弈者"
  | "文化思想符号"
  | "当代民间群像";

export interface SourceCitation {
  name: string;
  note: string;
  url?: string;
}

export interface ThreadMilestone {
  era: string;
  point: string;
}

export interface DossierItem {
  id: number;
  code: string;
  yearLabel: string;
  era: EraId;
  category: CategoryId;
  title: string;
  spanishTerm: string | null;
  audienceHook: string;
  summary: string;
  details: string[];
  perspectives: string | null;
  sources: SourceCitation[];
  tags: string[];
  isChecked: boolean;
  isStarred: boolean;
  creatorNote: string;
  isCustom: boolean;
  sortOrder: number;
}

export interface GlossaryEntry {
  id: number;
  term: string;
  literal: string;
  explanation: string;
  source: string;
  categoryTag: string;
  sortOrder: number;
}

export interface EpisodeItemLink {
  id: number;
  episodeId: number;
  checklistItemId: number;
  position: number;
  segmentRole: string;
  angleNote: string;
}

export interface EpisodeWithItems {
  id: number;
  seasonNumber: number;
  episodeNumber: number;
  seasonTitle: string;
  title: string;
  subtitle: string;
  status: EpisodeStatus;
  targetDuration: string;
  keyTakeaway: string;
  openingHook: string;
  narrativeArc: string;
  bRollIdeas: string;
  cliffhanger: string;
  items: EpisodeItemLink[];
}

export interface FigureEntry {
  id: number;
  name: string;
  spanishName: string | null;
  roleTag: FigureRoleTag;
  lifespan: string;
  era: EraId;
  debutEpisodeNumber: number | null;
  tagline: string;
  bioSummary: string;
  dramaticContrast: string;
  famousQuote: string | null;
  sources: SourceCitation[];
  isStarred: boolean;
  creatorNote: string;
  isCustom: boolean;
  sortOrder: number;
}

export interface NarrativeThreadEntry {
  id: number;
  code: string;
  title: string;
  colorHex: string;
  coreQuestion: string;
  keyMilestones: ThreadMilestone[];
  creatorNote: string;
  sortOrder: number;
}

export const CATEGORY_META: Record<
  CategoryId,
  { label: string; shortLabel: string; badgeClass: string; dotClass: string }
> = {
  history: {
    label: "政经大事件与转折",
    shortLabel: "大事件",
    badgeClass: "bg-[#C44D34]/10 text-[#A13822] border-[#C44D34]/25",
    dotClass: "bg-[#C44D34]",
  },
  daily: {
    label: "民间小事与生活日常",
    shortLabel: "民间小事",
    badgeClass: "bg-[#1F6E78]/10 text-[#16545C] border-[#1F6E78]/25",
    dotClass: "bg-[#1F6E78]",
  },
  culture: {
    label: "科教医疗与文化信仰",
    shortLabel: "科教文化",
    badgeClass: "bg-[#B8862D]/12 text-[#875F18] border-[#B8862D]/30",
    dotClass: "bg-[#B8862D]",
  },
  recent: {
    label: "2024–2026 最新现状",
    shortLabel: "近况观察",
    badgeClass: "bg-[#5B4B8A]/10 text-[#473970] border-[#5B4B8A]/25",
    dotClass: "bg-[#5B4B8A]",
  },
};

export const FIGURE_ROLE_META: Record<
  FigureRoleTag,
  { badgeClass: string; dotClass: string }
> = {
  历史关键人物: {
    badgeClass: "bg-[#C44D34]/10 text-[#A13822] border-[#C44D34]/25",
    dotClass: "bg-[#C44D34]",
  },
  冷战博弈者: {
    badgeClass: "bg-[#5B4B8A]/10 text-[#473970] border-[#5B4B8A]/25",
    dotClass: "bg-[#5B4B8A]",
  },
  文化思想符号: {
    badgeClass: "bg-[#B8862D]/12 text-[#875F18] border-[#B8862D]/30",
    dotClass: "bg-[#B8862D]",
  },
  当代民间群像: {
    badgeClass: "bg-[#1F6E78]/10 text-[#16545C] border-[#1F6E78]/25",
    dotClass: "bg-[#1F6E78]",
  },
};

export const SEASON_PRESETS = [
  {
    seasonNumber: 1,
    seasonTitle: "第一季：被距离与封锁遮蔽的岛屿",
    description: "从殖民独立、1959革命到当代大停电的宏观六部曲总纲",
  },
  {
    seasonNumber: 2,
    seasonTitle: "第二季：冷战暗战、制度肌理与街头生存学",
    description: "深入甘蔗糖厂、黑帮酒店、切·格瓦拉实验、CDR社区网与特殊时期求生术",
  },
  {
    seasonNumber: 3,
    seasonTitle: "第三季：省城风貌、文化密码与2026十字路口",
    description: "走出哈瓦那、追踪佛州流散社群、新家庭法、数字游民与多极世界新棋局",
  },
];

export const ERA_ORDER: EraId[] = [
  "pre-1959",
  "1959-1969",
  "1970-1989",
  "1990-2007",
  "2008-2020",
  "2021-2026",
];

export const ERA_LABELS: Record<EraId, string> = {
  "pre-1959": "1868–1958｜前传：马蒂、普拉特修正案、“糖罐子”与黑帮霓虹",
  "1959-1969": "1959–1969｜革命建政、街头动员与冷战对峙",
  "1970-1989": "1970–1989｜经互会黄金期、非洲出兵与奥乔亚案",
  "1990-2007": "1990–2007｜苏联解体、“特殊时期”奇招与木筏客外流",
  "2008-2020": "2008–2020｜有限放开、离线互联网与美古解冻回摆",
  "2021-2026": "2021–2026｜币制改革、私营崛起、大停电与多极博弈",
};

export const ERA_SHORT_LABELS: Record<EraId, string> = {
  "pre-1959": "1868–1958 前传",
  "1959-1969": "1959–1969 建政",
  "1970-1989": "1970–1989 冷战",
  "1990-2007": "1990–2007 特殊时期",
  "2008-2020": "2008–2020 调整期",
  "2021-2026": "2021–2026 当代",
};

export const EPISODE_STATUS_META: Record<
  EpisodeStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  planning: {
    label: "策划中",
    badgeClass: "bg-[#B8862D]/12 text-[#875F18] border-[#B8862D]/30",
    dotClass: "bg-[#B8862D]",
  },
  scripting: {
    label: "撰稿中",
    badgeClass: "bg-[#1F6E78]/10 text-[#16545C] border-[#1F6E78]/25",
    dotClass: "bg-[#1F6E78]",
  },
  filming: {
    label: "录制 / 剪辑中",
    badgeClass: "bg-[#C44D34]/10 text-[#A13822] border-[#C44D34]/25",
    dotClass: "bg-[#C44D34]",
  },
  published: {
    label: "已成片发布",
    badgeClass: "bg-emerald-700/10 text-emerald-800 border-emerald-700/25",
    dotClass: "bg-emerald-600",
  },
};

export const SEGMENT_ROLES = [
  "开篇引子",
  "时代背景",
  "主线叙事",
  "民间切片",
  "冷知识彩蛋",
  "多方对照",
  "收尾升华",
];

export const PHOTO_GALLERY = [
  {
    url: "https://images.pexels.com/photos/18747914/pexels-photo-18747914.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption:
      "哈瓦那街头行驶的1950年代美式老爷车（Almendrón）与殖民时期建筑",
    credit: "Mehmet Turgut Kirkgoz / Pexels",
    tag: "哈瓦那街头",
  },
  {
    url: "https://images.pexels.com/photos/22863899/pexels-photo-22863899.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption: "哈瓦那海滨大道（El Malecón）——本地人被称为“全城免费大客厅”",
    credit: "ray guesc / Pexels",
    tag: "公共空间",
  },
  {
    url: "https://images.pexels.com/photos/19300773/pexels-photo-19300773.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption: "雨后哈瓦那街巷中的人力三轮车与老式汽车共存的日常交通图景",
    credit: "Mehmet Turgut Kirkgoz / Pexels",
    tag: "日常通勤",
  },
  {
    url: "https://images.pexels.com/photos/31292291/pexels-photo-31292291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption: "日落时分的哈瓦那莫罗城堡与灯塔，隔海望向佛罗里达海峡",
    credit: "Osviel Rodriguez Valdés / Pexels",
    tag: "历史地标",
  },
  {
    url: "https://images.pexels.com/photos/11858215/pexels-photo-11858215.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption: "老城街巷中现场吹奏铜管的街头乐手——古巴松（Son）与爵士的日常回响",
    credit: "Mehmet Turgut Kirkgoz / Pexels",
    tag: "街头音乐",
  },
  {
    url: "https://images.pexels.com/photos/11410228/pexels-photo-11410228.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption: "蓝墙下抽着雪茄的哈瓦那老人——雪茄与朗姆酒构成了古巴的味觉符号",
    credit: "Mehmet Turgut Kirkgoz / Pexels",
    tag: "人文切片",
  },
  {
    url: "https://images.pexels.com/photos/16717009/pexels-photo-16717009.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption: "世界文化遗产特立尼达（Trinidad）殖民时期糖业繁荣留下的彩色老街",
    credit: "AXP Photography / Pexels",
    tag: "地方风貌",
  },
  {
    url: "https://images.pexels.com/photos/19760323/pexels-photo-19760323.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption: "特立尼达鹅卵石街道上的马车交通——省城至今常见的低油耗出行方式",
    credit: "Mehmet Turgut Kirkgoz / Pexels",
    tag: "省城日常",
  },
];

export const TIMELINE_SNAPSHOT_MATRIX = [
  {
    era: "1898（殖民终结与主权受限）",
    population: "约 157 万",
    economyAndCurrency: "西班牙殖民体系崩溃，美资快速接管糖厂、铁路与矿产；1901年《普拉特修正案》写入宪法",
    foodAndDaily: "独立战争“坚壁清野”后农村极度残破，黑奴1886年刚获解放，种植园劳工生活困苦",
    connectivityAndEnergy: "哈瓦那港成为美国军舰与商船枢纽，电报线连接佛罗里达，农村仍靠马车与煤油灯",
  },
  {
    era: "1958（革命前夜）",
    population: "约 680 万",
    economyAndCurrency: "1 比索 = 1 美元；蔗糖占出口 80%，美资主导电力与糖厂，哈瓦那霓虹赌场与农村贫穷极端撕裂",
    foodAndDaily: "城市中产消费接近美式生活，但农村蔗农半年“死季（Tiempo Muerto）”失业、文盲率约 20%",
    connectivityAndEnergy: "哈瓦那拥有拉美最早的彩色电视广播之一，农村大量地区尚未通电或通自来水",
  },
  {
    era: "1968（全面公有化与冷战高峰）",
    population: "约 830 万",
    economyAndCurrency: "“革命攻势”收归最后 5.5 万家私营小店；全岛进入高度计划经济，全民冲刺千万吨蔗糖目标",
    foodAndDaily: "基本医疗与教育彻底免费，街头私营餐馆与酒吧几乎清零，凭 La Libreta 配给本领生活物资",
    connectivityAndEnergy: "美苏对抗锁定，美国禁运持续加码，苏联油轮成为全岛电力命脉",
  },
  {
    era: "1985（经互会黄金期）",
    population: "约 1,010 万",
    economyAndCurrency: "高度国营化 + 苏联“石油换糖”高价补贴，古巴甚至能把富余苏联原油转卖赚取硬通货",
    foodAndDaily: "免费医疗与教育全面普及，成年人凭本稳定领取鸡肉、黄油、咖啡甚至成人礼蛋糕与啤酒",
    connectivityAndEnergy: "苏联供油支撑全国发电厂；家家收看国营电视、苏联动画片与拉美肥皂剧",
  },
  {
    era: "1994（特殊时期谷底）",
    population: "约 1,090 万",
    economyAndCurrency: "GDP 骤降约 1/3；美元合法化，CUC/CUP 双币制开启，Paladar 家庭私房菜与旅游业被迫萌芽",
    foodAndDaily: "严重营养短缺，成年人体重平均下降 5%–25%，街头流行百万辆中国自行车与屋顶有机菜园",
    connectivityAndEnergy: "每天停电长达 10–16 小时；几乎无民用互联网，信息全靠纸媒、短波广播与邻里串门",
  },
  {
    era: "2016（美古解冻高点）",
    population: "约 1,124 万",
    economyAndCurrency: "奥巴马访古、邮轮与 Airbnb 涌入；私营民宿（Casa Particular）与家庭餐馆迎来创纪录客流",
    foodAndDaily: "涉外旅游区繁荣，但拿 CUP 工资的医生/教师与收 CUC 小费从业者收入严重“脑体倒挂”",
    connectivityAndEnergy: "公园出现 ETECSA 刮刮卡 Wi-Fi 热点；《每周包裹》1TB 移动硬盘与 SNET 屋顶内网覆盖全岛",
  },
  {
    era: "2025–2026（当代深层变局）",
    population: "官方约 943 万（实际常住估算 ~800 万）",
    economyAndCurrency: "CUC 取消后高通胀持续，黑市汇率攀升；Mipyme 私营小店撑起零售供应，部分商业重新美元化",
    foodAndDaily: "私营小店货架齐全但一板鸡蛋约 3000 比索（接近退休者半月收入），配给本大幅缩水",
    connectivityAndEnergy: "已开通手机 4G、Transfermóvil 与远程接单，但全国电网发生至少 8 次崩溃，外省日供电常仅数小时",
  },
];
