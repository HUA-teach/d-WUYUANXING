App({
  globalData: {
    appName: '婺源行 WUYUAN VOYAGE',
    // 仅保存本地演示状态，不请求微信用户信息。
    userInfo: {
      nickname: '旅人小青',
      avatar: '/assets/avatars/avatar-user.png'
    }
  },

  onLaunch() {
    const posts = wx.getStorageSync('wuyuan_local_posts') || [];
    if (!Array.isArray(posts)) {
      wx.setStorageSync('wuyuan_local_posts', []);
    }
  }
});
