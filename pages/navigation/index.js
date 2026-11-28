// pages/navigation/index.js - 模拟导航页
const spots = require('../../data/mapSpots');

// 起点：婺源县城（模拟当前位置）
const START = { latitude: 29.248, longitude: 117.861 };

// 生成一条示意路线（直线插值，保证地图上有折线可看）
function buildPolyline(from, to) {
  const points = [];
  const steps = 6;
  for (let i = 0; i <= steps; i++) {
    const r = i / steps;
    // 加一点弧度，让路线更像道路而不是直线
    const curve = Math.sin(r * Math.PI) * 0.012;
    points.push({
      latitude: from.latitude + (to.latitude - from.latitude) * r + curve,
      longitude: from.longitude + (to.longitude - from.longitude) * r
    });
  }
  return points;
}

Page({
  data: {
    statusBarHeight: 20,
    dest: { name: '篁岭晒秋', latitude: 29.3288, longitude: 117.9233 },
    markers: [],
    polyline: [],
    includePoints: [],
    turnText: '沿 S201 省道向东行驶',
    turnDistance: 320,
    remainDistance: '12.6 km',
    remainTime: '约 26 分钟',
    progress: 18,
    voiceOn: true
  },

  onLoad(options) {
    const info = wx.getSystemInfoSync();
    const id = options && options.id;
    const hit = spots.find((s) => s.id === id) || spots[0];
    const dest = {
      name: options && options.name ? decodeURIComponent(options.name) : hit.name,
      latitude: Number((options && options.lat) || hit.latitude),
      longitude: Number((options && options.lng) || hit.longitude)
    };

    const path = buildPolyline(START, dest);
    const polyline = [
      {
        points: path,
        color: '#5EB644',
        width: 8,
        arrowLine: true,
        borderColor: '#ffffff',
        borderWidth: 2
      }
    ];
    const markers = [
      { id: 1, latitude: START.latitude, longitude: START.longitude, width: 22, height: 22, callout: { content: '我的位置', display: 'ALWAYS', fontSize: 10, padding: 4, borderRadius: 4 } },
      { id: 2, latitude: dest.latitude, longitude: dest.longitude, width: 22, height: 22, callout: { content: dest.name, display: 'ALWAYS', fontSize: 10, padding: 4, borderRadius: 4 } }
    ];

    this.setData({
      statusBarHeight: info.statusBarHeight || 20,
      dest,
      polyline,
      markers,
      includePoints: path
    });
  },

  onToggleVoice() {
    const voiceOn = !this.data.voiceOn;
    this.setData({ voiceOn });
    wx.showToast({ title: voiceOn ? '语音导航已开启' : '语音导航已关闭', icon: 'none' });
  },

  onExit() {
    wx.navigateBack();
  }
});
