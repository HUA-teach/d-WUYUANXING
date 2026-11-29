// pages/forgot/index.js - 找回密码（验证手机 → 重置密码）
Page({
  CORRECT_CODE: '123456',

  data: {
    step: 1,
    phone: '',
    code: '',
    newPassword: '',
    confirm: '',
    countdown: 0,
    showError: false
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
    this.setData({ code: e.detail.value, showError: false });
  },

  onNewPasswordInput(e) {
    this.setData({ newPassword: e.detail.value });
  },

  onConfirmInput(e) {
    this.setData({ confirm: e.detail.value });
  },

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

  // 第一步校验通过 → 进入重置密码
  onNext() {
    if (!/^1\d{10}$/.test(this.data.phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }
    if (!this.data.code) {
      wx.showToast({ title: '请输入验证码', icon: 'none' });
      return;
    }
    if (this.data.code !== this.CORRECT_CODE) {
      this.setData({ showError: true });
      return;
    }
    this.setData({ step: 2, showError: false });
  },

  onBackStep() {
    this.setData({ step: 1 });
  },

  // 完成重置 → 回登录页
  onSubmit() {
    if (!this.data.newPassword) {
      wx.showToast({ title: '请输入新密码', icon: 'none' });
      return;
    }
    if (this.data.newPassword !== this.data.confirm) {
      wx.showToast({ title: '两次密码不一致', icon: 'none' });
      return;
    }
    wx.showToast({ title: '密码重置成功', icon: 'success' });
    setTimeout(() => {
      wx.reLaunch({ url: '/pages/login/index' });
    }, 900);
  }
});
