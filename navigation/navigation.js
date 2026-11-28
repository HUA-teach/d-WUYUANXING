const { spots } = require('../../data/mock');
const { routeGuides } = require('../../data/secondary');

Page({
  data: {
    spot: spots[0],
    route: routeGuides.default,
    modes: [],
    activeMode: 'drive',
    started: false
  },

  onLoad(options) {
    const spot = spots.find((item) => item.id === options.id) || spots[0];
    const baseRoute = routeGuides[spot.id] || routeGuides.default;
    this.baseRoute = baseRoute;
    this.setData({
      spot,
      route: baseRoute,
      modes: [
        { id: 'drive', name: '驾车', time: baseRoute.duration },
        { id: 'bus', name: '旅游巴士', time: '约 1 小时 30 分' }
      ]
    });
    wx.setNavigationBarTitle({ title: `${spot.name} · 路线` });
  },

  chooseMode(event) {
    const mode = event.currentTarget.dataset.mode;
    const { spot } = this.data;
    const isBus = mode === 'bus';
    const route = isBus ? {
      ...this.baseRoute,
      duration: '约 1 小时 30 分',
      road: `${this.baseRoute.from} → 旅游集散中心 → ${spot.fullName}`,
      steps: ['前往婺源站旅游集散中心，预留检票时间', '乘坐前往目的地的旅游巴士，班次仅为模拟信息', `抵达${spot.fullName}游客中心后步行入园`]
    } : this.baseRoute;
    this.setData({ activeMode: mode, route, started: false });
  },

  toggleNavigation() {
    const started = !this.data.started;
    this.setData({ started });
    wx.showToast({ title: started ? '已开始模拟导航' : '已结束模拟导航', icon: 'none' });
  },

  backToSpot() {
    if (getCurrentPages().length > 1) {
      wx.navigateBack();
      return;
    }
    wx.redirectTo({ url: `/pages/detail/detail?id=${this.data.spot.id}` });
  }
});
