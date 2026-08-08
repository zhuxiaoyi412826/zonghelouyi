import { Game, Review, Devlog, FeatureRequest, LiveActivity } from '../types';

export const INITIAL_GAMES: Game[] = [
  {
    id: 'game-1',
    title: '《星渊边缘》',
    englishTitle: 'Verge of the Abyss',
    subtitle: '赛博朋克风格 · 动作 Roguelike 弹幕卡牌',
    description: '在无尽暗黑的星渊深处，驾驶改造战舰击碎异形机甲，搭配上百种随机科技构件！',
    longDescription: '《星渊边缘》是一款融合了高强度弹幕射击与卡牌构筑策略的赛博朋克 Roguelike 游戏。玩家将扮演暗区潜航员，在充满未知与危机的星云迷宫中穿梭。每次探索都会遇到随机生成的战术事件、狂暴 BOSS 与上百种可组合的粒子武器构件。',
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
    genre: ['Roguelike', '赛博朋克', '弹幕射击', '卡牌构筑'],
    status: 'Demo已开放',
    rating: 4.9,
    reviewCount: 328,
    ratingDistribution: { 5: 82, 4: 12, 3: 4, 2: 1, 1: 1 },
    downloads: '45.2K',
    releaseDate: '2026年Q4预计发售',
    platforms: ['Steam', 'Windows', 'Mac', '网页极速体验'],
    features: [
      '⚡ 150+ 种异元武器与构件协同（核爆流、冰冻链、闪电连击）',
      '🌌 随机深空遗迹与分级事件选择，每一局都是全新战术对决',
      '🎵 沉浸式 Synthwave / Cyberpunk 原声带与轰鸣打击感',
      '🤖 开放玩家战术评测与内置关卡排行榜'
    ],
    tags: ['超爽打击感', '硬核肉鸽', '赛博画风', '音效神作'],
    screenshots: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80'
    ],
    demoType: 'shooter',
    developerNote: '【开发者寄语】目前 Demo 开放了前 3 个核心关卡与“脉冲主炮”流派，非常渴望听取大家对打击感和弹幕密度的意见！',
    systemReqs: {
      os: 'Windows 10 / macOS 12+',
      cpu: 'Intel i5-8400 / AMD Ryzen 5 2600',
      gpu: 'NVIDIA GTX 1060 / AMD RX 580',
      ram: '8 GB RAM'
    }
  },
  {
    id: 'game-2',
    title: '《时光物语：云端小镇》',
    englishTitle: 'Cloud Town Chronicles',
    subtitle: '治愈系 3D 浮空岛模拟经营与奇幻探索',
    description: '搭建属于你的浮空天空岛，种植星光农作物，与云端可爱原住民共度悠闲时光。',
    longDescription: '《时光物语：云端小镇》是一款极其治愈的浮空岛建筑经营与探索游戏。你继承了一块漂浮在巨木云海之上的远古岛屿，可以通过种植神奇星晶植物、建造自动化风车工坊、驯养云羽飞兽，一步步扩大小镇蓝图。',
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    genre: ['模拟经营', '治愈系', '建造', '奇幻探索'],
    status: '公测中',
    rating: 4.8,
    reviewCount: 254,
    ratingDistribution: { 5: 78, 4: 16, 3: 4, 2: 1, 1: 1 },
    downloads: '68.9K',
    releaseDate: '2026年夏季',
    platforms: ['Steam', 'iOS', 'Android', 'Web'],
    features: [
      '🌱 30+ 种星光农作物与自动化魔法灌溉系统',
      '☁️ 自由组装浮空地形块与天际花园',
      '🐱 40+ 种云端萌宠驯化与互动交流',
      '🎧 动态日夜交替与舒缓八音盒背景音乐'
    ],
    tags: ['极为治愈', '画风温馨', '解压神作', '支持联机'],
    screenshots: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511497584788-876761c11969?auto=format&fit=crop&w=800&q=80'
    ],
    demoType: 'cozy',
    developerNote: '【开发者寄语】云端小镇旨在让大家在忙碌工作之余放松心情，快来试玩 Demo 体验第一桶星晶收获吧！',
    systemReqs: {
      os: 'Windows 10 / macOS 11+',
      cpu: 'Intel i3-7100',
      gpu: 'GTX 960 或 集成显卡',
      ram: '4 GB RAM'
    }
  },
  {
    id: 'game-3',
    title: '《赛博霓虹：极速狂飙》',
    englishTitle: 'Neon Drift 2088',
    subtitle: '高能霓虹街机 3D 赛车竞速 · 重低音电音碰撞',
    description: '驾驶重离子气垫赛车，在光流交错的地下霓虹高架桥上甩尾漂移，超越极限！',
    longDescription: '《赛博霓虹：极速狂飙》带来极致的视听刺激与甩尾快感。游戏采用高饱和霓虹视觉风格与物理漂移算法，玩家可以在城市高架、雨夜巷道和粒子飞弹赛道上进行硝基加速与完美漂移。',
    coverImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1200&q=80',
    genre: ['赛车竞速', '街机', '赛博朋克', '电音竞技'],
    status: '抢先体验',
    rating: 4.7,
    reviewCount: 189,
    ratingDistribution: { 5: 72, 4: 20, 3: 5, 2: 2, 1: 1 },
    downloads: '32.1K',
    releaseDate: '2026年9月',
    platforms: ['Steam', 'Xbox', 'Windows'],
    features: [
      '🏎️ 20+ 款可改色改漆与动力改装的离子赛车',
      '🌌 8 条沉浸式赛道（包含重力反转天桥与超音速隧道）',
      '💥 完美的弯道漂移硝基蓄力机制',
      '🎵 专为本作打造的 12 首 Synthwave 重低音单曲'
    ],
    tags: ['速度与激情', '手感极佳', '电音超爽', '炫酷视觉'],
    screenshots: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80'
    ],
    demoType: 'drift',
    developerNote: '【开发者寄语】试玩版支持键盘/手柄双操作，欢迎在评论区贴出你的单圈漂移最高得分！',
    systemReqs: {
      os: 'Windows 10 64-bit',
      cpu: 'Intel i5-9400F',
      gpu: 'NVIDIA GTX 1660 Ti',
      ram: '16 GB RAM'
    }
  },
  {
    id: 'game-4',
    title: '《深空绝响》',
    englishTitle: 'Echoes of Deep Space',
    subtitle: '硬核科幻解谜 · 太空飞船危机生存',
    description: '在无声的幽灵宇宙飞船中破译光路与能量回路，揭开失联考察队的最后谜团。',
    longDescription: '《深空绝响》是一款注重氛围渲染与逻辑思维的科幻空间解谜游戏。玩家作为孤身前往“启明号”救援的工程员，必须通过重新接线、偏转激光折射、解密终端日志，一步步重启核聚变反应堆。',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80',
    genre: ['科幻解谜', '脑力烧脑', '太空生存', '悬疑剧情'],
    status: 'Demo已开放',
    rating: 4.9,
    reviewCount: 142,
    ratingDistribution: { 5: 85, 4: 10, 3: 3, 2: 1, 1: 1 },
    downloads: '21.5K',
    releaseDate: '2026年Q4',
    platforms: ['Steam', 'Mac', 'Windows'],
    features: [
      '🧩 经典光路折射与量子电路逻辑谜题',
      '📻 全中文沉浸式广播语音与悬疑日记解密',
      '🌌 零重力环境空间视角转换机制',
      '💡 智能无侵入式提示系统，不破坏硬核成就感'
    ],
    tags: ['烧脑解谜', '硬核科幻', '剧情震撼', '氛围拉满'],
    screenshots: [
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80'
    ],
    demoType: 'puzzle',
    developerNote: '【开发者寄语】试玩 Demo 包含前两章折射谜题，解开隐藏电路还能触发隐藏终端彩蛋！',
    systemReqs: {
      os: 'Windows 10 / macOS 12',
      cpu: 'Intel i5-7200U',
      gpu: 'Intel Iris Xe / GTX 1050',
      ram: '8 GB RAM'
    }
  },
  {
    id: 'game-5',
    title: '《像素地下城：无限斩击》',
    englishTitle: 'Pixel Dungeon Infinite',
    subtitle: '复古 16-Bit 像素风 · 极速砍杀刷宝 ARPG',
    description: '经典的像素画面，爽快的地下城刷宝！千种装备随机词条，打造你的无敌勇者。',
    longDescription: '《像素地下城：无限斩击》献给所有喜爱传统复古 ARPG 的玩家。选择骑士、法师或游侠，深入无限层数的地下城。通过流畅的走位、技能连招与神器套装组合，迎战海量魔物！',
    coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80',
    genre: ['像素风', '动作刷宝', 'ARPG', '地下城'],
    status: '即将在Steam推出',
    rating: 4.8,
    reviewCount: 410,
    ratingDistribution: { 5: 80, 4: 15, 3: 3, 2: 1, 1: 1 },
    downloads: '92.4K',
    releaseDate: '2026年11月',
    platforms: ['Steam', 'Switch', 'iOS', 'Android'],
    features: [
      '⚔️ 3 大经典职业与 36 种分支天赋树',
      '💎 超过 500+ 随机暗金装备词条组合',
      '👾 复古 16 位像素美学与同屏百怪爆爽刷杀',
      '🏆 无限塔挑战模式与全球刷宝排行榜'
    ],
    tags: ['割草爆爽', '复古像素', '刷宝停不下来', '神级音效'],
    screenshots: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80'
    ],
    demoType: 'pixel',
    developerNote: '【开发者寄语】试玩版可体验无尽地下城前 20 层，装备掉率已调高，祝大家爆出红字神器！',
    systemReqs: {
      os: 'Windows 7 / 10 / 11',
      cpu: 'Dual Core 2.0GHz',
      gpu: '512MB VRAM',
      ram: '2 GB RAM'
    }
  },
  {
    id: 'game-6',
    title: '《代号：阴阳符传》',
    englishTitle: 'Yin Yang Codex',
    subtitle: '国风水墨美学 · 策略式式神契约战棋',
    description: '以意境悠远的水墨画卷为舞台，召唤百鬼式神，布局阴阳五行阵法克敌制胜！',
    longDescription: '《代号：阴阳符传》将中国传统水墨韵味与现代二次元视觉融合。玩家将担任阴阳符师，凭借五行相生相克原理，在棋盘上调度风雨雷电，解开妖怪风物志。',
    coverImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    genre: ['国风水墨', '策略战棋', '二次元', '卡牌收集'],
    status: '开发中',
    rating: 4.9,
    reviewCount: 215,
    ratingDistribution: { 5: 84, 4: 12, 3: 3, 2: 1, 0: 0 },
    downloads: '18.7K',
    releaseDate: '2027年春季',
    platforms: ['Steam', 'iOS', 'Android'],
    features: [
      '🎨 泼墨挥毫式特技演出与写意视觉美学',
      '☯️ 金木水火土五行阵法连携打击机制',
      '📜 50+ 独创妖怪志异故事与全角色立绘',
      '🎵 古筝与电子音乐结合的创新国风原声'
    ],
    tags: ['水墨绝美', '深度策略', '立绘高能', '国风之光'],
    screenshots: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80'
    ],
    demoType: 'puzzle',
    developerNote: '【开发者寄语】首个概念试玩版现已开放，欢迎国风策略游戏爱好者切磋交流阵法设计！',
    systemReqs: {
      os: 'Windows 10 / macOS 12',
      cpu: 'Intel i5-8250U',
      gpu: 'GTX 1050',
      ram: '8 GB RAM'
    }
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    gameId: 'game-1',
    author: '极客高能玩家',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=GeekPlayer',
    rating: 5,
    title: '核心肉鸽玩家大满足！弹幕与卡牌流派配合太绝了',
    content: '试玩了大约2个小时，把脉冲主炮+电磁过载流派通关了！游戏的打击感在同类独立游戏中绝对算得上梯队前列，尤其是镜头微震与音效后劲，非常有操作反馈感。希望正式版能加入更多战舰机型！',
    createdAt: '10分钟前',
    likes: 42,
    userLiked: false,
    tags: ['通关Demo', '硬核推荐', '打击感高能'],
    playedTimeHours: 2.5,
    playtimeTag: '已通关试玩版',
    replies: [
      {
        id: 'rep-1',
        author: 'Nexus开发组 (作者)',
        avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=NexusDev',
        isDeveloper: true,
        content: '非常感谢认可！电磁过载流派确实是开发组的最爱之一。正式版我们规划了 5 款不同特性的战舰，敬请期待！',
        createdAt: '5分钟前',
        likes: 18
      }
    ]
  },
  {
    id: 'rev-2',
    gameId: 'game-1',
    author: '赛博夜猫子',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=CyberCat',
    rating: 5,
    title: '音乐直接封神，美工也在线！',
    content: 'Synthwave 音乐和霓虹视觉完美契合，配合这个操作手感，戴上耳机玩真的太上头了。已经加入Steam愿望单！',
    createdAt: '1小时前',
    likes: 29,
    userLiked: false,
    tags: ['音乐神作', '画风精致'],
    playedTimeHours: 1.2,
    playtimeTag: '试玩1.2小时',
    replies: []
  },
  {
    id: 'rev-3',
    gameId: 'game-2',
    author: '云端猫咪控',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=CloudCat',
    rating: 5,
    title: '下班后的解压神作！云朵小羊太可爱啦',
    content: '画面调色真的超级舒服，不刺眼又充满奇幻感。自动化风车工坊设计得很有意思，期待后续加入联机和朋友一起盖岛！',
    createdAt: '30分钟前',
    likes: 38,
    userLiked: true,
    tags: ['解压治愈', '画风温馨', '强烈推荐'],
    playedTimeHours: 3.8,
    playtimeTag: '试玩3.8小时',
    replies: [
      {
        id: 'rep-2',
        author: 'Nexus开发组 (作者)',
        avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=NexusDev',
        isDeveloper: true,
        content: '收到！多人群岛联机模式已经在开发计划排期中啦！预计Q3会有联机内测发布哦~',
        createdAt: '15分钟前',
        likes: 12
      }
    ]
  },
  {
    id: 'rev-4',
    gameId: 'game-3',
    author: '头号车神',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=RacerX',
    rating: 4,
    title: '漂移手感很丝滑，硝基喷气特效很带劲！',
    content: '手柄振动适配做得很好，过弯甩尾的时候手感很清晰。不过建议优化一下雨夜赛道的视线反光，有时候容易看错弯道标志。总体非常优秀！',
    createdAt: '2小时前',
    likes: 19,
    userLiked: false,
    tags: ['手感极佳', '建议优化'],
    playedTimeHours: 1.8,
    playtimeTag: '试玩1.8小时',
    replies: []
  },
  {
    id: 'rev-5',
    gameId: 'game-4',
    author: '逻辑推理大师',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=LogicMaster',
    rating: 5,
    title: '光路折射谜题设计很巧妙，没有硬凑难度的感觉',
    content: '逻辑非常严密，解开每个反应堆电路时那种醍醐灌顶的成就感无与伦比。背景音效营造的孤寂深空氛围也非常到位。',
    createdAt: '3小时前',
    likes: 24,
    userLiked: false,
    tags: ['烧脑解谜', '氛围感强'],
    playedTimeHours: 2.1,
    playtimeTag: '已通关Demo',
    replies: []
  },
  {
    id: 'rev-6',
    gameId: 'game-5',
    author: '像素老玩家',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=PixelGamer',
    rating: 5,
    title: '老式暗黑刷宝的感觉回来了！装备词条超级丰富',
    content: '刷怪爆装的反馈极为爽快，试玩版里居然刷出了一把【雷暴巨剑】，闪电连打全屏小怪太快乐了！',
    createdAt: '4小时前',
    likes: 55,
    userLiked: true,
    tags: ['爆爽刷宝', '神作预定'],
    playedTimeHours: 4.5,
    playtimeTag: '深度发烧友',
    replies: []
  }
];

export const INITIAL_DEVLOGS: Devlog[] = [
  {
    id: 'log-1',
    title: '【开发者日志 V1.2】《星渊边缘》弹幕引擎重构与新BOSS预览',
    date: '2026-08-01',
    tag: '重大更新',
    summary: '我们对 Web 与 PC 平台的粒子渲染引擎进行了优化，帧率提升 40%，同时首次公开新 BOSS“毁灭者九号”！',
    content: '各位玩家好！感谢大家在过去一个月对《星渊边缘》Demo 的热情反馈。根据大家提交的 300+ 条评论与评分建议，我们在 V1.2 更新中完成了以下重大改进：\n1. Web 端 WebGL 弹幕渲染效率大幅提升，同屏千弹不卡顿。\n2. 新增武器词条【量子连爆】与【重力黑洞】。\n3. 重构了手柄振动触发曲线。',
    author: '主程序员 & 策划 Alex',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    likes: 128
  },
  {
    id: 'log-2',
    title: '【社群问答】《时光物语》多人联机模式开发进展与浮空岛蓝图系统',
    date: '2026-07-20',
    tag: '功能展望',
    summary: '针对大家最关心的联机问题，我们展示了 4 人同时在一块浮空岛建造种田的实时同步测试画面。',
    content: '哈喽云端小镇的岛主们！经过 2 个月的攻坚，我们的网络同步架构已经搭建完毕。现在玩家可以邀请最多 3 位小伙伴造访你的小镇，一起钓鱼、布置家具和采摘星晶啦！',
    author: '美术总监 Lily',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    likes: 95
  }
];

export const INITIAL_FEATURE_REQUESTS: FeatureRequest[] = [
  {
    id: 'feat-1',
    gameId: 'game-1',
    gameTitle: '《星渊边缘》',
    title: '建议增加自定义键位绑定功能与双人同屏本地联机',
    description: '键盘玩家希望可以自由修改 WASD 和冲刺键，另外双人同屏合作打肉鸽绝对超带劲！',
    author: '硬核键盘侠',
    votes: 142,
    userVoted: true,
    status: '社区高票',
    createdAt: '2026-08-02'
  },
  {
    id: 'feat-2',
    gameId: 'game-2',
    gameTitle: '《时光物语：云端小镇》',
    title: '希望加入天气系统（流星雨、彩虹雨、小雪）和季节限定农作物',
    description: '下流星雨的时候如果有特殊的星愿农作物可以采摘，会大幅增加探索的浪漫惊喜感！',
    author: '星空梦游者',
    votes: 189,
    userVoted: false,
    status: '开发计划中',
    createdAt: '2026-08-04'
  },
  {
    id: 'feat-3',
    gameId: 'game-3',
    gameTitle: '《赛博霓虹：极速狂飙》',
    title: '想要车卡内置音乐播放器，允许导入本地 MP3 或挑选 Synthwave 歌单',
    description: '一边听自己喜欢的重低音电音一边赛车，漂移快感翻倍！',
    author: '电音发烧友',
    votes: 96,
    userVoted: false,
    status: '考虑中',
    createdAt: '2026-08-05'
  }
];

export const INITIAL_ACTIVITIES: LiveActivity[] = [
  {
    id: 'act-1',
    type: 'rating',
    user: '暗夜飞刀',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=DarkBlade',
    gameTitle: '《星渊边缘》',
    gameId: 'game-1',
    content: '打出了 5 星超高好评！“打击感太顶了，爽感十足！”',
    rating: 5,
    timeAgo: '刚刚'
  },
  {
    id: 'act-2',
    type: 'review',
    user: '甜心泡泡',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=SweetBubble',
    gameTitle: '《时光物语：云端小镇》',
    gameId: 'game-2',
    content: '发布了长评：“小羊和草坪画风绝了，太解压啦”',
    rating: 5,
    timeAgo: '2分钟前'
  },
  {
    id: 'act-3',
    type: 'play_demo',
    user: '赛博狂热者',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=CyberFan',
    gameTitle: '《赛博霓虹：极速狂飙》',
    gameId: 'game-3',
    content: '在线体验了 Mini-Demo，单圈打出了 1,420 漂移积分！',
    timeAgo: '5分钟前'
  }
];
