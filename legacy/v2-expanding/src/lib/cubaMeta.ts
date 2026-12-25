export type CategoryId = "history" | "daily" | "culture" | "recent";
export type EraId =
  | "pre-1959"
  | "1959-1969"
  | "1970-1989"
  | "1990-2007"
  | "2008-2020"
  | "2021-2026";

export type EpisodeStatus = "planning" | "scripting" | "filming" | "published";

export interface SourceCitation {
  name: string;
  note: string;
  url?: string;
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
  episodeNumber: number;
  seasonTitle: string;
  title: string;
  subtitle: string;
  status: EpisodeStatus;
  targetDuration: string;
  openingHook: string;
  narrativeArc: string;
  bRollIdeas: string;
  items: EpisodeItemLink[];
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

export const ERA_ORDER: EraId[] = [
  "pre-1959",
  "1959-1969",
  "1970-1989",
  "1990-2007",
  "2008-2020",
  "2021-2026",
];

export const ERA_LABELS: Record<EraId, string> = {
  "pre-1959": "1898–1958｜前传：普拉特修正案、“糖罐子”与革命前夜",
  "1959-1969": "1959–1969｜革命建政与冷战对峙",
  "1970-1989": "1970–1989｜经互会时期、非洲出兵与马列尔船运",
  "1990-2007": "1990–2007｜苏联解体与“特殊时期”生存奇招",
  "2008-2020": "2008–2020｜有限放开、离线互联网与美古解冻回摆",
  "2021-2026": "2021–2026｜币制改革、私营崛起、大停电与外流潮",
};

export const ERA_SHORT_LABELS: Record<EraId, string> = {
  "pre-1959": "1898–1958 前传",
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
    era: "1958（革命前夜）",
    population: "约 680 万",
    economyAndCurrency: "1 比索 = 1 美元；蔗糖占出口 80%，美资主导电力与糖厂，城乡贫富极端分化",
    foodAndDaily: "城市消费接近美式生活，但农村季节性失业严重、文盲率约 20%",
    connectivityAndEnergy: "哈瓦那拥有拉美最早的电视广播，农村大量地区尚未通电",
  },
  {
    era: "1985（经互会黄金期）",
    population: "约 1,010 万",
    economyAndCurrency: "高度国营化 + 苏联石油换糖补贴；配给本覆盖肉蛋奶与生活消费品",
    foodAndDaily: "免费医疗与教育全面普及，成年人凭本稳定领取基础配给",
    connectivityAndEnergy: "苏联供油支撑全国发电厂；收看国营电视与苏联动画片",
  },
  {
    era: "1994（特殊时期谷底）",
    population: "约 1,090 万",
    economyAndCurrency: "GDP 骤降约 1/3；美元合法化，CUC/CUP 双币制开启，Paladar 私房菜萌芽",
    foodAndDaily: "严重营养短缺，成年人体重平均下降 5%–25%，街头流行中国自行车与屋顶种菜",
    connectivityAndEnergy: "每天停电长达十余小时；几乎无民用互联网，全靠纸媒与邻里串门",
  },
  {
    era: "2016（美古解冻高点）",
    population: "约 1,124 万",
    economyAndCurrency: "奥巴马访古、邮轮与 Airbnb 涌入；私营民宿与家庭餐馆迎来创纪录客流",
    foodAndDaily: "涉外旅游区繁荣，但拿 CUP 工资的医生/教师与收 CUC 小费从业者收入严重倒挂",
    connectivityAndEnergy: "公园出现 ETECSA 刮刮卡 Wi-Fi 热点；《每周包裹》1TB 移动硬盘覆盖全岛",
  },
  {
    era: "2025–2026（当代危机）",
    population: "官方约 943 万（实际估算 ~800 万）",
    economyAndCurrency: "CUC 取消后通胀高企；Mipyme 私营小店撑起零售供应，部分商业重新美元化",
    foodAndDaily: "私营小店货架齐全但一板鸡蛋约 3000 比索（接近退休者半月收入），配给本大幅缩水",
    connectivityAndEnergy: "已开通手机 4G 与本土电子钱包，但全国电网发生至少 8 次崩溃，外省日供电常仅数小时",
  },
];
