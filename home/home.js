const { spots, quickEntries, homeCategories, banners } = require('../../data/mock');

Page({
  data: {
    quickEntries,
    homeCategories,
    banners,
    activeCategory: 'nearby',
    keyword: '',
    searchKeyword: '',
    filteredSpots: []
  },

  onLoad() {
    this.filterSpots();
  },

  onPullDownRefresh() {
    this.filterSpots();
    wx.showToast({ title: '推荐已刷新', icon: 'none' });
    wx.stopPullDownRefresh();
  },

  filterSpots() {
    const { activeCategory, searchKeyword } = this.data;
    const keyword = searchKeyword.trim().toLowerCase();
    const filtered = spots.filter((spot) => {
      const matchCategory = keyword ? true : spot.categories.includes(activeCategory);
      const searchText = `${spot.name}${spot.fullName}${spot.tag}${spot.description}`.toLowerCase();
      return matchCategory && (!keyword || searchText.includes(keyword));
    });
    this.setData({ filteredSpots: filtered });
  },

  selectCategory(event) {
    this.setData({
      activeCategory: event.currentTarget.dataset.key,
      searchKeyword: '',
      keyword: ''
    });
    this.filterSpots();
  },

  onSearchInput(event) {
    this.setData({ keyword: event.detail.value });
  },

  onSearch() {
    const keyword = this.data.keyword.trim();
    wx.navigateTo({ url: `/pages/search/search?type=spot&keyword=${encodeURIComponent(keyword)}` });
  },

  clearSearch() {
    this.setData({ keyword: '', searchKeyword: '' });
    this.filterSpots();
  },

  handleEntry(event) {
    const { target } = event.currentTarget.dataset;
    if (target === 'hot') {
      wx.switchTab({ url: '/pages/hot/hot' });
      return;
    }
    if (target === 'detail') {
      wx.navigateTo({ url: '/pages/detail/detail?id=huangling' });
      return;
    }
    if (target.startsWith('service-')) {
      wx.navigateTo({ url: `/pages/service/service?type=${target.replace('service-', '')}` });
      return;
    }
    wx.showToast({ title: '该服务为原型演示', icon: 'none' });
  },

  goBanner(event) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${event.currentTarget.dataset.id}` });
  },

  goHot() {
    wx.switchTab({ url: '/pages/hot/hot' });
  },

  onShareAppMessage() {
    return {
      title: '婺源行｜邂逅徽州山水与古村',
      path: '/pages/home/home'
    };
  }
});
