const { servicePages } = require('../../data/secondary');
const { spots } = require('../../data/mock');

Page({
  data: {
    config: servicePages.ticket,
    items: servicePages.ticket.items,
    type: 'ticket'
  },

  onLoad(options) {
    this.type = servicePages[options.type] ? options.type : 'ticket';
    this.loadContent();
    wx.setNavigationBarTitle({ title: servicePages[this.type].title });
  },

  onShow() {
    if (this.type) this.loadContent();
  },

  loadContent() {
    const config = servicePages[this.type];
    let items = config.items;

    if (this.type === 'spotFavorites') {
      const favoriteIds = wx.getStorageSync('wuyuan_favorites') || [];
      items = spots.filter((spot) => favoriteIds.includes(spot.id)).map((spot) => ({
        title: spot.fullName,
        subtitle: `${spot.tag} · ${spot.description}`,
        meta: `${spot.rating}分 · ${spot.price ? `¥${spot.price}起` : '免费'}`,
        action: '查看',
        link: `/pages/detail/detail?id=${spot.id}`
      }));
    }

    if (this.type === 'posts') {
      const localPosts = wx.getStorageSync('wuyuan_local_posts') || [];
      items = localPosts.map((post) => ({
        title: post.content,
        subtitle: `${post.location} · ${post.time}`,
        meta: `${post.likes} 赞 · ${post.comments} 评论`,
        action: '查看',
        link: `/pages/comments/comments?type=post&id=${post.id}`
      }));
    }

    this.setData({ config, items, type: this.type });
  },

  handleAction(event) {
    const item = this.data.items[Number(event.currentTarget.dataset.index)];
    if (!item) return;
    if (item.link) {
      wx.navigateTo({ url: item.link });
      return;
    }
    if (item.action === '加购') {
      const cart = wx.getStorageSync('wuyuan_cart_items') || [];
      wx.setStorageSync('wuyuan_cart_items', [...cart, item.title].slice(-30));
    }
    wx.showModal({
      title: item.action || '操作反馈',
      content: item.message || '本次操作仅作本地原型演示。',
      showCancel: false,
      confirmText: '知道了',
      confirmColor: '#55B95A'
    });
  },

  goExplore() {
    if (this.data.type === 'posts') {
      wx.switchTab({ url: '/pages/community/community' });
      return;
    }
    wx.switchTab({ url: '/pages/hot/hot' });
  }
});
