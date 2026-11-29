// pages/guideList/index.js - 攻略列表页（双列瀑布流）
const { guides, guideTabs } = require('../../data/guides');

// 把列表拆成左右两列，模拟瀑布流错落效果
function splitColumns(list) {
  const leftCol = [];
  const rightCol = [];
  list.forEach((item, i) => {
    if (i % 2 === 0) {
      leftCol.push(item);
    } else {
      rightCol.push(item);
    }
  });
  return { leftCol, rightCol };
}

Page({
  data: {
    guideTabs,
    active: 'all',
    keyword: '',
    leftCol: [],
    rightCol: []
  },

  onLoad() {
    this.render(guides);
  },

  // 按标签 + 关键词筛选后重新分列
  render(list) {
    const { leftCol, rightCol } = splitColumns(list);
    this.setData({ leftCol, rightCol });
  },

  filter() {
    const { active, keyword } = this.data;
    const kw = (keyword || '').trim();
    let list = active === 'all' ? guides : guides.filter((g) => g.tag === active);
    if (kw) {
      list = list.filter(
        (g) =>
          g.title.indexOf(kw) >= 0 ||
          g.summary.indexOf(kw) >= 0 ||
          g.author.indexOf(kw) >= 0
      );
    }
    this.render(list);
  },

  onTabTap(e) {
    this.setData({ active: e.currentTarget.dataset.id }, () => this.filter());
  },

  onSearch(e) {
    this.setData({ keyword: e.detail.value }, () => this.filter());
  },

  onGuideTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/guideDetail/index?id=${id}` });
  }
});
