// pages/guideDetail/index.js - 攻略详情页（长图文 + 景点超链接闭环跳转）
const { getGuideById } = require('../../data/guides');

Page({
  data: {
    guide: null,
    liked: false,
    likes: 0,
    favorited: false
  },

  onLoad(options) {
    const id = (options && options.id) || 'g1';
    const raw = getGuideById(id);
    // 为内容块补充唯一 key，避免列表渲染告警
    const guide = {
      ...raw,
      detail: {
        blocks: (raw.detail.blocks || []).map((b, i) => ({ ...b, bid: `b${i}` }))
      }
    };
    this.setData({ guide, likes: guide.likes });
    wx.setNavigationBarTitle({ title: '攻略详情' });
  },

  // 段落中的景点文字超链接 → 景点详情
  onSegTap(e) {
    const sid = e.currentTarget.dataset.sid;
    if (!sid) return;
    wx.navigateTo({ url: `/pages/scenicDetail/index?id=${sid}` });
  },

  onLike() {
    const liked = !this.data.liked;
    this.setData({ liked, likes: this.data.likes + (liked ? 1 : -1) });
  },

  onFavorite() {
    const favorited = !this.data.favorited;
    this.setData({ favorited });
    wx.showToast({ title: favorited ? '已收藏攻略' : '已取消收藏', icon: 'none' });
  },

  onShare() {
    wx.showToast({ title: '分享链接已复制（模拟）', icon: 'none' });
  },

  // 快速查看攻略关联景点（取第一个超链接景点）
  onGoScenic() {
    const blocks = (this.data.guide.detail.blocks || []).filter((b) => b.type === 'p');
    let sid = '';
    for (let i = 0; i < blocks.length && !sid; i++) {
      const seg = (blocks[i].segments || []).find((s) => s.sid);
      if (seg) sid = seg.sid;
    }
    if (sid) {
      wx.navigateTo({ url: `/pages/scenicDetail/index?id=${sid}` });
    } else {
      wx.switchTab({ url: '/pages/hot/index' });
    }
  }
});
