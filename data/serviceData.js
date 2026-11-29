// data/serviceData.js - 我的各二级服务页数据（钱包/优惠券/活动/小组/入驻/购物车/装备/历史收藏）
const wallet = {
  balance: 268.5,
  records: [
    { id: 'w1', title: '充值', time: '2026-11-20 10:12', amount: '+200.00' },
    { id: 'w2', title: '篁岭门票', time: '2026-11-21 09:30', amount: '-258.00' },
    { id: 'w3', title: '退款', time: '2026-11-22 15:02', amount: '+88.00' },
    { id: 'w4', title: '商城消费', time: '2026-11-25 18:45', amount: '-61.50' }
  ]
};

const coupons = [
  { id: 'cp1', title: '门票立减 30 元', desc: '满 100 元可用 · 婺源景区通用', expire: '2026-12-31', amount: 30 },
  { id: 'cp2', title: '酒店 8 折券', desc: '限婺源县域酒店 · 最高减 100', expire: '2026-12-15', amount: 50 },
  { id: 'cp3', title: '商城满 59 减 10', desc: '农产品 / 文创通用', expire: '2026-12-05', amount: 10 }
];

const activities = [
  { id: 'a1', name: '篁岭晒秋节 · 民俗巡游', time: '11-28 14:00', place: '篁岭天街', distance: '12.6km', joined: 328 },
  { id: 'a2', name: '婺女洲非遗板凳龙', time: '11-28 19:30', place: '婺女洲广场', distance: '3.2km', joined: 512 },
  { id: 'a3', name: '李坑写生体验课', time: '11-29 09:00', place: '李坑古村', distance: '8.4km', joined: 96 }
];

const groups = [
  { id: 'gr1', name: '周末婺源摄影搭子', members: 12, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20Moon%20Bay%2C%20crescent%20shaped%20green%20island%20surrounded%20by%20emerald%20river%2C%20morning%20mist%2C%20Huizhou%20village%20in%20background%2C%20photorealistic%20landscape%20travel%20photography&image_size=landscape_4_3', desc: '一起蹲晨雾、拍晒秋' },
  { id: 'gr2', name: '亲子古村研学团', members: 8, cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg', desc: '带孩子认识徽派建筑' }
];

const merchantTypes = ['民宿 / 酒店', '餐饮美食', '景区门票', '文创商店', '旅拍服务'];

const cart = [
  { id: 'ca1', name: '婺源皇菊 礼盒装', price: 88, count: 1, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20dried%20imperial%20chrysanthemum%20tea%20in%20a%20gift%20box%2C%20product%20photography%2C%20warm%20light%2C%20clean%20background&image_size=square' },
  { id: 'ca2', name: '徽派马头墙冰箱贴', price: 39, count: 2, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huizhou%20horse%20head%20wall%20fridge%20magnet%20souvenir%2C%20product%20photography%2C%20clean%20background&image_size=square' }
];

const equipment = [
  { id: 'e1', name: '登山防滑鞋', reason: '卧龙谷 / 石门峡溯溪必备', price: 199, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anti%20slip%20hiking%20shoes%2C%20product%20photography%2C%20clean%20background&image_size=square' },
  { id: 'e2', name: '便携雨衣', reason: '山区天气多变', price: 29, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portable%20raincoat%20folded%20neatly%2C%20outdoor%20equipment%20product%20photography%2C%20clean%20background&image_size=square' },
  { id: 'e3', name: '偏光镜', reason: '拍白墙黛瓦压反光', price: 159, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=polarized%20sunglasses%2C%20product%20photography%2C%20clean%20background&image_size=square' },
  { id: 'e4', name: '充电宝 20000mAh', reason: '全天拍摄续航', price: 129, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=20000mAh%20portable%20power%20bank%2C%20product%20photography%2C%20clean%20background&image_size=square' }
];

const footprints = [
  { id: 'fp1', name: '篁岭晒秋', time: '2026-11-21 15:20', cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg' },
  { id: 'fp2', name: '月亮湾', time: '2026-11-20 07:10', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20Moon%20Bay%2C%20crescent%20shaped%20green%20island%20surrounded%20by%20emerald%20river%2C%20morning%20mist%2C%20Huizhou%20village%20in%20background%2C%20photorealistic%20landscape%20travel%20photography&image_size=landscape_4_3' },
  { id: 'fp3', name: '婺女洲', time: '2026-11-19 20:05', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wunvzhou%20resort%20in%20Wuyuan%20at%20night%2C%20Huizhou%20style%20white%20wall%20buildings%2C%20golden%20lights%20reflected%20on%20water%2C%20light%20show%2C%20photorealistic&image_size=landscape_4_3' }
];

const favorites = [
  { id: 'fv1', name: '篁岭晒秋', cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg' },
  { id: 'fv2', name: '李坑古村', cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg' },
  { id: 'fv3', name: '灵岩洞', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3' }
];

module.exports = { wallet, coupons, activities, groups, merchantTypes, cart, equipment, footprints, favorites };
