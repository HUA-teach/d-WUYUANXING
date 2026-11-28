const { profileServices } = require('../../data/mock');

Page({
  data: {
    services: profileServices,
    phoneText: '本地演示账号',
    stats: [
      { label: '浏览历史', value: 10 },
      { label: '收藏景点', value: 0 },
      { label: '发布动态', value: 0 }
    ]
  },

  onShow() {
    const phone = wx.getStorageSync('wuyuan_mock_phone') || '';
    const favorites = wx.getStorageSync('wuyuan_favorites') || [];
    const posts = wx.getStorageSync('wuyuan_local_posts') || [];
    this.setData({
      phoneText: phone ? `${phone.slice(0, 3)}****${phone.slice(-4)}` : '本地演示账号',
      'stats[1].value': favorites.length,
      'stats[2].value': posts.length
    });
  },

  editProfile() {
    wx.showModal({
      title: '个人资料',
      content: '昵称、头像均为本地模拟数据，不会读取真实微信资料。',
      showCancel: false,
      confirmText: '知道了',
      confirmColor: '#55B95A'
    });
  },

  showStat(event) {
    const typeMap = { '浏览历史': 'history', '收藏景点': 'spotFavorites', '发布动态': 'posts' };
    const type = typeMap[event.currentTarget.dataset.label] || 'history';
    wx.navigateTo({ url: `/pages/service/service?type=${type}` });
  },

  openTrip() {
    wx.navigateTo({ url: '/pages/trip/trip' });
  },

  addTrip() {
    wx.navigateTo({ url: '/pages/trip/trip' });
  },

  handleService(event) {
    const { id } = event.currentTarget.dataset;
    if (id === 'favorites') {
      wx.navigateTo({ url: '/pages/recognition-list/recognition-list?mode=favorites' });
      return;
    }
    if (id === 'groups') {
      wx.switchTab({ url: '/pages/community/community' });
      return;
    }
    wx.navigateTo({ url: `/pages/service/service?type=${id}` });
  },

  logout() {
    wx.showModal({
      title: '退出演示账号',
      content: '仅清除本地登录标记，其他演示动态与收藏会保留。',
      confirmText: '退出',
      confirmColor: '#55B95A',
      success: (result) => {
        if (!result.confirm) return;
        wx.removeStorageSync('wuyuan_has_login');
        wx.removeStorageSync('wuyuan_mock_phone');
        wx.reLaunch({ url: '/pages/login/login' });
      }
    });
  }
});
