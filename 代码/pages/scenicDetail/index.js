// pages/scenicDetail/index.js - 景点详情页
const { getScenicById, scenicComments } = require('../../data/scenic');

// 生成星级字符串
function buildStars(rating) {
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

// 打卡用户头像（mock）
const CHECKIN_AVATARS = [
  'https://picsum.photos/id/64/100/100',
  'https://picsum.photos/id/91/100/100',
  'https://picsum.photos/id/177/100/100',
  'https://picsum.photos/id/338/100/100',
  'https://picsum.photos/id/1027/100/100'
];

Page({
  data: {
    scenic: null,
    comments: [],
    fav: false,
    checkins: CHECKIN_AVATARS,
    checkinCount: 3286
  },

  onLoad(options) {
    const id = (options && options.id) || 'huangling';
    const scenic = getScenicById(id);
    const comments = scenicComments.map((c) => ({ ...c, stars: buildStars(c.rating) }));
    console.info('[ScenicDetail] load id =', id);
    this.setData({ scenic, comments });
    wx.setNavigationBarTitle({ title: scenic.name });
  },

  onFavorite() {
    this.setData({ fav: !this.data.fav });
    wx.showToast({ title: this.data.fav ? '已收藏' : '已取消收藏', icon: 'none' });
  },

  onCheckin() {
    this.setData({ checkinCount: this.data.checkinCount + 1 });
    wx.showToast({ title: '打卡成功', icon: 'success' });
  },

  // 导航 → 目的地地图页（第四层级）
  onNavigate() {
    wx.navigateTo({ url: `/pages/map/index?id=${this.data.scenic.id}` });
  },

  // 立即预定（仅 UI，无真实下单）
  onBook() {
    wx.showToast({ title: '预定功能开发中，暂不支持下单', icon: 'none' });
  }
});
