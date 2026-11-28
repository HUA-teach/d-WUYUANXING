// pages/login/index.js - 登录注册页（纯 mock，无真实接口）
Page({
  // 模拟正确验证码（实际项目应由后端下发）
  CORRECT_CODE: '123456',

  data: {
    phone: '',
    code: '',
    password: '',
    countdown: 0,
    showError: false // 验证码不正确的红色提示
  },

  onUnload() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  },

  onPhoneInput(e) {
    this.setData({ phone: e.detail.value });
  },

  onCodeInput(e) {
    // 输入新验证码时清除错误提示
    this.setData({ code: e.detail.value, showError: false });
  },

  onPasswordInput(e) {
    this.setData({ password: e.detail.value });
  },

  // 获取验证码（模拟 60 秒倒计时）
  onSendCode() {
    if (this.data.countdown > 0) return;
    if (!/^1\d{10}$/.test(this.data.phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }
    this.setData({ countdown: 60 });
    this.timer = setInterval(() => {
      const next = this.data.countdown - 1;
      if (next <= 0) {
        clearInterval(this.timer);
        this.timer = null;
        this.setData({ countdown: 0 });
      } else {
        this.setData({ countdown: next });
      }
    }, 1000);
    wx.showToast({ title: '验证码已发送（测试码 123456）', icon: 'none' });
  },

  // 通用校验：手机号格式
  checkPhone() {
    if (!/^1\d{10}$/.test(this.data.phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return false;
    }
    return true;
  },

  // 通用校验：验证码（错误时显示红色提示）
  checkCode() {
    if (!this.data.code) {
      wx.showToast({ title: '请输入验证码', icon: 'none' });
      return false;
    }
    if (this.data.code !== this.CORRECT_CODE) {
      this.setData({ showError: true });
      return false;
    }
    this.setData({ showError: false });
    return true;
  },

  // 登录：成功后自动跳转首页
  onLogin() {
    if (!this.checkPhone()) return;
    if (!this.checkCode()) return; // 验证码不正确 → 红色提示
    wx.showToast({ title: '登录成功', icon: 'success' });
    setTimeout(() => {
      wx.switchTab({ url: '/pages/index/index' });
    }, 800);
  },

  // 注册（模拟）
  onRegister() {
    if (!this.checkPhone()) return;
    if (!this.data.password) {
      wx.showToast({ title: '请设置密码', icon: 'none' });
      return;
    }
    wx.showToast({ title: '注册成功（模拟）', icon: 'success' });
    setTimeout(() => {
      wx.switchTab({ url: '/pages/index/index' });
    }, 1000);
  },

  onForget() {
    wx.showToast({ title: '找回密码功能开发中', icon: 'none' });
  }
});
