// pages/mine/index.js - 个人中心
const { userProfile, mineItems } = require('../../data/mine');

Page({
  data: {
    userProfile,
    mineItems
  },

  // 点击资料 → 登录页
  onGoLogin() {
    wx.navigateTo({ url: '/pages/login/index' });
  },

  // 我的旅行
  onMyTrip() {
    wx.showToast({ title: '我的旅行功能开发中', icon: 'none' });
  },

  onItemTap(e) {
    wx.showToast({ title: `${e.currentTarget.dataset.name}功能开发中`, icon: 'none' });
  }
});
