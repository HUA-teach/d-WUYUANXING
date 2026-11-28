const { recognitionHistory } = require('../../data/mock');

Page({
  data: {
    mode: 'history',
    items: []
  },

  onLoad(options) {
    this.setData({ mode: options.mode === 'favorites' ? 'favorites' : 'history' });
    this.loadItems();
  },

  onShow() {
    this.loadItems();
  },

  loadItems() {
    const { mode } = this.data;
    let ids;
    if (mode === 'favorites') {
      const stored = wx.getStorageSync('wuyuan_recognition_favorites');
      ids = Array.isArray(stored) ? stored : ['horse-wall', 'chili', 'chrysanthemum'];
    } else {
      const stored = wx.getStorageSync('wuyuan_recognition_history');
      ids = Array.isArray(stored) && stored.length ? stored : recognitionHistory.map((item) => item.id);
    }
    const items = ids.map((id) => recognitionHistory.find((item) => item.id === id)).filter(Boolean);
    this.setData({ items });
    wx.setNavigationBarTitle({ title: mode === 'favorites' ? '识别收藏' : '最近识别' });
  },

  switchMode(event) {
    this.setData({ mode: event.currentTarget.dataset.mode });
    this.loadItems();
  },

  openDetail(event) {
    wx.navigateTo({ url: `/pages/recognition-detail/recognition-detail?id=${event.currentTarget.dataset.id}` });
  },

  removeFavorite(event) {
    const id = event.currentTarget.dataset.id;
    const stored = wx.getStorageSync('wuyuan_recognition_favorites');
    const favorites = Array.isArray(stored) ? stored : ['horse-wall', 'chili', 'chrysanthemum'];
    wx.setStorageSync('wuyuan_recognition_favorites', favorites.filter((item) => item !== id));
    this.loadItems();
    wx.showToast({ title: '已移除识别收藏', icon: 'none' });
  },

  goRecognize() {
    wx.switchTab({ url: '/pages/recognize/recognize' });
  }
});
