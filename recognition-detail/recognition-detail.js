const { recognitionHistory, spots } = require('../../data/mock');
const { recognitionDetails } = require('../../data/secondary');

function getFavoriteIds() {
  const stored = wx.getStorageSync('wuyuan_recognition_favorites');
  return Array.isArray(stored) ? stored : ['horse-wall', 'chili', 'chrysanthemum'];
}

Page({
  data: {
    detail: recognitionDetails['horse-wall'],
    relatedSpots: [],
    isFavorite: false
  },

  onLoad(options) {
    this.recognitionId = recognitionDetails[options.id] ? options.id : recognitionHistory[0].id;
    this.loadContent();
  },

  onShow() {
    if (this.recognitionId) this.loadContent();
  },

  loadContent() {
    const detail = recognitionDetails[this.recognitionId];
    const relatedSpots = detail.spots.map((id) => spots.find((spot) => spot.id === id)).filter(Boolean);
    this.setData({ detail, relatedSpots, isFavorite: getFavoriteIds().includes(detail.id) });
    wx.setNavigationBarTitle({ title: detail.name });
  },

  toggleFavorite() {
    const favorites = getFavoriteIds();
    const isFavorite = favorites.includes(this.recognitionId);
    const next = isFavorite ? favorites.filter((id) => id !== this.recognitionId) : [this.recognitionId, ...favorites];
    wx.setStorageSync('wuyuan_recognition_favorites', next);
    this.setData({ isFavorite: !isFavorite });
    wx.showToast({ title: isFavorite ? '已取消收藏' : '已加入识别收藏', icon: 'none' });
  },

  previewImage() {
    wx.previewImage({ current: this.data.detail.image, urls: [this.data.detail.image] });
  },

  openSpot(event) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${event.currentTarget.dataset.id}` });
  }
});
