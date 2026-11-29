// pages/car/index.js - 租车自驾（mock）
const rawCars = require('../../data/cars');

function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}

function toIso(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function addDay(dateStr) {
  const t = new Date(dateStr.replace(/-/g, '/')).getTime() + 86400000;
  return toIso(new Date(t));
}

// 列表页字段对齐（cover → img）
const cars = rawCars.map((c) => ({ ...c, img: c.cover }));

Page({
  data: {
    statusBarHeight: 20,
    form: { city: '婺源', pickup: '', return: '' },
    today: '',
    pickDate: '',
    returnDate: '',
    days: 1,
    brands: [],
    activeBrand: 'all',
    cars,
    filtered: []
  },

  onLoad() {
    const info = wx.getSystemInfoSync();
    const today = new Date();
    const pick = new Date(today.getTime() + 86400000);
    const back = new Date(today.getTime() + 2 * 86400000);

    // 车型筛选标签由车型数据生成（全部 + 各车型）
    const brands = [{ key: 'all', label: '全部' }];
    cars.forEach((c) => {
      if (!brands.some((b) => b.key === c.type)) brands.push({ key: c.type, label: c.type });
    });

    this.setData({
      statusBarHeight: info.statusBarHeight || 20,
      today: toIso(today),
      brands,
      filtered: cars
    });
    this.applyDates(toIso(pick), toIso(back));
  },

  onPickChange(e) {
    const pickDate = e.detail.value;
    let returnDate = this.data.returnDate;
    if (returnDate <= pickDate) returnDate = addDay(pickDate);
    this.applyDates(pickDate, returnDate);
  },

  onReturnChange(e) {
    const returnDate = e.detail.value;
    if (returnDate <= this.data.pickDate) {
      wx.showToast({ title: '还车需晚于取车', icon: 'none' });
      return;
    }
    this.applyDates(this.data.pickDate, returnDate);
  },

  applyDates(pickDate, returnDate) {
    const d1 = new Date(pickDate.replace(/-/g, '/')).getTime();
    const d2 = new Date(returnDate.replace(/-/g, '/')).getTime();
    const days = Math.max(1, Math.round((d2 - d1) / 86400000));
    this.setData({
      pickDate,
      returnDate,
      days,
      'form.pickup': pickDate.slice(5) + ' 取车',
      'form.return': returnDate.slice(5) + ' 还车'
    });
  },

  onBrandTap(e) {
    const key = e.currentTarget.dataset.key;
    const list = key === 'all' ? cars : cars.filter((c) => c.type === key);
    this.setData({ activeBrand: key, filtered: list });
  },

  onFieldTap(e) {
    const field = e.currentTarget.dataset.field;
    const map = { city: '取车城市' };
    wx.showToast({ title: '选择' + (map[field] || field), icon: 'none' });
  },

  onSearch() {
    wx.showLoading({ title: '查询中', mask: true });
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({ title: `已找到 ${this.data.filtered.length} 款可租车型`, icon: 'none' });
    }, 600);
  },

  // 预订 → 收银台（按天计价）
  onBook(e) {
    const name = e.currentTarget.dataset.name;
    const car = cars.find((c) => c.name === name);
    if (!car) return;
    const amount = car.price * this.data.days;
    wx.navigateTo({
      url: `/pages/pay/index?title=${encodeURIComponent(car.name + ' 租车 ' + this.data.days + ' 天')}&amount=${amount}&type=租车`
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
