import type {
  SeedEpisode,
  SeedGlossaryTerm,
} from "@/data/initialCubaData";
import type {
  EpisodeStatus,
  EraId,
  FigureRoleTag,
  SourceCitation,
  ThreadMilestone,
} from "@/lib/cubaMeta";

export interface SeedExpandedEpisode extends SeedEpisode {
  seasonNumber: number;
  keyTakeaway: string;
  cliffhanger: string;
}

export interface SeedFigure {
  name: string;
  spanishName?: string;
  roleTag: FigureRoleTag;
  lifespan: string;
  era: EraId;
  debutEpisodeNumber: number | null;
  tagline: string;
  bioSummary: string;
  dramaticContrast: string;
  famousQuote?: string;
  sources: SourceCitation[];
  isStarred?: boolean;
}

export interface SeedNarrativeThread {
  code: string;
  title: string;
  colorHex: string;
  coreQuestion: string;
  keyMilestones: ThreadMilestone[];
}

export const EXTRA_GLOSSARY_TERMS: SeedGlossaryTerm[] = [
  {
    term: "Asere",
    literal: "老铁 / 兄弟（哈瓦那最地道的街头招呼）",
    explanation:
      "源自古巴非裔秘密社团 Abakuá 语，原意为“朋友/兄弟”。一句“¿Qué bolá, asere?”（最近咋样啊老铁）是哈瓦那街巷最接地气的开场白。",
    source: "Diccionario del Español de Cuba",
    categoryTag: "街头日常",
  },
  {
    term: "La Lucha",
    literal: "挣扎求生 / 拼搏（民间日常口头禅）",
    explanation:
      "官方口号里指“革命斗争”，但在古巴百姓日常对话里，“Estoy en la lucha”指的是“我每天也在想办法讨生活、搞物资、赚钱养家”。",
    source: "BBC / 田野语言学观察",
    categoryTag: "街头日常",
  },
  {
    term: "Fula",
    literal: "美元现金（街头黑市代称）",
    explanation:
      "在公开谈论美元敏感的年代或街头换汇暗语里，古巴人常把美元叫作 Fula、Verdes（绿票子）或 Guanajo（火鸡）。",
    source: "Reuters / 哈瓦那街头词汇",
    categoryTag: "经济制度",
  },
  {
    term: "Jinetero / Jinetera",
    literal: "字面意“骑师”，指面向游客拉客/陪游赚外汇者",
    explanation:
      "1990年代旅游业开放后出现的社会现象，从帮游客找私房菜、买便宜雪茄拿回扣，到灰色情感伴游，体现了外汇与比索巨大落差下的街头生态。",
    source: "NPR / 哈瓦那社会学田野",
    categoryTag: "街头日常",
  },
  {
    term: "Guajiro",
    literal: "古巴乡下农民 / 外省质朴人",
    explanation:
      "最初带有一点首都城里人对农村人的调侃，后来演变为古巴乡土音乐（Guajira，如名曲《关塔那摩姑娘》）与踏实勤劳乡民的文化象征。",
    source: "大英百科 / 古巴音乐档案",
    categoryTag: "文化民俗",
  },
  {
    term: "Chivato",
    literal: "告密者 / 街区“眼线”（民间俚语）",
    explanation:
      "带有强烈贬义的民间黑话，常用来私下指代过度热衷向 CDR 或治安部门打小报告的邻里。",
    source: "Freedom House / 口述史",
    categoryTag: "街头日常",
  },
  {
    term: "CDR",
    literal: "保卫革命委员会（街道社区基层组织）",
    explanation:
      "每条街都有的红色牌子站点，同时负责飓风疏散、疫苗接种统计、防登革热灭蚊与基层治安政治观察。",
    source: "MEDICC Review / Freedom House",
    categoryTag: "经济制度",
  },
  {
    term: "Derrumbe",
    literal: "塌楼 / 建筑坍塌",
    explanation:
      "在哈瓦那老城和中哈瓦那居民口中高频出现的揪心词汇，指年久失修、被海盐与暴雨侵蚀的百年老楼突然崩塌。",
    source: "AP / UNESCO",
    categoryTag: "街头日常",
  },
  {
    term: "Santería / Orisha",
    literal: "桑特里亚信仰 / 约鲁巴神灵",
    explanation:
      "西非奴隶将约鲁巴神灵（Orisha）藏在天主教圣徒外衣下形成的古巴混合信仰；新入门信徒（Iyawó）需穿一年纯白衣服。",
    source: "UNESCO 非物质文化遗产研究",
    categoryTag: "文化民俗",
  },
  {
    term: "Balsero",
    literal: "木筏客（乘自制浮具横渡佛罗里达海峡的偷渡者）",
    explanation:
      "尤指1994年“特殊时期”夏天用卡车内胎和泡沫塑料拼木筏冒死漂向迈阿密的数万古巴民众。",
    source: "Migration Policy Institute",
    categoryTag: "街头日常",
  },
  {
    term: "Paquetero",
    literal: "“每周包裹”硬盘分发员 / 离线信息快递员",
    explanation:
      "背着移动硬盘挨家挨户拷贝每周1TB美剧、软件、教程与体育赛事的民间文化物流职业。",
    source: "Columbia Journalism Review",
    categoryTag: "数字生活",
  },
  {
    term: "CUC / Chavito",
    literal: "已废止的可兑换比索（外汇券，民间俗称小查维托）",
    explanation:
      "1994–2021年曾与美元1:1挂钩的“旅游币/高级比索”，2021年元旦“零日币改”后正式退出流通，但老一辈口头仍会偶尔提起。",
    source: "BBC / Reuters",
    categoryTag: "经济制度",
  },
  {
    term: "Patana",
    literal: "浮动发电船（近年停靠港口的海上移动电厂）",
    explanation:
      "原本指港口驳船，2020年代起古巴人嘴里一提“La patana turca”，指的就是租来给哈瓦那和圣地亚哥应急发电的土耳其发电船。",
    source: "Reuters Energy",
    categoryTag: "经济制度",
  },
  {
    term: "Quinceañera (Los Quince)",
    literal: "15岁成人礼",
    explanation:
      "古巴少女人生最重要的仪式之一，无论经济多紧张，家庭往往会借钱或动用侨汇租宫廷蓬蓬裙与老爷车拍一套盛大写真。",
    source: "New York Times / NPR",
    categoryTag: "文化民俗",
  },
];

export const SEASON_1_META: Record<
  number,
  { seasonNumber: number; keyTakeaway: string; cliffhanger: string }
> = {
  1: {
    seasonNumber: 1,
    keyTakeaway:
      "古巴1959年革命不是凭空发生的意识形态突袭，而是半个世纪主权受限、单一蔗糖经济与黑帮赌场畸形繁荣积压后的总爆发。",
    cliffhanger:
      "美国全面禁运拉下铁幕，但谁也没想到，一年后这个小岛竟然把美苏两个超级大国直接推到了核战争的边缘——下集见《十月危机》！",
  },
  2: {
    seasonNumber: 1,
    keyTakeaway:
      "冷战中期的古巴靠苏联补贴建立了罕见的高福利与全民医疗教育，却也因为高度公有化和远征非洲埋下了经济单一化伏笔。",
    cliffhanger:
      "只要苏联的油轮源源不断开进哈瓦那港，这套体制就能体面运转——直到1991年圣诞节，克里姆林宫的红旗突然降下来了。",
  },
  3: {
    seasonNumber: 1,
    keyTakeaway:
      "“特殊时期”证明了古巴民间极其惊人的韧性与创造力（Resolver），但也迫使古巴开启了影响至今的旅游开放与双轨经济。",
    cliffhanger:
      "电灯亮起来、肚子勉强填饱之后，古巴年轻人开始面对另一个让他们抓狂的问题：全世界上网的时代来了，岛上却连一根民用宽带都没有。",
  },
  4: {
    seasonNumber: 1,
    keyTakeaway:
      "信息封锁和基建落后没有隔绝古巴人的好奇心，反而催生了地球上独一无二的“人类脚力互联网”与屋顶自治社区。",
    cliffhanger:
      "看完了数字奇观，如果今天你真的走下飞机站在哈瓦那街头，究竟还有哪些只有本地人才懂的文化暗语和街头秘密？",
  },
  5: {
    seasonNumber: 1,
    keyTakeaway:
      "古巴的魅力在于极强的文化混合度：非洲神灵、西班牙语诗歌、雪茄工厂读书声、医疗外交与百年唐人街，共同塑造了坚韧又浪漫的国民性。",
    cliffhanger:
      "2016年奥巴马飞到哈瓦那握手的那一刻，全岛以为好日子终于来了——可为什么十年后的2026年，古巴反而迎来了史上最严重的大停电与外流潮？",
  },
  6: {
    seasonNumber: 1,
    keyTakeaway:
      "2021–2026年的古巴正在经历建政以来最深刻的转型阵痛：旧配给体制无力维系，私营经济野蛮生长，而能源与人口危机悬而未决。",
    cliffhanger:
      "第一季我们走完了1898–2026百年主线；从第二季开始，我们要把镜头拉近，拆解黑帮、切·格瓦拉、街道大妈和海峡对岸的隐秘暗战！",
  },
};

export const EXTRA_EPISODES: SeedExpandedEpisode[] = [
  // ========================
  // 第二季：冷战暗战、制度肌理与街头生存学（EP07–EP12）
  // ========================
  {
    seasonNumber: 2,
    episodeNumber: 7,
    seasonTitle: "第二季：冷战暗战、制度肌理与街头生存学",
    title: "第7集｜1898 沉船谎言、黑帮峰会与《教父2》：革命前夜的哈瓦那底片",
    subtitle: "独立战争、废奴、黄色新闻、1940进步宪法与巴蒂斯塔的赌场帝国",
    status: "planning" as EpisodeStatus,
    targetDuration: "22–26 分钟",
    keyTakeaway:
      "要理解1959年为什么那么多古巴中产也支持革命，必须看懂1898年被美国摘桃子的主权创伤，以及1950年代黑手党在哈瓦那建立的腐败赌场王国。",
    openingHook:
      "“请提供照片，我来提供战争”——在所有教科书都讲烂的1959年之前，古巴其实早早经历了报纸煽动的美西战争、拉美最先进的1940宪法，以及《教父2》里真实的黑手党哈瓦那分赃峰会。",
    narrativeArc:
      "1) 从1868十年战争与1886迟来废奴讲起，引出国父何塞·马蒂；2) 还原1898“缅因号”爆炸案与赫斯特黄色新闻；3) 拆解1940年进步宪法为何被巴蒂斯塔1952政变亲手撕毁；4) 梅耶·兰斯基与哈瓦那里维埃拉酒店的黑帮黄金十年；5) 用海明威在哈瓦那最后20年的见证作为时代收尾。",
    bRollIdeas:
      "1898《纽约新闻报》夸张头版插画、何塞·马蒂广场雕像、里维埃拉酒店复古霓虹、海明威小比希亚庄园打字机特写。",
    cliffhanger:
      "革命者冲进了哈瓦那赌场砸碎老虎机，但接下来要怎么管理一个国家？两位最核心的灵魂人物之一——切·格瓦拉，准备把银行和工厂变成一场浪漫实验室。",
    items: [
      {
        code: "41",
        segmentRole: "时代背景",
        angleNote: "十年战争、1886废奴与马蒂提前警告美国吞并的历史伏笔",
      },
      {
        code: "42",
        segmentRole: "主线叙事",
        angleNote: "《缅因号》爆炸与现代媒体煽动战争的第一课",
      },
      {
        code: "43",
        segmentRole: "主线叙事",
        angleNote: "反常识：卡斯特罗1953起义最初要求的是恢复《1940宪法》",
      },
      {
        code: "44",
        segmentRole: "开篇引子",
        angleNote: "梅耶·兰斯基1946哈瓦那峰会与《教父2》现实原型",
      },
      {
        code: "45",
        segmentRole: "收尾升华",
        angleNote: "海明威见证了繁华的1950s，也见证了1960年美古彻底决裂",
      },
    ],
  },
  {
    seasonNumber: 2,
    episodeNumber: 8,
    seasonTitle: "第二季：冷战暗战、制度肌理与街头生存学",
    title: "第8集｜T恤之外的切·格瓦拉：央行行长的浪漫实验与“彼得潘儿童”的泪水",
    subtitle: "1960–1967 理想主义的另一面：道德激励经济、UMAP 劳动营与骨肉离散",
    status: "planning" as EpisodeStatus,
    targetDuration: "24–28 分钟",
    keyTakeaway:
      "革命建政的头八年充满了狂飙突进的理想主义，也伴随着极其沉重的经济失算、意识形态规训与数万家庭的骨肉分离。",
    openingHook:
      "切·格瓦拉在古巴新钞票上只签了一个傲娇的昵称“Che”，甚至周末亲自去砍甘蔗；但同一时期，1.4万名古巴中产孩子脖子上挂着名牌，哭着独自登上了飞往迈阿密的飞机。",
    narrativeArc:
      "1) 切·格瓦拉的央行与工业部岁月：“新人”理论为何在经济规律前撞墙；2) 1960–1962“彼得潘行动”1.4万儿童独自赴美的冷战创伤；3) 1965–1968 UMAP劳动营对宗教与性少数青年的伤痕；4) 对比1961扫盲运动，呈现一代古巴青年的截然不同命运。",
    bRollIdeas:
      "1961年印有“Che”签名的古巴比索钞票、迈阿密机场孤身儿童档案照、切·格瓦拉周末志愿劳动黑白纪录片。",
    cliffhanger:
      "当理想与审查同时落地到街头巷尾，普通古巴人每天推开门面对的，是一个怎样事无巨细的基层社区网？",
    items: [
      {
        code: "47",
        segmentRole: "主线叙事",
        angleNote: "深入拆解切·格瓦拉“道德激励 vs 物质刺激”辩论及出走内幕",
      },
      {
        code: "46",
        segmentRole: "多方对照",
        angleNote: "14,048名“彼得潘儿童”：海峡两岸最痛的代际记忆之一",
      },
      {
        code: "49",
        segmentRole: "民间切片",
        angleNote: "UMAP劳动营与后来《草莓与巧克力》电影、2010卡斯特罗道歉",
      },
      {
        code: "03",
        segmentRole: "时代背景",
        angleNote: "与“彼得潘行动”同龄的留守少年，正提着马灯走上深山扫盲",
      },
    ],
  },
  {
    seasonNumber: 2,
    episodeNumber: 9,
    seasonTitle: "第二季：冷战暗战、制度肌理与街头生存学",
    title: "第9集｜街道大妈、零伤亡台风与在红线边跳舞的电影人：古巴体制的毛细血管",
    subtitle: "拆解普通人怎么在高度组织化的社区、民防体系与文化审查缝隙里生活",
    status: "planning" as EpisodeStatus,
    targetDuration: "20–25 分钟",
    keyTakeaway:
      "古巴基层组织（CDR）与民防系统是一把双刃剑：它能创造联合国称赞的“台风零死亡奇迹”，也能把邻里生活变成透明的玻璃缸。",
    openingHook:
      "同样遭遇五级超级飓风，为什么隔壁海地伤亡惨重、美国新奥尔良一片混乱，穷得叮当响的古巴却能安全转移上百万人几乎零死亡？秘密就在每条街挂着红牌子的“街道大妈”手里。",
    narrativeArc:
      "1) 从每条街都有的 CDR 讲起：它既管打疫苗、查灭蚊，也管写政治评语；2) 联合国点名学习的古巴“全民台风疏散奇迹”；3) 切入精神世界：ICAIC 新古巴电影如何用《低度开发的回忆》在审查红线边缘犀利自嘲；4) 顺带聊聊免费全民教育与基层家庭医生体系的真实日常。",
    bRollIdeas:
      "哈瓦那街角褪色的 CDR 铁牌、热带飓风卫星云图与疏散大巴、1968《低度开发的回忆》黑白胶片片段、手绘电影海报。",
    cliffhanger:
      "这套基层组织在苏联输血年代运转如钟表，但就在柏林墙倒塌前几个月的1989年夏天，一场震惊全岛的将军枪决案突然打破了表面的平静。",
    items: [
      {
        code: "48",
        segmentRole: "开篇引子",
        angleNote: "CDR 的双重面孔：互助站还是监视雷达？",
      },
      {
        code: "55",
        segmentRole: "主线叙事",
        angleNote: "联合国教科文/减灾署反复研究的古巴防灾奇迹",
      },
      {
        code: "50",
        segmentRole: "文化彩蛋",
        angleNote: "电影学院 ICAIC 与巡回卡车露天电影院的文化辐射",
      },
      {
        code: "17",
        segmentRole: "时代背景",
        angleNote: "家庭医生就住在街区诊所楼上：预防医学如何嵌入社区",
      },
    ],
  },
  {
    seasonNumber: 2,
    episodeNumber: 10,
    seasonTitle: "第二季：冷战暗战、制度肌理与街头生存学",
    title: "第10集｜1989将军枪决、木筏横渡海峡与委内瑞拉的二十年续命",
    subtitle: "从苏联撤退到“第二个石油奶妈”：1989–2015 古巴外援依赖症的两次轮回",
    status: "planning" as EpisodeStatus,
    targetDuration: "22–26 分钟",
    keyTakeaway:
      "从苏联到委内瑞拉，古巴半个世纪的稳定高度依赖外部低价原油输血；每次外援一断，民间就会被迫迸发出惊人的求生与偷渡浪潮。",
    openingHook:
      "1989年夏天，全古巴人守在电视机前看昔日“安哥拉英雄”奥乔亚将军受审被枪决；五年后，3.5万古巴人把卡车内胎绑在一起，直接漂进了鲨鱼出没的佛罗里达海峡。",
    narrativeArc:
      "1) 1989“1号案件”奥乔亚将军审判：冷战末日的军政震荡；2) 1994海滨大道骚乱与“木筏客（Balseros）”危机、“湿脚干脚政策”22年博弈；3) 转折点：2000年查韦斯出现，“石油换医生”每天10万桶原油如何把古巴从停电泥潭拉起；4) 埋下伏笔：这种外部输血到底培养了什么隐患？",
    bRollIdeas:
      "1989法庭审判电视录像截图感画面、1994卡车轮胎木筏老照片、委内瑞拉油轮停靠西恩富戈斯港、医护人员出发援助画面。",
    cliffhanger:
      "油轮救活了发电厂，但1994年被迫引入的“美元与双币制”却在古巴社会内部劈出了一道奇特的裂痕：为什么神经外科医生不如开老爷车的赚钱？",
    items: [
      {
        code: "51",
        segmentRole: "开篇引子",
        angleNote: "奥乔亚将军案的公开审判与至今未解的政治争议",
      },
      {
        code: "52",
        segmentRole: "主线叙事",
        angleNote: "1994木筏客与延续到2017年的“湿脚干脚”奇特移民法",
      },
      {
        code: "53",
        segmentRole: "主线叙事",
        angleNote: "查韦斯“石油换医生”同盟如何支撑起2000–2015相对稳定期",
      },
      {
        code: "11",
        segmentRole: "多方对照",
        angleNote: "CUC 与 CUP 双币制在此时彻底定型，为“脑体倒挂”埋雷",
      },
    ],
  },
  {
    seasonNumber: 2,
    episodeNumber: 11,
    seasonTitle: "第二季：冷战暗战、制度肌理与街头生存学",
    title: "第11集｜倒立的金字塔：为什么古巴医生去端盘子，机械师用洗发水瓶修70岁老车？",
    subtitle: "“脑体倒挂”经济学与世界最硬核的地下手工机械、换房和土发明帝国",
    status: "planning" as EpisodeStatus,
    targetDuration: "20–24 分钟",
    keyTakeaway:
      "双轨价格与外汇管制催生了古巴独有的“倒立金字塔”社会结构，同时也练就了全岛无可匹敌的手工修理与民间资源再分配网络。",
    openingHook:
      "在哈瓦那，给你端莫希托的酒保可能是大学物理学讲师，开1955年雪佛兰的老司机可能是心脏外科大夫——更离谱的是，他车里的刹车油壶是一个喝完的洗发水瓶。",
    narrativeArc:
      "1) 深度拆解“La Pirámide Invertida（倒立的金字塔）”工资与小费体系；2) 探访哈瓦那地下老爷车修车铺：手工车床、移植现代柴油机与3D打印；3) 盘点民间黑科技：洗衣机风扇、塑料袋融化当胶水、屋顶夹层“烤肉架”；4) 这些“穷出来的智慧”背后有哪些心酸的代价？",
    bRollIdeas:
      "修车师傅掀开生锈雪佛兰引擎盖、车床加工金属齿轮火花、老宅客厅搭出的木质夹层阁楼、手工小摊零件展示。",
    cliffhanger:
      "靠着手工与小费，哈瓦那人熬过了严冬；但如果你走出旅游区和明信片里的彩色广场，抬头看看百年老楼的阳台，你会发现另一场“看不见的危机”。",
    items: [
      {
        code: "56",
        segmentRole: "开篇引子",
        angleNote: "“倒立的金字塔”：医生、教授与游客服务业收入悬殊对比",
      },
      {
        code: "59",
        segmentRole: "主线叙事",
        angleNote: "没有官方配件供应，怎么让几万辆1950s美国车跑70年",
      },
      {
        code: "35",
        segmentRole: "民间切片",
        angleNote: "全岛通行的硬核手艺与“Resolver”精神实录",
      },
      {
        code: "34",
        segmentRole: "民间切片",
        angleNote: "住宅不能自由买卖时期演出的换房大会与客厅造阁楼",
      },
    ],
  },
  {
    seasonNumber: 2,
    episodeNumber: 12,
    seasonTitle: "第二季：冷战暗战、制度肌理与街头生存学",
    title: "第12集｜明信片背面：中哈瓦那的“塌楼危机”、15岁公主裙与再苦也要的体面",
    subtitle: "遗产修复与危房坍塌的赛跑，以及古巴人在匮乏中对仪式感的极致执着",
    status: "planning" as EpisodeStatus,
    targetDuration: "18–23 分钟",
    keyTakeaway:
      "哈瓦那不是只有加勒比海风与复古滤镜；老楼在海风中随时可能崩塌，但古巴人依然愿意花一年工资给15岁女儿租一套蓬蓬裙拍照。",
    openingHook:
      "游客在哈瓦那老城举着相机拍下五彩斑斓的殖民阳台，却不知道本地人雨季走路必须贴着马路中间——因为他们最怕那个词叫 Derrumbe（塌楼）。",
    narrativeArc:
      "1) 对比修复一新的景区老广场与木桩顶阳台的中哈瓦那危房区；2) 历史学家办公室“以旅游养遗产”模式为何难救全城；3) 转入情感反差：哪怕停电物价飞涨，15岁成人礼（Los Quince）写真依然全城盛行；4) 为什么古巴人对体面、音乐与打扮如此执着？",
    bRollIdeas:
      "木桩支撑的危楼外墙、海风吹拂的老城剥落石灰、下午4点广场上穿着梦幻蓬蓬裙拍15岁写真的女孩与围观家人。",
    cliffhanger:
      "第二季我们钻进了哈瓦那的街巷与体制毛细血管；第三季，我们要离开哈瓦那，去看看圣地亚哥的狂欢鼓声、迈阿密的小哈瓦那，以及2026年的十字路口！",
    items: [
      {
        code: "54",
        segmentRole: "开篇引子",
        angleNote: "海沙石灰建造的老楼宿命与 UNESCO 遗产修复赛跑",
      },
      {
        code: "60",
        segmentRole: "民间切片",
        angleNote: "再苦不能苦了“十五岁”：借钱与靠侨汇也要拍的成人礼",
      },
      {
        code: "33",
        segmentRole: "文化彩蛋",
        angleNote: "从《乐满哈瓦那》老乐手看古巴人骨子里的优雅与尊严",
      },
      {
        code: "21",
        segmentRole: "收尾升华",
        angleNote: "夜晚坐在海滨大道上吹海风：哪怕家里停电，公共客厅永远热闹",
      },
    ],
  },

  // ========================
  // 第三季：省城风貌、文化密码与2026十字路口（EP13–EP18）
  // ========================
  {
    seasonNumber: 3,
    episodeNumber: 13,
    seasonTitle: "第三季：省城风貌、文化密码与2026十字路口",
    title: "第13集｜“哈瓦那不是古巴”：圣地亚哥的康加鼓、牛耕烟草谷与糖业幽灵",
    subtitle: "东西横跨1250公里！走出首都看西部比尼亚莱斯、中部特立尼达与东方省",
    status: "planning" as EpisodeStatus,
    targetDuration: "20–25 分钟",
    keyTakeaway:
      "古巴首都是窗口，但真正决定国家底色与能源承受力的，是广大的“内地省城（El Interior）”与东西部巨大差异。",
    openingHook:
      "古巴本地人有句大实话：“哈瓦那不是古巴。”当哈瓦那一天停电4小时时，东边的圣地亚哥可能正经历一天停电18小时——可偏偏那里跳着全岛最火热的狂欢舞。",
    narrativeArc:
      "1) 从西部比尼亚莱斯山谷讲起：为什么顶级雪茄烟叶必须用黄牛耕地；2) 中部特立尼达与西恩富戈斯：昔日糖业暴富殖民遗梦与今天的马车省城；3) 东部“英雄城”圣地亚哥：革命发源地、最浓厚的非裔康加鼓文化、也是卡斯特罗最后长眠处；4) 外省与首都的能源与物资鸿沟。",
    bRollIdeas:
      "比尼亚莱斯红土烟田与喀斯特山峰、特立尼达鹅卵石马车、圣地亚哥火节康加鼓游行、公墓卫兵换岗。",
    cliffhanger:
      "其实，还有一个“隐藏的第16个古巴省份”根本不在古巴岛上——它就在向北370公里之外的美国佛罗里达。",
    items: [
      {
        code: "57",
        segmentRole: "主线叙事",
        angleNote: "全集主骨架：东西部地理、文化与供电不均的深刻差异",
      },
      {
        code: "32",
        segmentRole: "民间切片",
        angleNote: "比尼亚莱斯烟农到哈瓦那工厂朗读者的雪茄全链条",
      },
      {
        code: "30",
        segmentRole: "时代背景",
        angleNote: "特立尼达百年彩色老宅背后的糖业暴富史",
      },
    ],
  },
  {
    seasonNumber: 3,
    episodeNumber: 14,
    seasonTitle: "第三季：省城风貌、文化密码与2026十字路口",
    title: "第14集｜海湾另一边的“小哈瓦那”：150万古巴裔如何左右白宫与美国大选？",
    subtitle: "迈阿密第八街多米诺公园、院外游说集团与两代古巴移民的爱恨分歧",
    status: "planning" as EpisodeStatus,
    targetDuration: "22–26 分钟",
    keyTakeaway:
      "理解美古关系为什么60多年解不开死结，不能只看哈瓦那与华盛顿，必须走进迈阿密的“小哈瓦那”。",
    openingHook:
      "在美国迈阿密第八街的多米诺公园里，几位穿花衬衫下棋的古巴老头，背后其实撬动着美国总统大选摇摆州佛罗里达的选票，以及白宫对哈瓦那长达64年的贸易禁运。",
    narrativeArc:
      "1) 走进迈阿密小哈瓦那：复刻1950s哈瓦那的雪茄店、多米诺公园与西语电台；2) 回溯四波流亡潮如何锻造出强硬的院外游说力量（CANF 与《赫尔姆斯-伯顿法》）；3) 对比“老流亡派”与近年赴美“新移民”的代际裂痕；4) 岛内老人靠迈阿密汇款活命，政治却互相死锁的讽刺现实。",
    bRollIdeas:
      "迈阿密 Calle Ocho 街景、多米诺公园老头、1996《赫尔姆斯-伯顿法》签署新闻、美墨边境尼加拉瓜航线地图。",
    cliffhanger:
      "海峡两岸在政治上针锋相对，但有一种密码却同时在哈瓦那和迈阿密的暗处悄然流淌——非裔神灵、拉美棒球与百年朗姆酒商标战。",
    items: [
      {
        code: "58",
        segmentRole: "主线叙事",
        angleNote: "小哈瓦那流散政治如何锁定美国对古立法",
      },
      {
        code: "46",
        segmentRole: "时代背景",
        angleNote: "彼得潘一代流亡者为何成为最坚定的政治强硬派",
      },
      {
        code: "40",
        segmentRole: "民间切片",
        angleNote: "尽管政治封锁，海峡两岸的手机充值与侨汇从未中断",
      },
      {
        code: "36",
        segmentRole: "多方对照",
        angleNote: "百加得（流亡古巴家族）vs 古巴国营酒厂：哈瓦那俱乐部商标大战",
      },
    ],
  },
  {
    seasonNumber: 3,
    episodeNumber: 15,
    seasonTitle: "第三季：省城风貌、文化密码与2026十字路口",
    title: "第15集｜从劳动营到全拉美最进步的《新家庭法》：古巴社会的隐秘撕裂与平权",
    subtitle: "60年社会观念剧变、福音派教会崛起，以及“法律写在纸上，子女却在海外”的悖论",
    status: "planning" as EpisodeStatus,
    targetDuration: "18–23 分钟",
    keyTakeaway:
      "古巴在性别与婚姻议题上完成了从1965年高压规训到2022年全民公投平权的戏剧性大反转，但背后也折射出宗教反弹与老龄化焦虑。",
    openingHook:
      "2022年秋天，古巴举行了一次罕见的全民公投：66.85%的民众投下赞成票，一夜之间合法化了同性婚姻、收养和非商业代孕——而在60年前，这个国家还曾把同性恋送进铁丝网劳动营。",
    narrativeArc:
      "1) 回顾1965 UMAP 与1993《草莓与巧克力》带来的观念破冰；2) 玛丽埃拉·卡斯特罗与十几年性教育平权游说；3) 2022公投现场：罕见的33%反对票来自哪里？（新兴福音派教会与传统保守家庭）；4) 深度追问：法案里写着“加强老人照护权”，可年轻人走了，谁来照顾古巴的老人？",
    bRollIdeas:
      "2022公投投票箱画面、哈瓦那彩虹旗游行与街头教会建筑并置、老城门廊里坐在摇椅上的白发老人。",
    cliffhanger:
      "留下来的年轻人里，有一批不甘心只靠亲戚汇款，也没有坐木筏离开的人——他们正在断网停电的公寓阳台上，用加密钱包向欧美公司接单。",
    items: [
      {
        code: "61",
        segmentRole: "主线叙事",
        angleNote: "2022《新家庭法》公投细节与罕见的公开社会辩论",
      },
      {
        code: "49",
        segmentRole: "时代背景",
        angleNote: "对照1965–1968 UMAP历史，突出60年观念反转戏剧性",
      },
      {
        code: "64",
        segmentRole: "收尾升华",
        angleNote: "法案保护老人，现实却是拉美最快老龄化与“空巢老城”",
      },
    ],
  },
  {
    seasonNumber: 3,
    episodeNumber: 16,
    seasonTitle: "第三季：省城风貌、文化密码与2026十字路口",
    title: "第16集｜阳台上挂着太阳能板的程序员：2026 古巴年轻人的“加密美元求生网”",
    subtitle: "没有 PayPal、没有 Visa、频繁大停电，如何用 VPN、USDT 与私营小店重构生活？",
    status: "planning" as EpisodeStatus,
    targetDuration: "20–24 分钟",
    keyTakeaway:
      "在传统旅游与国营配给双双失灵的2020年代，古巴年轻技术阶层与私营 Mipyme 正用加密资产、移动电源和数字外包悄悄长出一套平行市场。",
    openingHook:
      "在哈瓦那，没有 PayPal、Visa 卡全岛失效、每天可能停电十小时——但一批20多岁的古巴程序员，靠阳台的太阳能锂电池、VPN 和 USDT 稳定币，正远程给伦敦和硅谷的甲方写代码。",
    narrativeArc:
      "1) 回顾古巴 IT 教育红利：免费的哈瓦那信息科学大学（UCI）培养了大量高素质工程师；2) 拆解“无银行卡如何接单”：VPN + Freelancer + 波场 USDT + Telegram 本土换现群；3) 2021–2026 Mipyme 私营小店与数字游民共同构筑的新阶层分化；4) 对比依然守着国营薪水与老配给本的退休老人。",
    bRollIdeas:
      "公寓阳台架设光伏板和便携储能电源、手机屏上的 Transfermóvil 与加密钱包界面、货架满满但标价数千比索的 Mipyme 小店。",
    cliffhanger:
      "民间在用尽浑身解数自我造血，而国家层面在2024–2026年也做出了前所未有的外交转向：俄罗斯核潜艇开进了哈瓦那港，古巴加入了金砖伙伴国。",
    items: [
      {
        code: "62",
        segmentRole: "开篇引子",
        angleNote: "古巴独立开发者用 VPN 与加密稳定币绕过金融封锁实录",
      },
      {
        code: "24",
        segmentRole: "主线叙事",
        angleNote: "私营 Mipyme 崛起与本土阶层撕裂",
      },
      {
        code: "28",
        segmentRole: "冷知识彩蛋",
        angleNote: "为什么美国游客刷不了 Visa，俄罗斯游客却能刷 Mir 卡？",
      },
      {
        code: "40",
        segmentRole: "民间切片",
        angleNote: "国营短信钱包 Transfermóvil 如何与地下换汇网共存",
      },
    ],
  },
  {
    seasonNumber: 3,
    episodeNumber: 17,
    seasonTitle: "第三季：省城风貌、文化密码与2026十字路口",
    title: "第17集｜俄国核潜艇、土耳其发电船与金砖伙伴国：2026 地缘棋盘上的古巴",
    subtitle: "8次全国大停电与委内瑞拉变局后，俄罗斯、中国光伏与多极南方如何重塑古巴命运？",
    status: "planning" as EpisodeStatus,
    targetDuration: "22–26 分钟",
    keyTakeaway:
      "当委内瑞拉油轮难以为继、美古短暂解冻化为泡影，2024–2026年的古巴正在依靠土耳其浮动电厂、中国光伏与俄罗斯合作艰难托底。",
    openingHook:
      "2024年夏天俄罗斯核潜艇“喀山号”浮出哈瓦那港水面；2025年元旦古巴成为金砖伙伴国；海湾里还常年停着7艘租来的土耳其发电船——70年前的岛国棋局，换了全新剧本。",
    narrativeArc:
      "1) 复盘2024年底至2026年初的全国大停电与委内瑞拉能源断供危机；2) 土耳其海上移动发电厂（Patanas）如何以高昂代价勉强稳住哈瓦那灯火；3) 2024俄舰访古、Mir 银行卡与2025金砖伙伴国身份的象征与现实意义；4) 中国大型光伏电站援助与中古60年历史情谊的当代延续。",
    bRollIdeas:
      "2024年俄罗斯舰艇驶过莫罗城堡画面、港口内巨大的土耳其发电船烟囱、新建成的中资太阳能光伏阵列航拍、夜晚灯火闪烁的哈瓦那。",
    cliffhanger:
      "聊了17集历史、政治、货币、音乐、网络和地缘，最后一集大结局，我们不预测未来，只回答一个观众最常问的问题：古巴到底“好”还是“坏”？",
    items: [
      {
        code: "63",
        segmentRole: "开篇引子",
        angleNote: "俄舰靠港、金砖伙伴国与土耳其发电船构成的新生存三角",
      },
      {
        code: "26",
        segmentRole: "主线叙事",
        angleNote: "8次全国电网崩溃背后的60年老电厂零件困境",
      },
      {
        code: "27",
        segmentRole: "时代背景",
        angleNote: "2025短暂移出支恐名单又迅速回摆、2026燃料封锁升级",
      },
      {
        code: "20",
        segmentRole: "收尾升华",
        angleNote: "从1868古巴华人独立战争英雄到2025中资光伏园区的百年对照",
      },
    ],
  },
  {
    seasonNumber: 3,
    episodeNumber: 18,
    seasonTitle: "第三季：省城风貌、文化密码与2026十字路口",
    title: "第18集｜大结局：在废墟与歌声之间，为什么古巴总能“搞定它（Resolver）”？",
    subtitle: "全系列总回望：百年理想主义的遗产与代价、人口空巢危机与未完待续的加勒比之梦",
    status: "planning" as EpisodeStatus,
    targetDuration: "25–30 分钟",
    keyTakeaway:
      "古巴不是非黑即白的政治标语，也不是只有复古明信片的浪漫乌托邦；它是一个在结构性封锁与体制僵化夹缝中，依靠惊人民间韧性顽强呼吸的真实社会。",
    openingHook:
      "拍完、写完这整整18集古巴，如果你问我用一个词总结这个岛屿——不是革命，也不是贫困，而是街角老人笑着对你说出的那句西语：¡Vamos a resolver!（总会有办法搞定的！）",
    narrativeArc:
      "1) 串起全系列六大暗线：糖与能源、双轨货币、90英里海峡、离线连通、文化幽默与制度摩擦；2) 直面2026年最沉重的“空巢老城”人口结构与代际告别；3) 回望马蒂、扫盲少年、《乐满哈瓦那》乐手与今天在阳台接单的年轻程序员；4) 开放式结尾：无论制度未来走向何方，这片土地的歌声和韧性永远不会被封锁。",
    bRollIdeas:
      "全系列18集经典空镜混剪：1950老爷车、海滨大道黄昏、雪茄厂朗读者、停电夜晚的点点烛光与吉他合唱。",
    cliffhanger:
      "（全系列三季收官，可预留番外篇：古巴旅行避坑实操指南 / 古巴电影片单与歌单推荐）",
    items: [
      {
        code: "64",
        segmentRole: "主线叙事",
        angleNote: "人口外流与拉美最快老龄化：古巴面向未来的最大隐忧",
      },
      {
        code: "25",
        segmentRole: "时代背景",
        angleNote: "从1124万跌向800万实际常住人口的十年曲线",
      },
      {
        code: "35",
        segmentRole: "民间切片",
        angleNote: "再次点题 Resolver：贯穿百年的民间生存哲学",
      },
      {
        code: "33",
        segmentRole: "收尾升华",
        angleNote: "用《乐满哈瓦那》音乐精神完成全系列情感收束",
      },
    ],
  },
];

export const INITIAL_FIGURES: SeedFigure[] = [
  {
    name: "何塞·马蒂",
    spanishName: "José Martí",
    roleTag: "文化思想符号",
    lifespan: "1853–1895",
    era: "pre-1959",
    debutEpisodeNumber: 1,
    tagline: "诗人、记者与古巴国父，《关塔那摩姑娘》词作者",
    bioSummary:
      "16岁因反抗西班牙殖民被流放，常年在纽约当记者与教师期间组建古巴革命党。1895年执意回国参战，在多斯里奥斯战役中骑白马冲锋阵亡，年仅42岁。",
    dramaticContrast:
      "哈瓦那政府与迈阿密流亡派彼此水火不容，但双方竟然共同把同一位何塞·马蒂奉为精神导师——岛内广场有他的雕像，美国对古官方电台也叫“马蒂广播电台”。",
    famousQuote: "我愿与大地的穷苦人同甘共苦（Con los pobres de la tierra quiero yo mi suerte echar）。",
    sources: [
      { name: "大英百科全书 / José Martí", note: "生平与思想档案" },
    ],
    isStarred: true,
  },
  {
    name: "菲德尔·卡斯特罗",
    spanishName: "Fidel Castro",
    roleTag: "历史关键人物",
    lifespan: "1926–2016",
    era: "1959-1969",
    debutEpisodeNumber: 1,
    tagline: "律师出身的游击领袖与近半个世纪的古巴最高领导人",
    bioSummary:
      "1953年率众攻打蒙卡达兵营失败入狱，出狱流亡墨西哥后乘“格拉玛号”登陆马埃斯特腊山打游击，1959年元旦推翻巴蒂斯塔并执掌古巴至2006年因病交棒。",
    dramaticContrast:
      "出身富裕种植园主家庭、在耶稣会贵族学校读过书，还曾向美国总统罗斯福写信要10美元纸币；却在冷战中撑过600多次CIA暗杀企图、熬走10位美国总统。",
    famousQuote: "谴责我吧，这没有关系，历史将宣判我无罪！",
    sources: [
      { name: "BBC / Fidel Castro Obituary", note: "执政49年历史评价" },
    ],
    isStarred: true,
  },
  {
    name: "切·格瓦拉",
    spanishName: "Ernesto 'Che' Guevara",
    roleTag: "冷战博弈者",
    lifespan: "1928–1967",
    era: "1959-1969",
    debutEpisodeNumber: 1,
    tagline: "阿根廷医生、古巴央行行长与全球反叛文化符号",
    bioSummary:
      "年轻时骑摩托车环游南美目睹底层贫困，在墨西哥结识卡斯特罗兄弟后加入古巴革命。建政后担任央行行长与工业部长力推激进道德激励经济，1965年辞职赴海外打游击并在玻利维亚遇害。",
    dramaticContrast:
      "全世界的文艺青年都把他的头像印在消费主义T恤上卖钱，但他在古巴当央行行长时却痛恨金钱、在钞票上只签“Che”，并因经济实验受挫和苏古分歧而决然出走。",
    famousQuote: "让我们面对现实，让我们忠于理想（Seamos realistas y hagamos lo imposible）。",
    sources: [
      { name: "Jon Lee Anderson 传记", note: "古巴工业部与玻利维亚档案" },
    ],
    isStarred: true,
  },
  {
    name: "富尔亨西奥·巴蒂斯塔",
    spanishName: "Fulgencio Batista",
    roleTag: "历史关键人物",
    lifespan: "1901–1973",
    era: "pre-1959",
    debutEpisodeNumber: 1,
    tagline: "从平民速记员中士、民选进步总统到黑帮保护伞的悲剧独裁者",
    bioSummary:
      "混血铁路工人之子，1933年发动“中士政变”崛起；1940年通过公平选举当选总统并颁布进步宪法；1952年因选情无望发动军事政变建立独裁，1959年除夕携巨款乘机逃亡海外。",
    dramaticContrast:
      "古巴历史上竟是同一位巴蒂斯塔：前半生是底层逆袭、支持劳工立法与1940进步宪法的民选总统；后半生却亲手撕毁宪法、把哈瓦那交给美国黑手党开赌场。",
    famousQuote: "（1958年12月31日深夜登机逃往多米尼加时未发表公开演讲）",
    sources: [
      { name: "Hugh Thomas《Cuba》", note: "1933–1958两段式政治生涯" },
    ],
  },
  {
    name: "劳尔·卡斯特罗",
    spanishName: "Raúl Castro",
    roleTag: "历史关键人物",
    lifespan: "1931–",
    era: "2008-2020",
    debutEpisodeNumber: 6,
    tagline: "掌军半世纪的务实操盘手与“有限市场松绑”推动者",
    bioSummary:
      "菲德尔胞弟，长期担任古巴武装力量部长（长达49年）构建了极高纪律性的军企体系。2008年正式接任国务委员会主席，解禁手机电脑、允许私房菜与个体户（Cuenta Propia）、并促成2014美古复交。",
    dramaticContrast:
      "年轻时比哥哥更早接触共产主义青年团，晚年却恰恰是他推开了古巴私营经济与3G互联网的第一道门缝，并在2018年主动把最高职位交给非卡斯特罗家族成员。",
    famousQuote: "没有仓促，但也不停顿（Sin prisa, pero sin pausa）。",
    sources: [
      { name: "Reuters / Raúl Castro Profile", note: "2008–2018改革档案" },
    ],
  },
  {
    name: "塞莉亚·桑切斯",
    spanishName: "Celia Sánchez",
    roleTag: "历史关键人物",
    lifespan: "1920–1980",
    era: "1959-1969",
    debutEpisodeNumber: 1,
    tagline: "游击队秘密后勤总管与“古巴冰激凌公园”背后的人",
    bioSummary:
      "乡村医生之女，1956年冒死组织卡斯特罗游击队登陆接应与全岛地下物资网络，成为首批进入马埃斯特腊山的女性战斗员；建政后担任部长会议秘书兼革命档案保存核心。",
    dramaticContrast:
      "她既是古巴权力中枢最信任的保密总管、强硬的革命组织者，又极其热爱兰花、设计古巴经典宽松亚麻衬衫（Guayabera），并亲自选址拍板修建了著名的科佩利亚平民冰淇淋公园。",
    famousQuote: "让最普通的古巴人也能像贵族一样吃上一大杯好冰淇淋。",
    sources: [
      { name: "大英百科 / Celia Sánchez", note: "地下后勤与文化生活推动" },
    ],
  },
  {
    name: "梅耶·兰斯基",
    spanishName: "Meyer Lansky",
    roleTag: "冷战博弈者",
    lifespan: "1902–1983",
    era: "pre-1959",
    debutEpisodeNumber: 7,
    tagline: "被称为“黑手党会计师”的哈瓦那赌场帝国幕后大老板",
    bioSummary:
      "美国犹太裔黑帮金融大脑，1946年牵头哈瓦那黑帮峰会，并与巴蒂斯塔达成利益分成，在哈瓦那投资兴建里维埃拉等豪华赌场酒店，将加勒比海变成洗钱与娱乐飞地。",
    dramaticContrast:
      "自以为买通了巴蒂斯塔就能高枕无忧，甚至在哈瓦那盖好了全拉美最奢华的赌场酒店，结果开业才13个月就被游击队端了老窝，损失数千万美元。",
    famousQuote: "我们在哈瓦那打造了一座比拉斯维加斯更性感、更干净的赌城。",
    sources: [
      { name: "NPR / T.J. English", note: "哈瓦那黑帮商业帝国档案" },
    ],
  },
  {
    name: "阿纳尔多·奥乔亚将军",
    spanishName: "General Arnaldo Ochoa",
    roleTag: "冷战博弈者",
    lifespan: "1930–1989",
    era: "1970-1989",
    debutEpisodeNumber: 10,
    tagline: "从“安哥拉战争英雄”到1989“1号案件”被枪决的四星功臣",
    bioSummary:
      "古巴革命老战士，先后指挥古巴远征军在埃塞俄比亚与安哥拉战场立下赫赫战功，获“古巴共和国英雄”称号；1989年突然因走私毒品与腐败指控被电视直播公审并处决。",
    dramaticContrast:
      "在军中威望仅次于卡斯特罗兄弟的传奇将军，却在柏林墙倒塌前四个月成为全岛电视直播审判的阶下囚，至今仍是古巴冷战史上最扑朔迷离的政治悬案。",
    famousQuote: "如果枪决我能洗刷对祖国的背叛，我接受判决。",
    sources: [
      { name: "NYT / BBC 1989 Archive", note: "1号案件公审记录" },
    ],
  },
  {
    name: "欧内斯特·海明威",
    spanishName: "Ernest Hemingway",
    roleTag: "文化思想符号",
    lifespan: "1899–1961",
    era: "pre-1959",
    debutEpisodeNumber: 7,
    tagline: "在哈瓦那小比希亚庄园写就《老人与海》的美国文学巨匠",
    bioSummary:
      "1939–1960年长居哈瓦那郊外，与古巴渔民、酒保结下深厚情谊，留下《老人与海》与两家传奇鸡尾酒吧的佳话；美古交恶后被迫离开，次年在美国自杀。",
    dramaticContrast:
      "美苏冷战最剑拔弩张的1960年，这位硬汉美国作家在哈瓦那依然受到革命政府礼遇，他的古巴庄园至今由美古学者罕见合作共同保护。",
    famousQuote: "一个人可以被毁灭，但不能被打败。",
    sources: [
      { name: "Finca Vigía Foundation", note: "古巴21年居住史料" },
    ],
  },
  {
    name: "康佩·塞贡多",
    spanishName: "Compay Segundo",
    roleTag: "文化思想符号",
    lifespan: "1907–2003",
    era: "1990-2007",
    debutEpisodeNumber: 3,
    tagline: "90岁翻红格莱美的《乐满哈瓦那》雪茄卷烟工与古巴松大师",
    bioSummary:
      "年轻时白天在雪茄厂卷雪茄、晚上弹自制七弦吉他（Armónico），退休埋没多年后，于1996年“特殊时期”最艰难时刻受邀参与《乐满哈瓦那》6天录音，90岁爆红全球。",
    dramaticContrast:
      "活了将近一个世纪（横跨1907殖民末期、1959革命到21世纪），在古巴人最吃不饱饭的1990年代，他用一曲《Chan Chan》让全世界重新爱上哈瓦那。",
    famousQuote: "我的秘诀？每天抽雪茄、喝一点朗姆酒，还有永远爱着姑娘和音乐。",
    sources: [
      { name: "Buena Vista Social Club 纪录片", note: "1996录音与生平" },
    ],
  },
  {
    name: "托马斯·古铁雷斯·阿莱亚",
    spanishName: "Tomás Gutiérrez Alea (Titón)",
    roleTag: "文化思想符号",
    lifespan: "1928–1996",
    era: "1970-1989",
    debutEpisodeNumber: 9,
    tagline: "在审查红线边拍出《低度开发的回忆》与《草莓与巧克力》的电影大师",
    bioSummary:
      "古巴新电影学院（ICAIC）核心奠基导演，既忠于古巴独立与社会平等理想，又终生以犀利幽默的镜头批判官僚主义、教条主义与社会排斥。",
    dramaticContrast:
      "他是古巴体制内德高望重的国宝级导演，却在自己最著名的两部电影里把镜头对准体制造成的荒诞、压抑与人才外流。",
    famousQuote: "好的电影不是用来重复口号的，而是用来在黑暗里敲醒观众思考的。",
    sources: [
      { name: "Criterion Collection", note: "古巴电影史研究" },
    ],
  },
  {
    name: "米格尔·迪亚斯-卡内尔",
    spanishName: "Miguel Díaz-Canel",
    roleTag: "历史关键人物",
    lifespan: "1960–",
    era: "2021-2026",
    debutEpisodeNumber: 6,
    tagline: "首位非游击队世代出身的古巴国家主席",
    bioSummary:
      "电子工程师出身、做过大学老师与省书记，年轻时曾留长发听摇滚乐并骑自行车上班。2018年接棒出任古巴最高领导人，任内遭遇新冠断游、零日币改通胀、7·11抗议与2024–2026全国电网危机。",
    dramaticContrast:
      "作为第一位“在革命后出生”的领导人，既没有老一辈的战功光环，却要同时处理过去30年积累下来的货币、电力、人口外流与多极外交所有难题。",
    famousQuote: "我们正在承受多重封锁，但同样需要自我纠错与推进结构调整。",
    sources: [
      { name: "BBC / Reuters Profile", note: "2018–2026 执政记录" },
    ],
  },
  {
    name: "街角“博德加”粮油店店主（民间群像）",
    spanishName: "El Bodeguero",
    roleTag: "当代民间群像",
    lifespan: "1962–2026 群体切片",
    era: "1959-1969",
    debutEpisodeNumber: 2,
    tagline: "守着一排木柜与几百本泛黄《配给本》的社区记忆守护者",
    bioSummary:
      "从1962年凭本领取肉蛋奶和成人礼啤酒的黄金年代，到1990年代货架空空如也、再到2026年只剩大米、糖、盐和偶尔几颗鸡蛋，Bodega 店主的账本就是半部古巴民生史。",
    dramaticContrast:
      "同一个街角小店，60年来门脸几乎没变，账本上的数字却精准记录了一个国家从高福利平等走向高通胀分化。",
    famousQuote: "今天大米到了，但油还没来，先把本子拿出来登记吧。",
    sources: [
      { name: "Reuters / 哈瓦那民生纪实", note: "La Libreta 配给演变" },
    ],
  },
  {
    name: "“杏仁车”改装老爷车司机（民间群像）",
    spanishName: "El Botero / Chofer de Almendrón",
    roleTag: "当代民间群像",
    lifespan: "1990–2026 群体切片",
    era: "1990-2007",
    debutEpisodeNumber: 3,
    tagline: "“美式铁壳 + 日本心脏 + 洗发水油壶”的街头移动哲学家",
    bioSummary:
      "每天清晨6点在哈瓦那主干道固定线路拉拼车乘客，车里挤着5–6个陌生人、音响震天放着雷鬼顿，自己则常常藏着一纸大学工科或医科文凭。",
    dramaticContrast:
      "在外国游客镜头里他们是复古浪漫符号；在真实生活里他们是最焦虑油价涨跌、排队加柴油和零件短缺的底层中产支柱。",
    famousQuote: "这辆1954年雪佛兰里，只剩外壳和方向盘还是美国原装的了！",
    sources: [
      { name: "BBC / Smithsonian 田野记录", note: "Almendrón 拼车文化" },
    ],
  },
  {
    name: "“每周包裹”硬盘分发员（民间群像）",
    spanishName: "El Paquetero",
    roleTag: "当代民间群像",
    lifespan: "2008–2026 群体切片",
    era: "2008-2020",
    debutEpisodeNumber: 4,
    tagline: "用双脚、公交车与1TB移动硬盘接通世界的“人肉带宽”",
    bioSummary:
      "在光缆尚未通入普通家庭的年代，每天骑着电动车把上周全球新上的美剧、韩剧、App、菜谱、母婴视频挨家挨户拷进邻居U盘里。",
    dramaticContrast:
      "全人类互联网史上最神奇的职业之一：明明是离线传递，却形成了一套比很多在线流媒体还准时、还懂大爷大妈口味的分发产业链。",
    famousQuote: "周二上午新包裹到了！这周有最新集《权游》和手机离线地图更新。",
    sources: [
      { name: "Columbia Journalism Review", note: "Paquete 产业链调查" },
    ],
  },
  {
    name: "阳台上接单的古巴程序员 / Mipyme 店主（当代群像）",
    spanishName: "Freelancer & Dueño de Mipyme",
    roleTag: "当代民间群像",
    lifespan: "2021–2026 新生代切片",
    era: "2021-2026",
    debutEpisodeNumber: 16,
    tagline: "在停电与封锁缝隙里用 USDT、光伏电源和私营物流重建商业秩序的一代",
    bioSummary:
      "2021年私营中小微企业（Mipyme）合法化后迅速崛起的一批年轻创业者与远程数字打工人，有人通过海外亲友凑本金进货开超市，有人靠 VPN 给海外写代码赚美元。",
    dramaticContrast:
      "货架上摆满了他们进口的可乐、牛奶和火腿，门口停着光伏充电小电驴；可走进店里买东西的退休老师，却连一板鸡蛋都买不起——他们既是供应救星，也站在贫富撕裂的风口浪尖。",
    famousQuote: "只要阳台的锂电池还有电、VPN能连上，今天就能接到美元订单。",
    sources: [
      { name: "Rest of World / AP", note: "2022–2026 新兴私营与远程工作报道" },
    ],
    isStarred: true,
  },
];

export const INITIAL_NARRATIVE_THREADS: SeedNarrativeThread[] = [
  {
    code: "ARC-01",
    title: "糖、石油与发电厂：外援依赖症与百年能源宿命",
    colorHex: "#C44D34",
    coreQuestion:
      "为什么一个拥有肥沃土地与丰富矿产的加勒比大岛，120年来总是在“靠一个大国买糖供油”与“一旦断供就全岛休克”之间循环？",
    keyMilestones: [
      { era: "1900–1958", point: "美国配额买走80%古巴蔗糖，美资主导全国电力与糖厂" },
      { era: "1960–1991", point: "苏联高价“以糖换油”，支撑全岛发电厂与经互会高福利" },
      { era: "1991–1999", point: "苏联解体外贸骤断80%，进入每天停电十小时的“特殊时期”" },
      { era: "2000–2019", point: "查韦斯“石油换医生”日供10万桶原油，二度续命" },
      { era: "2024–2026", point: "委油断供+老电厂超期服役，8次全国大停电，靠土耳其发电船与中资光伏应急" },
    ],
  },
  {
    code: "ARC-02",
    title: "从 1:1 比索到 500:1 黑市：双轨货币与“脑体倒挂”变形记",
    colorHex: "#B8862D",
    coreQuestion:
      "货币制度如何一步步把“免费教育培养出来的神经外科医生”推向开出租车、端盘子，并撕裂出当代古巴的阶层分化？",
    keyMilestones: [
      { era: "1958", point: "古巴比索曾与美元 1:1 等值，但城乡贫富极端悬殊" },
      { era: "1962–1990", point: "比索购买力被配给本（La Libreta）托底，社会高度均等" },
      { era: "1994", point: "美元合法化与 CUC/CUP 双币制开启，“倒立的金字塔”开始形成" },
      { era: "2021", point: "“零日”币改废除 CUC 撞上疫情断游，引发恶性通胀与重新美元化" },
      { era: "2025–2026", point: "一板鸡蛋约3000比索，有侨汇/USDT/私营门店者与体制内老人分化加剧" },
    ],
  },
  {
    code: "ARC-03",
    title: "90英里的海峡：从迈阿密小哈瓦那到 2026 百万大外流",
    colorHex: "#1F6E78",
    coreQuestion:
      "佛罗里达海峡两岸的流散与留守，如何同时决定美国白宫的政策和古巴岛内每一个家庭的餐桌？",
    keyMilestones: [
      { era: "1960–1962", point: "“彼得潘行动”1.4万中产儿童独自飞往美国，奠定流亡保守派底色" },
      { era: "1980", point: "马列尔船运：12.5万人集体乘船渡海" },
      { era: "1994–2017", point: "“木筏客”危机与“湿脚干脚政策”持续22年生死博弈" },
      { era: "2021–2026", point: "免签尼加拉瓜北上路线兴起，超100万人离开，岛内实际人口滑落至~800万、老龄化超24%" },
    ],
  },
  {
    code: "ARC-04",
    title: "没有光缆的孤岛：从街角墙报、每周包裹到加密远程接单",
    colorHex: "#5B4B8A",
    coreQuestion:
      "在一个长期晚于世界十几年接通民用互联网的国家，信息与技术究竟怎样靠民间奇招跨过高墙？",
    keyMilestones: [
      { era: "1990–2007", point: "几乎无民用网络，靠短波广播、雪茄厂朗读传统与邻里口耳相传" },
      { era: "2008–2015", point: "解禁手机电脑，诞生人类脚力互联网《每周包裹》1TB移动硬盘与 SNET 屋顶局域网" },
      { era: "2015–2018", point: "公园 ETECSA 刮刮卡 Wi-Fi 奇景与 2018年底开通全国 3G 移动网" },
      { era: "2021–2026", point: "7·11社媒直播引发震动；年轻人学会用 VPN、Transfermóvil 与 USDT 加密钱包接单" },
    ],
  },
  {
    code: "ARC-05",
    title: "审查红线与地下幽默：电影、音乐与桑特里亚里的精神出口",
    colorHex: "#875F18",
    coreQuestion:
      "古巴人为什么即使在最停电、最缺物资的年代，依然能产出格莱美级音乐、影史百佳电影和满街不绝的冷幽默？",
    keyMilestones: [
      { era: "1886–1959", point: "西非约鲁巴神灵与天主教结合为桑特里亚信仰，Son 与伦巴音乐成型" },
      { era: "1965–1968", point: "UMAP 劳动营与“灰色五年”带来文化压抑，但 ICAIC 仍拍出《低度开发的回忆》" },
      { era: "1993–1997", point: "特殊时期诞生敢于讽刺偏见的《草莓与巧克力》与响彻全球的《乐满哈瓦那》" },
      { era: "2022–2026", point: "《新家庭法》公投破冰平权，街头雷鬼顿音乐与冷幽默段子继续解构停电日常" },
    ],
  },
  {
    code: "ARC-06",
    title: "制度理想与生活摩擦：免费医疗教育 vs 排队与“Resolver”",
    colorHex: "#16545C",
    coreQuestion:
      "为什么同一个古巴，既能以低收入实现高预期寿命与台风零伤亡，又让老百姓每天为了买药、排队和坐车耗尽精力？",
    keyMilestones: [
      { era: "1961–1985", point: "25万青年扫盲、全面免费教育医疗、白大褂外交与预防医学奇迹成型" },
      { era: "1960–至今", point: "CDR 社区基层组织：既能做到登革热与飓风零延迟动员，也带来日常政治压力" },
      { era: "1990–2026", point: "“谁是最后一个”虚拟排队文化与全民动词 Resolver（想办法搞定）成为最高生存哲学" },
      { era: "2024–2026", point: "医疗设施与药品受禁运+外汇枯竭双重冲击，但免费教育培养的技术人才仍在持续外溢" },
    ],
  },
];
