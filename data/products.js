// data/products.js - 商城数据（农产品 / 文创 / 美食外卖）
const products = [
  { id: 'm1', tab: 'farm', name: '婺源皇菊 礼盒装', price: 88, originalPrice: 118, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20dried%20imperial%20chrysanthemum%20tea%20in%20a%20gift%20box%2C%20product%20photography%2C%20warm%20light%2C%20clean%20background&image_size=square', tag: '助农好物', sales: 3200, delivery: '快递/自提' },
  { id: 'm2', tab: 'farm', name: '婺源绿茶 250g', price: 68, originalPrice: 88, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20green%20tea%20leaves%20in%20a%20tin%20can%2C%20product%20photography%2C%20clean%20background&image_size=square', tag: '本地直发', sales: 1800, delivery: '快递/自提' },
  { id: 'm3', tab: 'farm', name: '手工红薯干 500g', price: 29, originalPrice: 39, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dried%20sweet%20potato%20snacks%20in%20kraft%20paper%20bag%2C%20food%20product%20photography%2C%20clean%20background&image_size=square', tag: '现做现发', sales: 5200, delivery: '快递' },
  { id: 'm4', tab: 'creative', name: '徽派马头墙冰箱贴', price: 39, originalPrice: 0, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huizhou%20horse%20head%20wall%20fridge%20magnet%20souvenir%2C%20product%20photography%2C%20clean%20background&image_size=square', tag: '非遗文创', sales: 960, delivery: '快递/自提' },
  { id: 'm5', tab: 'creative', name: '晒秋主题帆布袋', price: 59, originalPrice: 79, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=canvas%20tote%20bag%20printed%20with%20autumn%20harvest%20drying%20racks%20pattern%2C%20product%20photography%2C%20clean%20background&image_size=square', tag: '限定款', sales: 640, delivery: '快递/自提' },
  { id: 'm6', tab: 'creative', name: '婺源手绘明信片套装', price: 25, originalPrice: 0, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hand%20painted%20Wuyuan%20scenery%20postcard%20set%2C%20product%20photography%2C%20clean%20background&image_size=square', tag: '手绘', sales: 2100, delivery: '快递' },
  { id: 'm7', tab: 'food', name: '粉蒸肉套餐（含米饭）', price: 32, originalPrice: 0, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=steamed%20pork%20with%20rice%20powder%20in%20bamboo%20steamer%2C%20Chinese%20home%20style%20dish%2C%20food%20photography%2C%20warm%20light&image_size=square', tag: '附近商家', sales: 880, delivery: '外卖配送' },
  { id: 'm8', tab: 'food', name: '糊豆腐 + 清明粿', price: 26, originalPrice: 0, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20braised%20tofu%20with%20green%20rice%20cake%20dish%2C%20food%20photography%2C%20warm%20light&image_size=square', tag: '本帮菜', sales: 1260, delivery: '外卖配送' }
];

const mallTabs = [
  { id: 'farm', name: '农产品' },
  { id: 'creative', name: '文创' },
  { id: 'food', name: '美食外卖' }
];

module.exports = { products, mallTabs };
