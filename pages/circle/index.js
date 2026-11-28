// pages/circle/index.js - 互动圈
const { circleTabs } = require('../../data/categories');
const rawPosts = require('../../data/posts');

// 为帖子补充本地点赞态
const posts = rawPosts.map((p) => ({ ...p, liked: false }));

Page({
  data: {
    statusBarHeight: 20,
    circleTabs,
    active: '推荐',
    list: posts
  },

  onLoad() {
    const info = wx.getSystemInfoSync();
    this.setData({ statusBarHeight: info.statusBarHeight || 20 });
  },

  onTabTap(e) {
    const id = e.currentTarget.dataset.id;
    const list = id === '推荐' ? posts : posts.filter((p) => p.category === id);
    this.setData({ active: id, list });
  },

  onSearch() {
    wx.showToast({ title: '搜索功能开发中', icon: 'none' });
  },

  onPublish() {
    wx.showToast({ title: '发布功能开发中', icon: 'none' });
  },

  onComment(e) {
    wx.showToast({ title: '评论功能开发中', icon: 'none' });
  },

  // 点赞切换（仅本地状态）
  onLike(e) {
    const id = e.currentTarget.dataset.id;
    const idx = this.data.list.findIndex((p) => p.id === id);
    if (idx < 0) return;
    const cur = this.data.list[idx];
    const liked = !cur.liked;
    this.setData({
      [`list.${idx}.liked`]: liked,
      [`list.${idx}.likes`]: liked ? cur.likes + 1 : cur.likes - 1
    });
  }
});
