// pages/dayTrip/index.js - 一日游规划（按人群推荐路线）
const posts = require('../../data/posts');

// 四类人群的推荐路线
const plans = {
  easy: {
    id: 'easy',
    name: '低精力人群',
    icon: '🛋️',
    title: '轻松半日游 · 少走路版本',
    total: '约 4 小时 · 步行 2km',
    desc: '只挑核心观景点，索道上下山，中途安排茶馆休息，适合带长辈或不想太累的游客。',
    steps: [
      { name: '篁岭索道上山', desc: '直接坐索道到山顶，省去爬坡', time: '09:30', transport: '索道 10 分钟' },
      { name: '天街茶铺歇脚', desc: '喝一杯婺源皇菊，看晒秋全景', time: '10:10', transport: '步行 5 分钟' },
      { name: '晒秋观景台', desc: '核心机位，拍照打卡后原路返回', time: '11:00', transport: '步行 8 分钟' },
      { name: '索道下山 · 返程', desc: '山下农家菜午餐后返回县城', time: '12:00', transport: '索道 + 车程 30 分钟' }
    ]
  },
  hardcore: {
    id: 'hardcore',
    name: '特种兵',
    icon: '⚡',
    title: '一日刷 4 景点 · 高强度路线',
    total: '约 12 小时 · 车程 2h',
    desc: '早出晚归，东线串联篁岭、江湾、李坑，晚上再冲婺女洲夜景，适合体力充沛的年轻人。',
    steps: [
      { name: '篁岭晒秋', desc: '7:30 首批上山，避开人流', time: '07:30', transport: '自驾 35 分钟' },
      { name: '江湾古村', desc: '徽派三雕 + 萧江宗祠', time: '11:30', transport: '车程 20 分钟' },
      { name: '李坑古村', desc: '小桥流水，午餐农家菜', time: '14:00', transport: '车程 25 分钟' },
      { name: '婺女洲夜景', desc: '金阁水幕秀 + 非遗板凳龙', time: '19:00', transport: '车程 30 分钟' }
    ]
  },
  family: {
    id: 'family',
    name: '亲子家庭',
    icon: '👨‍👩‍👧',
    title: '亲子玩水看古村',
    total: '约 6 小时 · 强度低',
    desc: '上午峡谷溯溪玩水，下午古村慢逛，中途安排午休，孩子体力友好。',
    steps: [
      { name: '石门峡溯溪', desc: '溪水浅、安全性好，记得带换洗衣物', time: '09:30', transport: '自驾 20 分钟' },
      { name: '农家午餐 + 午休', desc: '粉蒸肉、糊豆腐，孩子也爱吃', time: '12:00', transport: '步行 5 分钟' },
      { name: '李坑古村', desc: '看小桥流水，坐竹筏体验', time: '14:30', transport: '车程 25 分钟' },
      { name: '返程', desc: '车上补觉，结束一天', time: '17:00', transport: '车程 30 分钟' }
    ]
  },
  photo: {
    id: 'photo',
    name: '摄影党',
    icon: '📷',
    title: '追光路线 · 晨雾 + 晒秋',
    total: '约 10 小时 · 两次黄金光',
    desc: '清晨拍月亮湾晨雾，午后转场篁岭拍晒秋落日，光线利用率拉满。',
    steps: [
      { name: '月亮湾晨雾', desc: '六点前到位，广角收全景', time: '06:00', transport: '自驾 15 分钟' },
      { name: '早餐 + 转场', desc: '县城早餐后前往篁岭', time: '08:30', transport: '车程 40 分钟' },
      { name: '篁岭天街扫街', desc: '马头墙、木雕门楼细节', time: '10:30', transport: '索道 10 分钟' },
      { name: '晒秋观景台日落', desc: '日落前一小时逆光最通透', time: '16:30', transport: '步行 10 分钟' }
    ]
  }
};

const crowds = [
  { id: 'easy', name: '低精力', icon: '🛋️' },
  { id: 'hardcore', name: '特种兵', icon: '⚡' },
  { id: 'family', name: '亲子', icon: '👨‍👩‍👧' },
  { id: 'photo', name: '摄影', icon: '📷' }
];

Page({
  data: {
    crowds,
    activeCrowd: 'easy',
    currentPlan: plans.easy,
    posts: posts.slice(0, 3)
  },

  onLoad(options) {
    const id = (options && options.crowd) || 'easy';
    if (plans[id]) {
      this.setData({ activeCrowd: id, currentPlan: plans[id] });
    }
  },

  onCrowdTap(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({ activeCrowd: id, currentPlan: plans[id] });
  },

  onSave() {
    wx.showToast({ title: '已收藏路线', icon: 'none' });
  },

  onStart() {
    wx.navigateTo({ url: '/pages/map/index' });
  },

  onPostTap(e) {
    wx.navigateTo({ url: `/pages/postDetail/index?id=${e.currentTarget.dataset.id}` });
  }
});
