/** 二级页面本地模拟数据，不涉及网络请求或真实业务。 */
const servicePages = {
  flight: {
    title: '机票预订', en: 'FLIGHTS', mark: '航', description: '从一段轻盈航程，开始徽州山水之旅。', note: '航班与价格均为演示数据，不会出票。',
    items: [
      { title: '杭州 → 上饶', subtitle: '12月06日 周日 · 08:25—09:35', meta: '¥430 起', action: '选择', message: '已选择杭州至上饶的模拟航班' },
      { title: '上海 → 上饶', subtitle: '12月06日 周日 · 10:10—11:25', meta: '¥520 起', action: '选择', message: '已选择上海至上饶的模拟航班' },
      { title: '北京 → 景德镇', subtitle: '12月07日 周一 · 07:40—09:50', meta: '¥780 起', action: '选择', message: '已选择北京至景德镇的模拟航班' }
    ]
  },
  car: {
    title: '自在租车', en: 'ROAD TRIP', mark: '行', description: '沿着乡野公路，把古村落串成自己的路线。', note: '仅展示车型与取车信息，不产生真实订单。',
    items: [
      { title: '婺源站取车 · 舒适轿车', subtitle: '大众朗逸或同级 · 自动挡 · 5座', meta: '¥168/天', action: '预订', message: '已模拟加入舒适轿车预定单' },
      { title: '婺源站取车 · 城市SUV', subtitle: '本田缤智或同级 · 自动挡 · 5座', meta: '¥238/天', action: '预订', message: '已模拟加入城市SUV预定单' },
      { title: '篁岭接驳 · 7座商务车', subtitle: '县城往返 · 中文司机 · 约8小时', meta: '¥680/车', action: '咨询', message: '已记录包车咨询，本页不会联系商家' }
    ]
  },
  hotel: {
    title: '徽州美宿', en: 'LOCAL STAY', mark: '宿', description: '住进白墙黛瓦，也住进村落缓慢的日常。', note: '客栈与房费均为演示信息，不会扣款。',
    items: [
      { title: '篁岭晒秋美宿', subtitle: '景区内 · 山景房 · 含双早', meta: '4.9分 · ¥688起', action: '看房', link: '/pages/detail/detail?id=huangling' },
      { title: '李坑临水客栈', subtitle: '古村中心 · 临水大床房 · 可停车', meta: '4.8分 · ¥328起', action: '看房', link: '/pages/detail/detail?id=likeng' },
      { title: '婺女洲徽艺酒店', subtitle: '度假区内 · 夜景房 · 近演艺区', meta: '4.8分 · ¥468起', action: '看房', link: '/pages/detail/detail?id=wunvzhou' }
    ]
  },
  ticket: {
    title: '特惠门票', en: 'TICKETS', mark: '票', description: '提前安排入园时间，把更多精力留给风景。', note: '点击景点可查看门票与模拟预定流程。',
    items: [
      { title: '篁岭门票＋往返索道', subtitle: '随买随用 · 未约可退（演示）', meta: '¥145起', action: '预定', link: '/pages/detail/detail?id=huangling' },
      { title: '灵岩洞成人票', subtitle: '溶洞奇观 · 建议游玩2—3小时', meta: '¥60起', action: '预定', link: '/pages/detail/detail?id=lingyandong' },
      { title: '婺女洲度假区门票', subtitle: '日夜畅游 · 水岸夜景', meta: '¥110起', action: '预定', link: '/pages/detail/detail?id=wunvzhou' }
    ]
  },
  shop: {
    title: '婺源风物集', en: 'LOCAL GOODS', mark: '集', description: '把皇菊清香与徽州心意，装进行囊带回家。', note: '商品仅供展示，加入购物车操作仅保存在本地。',
    items: [
      { title: '婺源皇菊礼盒', subtitle: '独立小袋 · 20朵装 · 清香甘润', meta: '¥68', action: '加购', message: '婺源皇菊礼盒已加入模拟购物车' },
      { title: '徽墨酥手作礼盒', subtitle: '传统糕点 · 12枚装 · 低糖配方', meta: '¥45', action: '加购', message: '徽墨酥手作礼盒已加入模拟购物车' },
      { title: '晒秋主题明信片', subtitle: '原创插画 · 6张入 · 附邮票贴纸', meta: '¥29', action: '加购', message: '晒秋主题明信片已加入模拟购物车' }
    ]
  },
  wallet: {
    title: '我的钱包', en: 'MY WALLET', mark: '钱', description: '管理演示余额、旅行礼金与交易记录。', note: '以下金额仅为界面演示，不是真实资产。',
    items: [
      { title: '旅行余额', subtitle: '可用于模拟门票与风物消费', meta: '¥268.00', action: '明细', message: '余额明细：暂无真实交易' },
      { title: '徽州旅行礼金', subtitle: '2026年12月31日前可用（演示）', meta: '¥30.00', action: '使用', message: '已为你模拟使用旅行礼金' },
      { title: '本月旅行支出', subtitle: '11月 · 门票与风物分类统计', meta: '¥145.00', action: '查看', message: '本月仅有本地演示订单数据' }
    ]
  },
  coupon: {
    title: '优惠券', en: 'COUPONS', mark: '券', description: '收好每一份出行心意，适时解锁旅行优惠。', note: '优惠券不会实际核销或抵扣。',
    items: [
      { title: '景区门票立减券', subtitle: '满100元可用 · 12月31日到期', meta: '¥20', action: '去使用', link: '/pages/service/service?type=ticket' },
      { title: '徽州美宿折扣券', subtitle: '指定客栈可用 · 12月20日到期', meta: '9折', action: '去使用', link: '/pages/service/service?type=hotel' },
      { title: '风物集新人礼券', subtitle: '满59元可用 · 领取后30天有效', meta: '¥10', action: '去使用', link: '/pages/service/service?type=shop' }
    ]
  },
  activities: {
    title: '我的活动', en: 'ACTIVITIES', mark: '活', description: '在节气与村落之间，遇见志同道合的旅伴。', note: '报名结果仅保存在当前页面反馈中。',
    items: [
      { title: '篁岭晒秋摄影漫步', subtitle: '12月05日 · 篁岭集合 · 限20人', meta: '已报12人', action: '报名', message: '已模拟报名篁岭晒秋摄影漫步' },
      { title: '徽州窗雕写生课堂', subtitle: '12月12日 · 汪口俞氏宗祠 · 半日', meta: '已报8人', action: '报名', message: '已模拟报名徽州窗雕写生课堂' },
      { title: '月亮湾晨雾观察局', subtitle: '12月15日 · 05:40集合 · 自带相机', meta: '已报16人', action: '报名', message: '已模拟报名月亮湾晨雾观察局' }
    ]
  },
  cart: {
    title: '购物车', en: 'MY CART', mark: '车', description: '挑好的徽州风物，先在这里慢慢比较。', note: '结算仅为交互反馈，不会生成支付。',
    items: [
      { title: '婺源皇菊礼盒 × 1', subtitle: '20朵装 · 礼盒包装', meta: '¥68', action: '移出', message: '已从模拟购物车移出皇菊礼盒' },
      { title: '晒秋主题明信片 × 2', subtitle: '6张入 · 两款图案', meta: '¥58', action: '移出', message: '已从模拟购物车移出明信片' },
      { title: '模拟合计', subtitle: '共3件商品 · 不含运费', meta: '¥126', action: '结算', message: '原型演示，不会创建真实订单或支付' }
    ]
  },
  equipment: {
    title: '旅行装备', en: 'TRAVEL GEAR', mark: '装', description: '轻装走进山水，也为天气与路况留好准备。', note: '装备推荐不含购买链接与商业推广。',
    items: [
      { title: '古村轻徒步清单', subtitle: '防滑鞋 · 水壶 · 薄外套 · 雨具', meta: '4件必备', action: '收藏', message: '已收藏古村轻徒步清单' },
      { title: '晨雾摄影清单', subtitle: '长焦镜头 · 三脚架 · 镜头布 · 备用电池', meta: '摄影向', action: '收藏', message: '已收藏晨雾摄影清单' },
      { title: '秋日亲子出行清单', subtitle: '驱蚊用品 · 防晒帽 · 零食 · 常用药', meta: '亲子向', action: '收藏', message: '已收藏秋日亲子出行清单' }
    ]
  },
  merchant: {
    title: '商户入驻', en: 'PARTNERS', mark: '店', description: '与婺源行一起，分享值得信赖的徽州服务。', note: '入驻申请仅作流程演示，不会提交资料。',
    items: [
      { title: '民宿客栈入驻', subtitle: '展示房源、设施与周边游玩路线', meta: '1—3个工作日', action: '申请', message: '已打开模拟入驻申请，本原型不收集资料' },
      { title: '特色餐饮入驻', subtitle: '分享徽州味道与门店营业信息', meta: '免费入驻', action: '申请', message: '已打开模拟入驻申请，本原型不收集资料' },
      { title: '文创风物入驻', subtitle: '推广原创设计与地方特色好物', meta: '品牌共创', action: '申请', message: '已打开模拟入驻申请，本原型不收集资料' }
    ]
  },
  followers: {
    title: '我的粉丝', en: 'FOLLOWERS', mark: '友', description: '那些与你一起看山水、分享日常的旅人。', note: '用户和互动数据均为本地模拟。',
    items: [
      { title: '青山客', subtitle: '摄影爱好者 · 关注你12天', meta: '共同关注 3 人', action: '打招呼', message: '已向青山客发送模拟问候' },
      { title: '木木在旅行', subtitle: '古村漫步者 · 关注你7天', meta: '来自杭州', action: '打招呼', message: '已向木木在旅行发送模拟问候' },
      { title: 'Lisa', subtitle: '风物收藏家 · 关注你2天', meta: '来自上海', action: '打招呼', message: '已向Lisa发送模拟问候' }
    ]
  },
  history: {
    title: '浏览历史', en: 'FOOTPRINTS', mark: '览', description: '回看那些曾让你心动的村落与风景。', note: '演示记录仅保存在本地，不上传浏览行为。',
    items: [
      { title: '婺源篁岭景区', subtitle: '今天 09:26 · 浏览了游玩攻略', meta: '4.9分', action: '再看', link: '/pages/detail/detail?id=huangling' },
      { title: '月亮湾', subtitle: '昨天 18:40 · 浏览了照片图集', meta: '4.8分', action: '再看', link: '/pages/detail/detail?id=moonbay' },
      { title: '汪口俞氏宗祠', subtitle: '11月25日 · 浏览了徽派建筑介绍', meta: '4.5分', action: '再看', link: '/pages/detail/detail?id=wangkou' }
    ]
  },
  spotFavorites: {
    title: '收藏景点', en: 'SAVED PLACES', mark: '藏', description: '把心动的目的地收好，慢慢安排下一次出发。', note: '景点收藏与详情页实时同步。',
    items: []
  },
  posts: {
    title: '我的动态', en: 'MY MOMENTS', mark: '记', description: '每一则旅行片段，都是独一无二的徽州记忆。', note: '本地发布的动态会出现在这里。',
    items: []
  }
};

const recognitionDetails = {
  'horse-wall': {
    id: 'horse-wall', name: '马头墙', type: '徽派建筑', image: '/assets/images/recognize-demo.png', subtitle: '高低错落间，守住一村烟火', tags: ['防火山墙', '白墙黛瓦', '阶梯轮廓'],
    intro: '马头墙是徽派建筑高出屋面的山墙，因墙头层层跌落、形似马头而得名。它既能阻隔火势在村落木屋间蔓延，也让密集民居形成富有节奏感的天际线。',
    detail: '墙体多以小青瓦覆盖墙头，白壁与黛瓦在雨后尤其明净。不同人家的墙阶层数与轮廓各异，体现了营造规制、家族审美和山地地形的结合。',
    tip: '在篁岭晒工坊、汪口古街或李坑村巷抬头观察，最容易看到马头墙层叠的轮廓。', spots: ['huangling', 'likeng', 'wangkou']
  },
  chili: {
    id: 'chili', name: '晒秋辣椒', type: '农作物', image: '/assets/images/huangling.png', subtitle: '一匾朱红，晒出丰收时节', tags: ['晒秋民俗', '山居作物', '丰收色彩'],
    intro: '篁岭山多地少，村民借窗台、屋顶和晒架晾晒农作物。秋日成熟的辣椒铺满圆形晒匾，与皇菊、玉米共同构成鲜明的晒秋色彩。',
    detail: '晒秋并非单纯为了观赏，而是山村保存食物、顺应季节的生活智慧。如今它成为篁岭代表性的民俗景观，也让传统农耕日常被更多旅人看见。',
    tip: '拍摄晒匾时可把白墙、木窗与远山一起收入画面，更能理解晒秋与村落环境的关系。', spots: ['huangling']
  },
  chrysanthemum: {
    id: 'chrysanthemum', name: '婺源皇菊', type: '植物花卉', image: '/assets/images/jujing.png', subtitle: '一朵金菊，盛满山野清香', tags: ['婺源风物', '秋日花卉', '茶饮'],
    intro: '婺源皇菊花形饱满、色泽金黄，是婺源常见的特色农作物。秋季田野与晒匾中的皇菊，为白墙黛瓦添上温暖明亮的一笔。',
    detail: '皇菊经采摘、摊晾与烘干后可用于冲泡。其种植与加工连接着婺源乡村的节气生活，也成为旅途中颇具地方特色的伴手礼。',
    tip: '购买风物时请留意正规包装与生产信息；本页内容仅作文化介绍，不构成商品推荐。', spots: ['huangling', 'qingyuan']
  },
  'hui-window': {
    id: 'hui-window', name: '徽州窗雕', type: '传统工艺', image: '/assets/images/wangkou.png', subtitle: '方寸木窗，雕尽吉祥寓意', tags: ['徽州三雕', '木雕纹样', '古宅营造'],
    intro: '徽州窗雕以细密纹样和丰富题材见长，花鸟、人物、祥云与几何图案在门窗间组合，让通风采光的构件也成为宅院中的艺术。',
    detail: '雕刻常借助谐音与象征表达美好愿望。观察窗扇的边框、绦环板和格心，可以看到不同层次的刀法与构图，也能读出昔日主人的审美趣味。',
    tip: '参观汪口俞氏宗祠和古村老宅时，请避免触摸木雕，室内拍摄不要使用闪光灯。', spots: ['wangkou', 'likeng']
  }
};

const routeGuides = {
  huangling: { from: '婺源县城', distance: '39 公里', duration: '约 55 分钟', road: '文公北路 → 201省道 → 江湾镇 → 篁岭游客中心', steps: ['从婺源县城沿文公北路向东出发', '进入201省道，途经秋口镇与江湾镇', '按路牌转入篁岭景区方向，抵达游客中心停车场'], tips: '周末与晒秋季建议提前出发，最后一段为山区道路。' },
  moonbay: { from: '婺源县城', distance: '8 公里', duration: '约 18 分钟', road: '文公北路 → 201省道 → 秋口镇 → 月亮湾观景台', steps: ['从县城沿文公北路前往秋口方向', '进入201省道后留意月亮湾观景标识', '在允许停车区域停放，步行前往河边观景点'], tips: '清晨拍摄请留意能见度与河边湿滑路面，不在公路中央停留。' },
  lingyandong: { from: '婺源县城', distance: '45 公里', duration: '约 1 小时 10 分钟', road: '文公北路 → 302省道 → 大鄣山乡 → 灵岩洞', steps: ['从县城向北进入302省道', '经清华镇继续前往大鄣山乡', '按景区指引抵达通源村灵岩洞停车场'], tips: '山区弯道较多，洞内温度较低，建议携带薄外套。' },
  default: { from: '婺源县城', distance: '26 公里', duration: '约 40 分钟', road: '文公北路 → 景区连接线 → 目的地游客中心', steps: ['从婺源县城出发，确认目的地开放信息', '沿景区连接线行驶，留意沿途交通指引', '抵达游客中心后按现场指引停车与入园'], tips: '本页为模拟路线，实际出行请以道路状况和景区公告为准。' }
};

const defaultTrips = [
  { id: 'demo-huangling', title: '篁岭晒秋一日慢行', spotId: 'huangling', spotName: '婺源篁岭景区', date: '2026-11-29', image: '/assets/images/huangling.png', note: '晒工坊 → 五桂堂 → 垒心桥，傍晚等待村落日落。' },
  { id: 'demo-moonbay', title: '月亮湾晨雾摄影', spotId: 'moonbay', spotName: '婺源月亮湾景区', date: '2026-12-06', image: '/assets/images/moonbay.png', note: '05:30出发，日出前抵达观景台，之后前往汪口。' }
];

const postCommentSeed = [
  { id: 'post-comment-1', user: '青山客', avatar: '/assets/avatars/avatar-qing.png', date: '2026-11-28', content: '这个光线太温柔了，收藏路线，下次也想按这个方向走走。' },
  { id: 'post-comment-2', user: '木木', avatar: '/assets/avatars/avatar-mu.png', date: '2026-11-28', content: '照片很有徽州的感觉，请问清晨和傍晚更推荐哪个时间？' },
  { id: 'post-comment-3', user: 'Lisa', avatar: '/assets/avatars/avatar-lisa.png', date: '2026-11-27', content: '谢谢分享，已经把这处机位加入旅行计划了。' }
];

const agreementSections = [
  { title: '一、原型服务说明', content: '婺源行 WUYUAN VOYAGE 为纯前端文旅界面原型，所有景点、订单、用户与服务信息均为模拟数据，不提供真实交易、支付、出行或身份认证服务。' },
  { title: '二、本地数据使用', content: '登录标记、收藏、评论、动态与旅行计划仅保存在当前设备的微信小程序本地缓存中，不会上传至服务器。清除缓存或卸载应用可能导致数据丢失。' },
  { title: '三、内容与图片', content: '页面内图片为项目本地占位素材，文案用于展示徽州文化与旅行场景。实际出行信息请以景区官方公告、交通部门与相关服务机构发布为准。' },
  { title: '四、用户操作边界', content: '请勿将本原型中的模拟价格、订单、导航和识别结果作为真实决策依据。拍照识别、预定、商户入驻等交互均不会请求真实接口。' },
  { title: '五、隐私与权限', content: '本原型不获取真实微信头像、昵称或登录凭证，不发送短信，不访问真实相册与相机。输入的手机号和密码仅用于完成前端表单演示。' }
];

module.exports = { servicePages, recognitionDetails, routeGuides, defaultTrips, postCommentSeed, agreementSections };
