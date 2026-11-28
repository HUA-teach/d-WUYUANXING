Page({
  data: {
    order: null
  },

  onLoad(options) {
    const orders = wx.getStorageSync('wuyuan_orders') || [];
    const order = orders.find((item) => item.id === options.id) || (!options.id ? orders[0] : null);
    this.setData({ order: order || null });
  },

  goHome() {
    wx.switchTab({ url: '/pages/home/home' });
  },

  goExplore() {
    wx.switchTab({ url: '/pages/hot/hot' });
  }
});
