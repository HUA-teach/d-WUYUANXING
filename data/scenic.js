// data/scenic.js - 婺源景点数据（纯 mock，含篁岭详情示例）

const scenicList = [
  {
    id: 'huangling',
    name: '篁岭晒秋',
    cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg',
    rating: 4.8,
    price: 145,
    originalPrice: 160,
    tags: ['晒秋', '古村', '必游', '5A'],
    intro: '挂在山崖上的徽派古村，秋日晒匾层叠，中国最美乡村符号。',
    address: '江西省上饶市婺源县江湾镇篁岭村',
    phone: '0793-7256888',
    openTime: '07:30 - 17:30（16:30 停止入园）',
    gallery: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20Moon%20Bay%2C%20crescent%20shaped%20green%20island%20surrounded%20by%20emerald%20river%2C%20morning%20mist%2C%20Huizhou%20village%20in%20background%2C%20photorealistic%20landscape%20travel%20photography&image_size=landscape_4_3',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg'
    ],
    description:
      '篁岭是婺源最具代表性的徽派古村落，因“晒秋”民俗闻名全国。村落依山而建，数百栋徽派古民居在百米落差的岭谷间错落排布。每到秋日，家家户户的晒匾里铺满红辣椒、黄玉米、稻谷、皇菊，五彩斑斓的色块与黛瓦白墙、马头墙交相辉映，形成独一无二的“晒秋”农俗景观。篁岭还保留着完整的徽派三雕（砖雕、木雕、石雕），天街古巷、花溪水街、垒心桥串联起一幅流动的水墨画卷，被誉为“中国最美乡村”的精华所在。',
    strategy: [
      '建议游览半天至一天，晒秋观景台日落前一小时光线最佳。',
      '推荐路线：索道上山 → 天街 → 晒秋观景台 → 花溪水街 → 垒心桥 → 索道下山。',
      '秋季（10-11 月）为最佳观赏期，春日油菜花海（3-4 月）同样惊艳。',
      '景区内可品尝婺源当地菜：粉蒸肉、糊豆腐、清明粿、冷水鱼。'
    ],
    category: 'huangling'
  },
  {
    id: 'moon',
    name: '月亮湾',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20Moon%20Bay%2C%20crescent%20shaped%20green%20island%20surrounded%20by%20emerald%20river%2C%20morning%20mist%2C%20Huizhou%20village%20in%20background%2C%20photorealistic%20landscape%20travel%20photography&image_size=landscape_4_3',
    rating: 4.6,
    price: 0,
    tags: ['摄影', '免费', '晨雾'],
    intro: '一弯碧水绕徽村，晨雾弥漫宛若仙境，摄影爱好者必打卡。',
    address: '江西省上饶市婺源县秋口镇外俞村附近',
    phone: '0793-7341111',
    openTime: '全天开放',
    gallery: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20Moon%20Bay%2C%20crescent%20shaped%20green%20island%20surrounded%20by%20emerald%20river%2C%20morning%20mist%2C%20Huizhou%20village%20in%20background%2C%20photorealistic%20landscape%20travel%20photography&image_size=landscape_4_3', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg'],
    description:
      '月亮湾因河中一座狭长小岛形如弯月而得名。清晨河面薄雾缭绕，一叶扁舟划过水面，两岸徽派村落若隐若现，宛如一幅水墨长卷，是摄影与写生的天堂。',
    strategy: [
      '最佳拍摄时间：清晨 6:00 - 8:00，晨雾未散时最美。',
      '可在路边观景台俯瞰全岛，也可下到河边近距离拍摄。',
      '建议自驾前往，路边有临时停车点。'
    ],
    category: 'moon'
  },
  {
    id: 'cave',
    name: '灵岩洞',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3',
    rating: 4.5,
    price: 80,
    originalPrice: 95,
    tags: ['溶洞', '避暑', '地下河'],
    intro: '喀斯特地下奇观，钟乳石千姿百态，可乘船穿越地下河。',
    address: '江西省上饶市婺源县古坦乡通元观村',
    phone: '0793-7248888',
    openTime: '08:00 - 17:00',
    gallery: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg'],
    description:
      '灵岩洞是大型喀斯特溶洞群，洞内钟乳石、石笋、石幔形态万千，在灯光映衬下如梦似幻。洞内常年恒温 18℃，是夏季避暑的绝佳去处，还可乘船穿行地下暗河。',
    strategy: [
      '洞内湿滑，建议穿防滑鞋。',
      '可与大鄣山卧龙谷联票游览，一日行程刚好。',
      '洞内温度较低，夏季可备薄外套。'
    ],
    category: 'cave'
  },
  {
    id: 'wunvzhou',
    name: '婺女洲',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wunvzhou%20resort%20in%20Wuyuan%20at%20night%2C%20Huizhou%20style%20white%20wall%20buildings%2C%20golden%20lights%20reflected%20on%20water%2C%20light%20show%2C%20photorealistic&image_size=landscape_4_3',
    rating: 4.7,
    price: 120,
    tags: ['徽艺小镇', '夜景', '演出'],
    intro: '徽艺文化小镇，夜景璀璨，非遗演出与徽派建筑交相辉映。',
    address: '江西省上饶市婺源县文公北路',
    phone: '0793-7318888',
    openTime: '09:00 - 22:00',
    gallery: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wunvzhou%20resort%20in%20Wuyuan%20at%20night%2C%20Huizhou%20style%20white%20wall%20buildings%2C%20golden%20lights%20reflected%20on%20water%2C%20light%20show%2C%20photorealistic&image_size=landscape_4_3', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg'],
    description:
      '婺女洲是以婺源徽艺文化为主题的度假小镇，集徽派建筑、非遗演艺、亲子游乐、特色民宿于一体。夜晚灯火通明，金阁水幕秀与非遗板凳龙表演尤为精彩。',
    strategy: [
      '建议下午入园，白天逛徽派街区，晚上看演出和夜景。',
      '关注景区当日演出时间表，金阁水幕秀不可错过。',
      '小镇内有多种主题民宿，可住一晚深度体验。'
    ],
    category: 'wunvzhou'
  },
  {
    id: 'likeng',
    name: '李坑古村',
    cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg',
    rating: 4.4,
    price: 60,
    tags: ['古村', '小桥流水'],
    intro: '小桥流水人家，保存完好的徽派古村，写生圣地。',
    address: '江西省上饶市婺源县秋口镇李坑村',
    phone: '0793-7343333',
    openTime: '07:30 - 17:30',
    gallery: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20Moon%20Bay%2C%20crescent%20shaped%20green%20island%20surrounded%20by%20emerald%20river%2C%20morning%20mist%2C%20Huizhou%20village%20in%20background%2C%20photorealistic%20landscape%20travel%20photography&image_size=landscape_4_3'],
    description:
      '李坑是以李姓聚居为主的千年古村，两条小溪交汇，数十座石桥横跨溪上，徽派民居沿溪而建，充满江南水乡韵味，是美术写生与影视取景的热门地。',
    strategy: ['建议游览 2-3 小时，可与汪口、江湾串联一日游。', '村内可品尝农家菜，推荐糊豆腐和粉蒸肉。'],
    category: 'huangling'
  },
  {
    id: 'jiangwan',
    name: '江湾',
    cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Wuyuan_Jiangwan_20120331-01.jpg/960px-Wuyuan_Jiangwan_20120331-01.jpg',
    rating: 4.3,
    price: 60,
    tags: ['古村', '5A', '人文'],
    intro: '千年古镇，徽派三雕精美，人文底蕴深厚。',
    address: '江西省上饶市婺源县江湾镇',
    phone: '0793-7293333',
    openTime: '07:30 - 17:30',
    gallery: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Wuyuan_Jiangwan_20120331-01.jpg/960px-Wuyuan_Jiangwan_20120331-01.jpg'],
    description:
      '江湾是一座具有丰厚徽州文化底蕴的古村落，村中保留大量明清徽派建筑，砖雕、木雕、石雕工艺精湛，萧江宗祠、江永纪念馆展现了千年人文传承。',
    strategy: ['可与篁岭、汪口联票游览。', '建议请讲解员了解徽派建筑背后的文化典故。'],
    category: 'wunvzhou'
  },
  {
    id: 'qingyuan',
    name: '庆源古村',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Qingyuan%20ancient%20village%20in%20Wuyuan%20in%20spring%2C%20yellow%20rapeseed%20flower%20fields%20around%20white%20wall%20black%20tile%20Huizhou%20houses%2C%20photorealistic%20aerial%20view&image_size=landscape_4_3',
    rating: 4.5,
    price: 30,
    tags: ['古村', '小众', '油菜花'],
    intro: '深山里的世外桃源，春日油菜花海环绕，游客稀少。',
    address: '江西省上饶市婺源县段莘乡庆源村',
    phone: '0793-7211111',
    openTime: '全天开放',
    gallery: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Qingyuan%20ancient%20village%20in%20Wuyuan%20in%20spring%2C%20yellow%20rapeseed%20flower%20fields%20around%20white%20wall%20black%20tile%20Huizhou%20houses%2C%20photorealistic%20aerial%20view&image_size=landscape_4_3'],
    description:
      '庆源古村藏于深山，已有 1300 多年历史，四面环山，小溪穿村而过。春日油菜花海与徽派古宅相映成趣，因位置偏僻、游客稀少，被称为“世外桃源”。',
    strategy: ['春季 3-4 月油菜花季最美。', '山路较弯，自驾需谨慎；村内有农家乐可住宿。'],
    category: 'moon'
  },
  {
    id: 'wolonggu',
    name: '卧龙谷',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wolong%20Valley%20in%20Wuyuan%2C%20waterfall%20in%20lush%20green%20forest%2C%20clear%20rocky%20stream%20with%20mist%2C%20photorealistic%20nature%20photography&image_size=landscape_4_3',
    rating: 4.4,
    price: 55,
    tags: ['瀑布', '避暑', '山水'],
    intro: '森林飞瀑群，溪水清澈见底，夏季避暑胜地。',
    address: '江西省上饶市婺源县大鄣山乡',
    phone: '0793-7248888',
    openTime: '08:00 - 17:00',
    gallery: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wolong%20Valley%20in%20Wuyuan%2C%20waterfall%20in%20lush%20green%20forest%2C%20clear%20rocky%20stream%20with%20mist%2C%20photorealistic%20nature%20photography&image_size=landscape_4_3'],
    description:
      '卧龙谷是一处天然森林飞瀑景区，谷内瀑布成群、溪水清澈，植被覆盖率高达 90% 以上，夏季凉爽宜人，是天然氧吧与避暑胜地。',
    strategy: ['建议穿防滑徒步鞋。', '可与灵岩洞联票，一日游览。'],
    category: 'cave'
  },
  {
    id: 'rainbow',
    name: '彩虹桥',
    cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg',
    rating: 4.3,
    price: 45,
    tags: ['古桥', '历史', '摄影'],
    intro: '宋代廊桥，中国历史最悠久的廊桥之一，古朴典雅。',
    address: '江西省上饶市婺源县清华镇',
    phone: '0793-7211111',
    openTime: '07:30 - 17:30',
    gallery: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg'],
    description:
      '彩虹桥建于南宋，距今八百多年，是古徽州最古老、最长的廊桥。桥长 140 米，四墩五孔，桥亭相连，与周边青山绿水构成绝美徽州画卷。',
    strategy: ['清晨或傍晚光线柔和，适合拍摄。', '可与思溪延村、清华镇串联游览。'],
    category: 'moon'
  },
  {
    id: 'shimenxia',
    name: '篁岭石门峡',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3',
    rating: 4.2,
    price: 50,
    tags: ['峡谷', '溯溪', '亲子'],
    intro: '篁岭山下的清凉峡谷，溪流瀑布适合夏日亲子嬉水。',
    address: '江西省上饶市婺源县江湾镇篁岭村',
    phone: '0793-7256888',
    openTime: '08:00 - 17:00',
    gallery: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3'],
    description:
      '石门峡位于篁岭山下，是一条清凉的峡谷溪流。谷内飞瀑流泉、怪石嶙峋，夏日溪水清凉，可溯溪嬉水，适合亲子游玩。',
    strategy: ['夏季可带换洗衣物下水。', '可与篁岭景区联票购买。'],
    category: 'huangling'
  }
];

// 景点评论（篁岭示例）
const scenicComments = [
  {
    id: 'c1',
    author: '徽州阿月',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20friendly%20young%20Chinese%20woman%20traveler%20smiling%2C%20natural%20light%2C%20photorealistic%20headshot&image_size=square',
    rating: 5,
    time: '2026-11-20',
    content: '篁岭晒秋名不虚传！整个村子像打翻了调色盘，照片完全不用修，索道上山也很方便。'
  },
  {
    id: 'c2',
    author: '背包客小林',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20Chinese%20male%20backpacker%20wearing%20a%20backpack%2C%20outdoor%2C%20photorealistic%20headshot&image_size=square',
    rating: 5,
    time: '2026-11-15',
    content: '日落前在晒秋观景台等了一小时，光线打在红辣椒上的那一刻真的绝了。'
  },
  {
    id: 'c3',
    author: '旅行的意义',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20woman%20traveler%20in%20autumn%20sunlight%2C%20photorealistic%20headshot&image_size=square',
    rating: 4,
    time: '2026-11-08',
    content: '徽派建筑很有味道，三雕精美。节假日人稍多，建议错峰来，花溪水街夜景很美。'
  },
  {
    id: 'c4',
    author: '摄影师老陈',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20male%20photographer%20in%20his%20forties%20holding%20a%20camera%2C%20outdoor%20natural%20light%2C%20photorealistic%20headshot&image_size=square',
    rating: 5,
    time: '2026-10-28',
    content: '来了三次还是看不够，春看油菜花、秋看晒秋，各有千秋。'
  }
];

// 按 id 获取景点
function getScenicById(id) {
  return scenicList.find((item) => item.id === id) || scenicList[0];
}

// 按分类获取景点（all 返回全部）
function getScenicsByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return scenicList;
  return scenicList.filter((item) => item.category === categoryId);
}

module.exports = {
  scenicList,
  scenicComments,
  getScenicById,
  getScenicsByCategory
};
