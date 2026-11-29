// data/mine.js - 我的页面数据（模拟用户「大白」+ 更多服务宫格）

const userProfile = {
  nickname: '大白',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20friendly%20young%20Chinese%20woman%20traveler%20smiling%2C%20natural%20light%2C%20photorealistic%20headshot&image_size=square',
  // 顶部五组数据：浏览历史 / 收藏 / 红包优惠券 / 我的关注 / 我的粉丝
  stats: [
    { key: 'footprints', label: '浏览历史', value: '10' },
    { key: 'favorites', label: '收藏', value: '12' },
    { key: 'coupon', label: '红包优惠券', value: '2' },
    { key: 'follow', label: '我的关注', value: '56' },
    { key: 'fans', label: '我的粉丝', value: '12' }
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
