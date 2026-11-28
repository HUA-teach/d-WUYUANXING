// pages/guideList/index.js - 攻略列表（瀑布流双列）
const { guides, guideTabs } = require('../../data/guides');

// 交替给卡片标记不同高度，形成错落瀑布流效果
function decorate(list) {
  return list.map((g, i) => ({ ...g, tall: i % 2 === 0 }));
}

// 拆成左右两列
function splitColumns(list) {
  const decorated = decorate(list);
  const leftList = decorated.filter((_, i) => i % 2 === 0);
  const rightList = decorated.filter((_, i) => i % 2 === 1);
  return { leftList, rightList };
}

Page({
  data: {
    guideTabs,
    activeTab: 'all',
    leftList: [],
    rightList: []
  },

  onLoad() {
    this.applyList('all');
  },

  applyList(tabId) {
    const list = tabId === 'all' ? guides : guides.filter((g) => g.tags.indexOf(tabId) > -1);
    this.setData({ activeTab: tabId, ...splitColumns(list) });
  },

  onTabTap(e) {
    this.applyList(e.currentTarget.dataset.id);
  },

  onSearch() {
    wx.showToast({ title: '搜索功能开发中', icon: 'none' });
  },

  onGuideTap(e) {
    wx.navigateTo({ url: `/pages/guideDetail/index?id=${e.currentTarget.dataset.id}` });
  }
});
