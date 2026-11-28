const { communityCategories, posts: mockPosts } = require('../../data/mock');

Page({
  data: {
    categories: communityCategories,
    activeCategory: '推荐',
    allPosts: [],
    posts: [],
    showPublisher: false,
    newContent: ''
  },

  onLoad() {
    const localPosts = wx.getStorageSync('wuyuan_local_posts') || [];
    this.setData({ allPosts: [...localPosts, ...mockPosts] });
    this.applyFilter();
  },

  applyFilter() {
    const { activeCategory, allPosts } = this.data;
    const posts = activeCategory === '推荐'
      ? allPosts
      : allPosts.filter((post) => post.category === activeCategory);
    this.setData({ posts });
  },

  selectCategory(event) {
    this.setData({ activeCategory: event.currentTarget.dataset.category });
    this.applyFilter();
  },

  toggleLike(event) {
    const { id } = event.currentTarget.dataset;
    const allPosts = this.data.allPosts.map((post) => {
      if (post.id !== id) return post;
      return {
        ...post,
        liked: !post.liked,
        likes: post.likes + (post.liked ? -1 : 1)
      };
    });
    this.setData({ allPosts });
    this.applyFilter();
  },

  previewImage(event) {
    const { id, src } = event.currentTarget.dataset;
    const post = this.data.allPosts.find((item) => item.id === id);
    if (!post) return;
    wx.previewImage({ current: src, urls: post.images });
  },

  showComments(event) {
    wx.navigateTo({ url: `/pages/comments/comments?type=post&id=${event.currentTarget.dataset.id}` });
  },

  sharePost() {
    wx.showToast({ title: '可使用右上角转发小程序', icon: 'none' });
  },

  searchPosts() {
    wx.navigateTo({ url: '/pages/search/search?type=post' });
  },

  openPublisher() {
    this.setData({ showPublisher: true });
  },

  closePublisher() {
    this.setData({ showPublisher: false });
  },

  stopPropagation() {},

  onContentInput(event) {
    this.setData({ newContent: event.detail.value });
  },

  publishPost() {
    const content = this.data.newContent.trim();
    if (!content) {
      wx.showToast({ title: '先写点旅行见闻吧', icon: 'none' });
      return;
    }

    const newPost = {
      id: `local-${Date.now()}`,
      user: '旅人小青',
      avatar: '/assets/avatars/avatar-user.png',
      location: '婺源 · 随手记',
      time: '刚刚',
      category: this.data.activeCategory === '推荐' ? '交友圈' : this.data.activeCategory,
      content,
      images: ['/assets/images/huangling.png'],
      likes: 0,
      comments: 0,
      liked: false
    };
    const localPosts = wx.getStorageSync('wuyuan_local_posts') || [];
    const nextLocalPosts = [newPost, ...localPosts].slice(0, 20);
    wx.setStorageSync('wuyuan_local_posts', nextLocalPosts);

    this.setData({
      allPosts: [newPost, ...this.data.allPosts],
      activeCategory: '推荐',
      newContent: '',
      showPublisher: false
    });
    this.applyFilter();
    wx.showToast({ title: '发布成功', icon: 'success' });
  },

  onShareAppMessage() {
    return {
      title: '来婺源互动圈，分享旅行见闻',
      path: '/pages/community/community'
    };
  }
});
