// pages/flight/index.js - 机票预订（mock）
const flights = require('../../data/flights');

function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}

function fmt(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

Page({
  data: {
    tripType: 0, // 0 单程 1 往返
    cabin: '经济舱',
    fromCity: '南昌',
    toCity: '上饶',
    today: '',
    date: '',
    flights
  },

  onLoad(options) {
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 86400000);
    this.setData({ today: fmt(today), date: fmt(tomorrow) });
    if (options && options.city) {
      this.setData({ fromCity: options.city });
    }
  },

  onTypeTap(e) {
    const type = Number(e.currentTarget.dataset.type);
    this.setData({ tripType: type });
    wx.showToast({ title: type === 1 ? '已切换往返（示例仍展示单程）' : '已切换单程', icon: 'none' });
  },

  onSwap() {
    this.setData({ fromCity: this.data.toCity, toCity: this.data.fromCity });
  },

  onDateChange(e) {
    this.setData({ date: e.detail.value });
  },

  onSearch() {
    wx.showLoading({ title: '查询中', mask: true });
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({ title: `已找到 ${flights.length} 个航班`, icon: 'none' });
    }, 600);
  },

  // 预订 → 收银台
  onBook(e) {
    const id = e.currentTarget.dataset.id;
    const f = flights.find((x) => x.id === id);
    wx.navigateTo({
      url: `/pages/pay/index?title=${encodeURIComponent(f.airline + ' ' + f.code + ' ' + f.from + '→' + f.to)}&amount=${f.price}&type=机票`
    });
  }
});
