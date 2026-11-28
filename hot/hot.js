const { spots, hotTabs } = require('../../data/mock');

Page({
  data: {
    hotTabs,
    activeId: 'huangling',
    selectedSpot: spots[0],
    rankedSpots: spots
  },

  selectTab(event) {
    const activeId = event.currentTarget.dataset.id;
    const selectedSpot = spots.find((spot) => spot.id === activeId) || spots[0];
    this.setData({ activeId, selectedSpot });
  },

  showGuide() {
    wx.showModal({
      title: '热门榜单说明',
      content: '榜单由本地模拟评分生成，仅用于展示热门景点与详情跳转。',
      showCancel: false,
      confirmText: '知道了',
      confirmColor: '#55B95A'
    });
  },

  onShareAppMessage() {
    return {
      title: '婺源热门景点榜单',
      path: '/pages/hot/hot'
    };
  }
});
