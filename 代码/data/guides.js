// data/guides.js - 攻略列表 + 攻略详情（长图文，含景点超链接片段）
// block 类型：p = 段落（segments 支持景点超链接 sid）、img = 图片、tip = 贴士

const guides = [
  {
    id: 'g1',
    title: '低成本游婺源｜人均 300 玩转晒秋古村',
    cover: 'https://picsum.photos/id/1015/600/800',
    author: '背包客小林',
    avatar: 'https://picsum.photos/id/91/100/100',
    date: '2026-11-20',
    tags: ['省钱路线', '一日游'],
    summary: '两天一夜人均 300，含门票、住宿、交通，亲测可行。',
    views: '3.6万',
    likes: 892,
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '这次婺源行总共花了 300 出头，主要靠错峰和联票。第一站建议直接去 ' }, { text: '篁岭晒秋', sid: 'huangling' }, { text: '，索道往返 + 门票提前一天线上买会更便宜。' }] },
        { type: 'img', src: 'https://picsum.photos/id/1015/750/500' },
        { type: 'p', segments: [{ text: '第二天一早去 ' }, { text: '月亮湾', sid: 'moon' }, { text: ' 拍晨雾，免费景点，六点半到刚好。中午顺路去 ' }, { text: '李坑古村', sid: 'likeng' }, { text: ' 吃农家菜，糊豆腐和粉蒸肉必点。' }] },
        { type: 'tip', text: '避坑：景区门口的“一日游包车”报价虚高，县城汽车站有直达班车，单程 10 元左右。' },
        { type: 'p', segments: [{ text: '住宿选县城，一晚 120 左右，比景区民宿便宜一半，晚上还能去 ' }, { text: '婺女洲', sid: 'wunvzhou' }, { text: ' 看夜景。' }] },
        { type: 'img', src: 'https://picsum.photos/id/1039/750/500' }
      ]
    }
  },
  {
    id: 'g2',
    title: '省时打卡路线｜一天刷完 4 个必去景点',
    cover: 'https://picsum.photos/id/1036/600/760',
    author: '婺源小导游',
    avatar: 'https://picsum.photos/id/64/100/100',
    date: '2026-11-18',
    tags: ['省力路线', '一日游'],
    summary: '东线串联，车程控制在 40 分钟内，适合周末短途。',
    views: '2.8万',
    likes: 664,
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '东线是最省时的一条线：' }, { text: '篁岭', sid: 'huangling' }, { text: ' → ' }, { text: '江湾', sid: 'jiangwan' }, { text: ' → ' }, { text: '李坑', sid: 'likeng' }, { text: '，三个点车程都在半小时内。' }] },
        { type: 'img', src: 'https://picsum.photos/id/787/750/500' },
        { type: 'tip', text: '篁岭建议 8:00 前上山，避开人流；下午 3 点后光线更适合拍晒秋。' },
        { type: 'p', segments: [{ text: '如果时间还充裕，返程可以去 ' }, { text: '石门峡', sid: 'shimenxia' }, { text: ' 溯溪，夏天很凉快。' }] }
      ]
    }
  },
  {
    id: 'g3',
    title: '婺源摄影机位地图｜出片率最高的 6 个点',
    cover: 'https://picsum.photos/id/1018/600/820',
    author: '摄影师老陈',
    avatar: 'https://picsum.photos/id/1027/100/100',
    date: '2026-11-12',
    tags: ['摄影', '省钱路线'],
    summary: '晨雾、晒秋、马头墙，附具体时间与焦段建议。',
    views: '5.1万',
    likes: 1320,
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '拍晨雾首选 ' }, { text: '月亮湾', sid: 'moon' }, { text: '，5:50 到位，广角 24mm 收全景，长焦 70-200 压缩层次。' }] },
        { type: 'img', src: 'https://picsum.photos/id/1018/750/500' },
        { type: 'p', segments: [{ text: '晒秋机位在 ' }, { text: '篁岭', sid: 'huangling' }, { text: ' 晒秋观景台，日落前一小时逆光最通透。' }] },
        { type: 'tip', text: '带一块偏振镜，能压掉瓦片反光，白墙更干净。' }
      ]
    }
  },
  {
    id: 'g4',
    title: '亲子两日｜带娃玩水看古村的轻松方案',
    cover: 'https://picsum.photos/id/3/600/700',
    author: '旅行的意义',
    avatar: 'https://picsum.photos/id/177/100/100',
    date: '2026-11-06',
    tags: ['省力路线', '亲子'],
    summary: '行程不赶，避暑溯溪 + 溶洞探险，孩子玩得很开心。',
    views: '1.9万',
    likes: 431,
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '第一天去 ' }, { text: '卧龙谷', sid: 'wolonggu' }, { text: ' 溯溪，记得带换洗衣物和防滑鞋。' }] },
        { type: 'img', src: 'https://picsum.photos/id/3/750/500' },
        { type: 'p', segments: [{ text: '第二天上午 ' }, { text: '灵岩洞', sid: 'cave' }, { text: ' 看钟乳石，洞内 18℃ 很凉快，下午返程。' }] },
        { type: 'tip', text: '溶洞内地面湿滑，小朋友一定要牵手慢走。' }
      ]
    }
  }
];

// 攻略列表分类标签
const guideTabs = [
  { id: 'all', name: '全部' },
  { id: '一日游', name: '一日游' },
  { id: '省钱路线', name: '省钱路线' },
  { id: '省力路线', name: '省力路线' }
];

function getGuideById(id) {
  return guides.find((g) => g.id === id) || guides[0];
}

module.exports = { guides, guideTabs, getGuideById };
