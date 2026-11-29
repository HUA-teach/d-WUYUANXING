// pages/car/index.js - 租车（mock）
const cars = require('../../data/cars');

function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}

function fmt(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

Page({
  data: {
    city: '婺源',
    today: '',
    pickDate: '',
    returnDate: '',
    days: 1,
    cars
  },

  onLoad() {
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 86400000);
    const after = new Date(today.getTime() + 2 * 86400000);
    this.setData({
      today: fmt(today),
      pickDate: fmt(tomorrow),
      returnDate: fmt(after),
      days: 1
    });
  },

  onPickChange(e) {
    const pickDate = e.detail.value;
    let returnDate = this.data.returnDate;
    if (returnDate <= pickDate) {
      returnDate = fmt(new Date(new Date(pickDate.replace(/-/g, '/')).getTime() + 86400000));
    }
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
    this.setData({ pickDate, returnDate, days });
  },

  onBook(e) {
    const id = e.currentTarget.dataset.id;
    const car = cars.find((c) => c.id === id);
    const amount = car.price * this.data.days;
    wx.navigateTo({
      url: `/pages/pay/index?title=${encodeURIComponent(car.name + ' 租车 ' + this.data.days + ' 天')}&amount=${amount}&type=租车`
    });
  }
});
