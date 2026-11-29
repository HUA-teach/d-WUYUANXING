// pages/guide/index.js - 引导页（3 屏，最后一张圆圈箭头进入登录）
Page({
  data: {
    current: 0,
    slides: [
      {
        id: 1,
        en: 'WUYUAN VOYAGE',
        title: '遇见婺源',
        desc: '白墙黛瓦、晒秋人家，中国最美乡村的四季风光，都在这里等你。',
        image: '/images/real/huangling.jpg'
      },
      {
        id: 2,
        en: 'AI RECOGNITION',
        title: '一拍即识',
        desc: '对着古建筑、非遗风物拍照，AI 为你讲述背后的徽州文化。',
        image: '/images/real/moonbay.jpg'
      },
      {
        id: 3,
        en: 'PLAN YOUR TRIP',
        title: '轻松出行',
        desc: '门票、酒店、机票、租车一站式预订，攻略路线一次规划好。',
        image: '/images/real/night.jpg'
      }
    ]
  },

  onChange(e) {
    this.setData({ current: e.detail.current });
  },

  onNext() {
    this.setData({ current: this.data.current + 1 });
  },

  // 圆圈箭头 / 跳过 → 登录页
  onStart() {
    wx.reLaunch({ url: '/pages/login/index' });
  },

  onSkip() {
    wx.reLaunch({ url: '/pages/login/index' });
  }
});
