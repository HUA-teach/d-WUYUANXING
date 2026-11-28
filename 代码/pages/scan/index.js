// pages/scan/index.js - 识别详情页（纯前端模拟）
const { scanHistory, scanFavorites } = require('../../data/scanRecords');

// 全屏背景轮播图（婺源徽派民居，占位图可替换）
const bgImages = [
  { id: 'bg1', image: 'https://picsum.photos/id/1015/750/1334' },
  { id: 'bg2', image: 'https://picsum.photos/id/1018/750/1334' },
  { id: 'bg3', image: 'https://picsum.photos/id/1036/750/1334' },
  { id: 'bg4', image: 'https://picsum.photos/id/1039/750/1334' }
];

Page({
  data: {
    statusBarHeight: 20,
    bgImages,
    currentBg: 0,
    scanHistory,
    scanFavorites
  },

  onLoad() {
    const info = wx.getSystemInfoSync();
    this.setData({ statusBarHeight: info.statusBarHeight || 20 });
  },

  onBgChange(e) {
    this.setData({ currentBg: e.detail.current });
  },

  onBack() {
    wx.switchTab({ url: '/pages/index/index' });
  },

  // 蓝色：拍照识别（调用相机，模拟）
  onCamera() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['camera'],
      success: () => {
        wx.showToast({ title: '识别成功（模拟）', icon: 'success' });
      },
      fail: () => {
        wx.showToast({ title: '已取消拍照', icon: 'none' });
      }
    });
  },

  // 绿色：从相册选择（模拟）
  onAlbum() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album'],
      success: () => {
        wx.showToast({ title: '识别成功（模拟）', icon: 'success' });
      },
      fail: () => {
        wx.showToast({ title: '已取消选择', icon: 'none' });
      }
    });
  },

  // 点击识别缩略图 → 景点详情
  onThumbTap() {
    wx.navigateTo({ url: '/pages/scenicDetail/index?id=huangling' });
  },

  onViewAll(e) {
    const type = e.currentTarget.dataset.type;
    wx.showToast({ title: type === 'history' ? '查看全部识别记录' : '查看全部收藏', icon: 'none' });
  }
});
