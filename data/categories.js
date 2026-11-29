// data/categories.js - 首页功能九宫格 & 分类标签（图标取自 PSD 裁切资源）
const categories = [
  { id: 'flight', name: '机票', icon: '/images/icon_flight.png' },
  { id: 'car', name: '租车', icon: '/images/icon_car.png' },
  { id: 'dest', name: '目的地', icon: '/images/icon_dest.png' },
  { id: 'hotel', name: '酒店', icon: '/images/icon_hotel.png' },
  { id: 'scenic', name: '景点', icon: '/images/icon_scenic.png' },
  { id: 'ticket', name: '门票', icon: '/images/icon_ticket.png' },
  { id: 'guide', name: '攻略', icon: '/images/icon_guide.png' },
  { id: 'mall', name: '商城', icon: '/images/icon_mall.png' }
];

// 首页热门推荐分类标签
const recommendTabs = [
  { id: 'all', name: '周边游' },
  { id: 'scenic', name: '景区游' },
  { id: 'ticket', name: '特惠门票' },
  { id: 'day', name: '一日游' }
];

// 热门景点页顶部标签
const hotTabs = [
  { id: 'all', name: '全部' },
  { id: 'huangling', name: '篁岭晒秋' },
  { id: 'moon', name: '月亮湾' },
  { id: 'cave', name: '灵岩洞' },
  { id: 'wunvzhou', name: '婺女洲' }
];

// 互动圈分类标签
const circleTabs = [
  { id: '推荐', name: '推荐' },
  { id: '摄影圈', name: '摄影圈' },
  { id: '游戏圈', name: '游戏圈' },
  { id: '交友圈', name: '交友圈' },
  { id: '搞笑圈', name: '搞笑圈' },
  { id: '绘画圈', name: '绘画圈' },
  { id: '视频', name: '视频' }
];

module.exports = { categories, recommendTabs, hotTabs, circleTabs };
