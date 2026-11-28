/**
 * 全局模拟数据。
 * 所有图片均指向本地 assets，后续替换同名文件即可更新界面。
 * 本项目不发送任何网络请求。
 */

const spots = [
  {
    id: 'huangling',
    name: '篁岭晒秋',
    fullName: '婺源篁岭景区',
    image: '/assets/images/huangling.png',
    rating: '4.9',
    price: 145,
    originalPrice: 165,
    tag: '晒秋民俗',
    duration: '建议 4–6 小时',
    categories: ['nearby', 'scenic', 'day'],
    description: '依山而建的徽派古村，晒匾层层叠叠，收藏一整个秋天。',
    address: '江西省上饶市婺源县江湾镇篁岭村',
    phone: '0793-7255555',
    hours: '08:00–20:00（18:00 停止入园）',
    highlights: ['晒工坊', '垒心桥', '梯田花海', '五桂堂'],
    intro: '篁岭坐落于婺源山崖之间，是拥有数百年历史的徽派古村。因山地平地稀少，村民在屋顶架起晒匾，将辣椒、玉米、皇菊等农作物置于秋日阳光下晾晒。五彩作物与白墙黛瓦相互映衬，形成独特的“晒秋”民俗景观。沿着青石巷漫步，既能欣赏徽派建筑的木雕、砖雕与马头墙，也能感受山村人家的生活温度。',
    guide: '上午乘索道上山，先游览晒工坊与五桂堂；午后前往垒心桥俯瞰梯田，傍晚在摄影吧等待日落。秋季客流较多，建议预留充足时间。',
    gallery: ['/assets/images/huangling.png', '/assets/images/jujing.png', '/assets/images/qingyuan.png']
  },
  {
    id: 'moonbay',
    name: '月亮湾',
    fullName: '婺源月亮湾景区',
    image: '/assets/images/moonbay.png',
    rating: '4.8',
    price: 0,
    originalPrice: 0,
    tag: '水墨风光',
    duration: '建议 1–2 小时',
    categories: ['nearby', 'scenic'],
    description: '一湾碧水绕沙洲，晨雾、渔舟与倒影宛如水墨画卷。',
    address: '江西省上饶市婺源县秋口镇金盘村附近',
    phone: '0793-7368888',
    hours: '全天开放',
    highlights: ['晨雾摄影', '竹筏体验', '河畔步道'],
    intro: '月亮湾因河中一座形如弯月的小岛而得名。清晨薄雾轻笼，两岸青山与徽派村落倒映水面，渔舟缓缓划过，是婺源经典的摄影取景地。适合放慢脚步沿河散步，也可在确保安全的前提下体验竹筏。',
    guide: '建议日出前后抵达观景台，携带长焦镜头记录晨雾与渔舟。雨后水位变化较大，请遵守现场安全提示。',
    gallery: ['/assets/images/moonbay.png', '/assets/images/wangkou.png', '/assets/images/likeng.png']
  },
  {
    id: 'lingyandong',
    name: '灵岩洞',
    fullName: '婺源灵岩洞景区',
    image: '/assets/images/lingyandong.png',
    rating: '4.7',
    price: 60,
    originalPrice: 80,
    tag: '溶洞奇观',
    duration: '建议 2–3 小时',
    categories: ['scenic', 'ticket'],
    description: '走入常年清凉的地下溶洞，观察钟乳石的万千形态。',
    address: '江西省上饶市婺源县大鄣山乡通源村',
    phone: '0793-7246198',
    hours: '08:00–17:30',
    highlights: ['涵虚洞', '地下暗河', '钟乳石群'],
    intro: '灵岩洞群以洞内石景与地下暗河见长，石笋、石幔与钟乳石在灯光映衬下形态各异。游览线路兼具步行与乘船体验，展现婺源山水之外的另一面。',
    guide: '洞内湿滑且温度较低，建议穿防滑鞋并携带薄外套。跟随景区指引游览，不触碰钟乳石。',
    gallery: ['/assets/images/lingyandong.png', '/assets/images/wunvzhou.png', '/assets/images/moonbay.png']
  },
  {
    id: 'wunvzhou',
    name: '婺女洲',
    fullName: '婺女洲度假区',
    image: '/assets/images/wunvzhou.png',
    rating: '4.8',
    price: 110,
    originalPrice: 120,
    tag: '夜游度假',
    duration: '建议半天至一天',
    categories: ['nearby', 'ticket', 'day'],
    description: '白墙黛瓦围水而建，夜游灯火中遇见徽州文化新意。',
    address: '江西省上饶市婺源县文公北路8号',
    phone: '0793-7248888',
    hours: '09:00–22:00',
    highlights: ['抱玉塔', '徽市街', '水上演艺'],
    intro: '婺女洲以徽州文化为主题，将水巷、古建与现代度假体验结合。白天可参观文化展馆、闲逛徽市街，入夜后灯光点亮水岸，适合观看演出并拍摄夜景。',
    guide: '建议下午入园，先逛文化场馆，傍晚选择临水餐厅，夜间根据景区公告安排观看演出。',
    gallery: ['/assets/images/wunvzhou.png', '/assets/images/huangling.png', '/assets/images/wangkou.png']
  },
  {
    id: 'likeng',
    name: '李坑古村',
    fullName: '李坑景区',
    image: '/assets/images/likeng.png',
    rating: '4.6',
    price: 55,
    originalPrice: 60,
    tag: '小桥流水',
    duration: '建议 2–3 小时',
    categories: ['nearby', 'scenic', 'day'],
    description: '溪水穿村，石桥相连，走进安静舒展的徽州日常。',
    address: '江西省上饶市婺源县秋口镇李坑村',
    phone: '0793-7370999',
    hours: '07:30–18:00',
    highlights: ['中书桥', '申明亭', '大夫第'],
    intro: '李坑以“小桥流水人家”的村落格局著称。沿河分布的民居、巷弄与古桥保存了浓郁的徽州生活气息，适合慢行游览与建筑写生。',
    guide: '避开正午主街人流，拐入两侧小巷观察门楼与木雕细节。清晨和傍晚更适合拍摄水面倒影。',
    gallery: ['/assets/images/likeng.png', '/assets/images/qingyuan.png', '/assets/images/moonbay.png']
  },
  {
    id: 'jujing',
    name: '菊径村',
    fullName: '菊径古村',
    image: '/assets/images/jujing.png',
    rating: '4.7',
    price: 20,
    originalPrice: 20,
    tag: '圆形古村',
    duration: '建议 1–2 小时',
    categories: ['nearby', 'ticket'],
    description: '山环水绕的圆形村落，从高处俯瞰独特聚落格局。',
    address: '江西省上饶市婺源县大鄣山乡菊径村',
    phone: '0793-7246000',
    hours: '08:00–17:30',
    highlights: ['村落观景台', '何氏宗祠', '环村溪流'],
    intro: '菊径村三面环水、四周青山环抱，村落布局近似圆形。登上路边观景台可俯瞰屋顶层叠的整体风貌，入村则可细看祠堂与老街。',
    guide: '先在观景台拍摄全景，再步行入村。观景台靠近公路，请注意来往车辆，不在道路中央停留。',
    gallery: ['/assets/images/jujing.png', '/assets/images/huangling.png', '/assets/images/qingyuan.png']
  },
  {
    id: 'qingyuan',
    name: '庆源古村',
    fullName: '庆源古村',
    image: '/assets/images/qingyuan.png',
    rating: '4.6',
    price: 20,
    originalPrice: 20,
    tag: '桃源秘境',
    duration: '建议 2–4 小时',
    categories: ['scenic', 'day'],
    description: '群山深处的清幽村落，沿溪寻访老树、古桥与人家。',
    address: '江西省上饶市婺源县段莘乡庆源村',
    phone: '0793-7256666',
    hours: '全天开放',
    highlights: ['千年银杏', '古村溪流', '乡野步道'],
    intro: '庆源位于群山之间，村庄沿溪展开，古宅、石桥与大树共同保留乡村的缓慢节奏。四季皆有不同景色，适合喜欢轻徒步与人文摄影的游客。',
    guide: '山路弯多，请合理安排往返时间。村内以步行为主，建议轻装并尊重居民生活空间。',
    gallery: ['/assets/images/qingyuan.png', '/assets/images/jujing.png', '/assets/images/likeng.png']
  },
  {
    id: 'wangkou',
    name: '汪口俞氏宗祠',
    fullName: '汪口景区',
    image: '/assets/images/wangkou.png',
    rating: '4.5',
    price: 55,
    originalPrice: 60,
    tag: '徽派建筑',
    duration: '建议 1–2 小时',
    categories: ['scenic', 'ticket', 'day'],
    description: '在精细木雕与庄重院落间，阅读徽州宗族文化。',
    address: '江西省上饶市婺源县江湾镇汪口村',
    phone: '0793-7293333',
    hours: '08:00–17:30',
    highlights: ['俞氏宗祠', '木雕艺术', '沿河古街'],
    intro: '汪口依水而建，俞氏宗祠以规模严整与木雕精细闻名。梁枋、斗拱与门窗上的纹样蕴含丰富寓意，是了解徽派营造技艺的重要窗口。',
    guide: '建议结合讲解参观宗祠，留意梁架与门窗雕刻。室内光线较暗，拍摄时请勿使用闪光灯。',
    gallery: ['/assets/images/wangkou.png', '/assets/images/likeng.png', '/assets/images/huangling.png']
  }
];

const quickEntries = [
  { id: 'flight', name: '机票', mark: '航', tone: 'teal', target: 'service-flight' },
  { id: 'car', name: '租车', mark: '行', tone: 'green', target: 'service-car' },
  { id: 'destination', name: '目的地', mark: '游', tone: 'mint', target: 'hot' },
  { id: 'hotel', name: '酒店', mark: '宿', tone: 'olive', target: 'service-hotel' },
  { id: 'spots', name: '景点', mark: '山', tone: 'green', target: 'hot' },
  { id: 'ticket', name: '门票', mark: '票', tone: 'orange', target: 'service-ticket' },
  { id: 'guide', name: '攻略', mark: '阅', tone: 'teal', target: 'detail' },
  { id: 'shop', name: '商城', mark: '集', tone: 'olive', target: 'service-shop' }
];

const homeCategories = [
  { key: 'nearby', name: '周边游' },
  { key: 'scenic', name: '景区游' },
  { key: 'ticket', name: '特惠门票' },
  { key: 'day', name: '一日游' }
];

const banners = [
  { id: 'huangling', title: '篁岭晒秋', subtitle: '一匾一色，晒出山居好时节', image: '/assets/images/huangling.png' },
  { id: 'moonbay', title: '水墨月亮湾', subtitle: '晨雾轻起，邂逅诗意徽州', image: '/assets/images/moonbay.png' },
  { id: 'wunvzhou', title: '婺女洲夜游', subtitle: '灯火映水岸，慢度徽州夜', image: '/assets/images/wunvzhou.png' }
];

const hotTabs = [
  { id: 'huangling', name: '篁岭晒秋' },
  { id: 'moonbay', name: '月亮湾' },
  { id: 'lingyandong', name: '灵岩洞' },
  { id: 'wunvzhou', name: '婺女洲' }
];

const comments = [
  { id: 1, user: '山岚', avatar: '/assets/avatars/avatar-qing.png', date: '2026-11-18', rating: 5, content: '清晨进村很安静，白墙黛瓦比照片里更有层次。慢慢走能发现很多精致的窗雕。' },
  { id: 2, user: '木木', avatar: '/assets/avatars/avatar-mu.png', date: '2026-11-09', rating: 5, content: '攻略写得很实用，按推荐路线走没有走回头路。晒秋色彩很丰富，值得专程来一次。' },
  { id: 3, user: 'Lisa', avatar: '/assets/avatars/avatar-lisa.png', date: '2026-10-26', rating: 4, content: '适合喜欢摄影和古村的人。周末游客稍多，建议早一点出发。' }
];

const communityCategories = ['推荐', '摄影圈', '游戏圈', '交友圈', '搞笑圈', '绘画圈', '视频'];

const posts = [
  {
    id: 'post-1',
    user: 'Tony',
    avatar: '/assets/avatars/avatar-tony.png',
    location: '婺源 · 李坑',
    time: '12 分钟前',
    category: '摄影圈',
    content: '沿着河边走到村尾，刚好遇见落日。水面把马头墙和晚霞都收进了画里。',
    images: ['/assets/images/likeng.png'],
    likes: 128,
    comments: 24,
    liked: false
  },
  {
    id: 'post-2',
    user: 'Lisa',
    avatar: '/assets/avatars/avatar-lisa.png',
    location: '婺源 · 篁岭',
    time: '1 小时前',
    category: '推荐',
    content: '把秋天装进晒匾里。今天的辣椒红、皇菊黄和黛瓦灰，是独属于篁岭的配色。',
    images: ['/assets/images/huangling.png', '/assets/images/jujing.png', '/assets/images/qingyuan.png'],
    likes: 356,
    comments: 42,
    liked: true
  },
  {
    id: 'post-3',
    user: '青山客',
    avatar: '/assets/avatars/avatar-qing.png',
    location: '婺源 · 月亮湾',
    time: '昨天 07:20',
    category: '摄影圈',
    content: '五点半起床等一场晨雾，日出前的月亮湾安静得只听见水声。附一张今日机位记录。',
    images: ['/assets/images/moonbay.png', '/assets/images/wangkou.png'],
    likes: 209,
    comments: 18,
    liked: false
  },
  {
    id: 'post-4',
    user: '木木在旅行',
    avatar: '/assets/avatars/avatar-mu.png',
    location: '婺源 · 婺女洲',
    time: '2 天前',
    category: '视频',
    content: '夜游路线替大家走了一遍：徽市街、抱玉塔、水岸演出，慢慢逛刚好三个小时。',
    images: ['/assets/images/wunvzhou.png'],
    likes: 96,
    comments: 11,
    liked: false
  }
];

const profileServices = [
  { id: 'wallet', name: '我的钱包', mark: '钱', tone: 'green' },
  { id: 'coupon', name: '优惠券', mark: '券', tone: 'orange' },
  { id: 'activities', name: '我的活动', mark: '活', tone: 'teal' },
  { id: 'groups', name: '我的小组', mark: '组', tone: 'olive' },
  { id: 'favorites', name: '识别收藏', mark: '藏', tone: 'mint' },
  { id: 'cart', name: '购物车', mark: '车', tone: 'orange' },
  { id: 'equipment', name: '旅行装备', mark: '行', tone: 'teal' },
  { id: 'merchant', name: '商户入驻', mark: '店', tone: 'olive' },
  { id: 'followers', name: '我的粉丝', mark: '友', tone: 'green' }
];

const recognitionHistory = [
  { id: 'horse-wall', name: '马头墙', type: '徽派建筑', image: '/assets/images/recognize-demo.png' },
  { id: 'chili', name: '晒秋辣椒', type: '农作物', image: '/assets/images/huangling.png' },
  { id: 'chrysanthemum', name: '婺源皇菊', type: '植物花卉', image: '/assets/images/jujing.png' },
  { id: 'hui-window', name: '徽州窗雕', type: '传统工艺', image: '/assets/images/wangkou.png' }
];

module.exports = {
  spots,
  quickEntries,
  homeCategories,
  banners,
  hotTabs,
  comments,
  communityCategories,
  posts,
  profileServices,
  recognitionHistory
};
