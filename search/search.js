const { spots, posts: mockPosts } = require('../../data/mock');

const hotWords = {
  spot: ['篁岭晒秋', '月亮湾', '徽派古村', '免费景点', '一日游'],
  post: ['晒秋摄影', '月亮湾晨雾', '夜游路线', '李坑', '旅行机位']
};

Page({
  data: {
    type: 'spot',
    keyword: '',
    history: [],
    hotWords: hotWords.spot,
    searched: false,
    results: []
  },

  onLoad(options) {
    const type = options.type === 'post' ? 'post' : 'spot';
    const history = wx.getStorageSync(`wuyuan_search_history_${type}`) || [];
    const keyword = options.keyword ? decodeURIComponent(options.keyword) : '';
    this.setData({ type, history, hotWords: hotWords[type], keyword });
    wx.setNavigationBarTitle({ title: type === 'post' ? '搜索旅行动态' : '搜索目的地' });
    if (keyword) this.search(keyword);
  },

  onInput(event) {
    this.setData({ keyword: event.detail.value });
  },

  doSearch() {
    this.search(this.data.keyword);
  },

  chooseHot(event) {
    this.search(event.currentTarget.dataset.keyword);
  },

  search(rawKeyword) {
    const keyword = String(rawKeyword || '').trim();
    if (!keyword) {
      wx.showToast({ title: '请输入搜索关键词', icon: 'none' });
      return;
    }
    const { type } = this.data;
    const normalized = keyword.toLowerCase();
    let results;

    if (type === 'spot') {
      results = spots.filter((spot) => `${spot.name}${spot.fullName}${spot.tag}${spot.description}${spot.intro}`.toLowerCase().includes(normalized));
    } else {
      const localPosts = wx.getStorageSync('wuyuan_local_posts') || [];
      results = [...localPosts, ...mockPosts].filter((post) => `${post.user}${post.location}${post.category}${post.content}`.toLowerCase().includes(normalized));
    }

    const history = [keyword, ...this.data.history.filter((word) => word !== keyword)].slice(0, 8);
    wx.setStorageSync(`wuyuan_search_history_${type}`, history);
    this.setData({ keyword, history, results, searched: true });
  },

  clearHistory() {
    wx.removeStorageSync(`wuyuan_search_history_${this.data.type}`);
    this.setData({ history: [] });
  },

  clearSearch() {
    this.setData({ keyword: '', results: [], searched: false });
  },

  openPost(event) {
    wx.navigateTo({ url: `/pages/comments/comments?type=post&id=${event.currentTarget.dataset.id}` });
  }
});
