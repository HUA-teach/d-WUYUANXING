const { recognitionHistory } = require('../../data/mock');

function getFavoriteIds() {
  const stored = wx.getStorageSync('wuyuan_recognition_favorites');
  return Array.isArray(stored) ? stored : recognitionHistory.slice(0, 3).map((item) => item.id);
}

Page({
  data: {
    history: recognitionHistory,
    favorites: recognitionHistory.slice(0, 3),
    recognizing: false,
    hasResult: false,
    source: ''
  },

  onShow() {
    this.refreshCollections();
  },

  refreshCollections() {
    const storedHistory = wx.getStorageSync('wuyuan_recognition_history');
    const historyIds = Array.isArray(storedHistory) && storedHistory.length ? storedHistory : recognitionHistory.map((item) => item.id);
    const favoriteIds = getFavoriteIds();
    const mapItems = (ids) => ids.map((id) => recognitionHistory.find((item) => item.id === id)).filter(Boolean);
    this.setData({ history: mapItems(historyIds), favorites: mapItems(favoriteIds) });
  },

  startRecognition(event) {
    if (this.data.recognizing) return;
    const source = event.currentTarget.dataset.type;
    this.setData({ recognizing: true, source, hasResult: false });
    wx.showLoading({ title: '正在识别', mask: true });

    // 用定时器模拟本地识别过程，不访问相机、相册或识别接口。
    setTimeout(() => {
      const stored = wx.getStorageSync('wuyuan_recognition_history');
      const history = Array.isArray(stored) ? stored : [];
      wx.setStorageSync('wuyuan_recognition_history', ['horse-wall', ...history.filter((id) => id !== 'horse-wall')].slice(0, 20));
      wx.hideLoading();
      this.setData({ recognizing: false, hasResult: true });
      this.refreshCollections();
      wx.showToast({ title: '识别完成', icon: 'success', duration: 800 });
    }, 900);
  },

  showResultDetail(event) {
    const id = event.currentTarget.dataset.id || 'horse-wall';
    wx.navigateTo({ url: `/pages/recognition-detail/recognition-detail?id=${id}` });
  },

  showAll(event) {
    const mode = event.currentTarget.dataset.type === 'favorite' ? 'favorites' : 'history';
    wx.navigateTo({ url: `/pages/recognition-list/recognition-list?mode=${mode}` });
  },

  saveResult() {
    const favorites = getFavoriteIds();
    const next = ['horse-wall', ...favorites.filter((id) => id !== 'horse-wall')];
    wx.setStorageSync('wuyuan_recognition_favorites', next);
    this.refreshCollections();
    wx.showToast({ title: '已加入识别收藏', icon: 'none' });
  }
});
