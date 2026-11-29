// pages/flight/index.js - 机票预订（mock）
const rawFlights = require('../../data/flights');

const WEEK = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}

function toIso(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function fmtDay(d) {
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${WEEK[d.getDay()]}`;
}

// 列表页字段对齐（code → no），并按起飞时段打筛选用标签
const flights = rawFlights.map((f) => {
  const hour = parseInt(f.depart.split(':')[0], 10);
  return {
    ...f,
    no: f.code,
    stops: '直飞',
    tag: hour < 12 ? 'morning' : 'afternoon'
  };
});

Page({
  data: {
    statusBarHeight: 20,
    form: { from: '南昌', to: '上饶', date: '', dateValue: '', cabin: '经济舱' },
    today: '',
    tripType: 0, // 0 单程 1 往返
    activeTab: 'all',
    tabs: [
      { key: 'all', label: '全部' },
      { key: 'direct', label: '直飞' },
      { key: 'morning', label: '上午' },
      { key: 'afternoon', label: '下午' }
    ],
    routes: [],
    flights,
    filtered: []
  },

  onLoad(options) {
    const info = wx.getSystemInfoSync();
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 86400000);
    this.setData({
      statusBarHeight: info.statusBarHeight || 20,
      today: toIso(today),
      'form.date': fmtDay(tomorrow),
      'form.dateValue': toIso(tomorrow),
      routes: flights.map((f) => ({ id: 'r-' + f.id, from: f.from, to: f.to, price: f.price })),
      filtered: flights
    });
    if (options && options.city) this.setData({ 'form.from': options.city });
    if (options && options.to) this.setData({ 'form.to': options.to });
  },

  onTypeTap(e) {
    const type = Number(e.currentTarget.dataset.type);
    this.setData({ tripType: type });
    wx.showToast({ title: type === 1 ? '已切换往返（示例仍展示单程）' : '已切换单程', icon: 'none' });
  },

  onSwap() {
    const { from, to } = this.data.form;
    this.setData({ 'form.from': to, 'form.to': from });
  },

  onDateChange(e) {
    const value = e.detail.value;
    this.setData({
      'form.dateValue': value,
      'form.date': fmtDay(new Date(value.replace(/-/g, '/')))
    });
  },

  onFieldTap(e) {
    const field = e.currentTarget.dataset.field;
    if (field === 'cabin') {
      const cabins = ['经济舱', '商务舱', '头等舱'];
      wx.showActionSheet({
        itemList: cabins,
        success: (res) => this.setData({ 'form.cabin': cabins[res.tapIndex] })
      });
      return;
    }
    if (field === 'from' || field === 'to') {
      const cities = [];
      flights.forEach((f) => {
        [f.from, f.to].forEach((c) => {
          if (cities.indexOf(c) < 0) cities.push(c);
        });
      });
      wx.showActionSheet({
        itemList: cities,
        success: (res) => this.setData({ ['form.' + field]: cities[res.tapIndex] })
      });
      return;
    }
    wx.showToast({ title: '请点击日期选择出发日', icon: 'none' });
  },

  onTabTap(e) {
    const key = e.currentTarget.dataset.key;
    const list =
      key === 'all'
        ? flights
        : flights.filter((f) => (key === 'direct' ? f.stops === '直飞' : f.tag === key));
    this.setData({ activeTab: key, filtered: list });
  },

  onRouteTap(e) {
    const to = e.currentTarget.dataset.to;
    this.setData({ 'form.to': to });
    wx.showToast({ title: '已切换至 ' + to, icon: 'none' });
  },

  onSearch() {
    wx.showLoading({ title: '查询中', mask: true });
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({ title: `已找到 ${this.data.filtered.length} 个航班`, icon: 'none' });
    }, 600);
  },

  // 预订 → 收银台
  onBook(e) {
    const no = e.currentTarget.dataset.no;
    const f = flights.find((x) => x.no === no);
    if (!f) return;
    wx.navigateTo({
      url: `/pages/pay/index?title=${encodeURIComponent(f.airline + ' ' + f.code + ' ' + f.from + '→' + f.to)}&amount=${f.price}&type=机票`
    });
  },

  onShare() {
    wx.showToast({ title: '分享链接已复制（模拟）', icon: 'none' });
  },

  onBack() {
    const pages = getCurrentPages();
    if (pages.length > 1) wx.navigateBack();
    else wx.switchTab({ url: '/pages/index/index' });
  }
});
