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
  { id: 'gr1', name: '周末婺源摄影搭子', members: 12, cover: '/images/scenic_moon.jpg', desc: '一起蹲晨雾、拍晒秋' },
  { id: 'gr2', name: '亲子古村研学团', members: 8, cover: '/images/scenic_likeng.jpg', desc: '带孩子认识徽派建筑' }
];

const merchantTypes = ['民宿 / 酒店', '餐饮美食', '景区门票', '文创商店', '旅拍服务'];

const cart = [
  { id: 'ca1', name: '婺源皇菊 礼盒装', price: 88, count: 1, cover: '/images/real/chrys.jpg' },
  { id: 'ca2', name: '徽派马头墙冰箱贴', price: 39, count: 2, cover: '/images/scenic_jiangwan.jpg' }
];

const equipment = [
  { id: 'e1', name: '登山防滑鞋', reason: '卧龙谷 / 石门峡溯溪必备', price: 199, cover: '/images/real/shoes.jpg' },
  { id: 'e2', name: '便携雨衣', reason: '山区天气多变', price: 29, cover: '/images/real/raincoat.jpg' },
  { id: 'e3', name: '偏光镜', reason: '拍白墙黛瓦压反光', price: 159, cover: '/images/real/sunglasses.jpg' },
  { id: 'e4', name: '充电宝 20000mAh', reason: '全天拍摄续航', price: 129, cover: '/images/real/battery.jpg' }
];

const footprints = [
  { id: 'fp1', name: '篁岭晒秋', time: '2026-11-21 15:20', cover: '/images/scenic_huangling.jpg' },
  { id: 'fp2', name: '月亮湾', time: '2026-11-20 07:10', cover: '/images/scenic_moon.jpg' },
  { id: 'fp3', name: '婺女洲', time: '2026-11-19 20:05', cover: '/images/scenic_wunvzhou.jpg' }
];

const favorites = [
  { id: 'fv1', name: '篁岭晒秋', cover: '/images/scenic_huangling.jpg' },
  { id: 'fv2', name: '李坑古村', cover: '/images/scenic_likeng.jpg' },
  { id: 'fv3', name: '灵岩洞', cover: '/images/scenic_cave.jpg' }
];

module.exports = { wallet, coupons, activities, groups, merchantTypes, cart, equipment, footprints, favorites };
