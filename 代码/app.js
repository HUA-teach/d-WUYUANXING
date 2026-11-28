// app.js - 婺源行 WUYUAN VOYAGE
// 纯前端原型：无后端、无云开发、无真实微信登录
App({
  globalData: {
    // 模拟登录态（仅内存，不持久化）
    isLogin: false,
    userProfile: null
  },

  onLaunch() {
    console.info('[App] 婺源行 WUYUAN VOYAGE 启动');
  },

  onShow() {},

  onHide() {}
});
