Page({
  data: {
    mode: 'login',
    phone: '',
    code: '',
    password: '',
    countdown: 0,
    codeSent: false
  },

  onLoad() {
    // 已体验过原型的用户直接进入首页；退出登录后可回到本页。
    if (wx.getStorageSync('wuyuan_has_login')) {
      wx.reLaunch({ url: '/pages/home/home' });
    }
  },

  onUnload() {
    if (this.timer) clearInterval(this.timer);
  },

  switchMode(event) {
    this.setData({ mode: event.currentTarget.dataset.mode });
  },

  onInput(event) {
    const { field } = event.currentTarget.dataset;
    this.setData({ [field]: event.detail.value });
  },

  getCode() {
    const { phone, countdown } = this.data;
    if (countdown > 0) return;
    if (!/^1\d{10}$/.test(phone)) {
      wx.showToast({ title: '请输入11位手机号', icon: 'none' });
      return;
    }

    this.setData({ codeSent: true, countdown: 60, code: '123456' });
    wx.showModal({
      title: '模拟验证码',
      content: '验证码 123456 已为你自动填入，本原型不会发送短信。',
      showCancel: false,
      confirmText: '知道了',
      confirmColor: '#55B95A'
    });

    this.timer = setInterval(() => {
      const next = this.data.countdown - 1;
      this.setData({ countdown: next });
      if (next <= 0) clearInterval(this.timer);
    }, 1000);
  },

  submit() {
    const { phone, code, password, codeSent, mode } = this.data;
    if (!/^1\d{10}$/.test(phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }
    if (!codeSent || code !== '123456') {
      wx.showToast({ title: '请输入模拟验证码123456', icon: 'none' });
      return;
    }
    if (password.length < 6) {
      wx.showToast({ title: '密码至少输入6位', icon: 'none' });
      return;
    }

    wx.setStorageSync('wuyuan_has_login', true);
    wx.setStorageSync('wuyuan_mock_phone', phone);
    wx.showToast({
      title: mode === 'login' ? '登录成功' : '注册成功',
      icon: 'success',
      duration: 700
    });
    setTimeout(() => {
      wx.reLaunch({ url: '/pages/home/home' });
    }, 650);
  },

  findPassword() {
    wx.navigateTo({ url: '/pages/account/account?type=reset' });
  },

  showAgreement() {
    wx.navigateTo({ url: '/pages/account/account?type=agreement' });
  }
});
