// data/mine.js - 我的页面数据（用户信息 + 更多服务宫格，图标取自 PSD 裁切资源）

const userProfile = {
  nickname: '大白',
  avatar: '/images/avatar_mine.jpg',
  // 顶部五组数据：浏览历史 / 收藏 / 红包优惠券 / 我的关注 / 我的粉丝
  stats: [
    { key: 'footprints', label: '浏览历史', value: '10' },
    { key: 'favorites', label: '收藏', value: '12' },
    { key: 'coupon', label: '红包优惠券', value: '2' },
    { key: 'follow', label: '我的关注', value: '56' },
    { key: 'fans', label: '我的粉丝', value: '12' }
  ]
};

// 「更多服务」2 行 4 列宫格（图标为 PSD 裁切，名称与 PSD 一致）
const mineItems = [
  { id: 'wallet', name: '我的钱包', icon: '/images/svc_wallet.png' },
  { id: 'coupon', name: '优惠券', icon: '/images/svc_coupon.png' },
  { id: 'activity', name: '我的活动', icon: '/images/svc_activity.png' },
  { id: 'group', name: '我的小组', icon: '/images/svc_group.png' },
  { id: 'merchant', name: '商户入驻', icon: '/images/svc_merchant.png' },
  { id: 'order', name: '我的订单', icon: '/images/svc_fans.png' },
  { id: 'cart', name: '购物车', icon: '/images/svc_cart.png' },
  { id: 'equipment', name: '旅行装备', icon: '/images/svc_equipment.png' }
];

module.exports = { userProfile, mineItems };
