// data/products.js - 商城数据（农产品 / 文创 / 美食外卖）
const products = [
  { id: 'm1', tab: 'farm', name: '婺源皇菊 礼盒装', price: 88, originalPrice: 118, cover: '/images/real/chrys.jpg', tag: '助农好物', sales: 3200, delivery: '快递/自提' },
  { id: 'm2', tab: 'farm', name: '婺源绿茶 250g', price: 68, originalPrice: 88, cover: '/images/real/greentea.jpg', tag: '本地直发', sales: 1800, delivery: '快递/自提' },
  { id: 'm3', tab: 'farm', name: '手工红薯干 500g', price: 29, originalPrice: 39, cover: '/images/real/sweetpotato.jpg', tag: '现做现发', sales: 5200, delivery: '快递' },
  { id: 'm4', tab: 'creative', name: '徽派马头墙冰箱贴', price: 39, originalPrice: 0, cover: '/images/scenic_jiangwan.jpg', tag: '非遗文创', sales: 960, delivery: '快递/自提' },
  { id: 'm5', tab: 'creative', name: '晒秋主题帆布袋', price: 59, originalPrice: 79, cover: '/images/real/tote.jpg', tag: '限定款', sales: 640, delivery: '快递/自提' },
  { id: 'm6', tab: 'creative', name: '婺源手绘明信片套装', price: 25, originalPrice: 0, cover: '/images/scenic_huangling.jpg', tag: '手绘', sales: 2100, delivery: '快递' },
  { id: 'm7', tab: 'food', name: '粉蒸肉套餐（含米饭）', price: 32, originalPrice: 0, cover: '/images/real/tofu.jpg', tag: '附近商家', sales: 880, delivery: '外卖配送' },
  { id: 'm8', tab: 'food', name: '糊豆腐 + 清明粿', price: 26, originalPrice: 0, cover: '/images/real/tofu.jpg', tag: '本帮菜', sales: 1260, delivery: '外卖配送' }
];

const mallTabs = [
  { id: 'farm', name: '农产品' },
  { id: 'creative', name: '文创' },
  { id: 'food', name: '美食外卖' }
];

module.exports = { products, mallTabs };
