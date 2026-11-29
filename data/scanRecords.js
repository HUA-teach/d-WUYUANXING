// data/scanRecords.js - 识别页「最近识别」与「识别收藏」（mock）

const scanHistory = [
  { id: 'h1', name: '篁岭晒秋', cover: '/images/scenic_huangling.jpg' },
  { id: 'h2', name: '月亮湾', cover: '/images/scenic_moon.jpg' },
  { id: 'h3', name: '婺女洲夜景', cover: '/images/scenic_wunvzhou.jpg' },
  { id: 'h4', name: '李坑古村', cover: '/images/scenic_likeng.jpg' },
  { id: 'h5', name: '灵岩洞', cover: '/images/scenic_cave.jpg' },
  { id: 'h6', name: '彩虹桥', cover: '/images/scenic_huangling.jpg' }
];

const scanFavorites = [
  { id: 'f1', name: '徽派马头墙', cover: '/images/scenic_huangling.jpg' },
  { id: 'f2', name: '晒匾红辣椒', cover: '/images/scenic_cave.jpg' },
  { id: 'f3', name: '砖雕门楼', cover: '/images/scenic_jiangwan.jpg' },
  { id: 'f4', name: '古村晨雾', cover: '/images/scenic_moon.jpg' },
  { id: 'f5', name: '油纸伞', cover: '/images/scenic_wunvzhou.jpg' },
  { id: 'f6', name: '婺源油菜花', cover: '/images/scenic_likeng.jpg' }
];

module.exports = { scanHistory, scanFavorites };
