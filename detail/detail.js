const { spots, comments } = require('../../data/mock');

Page({
  data: {
    spot: spots[0],
    comments,
    isFavorite: false,
    showBooking: false,
    ticketCount: 1,
    totalPrice: spots[0].price,
    selectedDate: '11月29日 周日',
    dates: ['11月29日 周日', '11月30日 周一', '12月1日 周二']
  },

  onLoad(options) {
    const spot = spots.find((item) => item.id === options.id) || spots[0];
    const favorites = wx.getStorageSync('wuyuan_favorites') || [];
    this.setData({
      spot,
      totalPrice: spot.price,
      isFavorite: favorites.includes(spot.id)
    });
    wx.setNavigationBarTitle({ title: spot.name });
  },

  toggleFavorite() {
    const { spot, isFavorite } = this.data;
    const favorites = wx.getStorageSync('wuyuan_favorites') || [];
    const nextFavorites = isFavorite
      ? favorites.filter((id) => id !== spot.id)
      : [...new Set([...favorites, spot.id])];
    wx.setStorageSync('wuyuan_favorites', nextFavorites);
    this.setData({ isFavorite: !isFavorite });
    wx.showToast({ title: isFavorite ? '已取消收藏' : '已加入收藏', icon: 'none' });
  },

  showContact() {
    wx.showModal({
      title: '景区联系电话',
      content: `${this.data.spot.phone}\n（原型演示，不会实际拨号）`,
      showCancel: false,
      confirmText: '知道了',
      confirmColor: '#55B95A'
    });
  },

  previewImage(event) {
    wx.previewImage({
      current: event.currentTarget.dataset.src,
      urls: this.data.spot.gallery
    });
  },

  openNavigation() {
    wx.navigateTo({ url: `/pages/navigation/navigation?id=${this.data.spot.id}` });
  },

  openBooking() {
    this.setData({ showBooking: true });
  },

  closeBooking() {
    this.setData({ showBooking: false });
  },

  stopPropagation() {},

  chooseDate(event) {
    this.setData({ selectedDate: event.currentTarget.dataset.date });
  },

  changeCount(event) {
    const delta = Number(event.currentTarget.dataset.delta);
    const ticketCount = Math.min(9, Math.max(1, this.data.ticketCount + delta));
    this.setData({
      ticketCount,
      totalPrice: ticketCount * this.data.spot.price
    });
  },

  confirmBooking() {
    const { spot, selectedDate, ticketCount, totalPrice } = this.data;
    const now = new Date();
    const pad = (value) => String(value).padStart(2, '0');
    const order = {
      id: `WY${now.getTime()}`,
      spotId: spot.id,
      spotName: spot.fullName,
      image: spot.image,
      date: selectedDate,
      count: ticketCount,
      total: totalPrice,
      createdAt: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`
    };
    const orders = wx.getStorageSync('wuyuan_orders') || [];
    wx.setStorageSync('wuyuan_orders', [order, ...orders].slice(0, 20));
    this.setData({ showBooking: false });
    wx.navigateTo({ url: `/pages/order/order?id=${order.id}` });
  },

  showAllComments() {
    wx.navigateTo({ url: `/pages/comments/comments?type=spot&id=${this.data.spot.id}` });
  },

  onShareAppMessage() {
    return {
      title: `${this.data.spot.fullName}｜婺源行`,
      path: `/pages/detail/detail?id=${this.data.spot.id}`
    };
  }
});
