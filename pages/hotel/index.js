// pages/hotel/index.js - 酒店预订页（纯 UI 原型）
const { hotel } = require('../../data/hotels');

// 日期工具：格式化为 YYYY-MM-DD
function fmt(d) {
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

// 计算两个日期相差天数
function diffDays(a, b) {
  const t1 = new Date(a.replace(/-/g, '/')).getTime();
  const t2 = new Date(b.replace(/-/g, '/')).getTime();
  return Math.max(1, Math.round((t2 - t1) / 86400000));
}

Page({
  data: {
    hotel,
    today: '',
    checkIn: '',
    checkOut: '',
    nights: 1,
    selectedRoom: hotel.rooms[0].id,
    totalPrice: hotel.rooms[0].price,
    fav: false
  },

  onLoad() {
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 86400000);
    this.setData({
      today: fmt(today),
      checkIn: fmt(today),
      checkOut: fmt(tomorrow),
      nights: 1,
      totalPrice: hotel.rooms[0].price
    });
  },

  // 选择入住日期
  onCheckInChange(e) {
    const checkIn = e.detail.value;
    let checkOut = this.data.checkOut;
    if (diffDays(checkIn, checkOut) < 1) {
      checkOut = fmt(new Date(new Date(checkIn.replace(/-/g, '/')).getTime() + 86400000));
    }
    this.applyDates(checkIn, checkOut);
  },

  // 选择离店日期
  onCheckOutChange(e) {
    const checkOut = e.detail.value;
    if (diffDays(this.data.checkIn, checkOut) < 1) {
      wx.showToast({ title: '离店日期需晚于入住日期', icon: 'none' });
      return;
    }
    this.applyDates(this.data.checkIn, checkOut);
  },

  applyDates(checkIn, checkOut) {
    const nights = diffDays(checkIn, checkOut);
    const room = this.getRoom();
    this.setData({
      checkIn,
      checkOut,
      nights,
      totalPrice: room.price * nights
    });
  },

  getRoom() {
    return hotel.rooms.find((r) => r.id === this.data.selectedRoom) || hotel.rooms[0];
  },

  onRoomTap(e) {
    const id = e.currentTarget.dataset.id;
    const room = hotel.rooms.find((r) => r.id === id);
    this.setData({ selectedRoom: id, totalPrice: room.price * this.data.nights });
  },

  onFavorite() {
    this.setData({ fav: !this.data.fav });
  },

  onService() {
    wx.showToast({ title: '客服电话：400-000-0000（模拟）', icon: 'none' });
  },

  // 预订（仅 UI，无真实下单）
  onBook() {
    const room = this.getRoom();
    wx.showToast({ title: `已提交：${room.name} ${this.data.nights} 晚`, icon: 'none' });
  }
});
