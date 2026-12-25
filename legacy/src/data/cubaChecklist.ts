export type CategoryId = 'history' | 'daily' | 'culture' | 'recent';
export type EraId = '1959-1969' | '1970-1989' | '1990-2007' | '2008-2020' | '2021-2026';

export interface SourceCitation {
  name: string;
  note: string;
  url?: string;
}

export interface ChecklistItem {
  id: string;
  yearLabel: string;
  era: EraId;
  category: CategoryId;
  title: string;
  spanishTerm?: string;
  audienceHook: string;
  summary: string;
  details: string[];
  perspectives?: string;
  sources: SourceCitation[];
  tags: string[];
}

export interface GlossaryTerm {
  term: string;
  literal: string;
  explanation: string;
  source: string;
}

export const CATEGORY_META: Record<
  CategoryId,
  { label: string; shortLabel: string; badgeClass: string; dotClass: string }
> = {
  history: {
    label: '政经大事件与转折',
    shortLabel: '大事件',
    badgeClass: 'bg-[#C44D34]/10 text-[#A13822] border-[#C44D34]/25',
    dotClass: 'bg-[#C44D34]',
  },
  daily: {
    label: '民间小事与生活日常',
    shortLabel: '民间小事',
    badgeClass: 'bg-[#1F6E78]/10 text-[#16545C] border-[#1F6E78]/25',
    dotClass: 'bg-[#1F6E78]',
  },
  culture: {
    label: '科教医疗与文化信仰',
    shortLabel: '科教文化',
    badgeClass: 'bg-[#B8862D]/12 text-[#875F18] border-[#B8862D]/30',
    dotClass: 'bg-[#B8862D]',
  },
  recent: {
    label: '2024–2026 最新现状',
    shortLabel: '近况观察',
    badgeClass: 'bg-[#5B4B8A]/10 text-[#473970] border-[#5B4B8A]/25',
    dotClass: 'bg-[#5B4B8A]',
  },
};

export const ERA_LABELS: Record<EraId, string> = {
  '1959-1969': '1959–1969｜革命建政与冷战对峙',
  '1970-1989': '1970–1989｜经互会时期与马列尔船运',
  '1990-2007': '1990–2007｜苏联解体与“特殊时期”',
  '2008-2020': '2008–2020｜有限放开、美古解冻与回摆',
  '2021-2026': '2021–2026｜币制改革、能源危机与外流潮',
};

export const PHOTO_GALLERY = [
  {
    url: 'https://images.pexels.com/photos/18747914/pexels-photo-18747914.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    caption: '哈瓦那街头行驶的1950年代美式老爷车（Almendrón）与殖民时期建筑',
    credit: 'Mehmet Turgut Kirkgoz / Pexels',
  },
  {
    url: 'https://images.pexels.com/photos/22863899/pexels-photo-22863899.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    caption: '哈瓦那海滨大道（El Malecón）——本地人被称为“全城免费大客厅”',
    credit: 'ray guesc / Pexels',
  },
  {
    url: 'https://images.pexels.com/photos/19300773/pexels-photo-19300773.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    caption: '雨后哈瓦那街巷中的人力三轮车与老式汽车共存的日常交通图景',
    credit: 'Mehmet Turgut Kirkgoz / Pexels',
  },
  {
    url: 'https://images.pexels.com/photos/31292291/pexels-photo-31292291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    caption: '日落时分的哈瓦那莫罗城堡与灯塔，隔海望向佛罗里达海峡',
    credit: 'Osviel Rodriguez Valdés / Pexels',
  },
];

export const LOCAL_GLOSSARY: GlossaryTerm[] = [
  {
    term: 'La Libreta',
    literal: '家庭配给小本本',
    explanation: '1962–1963年建立的月度定量供应手册，每户凭本到指定国营小店低价购买大米、糖、面包等基础物资。',
    source: '美联社 AP / 路透社 Reuters',
  },
  {
    term: 'Almendrón / Botero',
    literal: '“杏仁车”/ 拼车老爷车',
    explanation: '1950年代美国福特、雪佛兰等老车改装的固定路线合乘出租车，很多已换成苏联或韩国柴油发动机。',
    source: 'BBC / 文化纪实报道',
  },
  {
    term: 'El Paquete Semanal',
    literal: '每周离线数字包裹',
    explanation: '每周约1TB的移动硬盘/U盘内容合集，含全球影视剧、软件、杂志及本地广告，被称为“线下互联网”。',
    source: 'New Scientist / Freedom House',
  },
  {
    term: 'Bodega',
    literal: '社区国营配给店',
    explanation: '居民按户籍片区绑定前往领取配给食品的街角国营粮油店。',
    source: '美联社 AP',
  },
  {
    term: 'Paladar',
    literal: '家庭私房菜馆',
    explanation: '1990年代经济危机后获准在自家客厅摆几张桌子接待食客的私营小餐馆，现已发展为旅游餐饮主力。',
    source: 'BBC / 经济史资料',
  },
  {
    term: 'Mipyme',
    literal: '私营中小微企业',
    explanation: '2021年8月起合法化注册的私营中小微企业，如今承担了古巴商店中大量进口食品与日用品的供应。',
    source: 'AP / ONEI / Rio Times',
  },
  {
    term: 'El Malecón',
    literal: '哈瓦那海滨长堤',
    explanation: '绵延约8公里的海堤，晚间或停电酷暑时，市民在此纳凉、弹吉他、约会和聊天，极具公共社交属性。',
    source: 'BBC / 地方民俗资料',
  },
  {
    term: 'Apagón',
    literal: '大停电 / 计划性断电',
    explanation: '古巴民众日常高频词。因燃油短缺与电厂老化，2024–2026年多地每日停电长达数小时至十余小时。',
    source: '路透社 Reuters / BBC',
  },
];

export const CUBA_CHECKLIST: ChecklistItem[] = [
  {
    id: '01',
    yearLabel: '1959年1月',
    era: '1959-1969',
    category: 'history',
    title: '古巴革命胜利：从“7·26运动”到卡斯特罗进驻哈瓦那',
    spanishTerm: 'Triunfo de la Revolución',
    audienceHook: '为什么古巴会有“切·格瓦拉”与“7·26”标志？一切始于1959年元旦的政权更迭。',
    summary:
      '据BBC与History.com历史档案记载，1959年1月1日，亲美的巴蒂斯塔军政府在游击战与全国罢工压力下倒台出逃；1月8日，菲德尔·卡斯特罗率领起义军进入哈瓦那，开启现代古巴的政治转折。',
    details: [
      '革命起源于1953年7月26日对圣地亚哥蒙卡达兵营的未遂袭击，这后来成为“7·26运动”的名称来源，古巴街头至今随处可见红黑双色的“26”旗帜。',
      '起义军中除菲德尔与劳尔·卡斯特罗兄弟外，阿根廷医生埃内斯托·“切”·格瓦拉在1958年底的圣克拉拉战役中发挥了关键作用。',
      '新政府起初于1959年1月7日获得美国承认，但随着土改与外国资产国有化迅速推进，美古关系在一年多内急转直下。',
    ],
    perspectives:
      '古巴官方叙事将其视为推翻腐败独裁、实现国家主权与社会公正的起点；而流亡海外群体及西方史学者则指出，新政权在执政初期即无限期推迟原承诺的选举，并建立了一党执政体制。',
    sources: [
      { name: 'BBC News', note: 'Cuba profile - Timeline', url: 'https://www.bbc.com/news/world-latin-america-19576144' },
      { name: 'History.com', note: 'Cuban Revolution Timeline & Summary', url: 'https://www.history.com/articles/cuban-revolution' },
    ],
    tags: ['革命', '卡斯特罗', '切格瓦拉', '1959'],
  },
  {
    id: '02',
    yearLabel: '1960–1962年',
    era: '1959-1969',
    category: 'history',
    title: '国有化浪潮、猪湾事件与美国全面禁运的起点',
    spanishTerm: 'El Bloqueo / Embargo',
    audienceHook: '大家常听说的“美国封锁古巴60多年”，法律与历史起点正是在1960–1962年锁定。',
    summary:
      '据美国外交关系委员会（CFR）与佛罗里达国际大学古巴研究所编年史，1960年古巴将美国在岛上的糖厂、银行和炼油厂等资产国有化；美国于1961年1月断交，4月支持流亡武装发动猪湾登陆但3天内失败，卡斯特罗随后正式宣布古巴为社会主义国家。',
    details: [
      '1961年4月猪湾事件（古巴称“吉隆滩胜利”）失败后，美国总统肯尼迪于1962年2月签署全面贸易禁运令，禁止几乎所有美古贸易。',
      '同一时期，超过24.8万名古巴人在1959年至1962年10月间离岛赴美，其中包括“彼得潘行动”中由父母先行送往美国的约1.4万名未成年儿童。',
      '1962年1月，在美方推动下，美洲国家组织（OAS）暂停了古巴的成员国资格。',
    ],
    perspectives:
      '古巴政府及联合国大会历年多数成员国批评美国禁运（古方称“封锁”）侵犯发展权并造成巨额经济损失；美国政府历届政策则强调禁运是对当年未获赔偿的没收美企资产及古巴人权与政治制度的回应。',
    sources: [
      { name: 'Council on Foreign Relations (CFR)', note: 'U.S.-Cuba Relations Timeline', url: 'https://www.cfr.org/articles/us-cuba-relations' },
      { name: 'FIU Cuban Research Institute', note: 'Chronology of U.S.-Cuba Relations', url: 'https://cri.fiu.edu/us-cuba-relations/chronology-of-us-cuba-relations/' },
    ],
    tags: ['禁运', '猪湾事件', '国有化', '美古关系'],
  },
  {
    id: '03',
    yearLabel: '1961年1月–12月',
    era: '1959-1969',
    category: 'culture',
    title: '25万人提马灯进山：一年把文盲率压到3.9%的扫盲运动',
    spanishTerm: 'Campaña de Alfabetización',
    audienceHook: '小到7岁、大多十几岁的城里少年带着煤油灯住进深山农民家，这是古巴教育史上的震撼一幕。',
    summary:
      '据联合国教科文组织（UNESCO）1965年专项评估报告及古巴教育部档案，1961年古巴动员了约25万至26.8万名志愿教员（其中约10万名为在校青少年学生），在不到一年时间里教会了70.7万名成年人读写。',
    details: [
      '青少年志愿者需获得父母书面许可才能参加，每人配发制服、毯子、吊床、课本和一盏煤油马灯（Farol），白天随农家下地干活，晚上点马灯教识字和基本卫生知识（如烧开水、挖厕所）。',
      '其中包含约5万名首次离开父母独立赴乡下的年轻女性，这也被学者视为古巴现代女性走入社会公共生活的重要转折。',
      '运动期间也伴随激烈冲突，反政府武装在埃斯坎布赖山区杀害了孔拉多·贝尼特斯等约10名青年教师。1961年12月22日，全国文盲率据报从约20%降至3.9%。',
    ],
    perspectives:
      'UNESCO 研究报告肯定了该运动的速度与动员效率，后续古巴教师还据此研发出“我能行”（Yo, Sí Puedo）扫盲法推广至30余国；部分流亡者家庭则回忆当年将孩子送往美国正是为了回避这场带有强烈政治动员色彩的运动。',
    sources: [
      { name: 'UNESCO (1965)', note: 'Report on the Method and Means Utilized in Cuba to Eliminate Illiteracy' },
      { name: 'Truthout / 哈瓦那扫盲博物馆口述史', note: 'Bernie Sanders Was Right About the Cuban Literacy Campaign', url: 'https://truthout.org/articles/bernie-sanders-was-right-about-the-cuban-literacy-campaign/' },
    ],
    tags: ['扫盲', '教育', 'UNESCO', '小故事'],
  },
  {
    id: '04',
    yearLabel: '1962年10月',
    era: '1959-1969',
    category: 'history',
    title: '古巴导弹危机：全人类离核战争最近的13天',
    spanishTerm: 'Crisis de Octubre',
    audienceHook: '古巴人自己称之为“十月危机”——但很多观众不知道，苏联悄悄撤走导弹时，卡斯特罗其实非常愤怒。',
    summary:
      '据CFR与BBC历史记录，1962年10月14日至28日，美国侦察机发现苏联在古巴部署中程核导弹，随即对古巴实施海上封锁（美方称“隔离”）。美苏在13天极度紧张的对峙后秘密达成妥协，化解了核冲突风险。',
    details: [
      '最终协议是苏联赫鲁晓夫同意撤走古巴导弹，换取美国肯尼迪承诺不入侵古巴，并在数月后秘密撤除部署在土耳其的美国“朱庇特”导弹。',
      '古巴领导层并未被纳入赫鲁晓夫与肯尼迪的最终谈判，这在后来一段时期内让古巴与苏联之间产生了明显的信任裂痕。',
    ],
    sources: [
      { name: 'Council on Foreign Relations', note: 'October 14–28, 1962 Missile Crisis', url: 'https://www.cfr.org/articles/us-cuba-relations' },
      { name: 'BBC News', note: 'Cuba Timeline', url: 'https://www.bbc.com/news/world-latin-america-19576144' },
    ],
    tags: ['冷战', '导弹危机', '苏联', '核威慑'],
  },
  {
    id: '05',
    yearLabel: '1962–1963年至今',
    era: '1959-1969',
    category: 'daily',
    title: '古巴人的“小本本”：延续60多年的家庭定量配给制度',
    spanishTerm: 'La Libreta de Abastecimiento',
    audienceHook: '在古巴，每家每户都有一本纸质小册子；过去甚至能凭本领婚礼蛋糕和啤酒，如今却几乎领不到鸡蛋。',
    summary:
      '据美联社（AP）与路透社报道，古巴于1962–1963年正式建立按户分配的《供应手册》（俗称 Libreta），让每个家庭以极低的象征性价格在社区国营商店（Bodega）购买大米、黑豆、糖、咖啡、肥皂等基本物资。',
    details: [
      '黄金年代（1970–1980年代苏联补贴时期），配给本曾覆盖牛奶、鸡肉、鱼、香烟甚至青少年15岁成人礼的蛋糕和几箱啤酒。',
      '到2024–2026年经济危机中，配给内容大幅萎缩。2024年9月，每日补贴小面包的重量从80克削减到60克（约一块小肥皂大小）；到2026年，许多哈瓦那居民反映店里常常只剩大米、糖和豌豆，鸡蛋、食用油和咖啡经常断货或延迟数月。',
      '据美联社2026年5月实地探访，一些国营粮油店贴满几十种商品价格海报，但冰柜里除了店员自己的矿泉水瓶外空空如也。',
    ],
    perspectives:
      '古巴政府官员表示尽管财政极度困难仍致力于维持“人人平等的基础保障”，并将货源短缺归因于美国禁运导致的国际结算障碍与外汇枯竭；而当地居民与学者则指出国内农业产能不足（高达约80%食品依赖进口）与国营体制低效也是长期根因。',
    sources: [
      { name: 'Associated Press (AP)', note: 'Cubans struggle to survive on pocket-size ration books (2024–2026)', url: 'https://apnews.com/article/cuba-government-ration-book-libreta-store-economy-abbfaf6ee2ee6937f00c54f68e565e43' },
      { name: 'Reuters', note: 'Cuba slashes size of daily bread ration (Sept 2024)', url: 'https://www.reuters.com/world/americas/cuba-slashes-size-daily-bread-ration-ingredients-run-thin-2024-09-16/' },
    ],
    tags: ['配给制', '粮票', '小本本', '日常生活'],
  },
  {
    id: '06',
    yearLabel: '1966年至今',
    era: '1959-1969',
    category: 'daily',
    title: '“科佩利亚”冰淇淋大教堂：花极少比索排长队的国民浪漫',
    spanishTerm: 'Heladería Coppelia',
    audienceHook: '在哈瓦那市中心有一座飞碟造型、可同时容纳上千人吃冰淇淋的公园——这是古巴年轻人几代人的约会圣地。',
    summary:
      '建于1966年的“科佩利亚”（Coppelia）是古巴最具标志性的国营冰淇淋综合体，当年旨在用平民价格提供优质乳制品甜点，后来成为奥斯卡提名古巴电影《草莓与巧克力》（1993）的经典取景地。',
    details: [
      '即使在物资紧张的年代，本地人仍习惯在树荫下排长队，用本币比索点上一盘叫做“Ensalada”（五球冰淇淋）的甜品消磨午后时光。',
      '这里长期实行游客区与本地居民区的不同排队与计价方式，近年因糖、牛奶与电力短缺，营业时间与口味选择（有时只剩一两种口味）也成为反映古巴经济冷暖的街头风向标。',
    ],
    sources: [
      { name: 'Economy of Cuba / 文化史资料', note: 'Coppelia state ice cream parlor' },
      { name: '《草莓与巧克力》(Fresa y Chocolate)', note: '1993年哈瓦那文化地标档案' },
    ],
    tags: ['冰淇淋', '约会圣地', '哈瓦那', '小事'],
  },
  {
    id: '07',
    yearLabel: '1968–1980年',
    era: '1970-1989',
    category: 'history',
    title: '从“全面公有化”到1980年马列尔偷渡潮',
    spanishTerm: 'Ofensiva Revolucionaria & Mariel',
    audienceHook: '连街头修鞋摊和炸油条小贩都被收归国营，1970年千万吨蔗糖冲刺后，古巴深度并入苏联阵营，但也爆发了12.5万人出海潮。',
    summary:
      '1968年古巴开展“革命攻势”，将全国仅存的约5.5万家私人小商铺与作坊（包括理发店、修鞋摊、酒吧）收归国有；1972年古巴正式加入苏联主导的“经互会”（COMECON），1976年通过社会主义宪法。',
    details: [
      '1970年古巴动员全国砍甘蔗冲击“一千万吨糖产量”目标，最终虽创纪录达到850万吨却未达标，并严重透支了其他农业与工业部门。',
      '1971年的“帕迪利亚事件”（诗人因作品被拘并公开自我批评）引发拉美及欧洲左翼知识分子（如萨特、略萨）对古巴文艺审查的公开分歧。',
      '1980年4月至10月，大批古巴民众涌入秘鲁驻哈瓦那使馆避难后，政府开放马列尔港，约12.5万名古巴人乘船前往美国佛罗里达（即“马列尔船运”）。',
    ],
    sources: [
      { name: 'BBC News', note: '1972 COMECON & 1976 Constitution', url: 'https://www.bbc.com/news/world-latin-america-19576144' },
      { name: 'Harvard Weatherhead Center / Wikipedia', note: '1968 Revolutionary Offensive & 1980 Mariel boatlift', url: 'https://epicenter.wcfia.harvard.edu/blog/long-simmering-discontent-forced-cubans-streets' },
    ],
    tags: ['经互会', '甘蔗', '马列尔事件', '国营化'],
  },
  {
    id: '08',
    yearLabel: '1991–2000年',
    era: '1990-2007',
    category: 'history',
    title: '苏联解体后的“和平时期特殊阶段”：全国停电、自行车与体重下降',
    spanishTerm: 'Período Especial',
    audienceHook: '一夜之间失去了占外贸80%以上的靠山，古巴人在1990年代经历了停电、吃“拖把头炸排”和全民骑中国永久/凤凰自行车的岁月。',
    summary:
      '据BBC与医学期刊研究，1991年苏联解体使古巴失去了廉价石油、化肥和补贴贸易，GDP在数年内骤降约三分之一。卡斯特罗宣布进入“和平时期的特殊阶段”（Special Period）。',
    details: [
      '公开医学研究显示，这一时期古巴成年人体重平均下降了5%至25%（美联社援引医学研究数据）；由于缺少燃料，古巴从中国大量进口并装配了数十万至上百万辆自行车（本地人昵称“小骆驼”公交车则是卡车车头拉巨型客车厢）。',
      '1994年8月，哈瓦那海滨大道爆发“马莱科纳索”（Maleconazo）抗议，随后古巴与美国签署移民协议，美方每年接收约2万名古巴合法移民以换取古方管控木筏偷渡潮。',
      '为挽救崩溃的经济，古巴在1993–1994年被迫合法化持有美元、开放外国旅游业、允许个体户（cuentapropistas）和家庭小餐馆（Paladar），直到2000年前后委内瑞拉查韦斯政府开始向古巴提供优惠石油才逐步走出谷底。',
    ],
    sources: [
      { name: 'Associated Press (AP)', note: 'Special Period dietary impact study', url: 'https://apnews.com/article/cuba-government-ration-book-libreta-store-economy-abbfaf6ee2ee6937f00c54f68e565e43' },
      { name: 'BBC News', note: '1994 migration accord & Special Period', url: 'https://www.bbc.com/news/world-latin-america-19576144' },
    ],
    tags: ['特殊时期', '苏联解体', '自行车', '1994'],
  },
  {
    id: '09',
    yearLabel: '1990年代至今',
    era: '1990-2007',
    category: 'daily',
    title: '城市屋顶与空地种菜：意外闻名世界的古巴“有机菜园”',
    spanishTerm: 'Organopónicos',
    audienceHook: '当年买不起化肥和柴油拖拉机，古巴逼出了全世界城市生态农业研究者争相考察的“无公害都市菜园”。',
    summary:
      '1990年代石油与化肥断供后，古巴农业部（MINAGRI）鼓励市民与合作社利用城市废墟、停车场和阳台建立高架有机菜床（Organopónicos），用蚯蚓堆肥和生物防治替代化学农药。',
    details: [
      '这些菜园就建在居民区街角，现摘现卖给周边邻居，不仅大幅缩短了冷链运输所需的柴油消耗，也让哈瓦那一度自给自足了城市所需的大部分新鲜蔬菜。',
      '即使在近年商业小店增多后，街角的有机菜摊依然是许多哈瓦那居民买生菜、香菜、木瓜和葱蒜的日常去处。',
    ],
    sources: [
      { name: 'Economy of Cuba / MINAGRI 公开资料', note: 'Organopónicos urban agriculture model' },
    ],
    tags: ['有机农业', '都市种菜', '生态', '民间智慧'],
  },
  {
    id: '10',
    yearLabel: '1959年至今',
    era: '1959-1969',
    category: 'daily',
    title: '“老爷车外壳 + 苏联/韩国心脏”：街头活化石“杏仁车”',
    spanishTerm: 'Almendrones / Boteros',
    audienceHook: '去过古巴的人都会惊叹满街的1950年代雪佛兰和凯迪拉克，但掀起引擎盖，里面往往装着拉达或现代柴油机。',
    summary:
      '因1960年代初美国禁运断绝了新车与原厂零配件进口，古巴民间机械师靠手工车床、焊接与跨品牌拼装，硬生生让上万辆1950年代美国古董车跑到了今天。',
    details: [
      '本地人把这些圆润宽大的美式老车叫“杏仁车”（Almendrones）。它们不只是游客打卡的敞篷观光车，绝大多数色彩普通的老车其实是按固定路线行驶的拼车公交（Boteros），按站收费，是哈瓦那市民最重要的通勤工具之一。',
      '原装V8汽油机太费油且没零件，车主普遍把发动机换成苏联拉达（Lada）、标志、丰田或现代的柴油机，刹车片甚至用金属废料手工打磨替代。',
    ],
    sources: [
      { name: 'BBC / Pexels 街头纪实影像', note: 'Classic cars & informal transit in Havana' },
    ],
    tags: ['老爷车', '机械师', '拼车', '哈瓦那街头'],
  },
  {
    id: '11',
    yearLabel: '1994–2021年',
    era: '1990-2007',
    category: 'daily',
    title: '一个国家两套钱的奇观：1:24的“旅游钱”与“本地钱”',
    spanishTerm: 'CUP vs CUC',
    audienceHook: '过去在古巴，服务员收到的1块钱小费，有时比大学教授半个月工资还高——因为他们用的是两种币值差24倍的钱。',
    summary:
      '据半岛电视台（Al Jazeera）与德国之声（DW）报道，1994年至2021年间，古巴同时流通两种官方货币：普通民众发工资用的古巴比索（CUP）和与美元1:1挂钩、主要面向旅游和进口商品的可兑换比索（CUC），1 CUC ≈ 24–25 CUP。',
    details: [
      '2004年古巴曾宣布停用美元现金并改用CUC，且对兑换美元现金加收10%手续费，鼓励游客带欧元或加元。',
      '双币制造成严重的社会收入倒挂：医生、教师、工程师拿CUP工资，而在酒店当门童或开私人出租车收CUC小费的人收入远超专业技术人员，不少高学历人才一度转行去端盘子或开出租。',
    ],
    sources: [
      { name: 'Al Jazeera', note: 'What will Cuba’s new single currency mean for the island? (Jan 2021)', url: 'https://www.aljazeera.com/amp/economy/2021/1/1/what-will-cubas-new-single-currency-mean-for-the-island' },
      { name: 'DW 德国之声', note: 'Cuba unificará monedas a partir del 1 de enero de 2021', url: 'https://www.dw.com/es/cuba-unificar%C3%A1-monedas-a-partir-del-1-de-enero-de-2021/a-55901068' },
    ],
    tags: ['双币制', '货币', '收入倒挂', '经济生活'],
  },
  {
    id: '12',
    yearLabel: '2008年至今',
    era: '2008-2020',
    category: 'daily',
    title: '《每周包裹》：没有宽带，全岛人用1TB硬盘同步追全球美剧',
    spanishTerm: 'El Paquete Semanal',
    audienceHook: '哪怕家里没有互联网，古巴人也能在新剧播出几天内看到高清版，甚至能浏览离线版维基百科和“古巴版58同城”。',
    summary:
      '据《新科学家》（New Scientist）、Freedom House 与 Boing Boing 调查报道，大约自2008年起，古巴民间自发形成了一套名为“每周包裹”（El Paquete Semanal）的离线数字内容分发网络，被称为全球最庞大的“球鞋网络”（Sneakernet）。',
    details: [
      '每周由哈瓦那的“主编译者”（Matrices / Maestros）通过有限的高速网络接口下载约 1TB 的内容：美剧、韩剧、电影、YouTube视频、软件安装包、电子书、体育赛事，甚至离线打包的维基百科和本地分类交易网站 Revolico 的 PDF 合集。',
      '随后由全国上千名被称为 Paqueteros 的分销商乘大巴、火车将硬盘带往各省。居民拿着U盘或移动硬盘到门口或店里花约1–2美元拷贝自己喜欢的文件夹；分销商甚至还会根据老顾客的口味（比如宗教家庭不想要暴力内容）做“人工过滤”。',
      '更有意思的是，“包裹”里还催生了本地自制杂志和插播广告市场，以及古巴文化部推出的官方对标教育版“小书包”（La Mochila）。',
    ],
    sources: [
      { name: 'New Scientist', note: 'Cuba has a hidden internet system based on trading USB sticks (2018)', url: 'https://www.newscientist.com/article/2173008-cuba-has-a-hidden-internet-system-based-on-trading-usb-sticks/' },
      { name: 'Boing Boing / Wired 调研综述', note: 'Inside Cuba’s massive, weekly, human-curated sneakernet', url: 'https://boingboing.net/2018/05/03/inside-cubas-massive-weekly.html' },
    ],
    tags: ['每周包裹', '离线互联网', 'U盘', '民间神操作'],
  },
  {
    id: '13',
    yearLabel: '2011–2019年',
    era: '2008-2020',
    category: 'daily',
    title: '屋顶拉网线的地下局域网 SNET：万人在线打《魔兽世界》',
    spanishTerm: 'Street Network (SNET)',
    audienceHook: '在没有家庭宽带的年代，哈瓦那年轻人自己架设无线桥接器和长网线，搭出一张几万人的城市级内网，还定下“禁谈政治”的自治公约。',
    summary:
      '据自由之家（Freedom House）《网络自由报告》记录，2011年前后，古巴技术爱好者在哈瓦那把街区小型游戏局域网串接起来，形成覆盖全城的民间无线/有线混合网状网络 SNET（Street Network）。',
    details: [
      '巅峰时期 SNET 连接了数万家庭、拥有5万多注册用户，内部托管了超过70个游戏服务器（包括《魔兽世界》《反恐精英》《DOTA》私服）、60多个本地社交网站、FTP资源站与离线维基百科镜像。',
      '数百名兼职社区管理员靠用户每月1–2美元凑份子维护设备，为了避免被取缔，SNET 社区内部制定了严厉的自管规则：禁止讨论政治、宗教和色情内容。',
      '2019年8月，随着古巴新的无线电频谱法规生效，独立民间无线网被认定不合法，SNET 最终被收编整合进国营电讯商 ETECSA 与青年计算机俱乐部（JCCE）体系。',
    ],
    sources: [
      { name: 'Freedom House', note: 'Cuba: Freedom on the Net 2021 Country Report', url: 'https://freedomhouse.org/country/cuba/freedom-net/2021' },
    ],
    tags: ['SNET', '局域网', '游戏', '青年文化'],
  },
  {
    id: '14',
    yearLabel: '2008–2018年',
    era: '2008-2020',
    category: 'history',
    title: '劳尔·卡斯特罗接班与“手机、电脑、3G网络”的逐步解禁',
    spanishTerm: 'Actualización del Modelo',
    audienceHook: '直到2008年古巴才允许普通公民合法买手机和电脑，直到2018年底才开通全国3G手机上网。',
    summary:
      '据BBC时间线与Freedom House报告，2008年2月菲德尔·卡斯特罗正式卸任并由弟弟劳尔·卡斯特罗接任国务委员会主席后，古巴开启了被称为“模式更新”的渐进式调整。',
    details: [
      '2008年5月起，政府取消普通公民购买手机、个人电脑、DVD播放机以及入住涉外星级酒店的禁令；随后几年又陆续开放私人房屋买卖、私家车交易以及赴海外旅游出境许可（取消“白卡”出境审批）。',
      '网络接入方面：2013年以前普通人主要只能在涉外酒店大堂高价上网；2015年起全国公园与广场陆续出现国营 ETECSA Wi-Fi 热点（每晚广场上几十人低头看手机成一景，买一张1小时刮刮卡）；直到2018年12月6日，古巴才首次面向约500万手机用户开通全国3G移动数据。',
      '不过初期资费高昂：600MB 流量包售价7 CUC（约7美元），当时国营单位月均工资仅约30–40美元。',
    ],
    sources: [
      { name: 'BBC News', note: '2008 reforms timeline', url: 'https://www.bbc.com/news/world-latin-america-19576144' },
      { name: 'Freedom House / Reuters', note: 'December 2018 3G mobile data rollout', url: 'https://freedomhouse.org/country/cuba/freedom-net/2021' },
    ],
    tags: ['劳尔卡斯特罗', '手机', '3G上网', '公园WiFi'],
  },
  {
    id: '15',
    yearLabel: '2014–2017年',
    era: '2008-2020',
    category: 'history',
    title: '奥巴马与劳尔的“历史性握手”：短暂的美古蜜月期',
    spanishTerm: 'Deshielo EE.UU.-Cuba',
    audienceHook: '2016年3月，“空军一号”降落在哈瓦那，奥巴马成了88年来第一位踏上古巴的在任美国总统，滚石乐队还开了免费摇滚演唱会。',
    summary:
      '据CFR与BBC报道，经过18个月秘密谈判，2014年12月17日奥巴马与劳尔·卡斯特罗同时宣布恢复外交关系。2015年美方将古巴移出“支持恐怖主义国家”名单并重开双方大使馆。',
    details: [
      '2016年3月奥巴马访问哈瓦那，同年美古恢复商业直飞航班，Airbnb 和邮轮公司进入古巴，大批古巴家庭把空房间改造成“民宿”（Casa Particular）迎来创纪录的旅游收入。',
      '然而国会的全面贸易禁运法（赫尔姆斯-伯顿法等）从未被废除；2017年特朗普上任后随即收紧美国公民赴古个人旅游与汇款限制，并在2021年1月卸任前重新将古巴列入“支持恐怖主义国家”名单。',
    ],
    perspectives:
      '支持解冻的一方认为接触政策有助于扩大古巴私营经济与民间沟通；反对解冻的美国议员及流亡团体则主张此举等于变相向古巴军方控股企业输血，而未换来民主选举或言论自由。',
    sources: [
      { name: 'Council on Foreign Relations', note: '2014–2017 Normalization & Reversal', url: 'https://www.cfr.org/articles/us-cuba-relations' },
      { name: 'BBC News', note: '2014 normalization moves', url: 'https://www.bbc.com/news/world-latin-america-19576144' },
    ],
    tags: ['奥巴马', '美古建交', '民宿旅游', '特朗普'],
  },
  {
    id: '16',
    yearLabel: '2018–2019年',
    era: '2008-2020',
    category: 'history',
    title: '“后卡斯特罗时代”开启：迪亚斯-卡内尔接棒与2019年新宪法',
    spanishTerm: 'Nueva Constitución de 2019',
    audienceHook: '2018年古巴迎来了近60年来第一位不姓“卡斯特罗”的国家主席，新宪法还首次承认了私有财产。',
    summary:
      '据BBC与FIU古巴研究所记录，2018年4月米格尔·迪亚斯-卡内尔（1960年出生，革命后成长起来的工程师与地方党务官员）当选古巴主席，并于2021年4月接替劳尔·卡斯特罗出任古共中央第一书记。',
    details: [
      '2019年2月，古巴通过全民公投批准新宪法（官方公布赞成率约86.85%）：一方面重申“社会主义制度不可逆转”及古巴共产党的领导地位，另一方面首次在宪法层面承认私有财产、外国投资和一定程度的市场角色，并设立总理职位及总统任期限制。',
      '2022年9月，古巴还通过公投批准新版《家庭法》，使古巴成为拉美少数合法化同性婚姻、收养权及强化儿童与老年人权益保护的国家之一。',
    ],
    sources: [
      { name: 'FIU Cuban Research Institute', note: '2019 Constitution ratification', url: 'https://cri.fiu.edu/us-cuba-relations/chronology-of-us-cuba-relations/' },
      { name: 'Council on Foreign Relations', note: 'April 2021 Díaz-Canel leadership transition', url: 'https://www.cfr.org/articles/us-cuba-relations' },
    ],
    tags: ['迪亚斯-卡内尔', '2019宪法', '后卡斯特罗时代'],
  },
  {
    id: '17',
    yearLabel: '1960年代至今',
    era: '1959-1969',
    category: 'culture',
    title: '“白大褂外交”与自研新冠疫苗：古巴的医药与医生输出',
    spanishTerm: 'Diplomacia Médica & Soberana',
    audienceHook: '一个缺粮缺电的小岛，却向非洲、拉美甚至疫情期间的意大利派出了数万名医生，还自己研发出5款新冠候选疫苗。',
    summary:
      '据哈佛大学魏德海国际事务中心（Weatherhead Center）与世界卫生组织（WHO）资料，医疗与生物制药是古巴最具标志性的国家名片之一。革命前全国逾半数医生集中在哈瓦那、农村仅有一所医院，此后古巴建立了覆盖城乡的免费家庭医生网络。',
    details: [
      '自1980年代起古巴重金投入生物医药研发，2015年被WHO认定为全球首个消除艾滋病和梅毒母婴传播的国家；其研发的糖尿病足溃疡药物 Heberprot-P 获得20多国许可。',
      '2021年疫情期间，古巴因未纳入COVAX免费分发计划且受金融/采购限制，决定不进口外国疫苗，而是自主研发并批准了“主权02”（Soberana 02）与“阿卜杜拉”（Abdala，取自民族英雄何塞·马蒂诗作）等国产疫苗。',
      '同时，长期向委内瑞拉、巴西、南非等国派遣“医疗使团”换取石油或外汇收入，是古巴重要的创汇支柱。',
    ],
    perspectives:
      '支持者与部分受援国盛赞古巴医生深入最贫困和疫区（如埃博拉与新冠前线）挽救了无数生命；而人权观察组织与部分流亡医生则批评医疗外派项目扣留医生大部分薪资并限制其行动自由，认为属于变相劳务输出。',
    sources: [
      { name: 'Harvard Weatherhead Center (Epicenter)', note: 'Medical diplomacy & biotech in Cuba', url: 'https://epicenter.wcfia.harvard.edu/blog/long-simmering-discontent-forced-cubans-streets' },
      { name: 'WHO / Cuba Biotech Reports', note: '2015 mother-to-child elimination & 2021 Abdala/Soberana vaccines' },
    ],
    tags: ['医疗外交', '免费医疗', '生物制药', '新冠疫苗'],
  },
  {
    id: '18',
    yearLabel: '历史文化',
    era: '1970-1989',
    category: 'culture',
    title: '街头最响亮的声音：为什么古巴人疯狂爱棒球与多米诺骨牌？',
    spanishTerm: 'Pelota & Dominó',
    audienceHook: '在几乎全拉美都踢足球的地方，古巴街头小孩拿扫帚柄当球棒打棒球；老人则在屋檐下把多米诺骨牌拍得像放鞭炮。',
    summary:
      '受19世纪末留美学生与美古早期交流影响，棒球（古巴人称 La Pelota）在革命前就已成为古巴“国球”，并培养了大批世界级棒球运动员与奥运冠军。',
    details: [
      '周末在哈瓦那的中央公园“热角”（Esquina Caliente），一群互不相识的大爷会围成一圈，极其投入地争论棒球联赛比分与战术，声浪震天却极少红脸动手。',
      '另一项国民街头娱乐是“双九多米诺骨牌”（古巴多用9点高配牌，共55张）。老人们习惯用极大力气把牌“啪”地摔在木桌上，以此展示气势和传递暗号。',
    ],
    sources: [
      { name: '古巴民俗与体育文化资料', note: 'Cuban National Series baseball & Domino culture' },
    ],
    tags: ['棒球', '多米诺骨牌', '街头日常', '小事'],
  },
  {
    id: '19',
    yearLabel: '民间信仰',
    era: '1970-1989',
    category: 'culture',
    title: '天主教圣徒与西非神灵的奇妙共生：古巴民间信仰“桑特里亚”',
    spanishTerm: 'Santería (Regla de Ocha)',
    audienceHook: '如果你在哈瓦那街头看见从头到脚穿全白衣服、戴彩珠手链的人，不是在办婚礼，而是在经历“受戒的一年”。',
    summary:
      '古巴虽然实行社会主义制度且早期政教关系紧张，但1992年修宪将国家从“无神论”改为“世俗国家”，并在1998年迎来教皇保罗二世访问。街头最普遍的则是融合天主教与非洲约鲁巴传统的民间信仰“桑特里亚”。',
    details: [
      '当年被贩卖到古巴种植园的西非约鲁巴奴隶，为了秘密保留本族神灵（Orishas）的崇拜，把每位非洲神灵对应到一位天主教圣徒身上（例如把雷神尚戈对应圣芭芭拉），形成了独特的双层信仰体系。',
      '新入教的信徒（Iyawó）必须整整一年全身穿纯白衣裤、戴白色头巾/帽子、避免夜间出门或与陌生人握手；街头祭坛摆着朗姆酒、雪茄和水果也很常见。',
    ],
    sources: [
      { name: 'BBC News', note: '1998 Pope John Paul II visit & religious shift', url: 'https://www.bbc.com/news/world-latin-america-19576144' },
      { name: '人类学与拉美宗教史资料', note: 'Afro-Cuban Santería syncretism' },
    ],
    tags: ['桑特里亚', '白衣人', '民俗', '信仰'],
  },
  {
    id: '20',
    yearLabel: '百年历史纽带',
    era: '1959-1969',
    category: 'culture',
    title: '哈瓦那唐人街与“没有一个古巴华人是逃兵”纪念碑',
    spanishTerm: 'Barrio Chino de La Habana',
    audienceHook: '很多中国观众不知道：哈瓦那市中心有一座历史悠久的唐人街，还有纪念华工参加古巴独立战争的方尖碑。',
    summary:
      '19世纪中叶起，约十余万名主要来自广东的契约华工（“苦力”）被运往古巴甘蔗园劳作。大量华工后来加入古巴反抗西班牙殖民统治的独立战争，成为古巴民族记忆的一部分。',
    details: [
      '哈瓦那市中心专门矗立着“旅古华侨协助古巴独立纪功碑”，碑文镌刻着古巴独立战争将领贡萨洛·德·克萨达的名言：“没有一个古巴华人是逃兵，没有一个古巴华人是叛徒。”',
      '哈瓦那唐人街（Barrio Chino）在20世纪上半叶曾是拉美最大的华人聚居区之一；如今虽纯血统华人已不多，但牌楼、中餐馆、中华总会馆遗址仍在，且2025年路透社报道中国正协助古巴推进合计约2000兆瓦的光伏发电建设计划以缓解停电。',
    ],
    sources: [
      { name: '哈瓦那历史档案馆 / 拉美华侨史料', note: 'Monumento a los Chinos en la Independencia de Cuba' },
      { name: 'Reuters (2025)', note: 'China-backed solar power program in Cuba', url: 'https://www.reuters.com/sustainability/boards-policy-regulation/cuban-capital-back-normal-recovery-moves-forward-national-blackout-2025-09-11/' },
    ],
    tags: ['中古关系', '唐人街', '历史小知识', '光伏援助'],
  },
  {
    id: '21',
    yearLabel: '日常小事',
    era: '2008-2020',
    category: 'daily',
    title: '排队的学问：“谁是最后一个？”与“全城免费大客厅”海滨大道',
    spanishTerm: '¿Quién es el último? & El Malecón',
    audienceHook: '古巴街头排队时大家并不是站成一条直线，而是各自找阴凉处坐着——秘诀在于进门先喊一句“谁是最后一个？”',
    summary:
      '在物资需要配给、公交或银行常需久候的日常里，古巴人发展出一套极高效率的“虚拟排队法”和以海滨大道为核心的户外夜生活。',
    details: [
      '古巴人去商店、药店或面包房排队，第一句话永远是问“¿El último?”（谁是排在最后的？），记下前面那个人的长相后，自己就可以站到树荫下聊天、看手机或先去旁边办别的事，等那人快到门前再走过来补位。',
      '过去因物资紧缺还出现过职业“代排队黄牛”（Coleros），政府近年多次组织志愿者与社区委员会打击倒卖排队号的行为。',
      '傍晚及停电酷暑夜里，哈瓦那约8公里长的海滨大道（El Malecón）坐满乘凉的市民：年轻人弹吉他唱雷鬼顿（Reggaetón）、情侣依偎、大叔拿着一瓶朗姆酒对海聊天——古巴人称之为“世界上最大的免费客厅”。',
    ],
    sources: [
      { name: 'BBC / AP 哈瓦那街头报道', note: 'Queuing culture (La Cola) & Malecón social life' },
    ],
    tags: ['排队文化', '海滨大道', '街头细节', '小事'],
  },
  {
    id: '22',
    yearLabel: '2021年1月',
    era: '2021-2026',
    category: 'history',
    title: '“零日”币改与通胀风暴：取消CUC、引入外汇卡商店（MLC）',
    spanishTerm: 'Tarea Ordenamiento',
    audienceHook: '2021年元旦古巴终于废除了让人头晕的双币制，把工资涨了4倍多，结果却撞上疫情断游与物价暴涨。',
    summary:
      '据古巴官方媒体《起义青年报》、DW 与路透社报道，2021年1月1日古巴启动“整顿任务”（Tarea Ordenamiento），废除可兑换比索（CUC），确立古巴比索（CUP）为唯一法定货币并设为1美元=24 CUP，同时大幅上调国企员工工资和养老金（约4至9倍）。',
    details: [
      '但此时正值新冠疫情导致国际旅游业归零、外汇枯竭，加之政府随后开设仅能用美元/欧元等外币银行卡结算的“MLC商店”来回笼外汇，普通没有海外侨汇的家庭买不到进口肉类、食用油和家电。',
      '据美联社援引官方数据，随后三年古巴年均通胀率接近50%，非正式市场汇率一路跌破1美元兑300甚至更高，出现了500和1000比索大面额纸币。',
      '到2025年12月，古巴央行又将官方汇率调整为三轨制（其中商业浮动段到2026年9月已贬至1美元兑676比索，据CiberCuba及Rio Times汇总央行数据）。',
    ],
    sources: [
      { name: 'Juventud Rebelde / DW', note: '2021 Tarea Ordenamiento official decree', url: 'https://www.juventudrebelde.cu/cuba/2020-12-31/ya-estamos-en-2021-a-partir-de-ahora' },
      { name: 'AP / Rio Times', note: 'Multi-year inflation & 2025–2026 three-tier exchange rate', url: 'https://www.riotimesonline.com/cuba-explained-2026/' },
    ],
    tags: ['货币改革', '通胀', 'MLC外币店', '汇率'],
  },
  {
    id: '23',
    yearLabel: '2021年7月11日',
    era: '2021-2026',
    category: 'history',
    title: '“7·11”全国抗议：智能手机时代古巴罕见的街头示威',
    spanishTerm: 'Protestas del 11J',
    audienceHook: '与1994年仅限哈瓦那局部不同，2021年有了手机和3G网络后，抗议视频几小时内刷遍了古巴人的朋友圈。',
    summary:
      '据路透社、哈佛大学魏德海中心及国际媒体报道，2021年7月11日，在疫情反弹（特别是马坦萨斯省）、药物与食品短缺以及高温停电的多重压力下，哈瓦那近郊的圣安东尼奥-德洛斯巴尼奥斯及圣地亚哥省帕尔马索里亚诺等地率先爆发示威，并迅速蔓延至全岛数十个城镇。',
    details: [
      '示威者高喊“食物”“疫苗”“自由”，并传唱说唱歌曲《祖国与生命》（Patria y Vida，意在改编革命口号“祖国或死亡”）。',
      '随后古巴政府紧急放宽旅客随身携带食品、药品与洗漱用品入境的关税限制（从7月19日起免税），同时出动警力与支持者控制局面并拘捕大批抗议者，多国人权团体持续呼吁释放被判重刑的抗议者。',
    ],
    perspectives:
      '古巴政府将事件定性为美方借助社交媒体和外部资金煽动的“蓄意制造动乱”，并指出部分民众诉求源于封锁与疫情困难；海外观察者与抗议参与者则指出示威是长期政治压抑、经济改革滞后与民生危机积累的爆发。',
    sources: [
      { name: 'Harvard Weatherhead Center', note: 'The Long, Simmering Discontent that Forced Cubans into the Streets', url: 'https://epicenter.wcfia.harvard.edu/blog/long-simmering-discontent-forced-cubans-streets' },
      { name: 'Reuters / Wikipedia 2021 Protests', note: 'July 11 demonstrations & customs tariff waiver' },
    ],
    tags: ['711事件', '社交媒体', '疫情', '社会情绪'],
  },
  {
    id: '24',
    yearLabel: '2021–2026年',
    era: '2021-2026',
    category: 'daily',
    title: '私营小店（Mipymes）全面崛起：货架满满，但月薪买不起一板鸡蛋',
    spanishTerm: 'Mipymes (Micro, pequeñas y medianas empresas)',
    audienceHook: '今天的哈瓦那街头其实并不缺吃的，私营小店里甚至有进口火腿和巧克力——问题在于，普通国企月薪只够买一两板鸡蛋。',
    summary:
      '据美联社（AP）与古巴官方统计资料，2021年8月古巴政府正式允许成立私营中小微企业（Mipymes）。短短几年间，私营企业已接管了全国相当大比例的食品进口与零售市场。',
    details: [
      '据美联社2026年5月实地报道，在私营商店 Mipyme 里几乎能买到任何东西，但价格与国际接轨：一板30枚鸡蛋约3000比索（按当时黑市折合约6美元），而一位哈瓦那退休护士或厨师的月薪加养老金往往只有4000–8000比索（约8–16美元）。',
      '为了生存，越来越多古巴家庭依赖海外亲友的美元汇款（Remittances），或者靠打两三份零工；而2025年底以来，政府在压力下甚至开始允许部分私营商业直接以美元现金结算。',
    ],
    perspectives:
      '支持市场化的人士认为 Mipymes 避免了市场彻底断供并创造了就业；但不少依赖固定比索工资和退休金的普通古巴民众也感到强烈落差，形容“以前大家都穷但东西很便宜，现在货架满了却越来越买不起，社会贫富分化肉眼可见”。',
    sources: [
      { name: 'Associated Press (AP)', note: 'Private mipymes & wage-price gap (2024 & May 2026)', url: 'https://apnews.com/article/cuba-government-ration-book-libreta-store-economy-abbfaf6ee2ee6937f00c54f68e565e43' },
      { name: 'Rio Times / ONEI 综合报告', note: 'Private firm rules & dollarization pressures (2026)', url: 'https://www.riotimesonline.com/cuba-explained-2026/' },
    ],
    tags: ['私营经济', '物价', '贫富差距', '侨汇'],
  },
  {
    id: '25',
    yearLabel: '2022–2026年',
    era: '2021-2026',
    category: 'recent',
    title: '半个世纪最大人口外流潮：常住人口滑落至943万甚至更低',
    spanishTerm: 'Éxodo Migratorio',
    audienceHook: '去过古巴的记者常感叹街头年轻人越来越少：短短几年已有数十万至上百万人离开这个只有1000万人口的岛屿。',
    summary:
      '据美国海关与边境保护局统计（CFR援引）、美联社及古巴国家统计局（ONEI）公开数字，在食品、能源与通胀危机叠加下，古巴正经历1959年以来规模最大的移民潮，大量青壮年、医生、教师与技术工人选择离开。',
    details: [
      '2022财年抵达美国南部边境的古巴人创下约22.1万人的纪录；2023年1月至2024年10月间，又有超过11万人通过美国人道主义假释项目赴美，另有大批人经尼加拉瓜陆路北上或前往西班牙、欧洲及拉美其他国家。',
      '古巴国家统计局（ONEI）统计2025年底在岛常住人口约为943.4万人（较十年前的约1120万大幅缩水）；独立人口学家胡安·卡洛斯·阿尔比苏-坎波斯则估算实际常住岛内人数可能更接近800万。',
    ],
    sources: [
      { name: 'Council on Foreign Relations', note: '2022–2025 migration statistics', url: 'https://www.cfr.org/articles/us-cuba-relations' },
      { name: 'ONEI / Rio Times 2026', note: '9,434,593 official population count at end of 2025', url: 'https://www.riotimesonline.com/cuba-explained-2026/' },
    ],
    tags: ['人口外流', '老龄化', '2026数据', '移民'],
  },
  {
    id: '26',
    yearLabel: '2024年底–2026年',
    era: '2021-2026',
    category: 'recent',
    title: '全岛屡次陷入黑暗：每日停电十余小时与8次全国电网崩溃',
    spanishTerm: 'Colapso del Sistema Eléctrico',
    audienceHook: '做饭、抽水、给手机充电甚至连睡觉吹风扇都成奢望——2024年底至2026年，“今天几点来电”成了全古巴最揪心的日常。',
    summary:
      '据路透社、BBC与半岛电视台报道，由于老旧燃油发电厂年久失修、缺乏备件，加上委内瑞拉和墨西哥石油供应锐减及2026年新制裁冲击，古巴国家电网（SEN）自2024年底至2026年7月已发生至少8次全国性彻底断电崩溃。',
    details: [
      '平时古巴全国电力有效产能不足2000兆瓦，而需求超过3000兆瓦。据路透社2025年报道，外省许多地区每天只有2至4小时供电，首都哈瓦那也经常停电9至12小时以上；2026年7月部分农村连续断电甚至超过70小时。',
      '因为水泵依赖电力，停电往往直接导致自来水断水、手机基站掉线、冰箱食物变质。普通居民被迫在阳台或窗台安装小型家用太阳能板与储能电源，或者用木炭、液化气罐做饭。',
      '2026年3月连续一周两次全国停电期间，哈瓦那市中心甚至出现了罕见的民众“敲锅碗瓢盆”（Cacerolazo）抗议，中部莫隆镇还有抗议者冲击了地方党部建筑。',
    ],
    sources: [
      { name: 'BBC News (March 2026)', note: 'Cuba’s second power cut in a week leaves 10 million in darkness', url: 'https://www.bbc.com/news/articles/cvg0l44yxrvo' },
      { name: 'Reuters (Sept & Nov 2025)', note: 'Power grid collapse & fuel import drop', url: 'https://www.reuters.com/business/energy/cuba-struggles-ease-power-cuts-amid-reduced-fuel-supplies-venezuela-mexico-2025-11-19/' },
      { name: 'Al Jazeera (July 2026)', note: 'Eighth nationwide blackout since late 2024', url: 'https://www.aljazeera.com/news/2026/7/7/cuba-sees-nationwide-power-blackout-for-third-time-in-six-months' },
    ],
    tags: ['全国大停电', '能源危机', '2026近况', '停水'],
  },
  {
    id: '27',
    yearLabel: '2025–2026年',
    era: '2021-2026',
    category: 'recent',
    title: '美古关系过山车：2025短暂移出名单，2026燃料封锁与经济急冻',
    spanishTerm: 'Crisis Energética de 2026',
    audienceHook: '很多人以为美古关系早就定型了，其实就在2025–2026年发生了戏剧性的反转：委内瑞拉变局后，古巴几乎买不到油。',
    summary:
      '据CFR、BBC与半岛电视台报道，2025年1月美国总统拜登在卸任前几天宣布将古巴移出“支持恐怖主义国家”名单（换取古巴在天主教会斡旋下释放数百名囚犯）；但特朗普政府上台后迅速撤销该决定，并全面升级旅行禁令与金融限制。',
    details: [
      '2026年1月美国军事抓捕委内瑞拉总统马杜罗后，委内瑞拉对古巴的石油输送被大幅切断；美方同时签署行政令威胁对向古巴供油的国家加征关税，导致2026年以来只有极个别俄方油轮能获准靠港。',
      '旅游业随之骤降：据古巴官方统计局 ONEI 数据，2026年1月至8月国际游客仅约45万人次，同比暴跌64.4%；哈瓦那大学古巴经济研究中心预计2026年GDP可能萎缩超过10%。',
      '面对空前危机，墨西哥及国际民间团体发起海上人道船队向古巴运送太阳能板、食品和药品；古美双方据迪亚斯-卡内尔证实已展开初步双边接触，但古巴副外长卡洛斯·费尔南德斯·德科西奥公开强硬表态：“古巴的政治制度与任何官员的职位都不在谈判桌上。”',
    ],
    perspectives:
      '华盛顿强硬派将能源与金融施压视为迫使古巴政局改变与解除对委、俄同盟的手段；而古巴政府将此斥为“旨在煽动社会动乱的种族灭绝式能源封锁”，联合国人权高专办也警告燃料短缺正在严重冲击医院、供水与基本食品配给体系。',
    sources: [
      { name: 'Council on Foreign Relations', note: 'January 2025 & Trump second-term policy shifts', url: 'https://www.cfr.org/articles/us-cuba-relations' },
      { name: 'BBC News / Al Jazeera (2026)', note: '2026 fuel blockade, Maduro aftermath & bilateral talks', url: 'https://www.bbc.com/news/articles/cvg0l44yxrvo' },
      { name: 'Rio Times / ONEI (2026)', note: 'Tourism drop (-64.4%) & U.Havana economic forecast', url: 'https://www.riotimesonline.com/cuba-explained-2026/' },
    ],
    tags: ['2026局势', '委内瑞拉', '旅游暴跌', '美古博弈'],
  },
  {
    id: '28',
    yearLabel: '旅行与金融冷知识',
    era: '2021-2026',
    category: 'recent',
    title: '为什么带 Visa/Mastercard 去古巴经常刷不了？“现金孤岛”现实',
    spanishTerm: 'Efectivo en Dólares o Euros',
    audienceHook: '如果你或观众以后想去古巴旅游，第一条保命贴士就是：带足美元或欧元现金，不要指望手机扫码或刷美系银行卡。',
    summary:
      '据英国外交部（FCDO）2026年旅行提示及国际银行卡清算规则，受美国金融制裁与古巴本土银行体系脱节影响，绝大多数与美国金融机构有关联的信用卡（包括许多国际发行的 Visa 和 Mastercard）在古巴境内POS机和ATM上无法使用，移动支付也仅限本地特定系统。',
    details: [
      '外国游客与驻外人员通常必须携带足够全程开销的欧元或美元纸币现金；连不少高档民宿和私营餐厅也更倾向直接收美元或欧元现金找零。',
      '不过，近年来古巴本地人在小店和私下交易中也开始广泛使用本土电子钱包（如 Transfermóvil 与 EnZona）绑定国内比索银行卡转账，成为极具本土特色的“半数字化”日常。',
    ],
    sources: [
      { name: 'UK Foreign Office / Rio Times (2026)', note: 'Travel & banking advisory on Visa/Mastercard unavailability', url: 'https://www.riotimesonline.com/cuba-explained-2026/' },
    ],
    tags: ['冷知识', '信用卡', '现金', '旅行提示'],
  },
];
