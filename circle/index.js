// pages/circle/index.js - 互动圈
const { circleTabs } = require('../../data/categories');
const rawPosts = require('../../data/posts');
const postComments = require('../../data/postComments');

// 为帖子补充点赞态 + 评论气泡轮播数据
const posts = rawPosts.map((p) => {
  const commentList = postComments[p.id] || postComments.default;
  return {
    ...p,
    liked: false,
    commentList,
    commentIdx: 0,
    commentText: commentList[0] ? commentList[0].text : ''
  };
});

Page({
  data: {
    statusBarHeight: 20,
    circleTabs,
    active: '推荐',
    keyword: '',
    list: posts
  },

  onLoad() {
    const info = wx.getSystemInfoSync();
    this.setData({ statusBarHeight: info.statusBarHeight || 20 });
  },

  onShow() {
    this.startCommentRotation();
  },

  onHide() {
    this.stopCommentRotation();
  },

  onUnload() {
    this.stopCommentRotation();
  },

  // 评论气泡自动轮播（每 3 秒切换一条高赞评论）
  startCommentRotation() {
    this.stopCommentRotation();
    this.timer = setInterval(() => {
      const list = this.data.list.map((p) => {
        if (!p.commentList || p.commentList.length === 0) return p;
        const idx = (p.commentIdx + 1) % p.commentList.length;
        return { ...p, commentIdx: idx, commentText: p.commentList[idx].text };
      });
      this.setData({ list });
    }, 3000);
  },

  stopCommentRotation() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  },

  onBack() {
    wx.switchTab({ url: '/pages/index/index' });
  },

  // 顶部搜索图标：弹出关键词输入，按关键词过滤
  onSearch() {
    wx.showModal({
      title: '搜索帖子',
      editable: true,
      placeholderText: '搜索帖子、景点、用户',
      content: this.data.keyword,
      success: (res) => {
        if (!res.confirm) return;
        const keyword = res.content || '';
        this.setData({ keyword });
        this.applyFilter(this.data.active, keyword);
      }
    });
  },

  onSearchInput(e) {
    this.setData({ keyword: e.detail.value });
    this.applyFilter(this.data.active, e.detail.value);
  },

  onTabTap(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({ active: id });
    this.applyFilter(id, this.data.keyword);
  },

  // 按分类 + 关键词过滤
  applyFilter(category, keyword) {
    const kw = (keyword || '').trim();
    let list = category === '推荐' ? posts : posts.filter((p) => p.category === category);
    if (kw) {
      list = list.filter(
        (p) => p.content.indexOf(kw) >= 0 || p.author.indexOf(kw) >= 0 || p.location.indexOf(kw) >= 0
      );
    }
    this.setData({ list });
  },

  onPublish() {
    wx.navigateTo({ url: '/pages/publish/index' });
  },

  // 点击图片 / 评论气泡 → 帖子详情
  onPostTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/postDetail/index?id=${id}` });
  },

  // 评论气泡 → 帖子详情
  onComment(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/postDetail/index?id=${id}` });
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
