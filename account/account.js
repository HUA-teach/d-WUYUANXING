const { agreementSections } = require('../../data/secondary');

Page({
  data: {
    type: 'agreement',
    sections: agreementSections,
    phone: '',
    code: '',
    password: '',
    confirmPassword: '',
    codeSent: false,
    countdown: 0,
    success: false
  },

  onLoad(options) {
    const type = options.type === 'reset' ? 'reset' : 'agreement';
    this.setData({ type });
    wx.setNavigationBarTitle({ title: type === 'reset' ? '找回密码' : '用户服务协议' });
  },

  onUnload() {
    if (this.timer) clearInterval(this.timer);
  },

  onInput(event) {
    this.setData({ [event.currentTarget.dataset.field]: event.detail.value });
  },

  getCode() {
    if (this.data.countdown > 0) return;
    if (!/^1\d{10}$/.test(this.data.phone)) {
      wx.showToast({ title: '请输入11位手机号', icon: 'none' });
      return;
    }
    this.setData({ codeSent: true, code: '123456', countdown: 60 });
    wx.showModal({
      title: '模拟验证码',
      content: '验证码 123456 已自动填入，本原型不会发送短信。',
      showCancel: false,
      confirmColor: '#55B95A'
    });
    this.timer = setInterval(() => {
      const countdown = this.data.countdown - 1;
      this.setData({ countdown });
      if (countdown <= 0) clearInterval(this.timer);
    }, 1000);
  },

  submitReset() {
    const { phone, code, password, confirmPassword, codeSent } = this.data;
    if (!/^1\d{10}$/.test(phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }
    if (!codeSent || code !== '123456') {
      wx.showToast({ title: '请输入模拟验证码123456', icon: 'none' });
      return;
    }
    if (password.length < 6) {
      wx.showToast({ title: '新密码至少输入6位', icon: 'none' });
      return;
    }
    if (password !== confirmPassword) {
      wx.showToast({ title: '两次输入的密码不一致', icon: 'none' });
      return;
    }
    if (this.timer) clearInterval(this.timer);
    this.setData({ success: true, countdown: 0 });
  },

  backLogin() {
    if (getCurrentPages().length > 1) {
      wx.navigateBack();
      return;
    }
    wx.reLaunch({ url: '/pages/login/login' });
  }
});
