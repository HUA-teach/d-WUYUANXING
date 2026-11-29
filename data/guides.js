// data/guides.js - 攻略数据（纯 mock）
// detail.blocks 支持三种类型：
//   p   : 段落，segments 内可带 sid 表示景点超链接（点击跳到对应景点详情）
//   img : 图片
//   tip : 小贴士（避坑/交通提示）
const guides = [
  {
    id: 'g1',
    title: '篁岭晒秋深度一日游｜机位 + 美食全攻略',
    cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg',
    author: '婺源小导游',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20friendly%20young%20Chinese%20woman%20traveler%20smiling%2C%20natural%20light%2C%20photorealistic%20headshot&image_size=square',
    tag: '一日游',
    views: '3.6万',
    likes: 1286,
    summary: '索道上山→天街→晒秋观景台→花溪水街→垒心桥，4 小时精华路线。',
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '第一次来婺源，强烈建议把一整天留给' }, { text: '篁岭晒秋', sid: 'huangling' }, { text: '。这里挂在山崖上，晒秋景观全国独一份，随手一拍都是大片。' }] },
        { type: 'img', src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg' },
        { type: 'p', segments: [{ text: '推荐路线：索道上山 → 天街 → 晒秋观景台 → 花溪水街 → 垒心桥 → 索道下山，全程约 4 小时。' }] },
        { type: 'tip', text: '避坑：晒秋观景台日落前一小时光线最好，但人最多，想占机位要提前 30 分钟。' },
        { type: 'p', segments: [{ text: '下山后可以顺路去' }, { text: '石门峡', sid: 'shimenxia' }, { text: '溯溪，夏天很清凉；喜欢古村的还能去' }, { text: '江湾', sid: 'jiangwan' }, { text: '看看徽派三雕。' }] }
      ]
    }
  },
  {
    id: 'g2',
    title: '低成本游婺源｜3 天 2 晚人均 500 搞定',
    cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg',
    author: '背包客小林',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20Chinese%20male%20backpacker%20wearing%20a%20backpack%2C%20outdoor%2C%20photorealistic%20headshot&image_size=square',
    tag: '省钱路线',
    views: '2.1万',
    likes: 943,
    summary: '免费景点为主，住宿选县城，公交 + 拼车出行，省钱又不将就。',
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '婺源门票不便宜，但其实很多美景免费。先安排' }, { text: '月亮湾', sid: 'moon' }, { text: '，清晨晨雾免费又出片。' }] },
        { type: 'img', src: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20Moon%20Bay%2C%20crescent%20shaped%20green%20island%20surrounded%20by%20emerald%20river%2C%20morning%20mist%2C%20Huizhou%20village%20in%20background%2C%20photorealistic%20landscape%20travel%20photography&image_size=landscape_4_3' },
        { type: 'tip', text: '省钱：住宿选县城婺源北站附近，人均 80/晚，公交直达各景区。' },
        { type: 'p', segments: [{ text: '第二天去' }, { text: '庆源古村', sid: 'qingyuan' }, { text: '，门票只要 30，春日油菜花海环绕，游客还少。' }] },
        { type: 'p', segments: [{ text: '第三天逛' }, { text: '彩虹桥', sid: 'rainbow' }, { text: '，宋代廊桥古朴典雅，门票 45，清晨光线最柔和。' }] }
      ]
    }
  },
  {
    id: 'g3',
    title: '省时打卡路线｜一天刷完婺源 5 大精华',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3',
    author: '旅行的意义',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20woman%20traveler%20in%20autumn%20sunlight%2C%20photorealistic%20headshot&image_size=square',
    tag: '省力路线',
    views: '1.8万',
    likes: 756,
    summary: '包车一日游，篁岭 + 李坑 + 汪口 + 江湾 + 月亮湾，节奏紧凑不赶。',
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '时间紧又想多看几个点，建议包车一日游，人均 150 左右，司机兼导游。' }] },
        { type: 'img', src: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3' },
        { type: 'p', segments: [{ text: '上午先冲' }, { text: '篁岭晒秋', sid: 'huangling' }, { text: '（3 小时），中午下山吃农家菜，下午依次打卡' }, { text: '李坑古村', sid: 'likeng' }, { text: '、' }, { text: '江湾', sid: 'jiangwan' }, { text: '。' }] },
        { type: 'tip', text: '省力：篁岭一定坐索道上下，爬山会耗掉半天体力。' },
        { type: 'p', segments: [{ text: '傍晚赶到' }, { text: '月亮湾', sid: 'moon' }, { text: '看日落，一天行程完美收官。' }] }
      ]
    }
  },
  {
    id: 'g4',
    title: '婺源亲子两日游｜带娃也能轻松玩',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wolong%20Valley%20in%20Wuyuan%2C%20waterfall%20in%20lush%20green%20forest%2C%20clear%20rocky%20stream%20with%20mist%2C%20photorealistic%20nature%20photography&image_size=landscape_4_3',
    author: '画画的团子',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20female%20artist%20holding%20a%20sketchbook%2C%20photorealistic%20headshot&image_size=square',
    tag: '一日游',
    views: '1.2万',
    likes: 512,
    summary: '避暑山水 + 非遗体验，节奏慢、少走路，适合带小朋友的家庭。',
    detail: {
      blocks: [
        { type: 'p', segments: [{ text: '带娃出行最重要的是节奏慢。第一天安排' }, { text: '卧龙谷', sid: 'wolonggu' }, { text: '，溪水浅、瀑布多，孩子玩水最开心。' }] },
        { type: 'img', src: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wolong%20Valley%20in%20Wuyuan%2C%20waterfall%20in%20lush%20green%20forest%2C%20clear%20rocky%20stream%20with%20mist%2C%20photorealistic%20nature%20photography&image_size=landscape_4_3' },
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
