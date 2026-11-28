// pages/guideDetail/index.js - 攻略详情（长图文 + 景点超链接）
const { getGuideById } = require('../../data/guides');

Page({
  data: {
    guide: null,
    blocks: [],
    liked: false,
    likeCount: 0,
    followed: false
  },

  onLoad(options) {
    const id = (options && options.id) || 'g1';
    const guide = getGuideById(id);
    const blocks = guide.detail.blocks.map((b, i) => ({ ...b, idx: i }));
    this.setData({
      guide,
      blocks,
      likeCount: guide.likes
    });
    wx.setNavigationBarTitle({ title: '攻略详情' });
  },

  // 点击正文中的景点名 → 跳对应景点详情（闭环）
  onSegTap(e) {
    const sid = e.currentTarget.dataset.sid;
    if (!sid) return;
    wx.navigateTo({ url: `/pages/scenicDetail/index?id=${sid}` });
  },

  onLike() {
    const liked = !this.data.liked;
    this.setData({ liked, likeCount: this.data.likeCount + (liked ? 1 : -1) });
  },

  onFollow() {
    this.setData({ followed: !this.data.followed });
  },

  onShare() {
    wx.showToast({ title: '分享功能开发中', icon: 'none' });
  }
});
