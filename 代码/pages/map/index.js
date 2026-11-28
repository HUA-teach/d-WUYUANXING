// pages/map/index.js - 目的地地图页（景点点位切换 + 导航入口）
const spots = require('../../data/mapSpots');

// 生成地图标记点：名称常显，便于放大地图后直接点击
const markers = spots.map((s, i) => ({
  id: i + 1,
  latitude: s.latitude,
  longitude: s.longitude,
  width: 22,
  height: 22,
  callout: {
    content: s.name,
    display: 'ALWAYS',
    fontSize: 11,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#2f8f6b',
    bgColor: '#ffffff',
    color: '#2c3a2e',
    padding: 4
  }
}));

Page({
  data: {
    statusBarHeight: 20,
    center: { latitude: 29.348, longitude: 117.86 },
    scale: 11,
    markers,
    selected: spots[0],
    distance: '12.6'
  },

  onLoad(options) {
    const info = wx.getSystemInfoSync();
    const id = options && options.id;
    const hit = spots.find((s) => s.id === id) || spots[0];
    this.setData({
      statusBarHeight: info.statusBarHeight || 20,
      selected: hit,
      center: { latitude: hit.latitude, longitude: hit.longitude },
      scale: 12
    });
  },

  // 点击标记点 → 切换上方卡片信息
  onMarkerTap(e) {
    const idx = e.detail.markerId - 1;
    const spot = spots[idx];
    if (!spot) return;
    const d = (Math.random() * 20 + 2).toFixed(1);
    this.setData({
      selected: spot,
      distance: d,
      center: { latitude: spot.latitude, longitude: spot.longitude }
    });
  },

  onMapTap() {},

  // 开始导航 → 导航页（第五层级）
  onStartNavigate() {
    const s = this.data.selected;
    wx.navigateTo({
      url: `/pages/navigation/index?id=${s.id}&name=${encodeURIComponent(s.name)}&lat=${s.latitude}&lng=${s.longitude}`
    });
  },

  onViewDetail() {
    wx.navigateTo({ url: `/pages/scenicDetail/index?id=${this.data.selected.id}` });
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
