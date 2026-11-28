// pages/scenicList/index.js - 景点列表页
const { scenicList, getScenicsByCategory } = require('../../data/scenic');

// 顶部筛选标签
const tabs = [
  { id: 'all', name: '全部' },
  { id: 'huangling', name: '篁岭晒秋' },
  { id: 'wunvzhou', name: '婺女洲' },
  { id: 'moon', name: '月亮湾' },
  { id: 'cave', name: '灵岩洞' }
];

Page({
  data: {
    statusBarHeight: 20,
    tabs,
    activeTab: 'all',
    list: scenicList,
    favorites: {}
  },

  onLoad() {
    const info = wx.getSystemInfoSync();
    this.setData({ statusBarHeight: info.statusBarHeight || 20 });
  },

  onTabTap(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({ activeTab: id, list: getScenicsByCategory(id) });
  },

  // 收藏爱心（本地状态）
  onFavorite(e) {
    const id = e.currentTarget.dataset.id;
    const next = !this.data.favorites[id];
    this.setData({ ['favorites.' + id]: next });
    wx.showToast({ title: next ? '已收藏' : '已取消收藏', icon: 'none' });
  },

  onScenicTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/scenicDetail/index?id=${id}` });
  },

  onShare() {
    wx.showToast({ title: '分享功能开发中', icon: 'none' });
  },

  onBack() {
    const pages = getCurrentPages();
    if (pages.length > 1) {
      wx.navigateBack();
    } else {
      wx.switchTab({ url: '/pages/index/index' });
    }
  }
});
