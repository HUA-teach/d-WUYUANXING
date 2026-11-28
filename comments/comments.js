const { spots, comments: spotCommentSeed, posts: mockPosts } = require('../../data/mock');
const { postCommentSeed } = require('../../data/secondary');

Page({
  data: {
    type: 'spot',
    summary: {},
    comments: [],
    newComment: ''
  },

  onLoad(options) {
    const type = options.type === 'post' ? 'post' : 'spot';
    let source;
    let summary;
    let seed;

    if (type === 'post') {
      const localPosts = wx.getStorageSync('wuyuan_local_posts') || [];
      source = [...localPosts, ...mockPosts].find((post) => post.id === options.id) || mockPosts[0];
      summary = { title: `${source.user}的旅行动态`, subtitle: `${source.location} · ${source.time}`, image: source.avatar, content: source.content };
      seed = postCommentSeed;
    } else {
      source = spots.find((spot) => spot.id === options.id) || spots[0];
      summary = { title: source.fullName, subtitle: `${source.rating}分 · ${source.tag}`, image: source.image, content: source.description };
      seed = spotCommentSeed;
    }

    this.sourceId = source.id;
    this.storageKey = `wuyuan_comments_${type}_${source.id}`;
    const localComments = wx.getStorageSync(this.storageKey) || [];
    this.setData({ type, summary, comments: [...localComments, ...seed] });
    wx.setNavigationBarTitle({ title: type === 'post' ? '动态评论' : '景点评论' });
  },

  onInput(event) {
    this.setData({ newComment: event.detail.value });
  },

  publishComment() {
    const content = this.data.newComment.trim();
    if (!content) {
      wx.showToast({ title: '先写下一点想法吧', icon: 'none' });
      return;
    }
    const comment = {
      id: `local-comment-${Date.now()}`,
      user: '旅人小青',
      avatar: '/assets/avatars/avatar-user.png',
      date: '刚刚',
      rating: 5,
      content
    };
    const localComments = wx.getStorageSync(this.storageKey) || [];
    wx.setStorageSync(this.storageKey, [comment, ...localComments].slice(0, 50));
    this.setData({ comments: [comment, ...this.data.comments], newComment: '' });
    wx.showToast({ title: '评论已保存在本地', icon: 'none' });
  }
});
