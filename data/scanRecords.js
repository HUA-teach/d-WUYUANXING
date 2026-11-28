// data/scanRecords.js - 识别页「最近识别」与「识别收藏」（mock）

const scanHistory = [
  { id: 'h1', name: '篁岭晒秋', cover: '/images/rec_thumb1.jpg' },
  { id: 'h2', name: '月亮湾', cover: '/images/rec_thumb2.jpg' },
  { id: 'h3', name: '婺女洲夜景', cover: '/images/rec_thumb3.jpg' },
  { id: 'h4', name: '李坑古村', cover: '/images/rec_thumb4.jpg' },
  { id: 'h5', name: '灵岩洞', cover: '/images/rec_dish1.jpg' },
  { id: 'h6', name: '彩虹桥', cover: '/images/rec_dish2.jpg' }
];

const scanFavorites = [
  { id: 'f1', name: '徽派马头墙', cover: '/images/rec_dish3.jpg' },
  { id: 'f2', name: '晒匾红辣椒', cover: '/images/rec_thumb1.jpg' },
  { id: 'f3', name: '砖雕门楼', cover: '/images/rec_thumb2.jpg' },
  { id: 'f4', name: '古村晨雾', cover: '/images/rec_thumb3.jpg' },
  { id: 'f5', name: '油纸伞', cover: '/images/rec_thumb4.jpg' },
  { id: 'f6', name: '婺源油菜花', cover: '/images/rec_dish1.jpg' }
];

module.exports = { scanHistory, scanFavorites };
