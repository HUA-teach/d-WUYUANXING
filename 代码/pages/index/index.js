// pages/index/index.js - 首页
const { banners } = require('../../data/banners');
const { categories, recommendTabs } = require('../../data/categories');
const { scenicList } = require('../../data/scenic');
const ticketDeals = require('../../data/ticketDeals');
const dayTrips = require('../../data/dayTrips');

Page({
  data: {
    banners,
    categories,
    recommendTabs,
    activeTab: 'all',
    currentBanner: 0,
    filteredScenics: scenicList,
    ticketDeals, // 限时特惠门票推送
    dayTrips     // 一日游攻略推荐
  },

  // 轮播切换
  onBannerChange(e) {
    this.setData({ currentBanner: e.detail.current });
  },

  onBannerTap(e) {
    wx.showToast({ title: e.currentTarget.dataset.title, icon: 'none' });
  },

  onSearch() {
    wx.showToast({ title: '搜索功能开发中', icon: 'none' });
  },

  // 九宫格功能入口路由
  onCategoryTap(e) {
    const id = e.currentTarget.dataset.id;
    const name = e.currentTarget.dataset.name;
    const routes = {
      scenic: '/pages/scenicList/index',
      ticket: '/pages/scenicList/index',
      hotel: '/pages/hotel/index',
      guide: '/pages/guideList/index',
      dest: '/pages/map/index'
    };
    if (routes[id]) {
      wx.navigateTo({ url: routes[id] });
    } else {
      wx.showToast({ title: `${name}功能开发中`, icon: 'none' });
    }
  },

  // 切换推荐分类
  onTabTap(e) {
    const id = e.currentTarget.dataset.id;
    let list = scenicList;
    if (id === 'ticket') {
      list = scenicList.filter((s) => s.price > 0);
    } else if (id === 'day') {
      list = scenicList.slice(0, 6);
    }
    this.setData({ activeTab: id, filteredScenics: list });
  },

  // 跳转景点详情
  onScenicTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/scenicDetail/index?id=${id}` });
  },

  // 点击特惠门票 → 对应景点详情
  onTicketTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/scenicDetail/index?id=${id}` });
  },

  // 点击一日游攻略 → 攻略详情
  onGuideTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/guideDetail/index?id=${id}` });
  }
});
