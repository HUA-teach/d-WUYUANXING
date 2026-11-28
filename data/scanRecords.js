// data/scanRecords.js - 识别页「最近识别」与「识别收藏」（mock）

const scanHistory = [
  { id: 'h1', name: '篁岭晒秋', cover: 'https://picsum.photos/id/1015/300/300' },
  { id: 'h2', name: '月亮湾', cover: 'https://picsum.photos/id/1018/300/300' },
  { id: 'h3', name: '婺女洲夜景', cover: 'https://picsum.photos/id/1039/300/300' },
  { id: 'h4', name: '李坑古村', cover: 'https://picsum.photos/id/1044/300/300' },
  { id: 'h5', name: '灵岩洞', cover: 'https://picsum.photos/id/1036/300/300' },
  { id: 'h6', name: '彩虹桥', cover: 'https://picsum.photos/id/1015/300/300' }
];

const scanFavorites = [
  { id: 'f1', name: '徽派马头墙', cover: 'https://picsum.photos/id/1015/300/300' },
  { id: 'f2', name: '晒匾红辣椒', cover: 'https://picsum.photos/id/1036/300/300' },
  { id: 'f3', name: '砖雕门楼', cover: 'https://picsum.photos/id/787/300/300' },
  { id: 'f4', name: '古村晨雾', cover: 'https://picsum.photos/id/1018/300/300' },
  { id: 'f5', name: '油纸伞', cover: 'https://picsum.photos/id/1039/300/300' },
  { id: 'f6', name: '婺源油菜花', cover: 'https://picsum.photos/id/1044/300/300' }
];

module.exports = { scanHistory, scanFavorites };
