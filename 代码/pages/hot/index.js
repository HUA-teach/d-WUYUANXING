// pages/hot/index.js - 热门景点页
const { hotTabs } = require('../../data/categories');
const { getScenicsByCategory, scenicList } = require('../../data/scenic');

// 模拟「XX 人来过」人气数据
const visitsMap = {
  huangling: '10万+',
  moon: '2万+',
  cave: '8000+',
  wunvzhou: '5万+',
  likeng: '3万+',
  jiangwan: '1.5万+',
  qingyuan: '6000+',
  wolonggu: '1万+',
  rainbow: '9000+',
  shimenxia: '4000+'
};

function enrich(list) {
  return list.map((s) => ({ ...s, visits: visitsMap[s.id] || '5000+' }));
}

Page({
  data: {
    hotTabs,
    activeTab: 'all',
    currentIndex: 0,
    list: enrich(getScenicsByCategory('all')),
    allScenics: enrich(scenicList),
    favorites: {} // { scenicId: true }
  },

  // 顶部标签切换
  onTabTap(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({
      activeTab: id,
      currentIndex: 0,
      list: enrich(getScenicsByCategory(id))
    });
  },

  // 左右滑动切换景区
  onSwiperChange(e) {
    this.setData({ currentIndex: e.detail.current });
  },

  // 收藏爱心切换（仅本地状态，无接口）
  onFavorite(e) {
    const id = e.currentTarget.dataset.id;
    const next = !this.data.favorites[id];
    this.setData({ ['favorites.' + id]: next });
    wx.showToast({ title: next ? '已收藏' : '已取消收藏', icon: 'none' });
  },

  // 大图卡片的「景点详情」按钮
  onDetailTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/scenicDetail/index?id=${id}` });
  },

  // 热点小卡片点击
  onScenicTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/scenicDetail/index?id=${id}` });
  }
});
