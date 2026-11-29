// data/guides.js - 攻略数据（纯 mock）
// detail.blocks 支持三种类型：
//   p   : 段落，segments 内可带 sid 表示景点超链接（点击跳到对应景点详情）
//   img : 图片
//   tip : 小贴士（避坑/交通提示）
const guides = [
  {
    id: 'g1',
    title: '篁岭晒秋深度一日游｜机位 + 美食全攻略',
    cover: '/images/real/huangling.jpg',
    author: '婺源小导游',
    avatar: '/images/real/avatar2.jpg',
    tag: '一日游',
    views: '3.6万',
    likes: 1286,
    summary: '索道上山→天街→晒秋观景台→花溪水街→垒心桥，4 小时精华路线。',
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '第一次来婺源，强烈建议把一整天留给' }, { text: '篁岭晒秋', sid: 'huangling' }, { text: '。这里挂在山崖上，晒秋景观全国独一份，随手一拍都是大片。' }] },
        { type: 'img', src: '/images/real/huangling.jpg' },
        { type: 'p', segments: [{ text: '推荐路线：索道上山 → 天街 → 晒秋观景台 → 花溪水街 → 垒心桥 → 索道下山，全程约 4 小时。' }] },
        { type: 'tip', text: '避坑：晒秋观景台日落前一小时光线最好，但人最多，想占机位要提前 30 分钟。' },
        { type: 'p', segments: [{ text: '下山后可以顺路去' }, { text: '石门峡', sid: 'shimenxia' }, { text: '溯溪，夏天很清凉；喜欢古村的还能去' }, { text: '江湾', sid: 'jiangwan' }, { text: '看看徽派三雕。' }] }
      ]
    }
  },
  {
    id: 'g2',
    title: '低成本游婺源｜3 天 2 晚人均 500 搞定',
    cover: '/images/real/likeng.jpg',
    author: '背包客小林',
    avatar: '/images/real/avatar3.jpg',
    tag: '省钱路线',
    views: '2.1万',
    likes: 943,
    summary: '免费景点为主，住宿选县城，公交 + 拼车出行，省钱又不将就。',
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '婺源门票不便宜，但其实很多美景免费。先安排' }, { text: '月亮湾', sid: 'moon' }, { text: '，清晨晨雾免费又出片。' }] },
        { type: 'img', src: '/images/real/moonbay.jpg' },
        { type: 'tip', text: '省钱：住宿选县城婺源北站附近，人均 80/晚，公交直达各景区。' },
        { type: 'p', segments: [{ text: '第二天去' }, { text: '庆源古村', sid: 'qingyuan' }, { text: '，门票只要 30，春日油菜花海环绕，游客还少。' }] },
        { type: 'p', segments: [{ text: '第三天逛' }, { text: '彩虹桥', sid: 'rainbow' }, { text: '，宋代廊桥古朴典雅，门票 45，清晨光线最柔和。' }] }
      ]
    }
  },
  {
    id: 'g3',
    title: '省时打卡路线｜一天刷完婺源 5 大精华',
    cover: '/images/real/cave.jpg',
    author: '旅行的意义',
    avatar: '/images/real/avatar2.jpg',
    tag: '省力路线',
    views: '1.8万',
    likes: 756,
    summary: '包车一日游，篁岭 + 李坑 + 汪口 + 江湾 + 月亮湾，节奏紧凑不赶。',
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '时间紧又想多看几个点，建议包车一日游，人均 150 左右，司机兼导游。' }] },
        { type: 'img', src: '/images/real/cave.jpg' },
        { type: 'p', segments: [{ text: '上午先冲' }, { text: '篁岭晒秋', sid: 'huangling' }, { text: '（3 小时），中午下山吃农家菜，下午依次打卡' }, { text: '李坑古村', sid: 'likeng' }, { text: '、' }, { text: '江湾', sid: 'jiangwan' }, { text: '。' }] },
        { type: 'tip', text: '省力：篁岭一定坐索道上下，爬山会耗掉半天体力。' },
        { type: 'p', segments: [{ text: '傍晚赶到' }, { text: '月亮湾', sid: 'moon' }, { text: '看日落，一天行程完美收官。' }] }
      ]
    }
  },
  {
    id: 'g4',
    title: '婺源亲子两日游｜带娃也能轻松玩',
    cover: '/images/real/waterfall.jpg',
    author: '画画的团子',
    avatar: '/images/real/avatar5.jpg',
    tag: '一日游',
    views: '1.2万',
    likes: 512,
    summary: '避暑山水 + 非遗体验，节奏慢、少走路，适合带小朋友的家庭。',
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '带娃出行最重要的是节奏慢。第一天安排' }, { text: '卧龙谷', sid: 'wolonggu' }, { text: '，溪水浅、瀑布多，孩子玩水最开心。' }] },
        { type: 'img', src: '/images/real/waterfall.jpg' },
        { type: 'tip', text: '提示：卧龙谷记得带换洗衣物和防滑鞋，溪边石头较滑。' },
        { type: 'p', segments: [{ text: '第二天去' }, { text: '婺女洲', sid: 'wunvzhou' }, { text: '看非遗演出、逛徽艺小镇，晚上还有水幕秀，孩子看得目不转睛。' }] }
      ]
    }
  }
];

// 攻略列表页分类标签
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
