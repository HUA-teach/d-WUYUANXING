// data/mine.js - 我的页面数据（模拟用户「大白」+ 更多服务宫格）

const userProfile = {
  nickname: '大白',
  avatar: 'https://picsum.photos/id/64/200/200',
  // 顶部三组数据：浏览历史 / 收藏 / 红包优惠券
  stats: [
    { label: '浏览历史', value: '10' },
    { label: '收藏', value: '12' },
    { label: '红包优惠券', value: '2' }
  ]
};

// 「更多服务」2 行 4 列宫格（需求指定 8 项）
const mineItems = [
  { id: 'wallet', name: '我的钱包', icon: '💰' },
  { id: 'coupon', name: '优惠券', icon: '🎟️' },
  { id: 'activity', name: '我的活动', icon: '🎉' },
  { id: 'group', name: '我的小组', icon: '👥' },
  { id: 'merchant', name: '商户入驻', icon: '🏪' },
  { id: 'order', name: '我的订单', icon: '📋' },
  { id: 'cart', name: '购物车', icon: '🛒' },
  { id: 'equipment', name: '旅行装备', icon: '🎒' }
];

module.exports = { userProfile, mineItems };
