// data/posts.js - 互动圈帖子（模拟游客分享婺源旅行动态）
module.exports = [
  {
    id: 'p1',
    author: '徽州阿月',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20friendly%20young%20Chinese%20woman%20traveler%20smiling%2C%20natural%20light%2C%20photorealistic%20headshot&image_size=square',
    location: '江西婺源 · 篁岭',
    time: '2小时前',
    images: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg'],
    content: '秋日的篁岭真的太治愈了！家家户户的晒匾铺满红辣椒、黄玉米，徽派马头墙衬着五彩晒秋，随手一拍都是大片～',
    likes: 328,
    comments: 42,
    category: '推荐'
  },
  {
    id: 'p2',
    author: '背包客小林',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20Chinese%20male%20backpacker%20wearing%20a%20backpack%2C%20outdoor%2C%20photorealistic%20headshot&image_size=square',
    location: '江西婺源 · 月亮湾',
    time: '5小时前',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20Moon%20Bay%2C%20crescent%20shaped%20green%20island%20surrounded%20by%20emerald%20river%2C%20morning%20mist%2C%20Huizhou%20village%20in%20background%2C%20photorealistic%20landscape%20travel%20photography&image_size=landscape_4_3', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3'],
    content: '月亮湾晨雾绝了！六点赶到河边，小舟划过水面，雾气缭绕像仙境，摄影爱好者一定要来。',
    likes: 512,
    comments: 76,
    category: '摄影圈'
  },
  {
    id: 'p3',
    author: '旅行的意义',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20woman%20traveler%20in%20autumn%20sunlight%2C%20photorealistic%20headshot&image_size=square',
    location: '江西婺源 · 婺女洲',
    time: '昨天',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wunvzhou%20resort%20in%20Wuyuan%20at%20night%2C%20Huizhou%20style%20white%20wall%20buildings%2C%20golden%20lights%20reflected%20on%20water%2C%20light%20show%2C%20photorealistic&image_size=landscape_4_3'],
    content: '婺女洲的夜景真的惊艳，徽派建筑灯火通明，还有非遗演出，带爸妈来玩他们超开心！',
    likes: 204,
    comments: 31,
    category: '推荐'
  },
  {
    id: 'p4',
    author: '洞穴探险者',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20female%20artist%20holding%20a%20sketchbook%2C%20photorealistic%20headshot&image_size=square',
    location: '江西婺源 · 灵岩洞',
    time: '昨天',
    images: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg'],
    content: '灵岩洞里面太凉快了，夏天避暑胜地！钟乳石形态各异，坐船穿越地下河很刺激。',
    likes: 156,
    comments: 18,
    category: '游戏圈'
  },
  {
    id: 'p5',
    author: '画画的团子',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20male%20photographer%20in%20his%20forties%20holding%20a%20camera%2C%20outdoor%20natural%20light%2C%20photorealistic%20headshot&image_size=square',
    location: '江西婺源 · 李坑',
    time: '2天前',
    images: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg'],
    content: '在李坑写生一下午，小桥流水人家的意境太美，画了一幅徽派水乡速写，分享给大家～',
    likes: 445,
    comments: 63,
    category: '绘画圈'
  },
  {
    id: 'p6',
    author: '婺源小导游',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20friendly%20young%20Chinese%20woman%20traveler%20smiling%2C%20natural%20light%2C%20photorealistic%20headshot&image_size=square',
    location: '江西婺源 · 篁岭',
    time: '2天前',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3'],
    content: '篁岭最佳游览路线：索道上山 → 天街 → 晒秋观景台 → 花溪水街 → 垒心桥，全程约 4 小时，别错过！',
    likes: 689,
    comments: 95,
    category: '推荐'
  },
  {
    id: 'p7',
    author: '搞笑日常',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20Chinese%20male%20backpacker%20wearing%20a%20backpack%2C%20outdoor%2C%20photorealistic%20headshot&image_size=square',
    location: '江西婺源 · 江湾',
    time: '3天前',
    images: [],
    content: '在江湾迷路了，问大爷“晓起怎么走”，大爷热情地指了三条路，结果每条都走到了油菜花田…这就是婺源吧😂',
    likes: 233,
    comments: 50,
    category: '搞笑圈'
  },
  {
    id: 'p8',
    author: '视频旅拍',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20woman%20traveler%20in%20autumn%20sunlight%2C%20photorealistic%20headshot&image_size=square',
    location: '江西婺源 · 卧龙谷',
    time: '3天前',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20Moon%20Bay%2C%20crescent%20shaped%20green%20island%20surrounded%20by%20emerald%20river%2C%20morning%20mist%2C%20Huizhou%20village%20in%20background%2C%20photorealistic%20landscape%20travel%20photography&image_size=landscape_4_3'],
    content: '卧龙谷瀑布群，水超级清，拍了一段慢动作视频，等下剪出来分享！',
    likes: 178,
    comments: 22,
    category: '视频'
  },
  {
    id: 'p9',
    author: '想交友的阿狸',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20female%20artist%20holding%20a%20sketchbook%2C%20photorealistic%20headshot&image_size=square',
    location: '江西婺源',
    time: '4天前',
    images: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg'],
    content: '下周去婺源，有没有同行的小伙伴？想找个会拍照的搭子一起逛古村～',
    likes: 67,
    comments: 41,
    category: '交友圈'
  },
  {
    id: 'p10',
    author: '摄影师老陈',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20male%20photographer%20in%20his%20forties%20holding%20a%20camera%2C%20outdoor%20natural%20light%2C%20photorealistic%20headshot&image_size=square',
    location: '江西婺源 · 篁岭',
    time: '5天前',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wunvzhou%20resort%20in%20Wuyuan%20at%20night%2C%20Huizhou%20style%20white%20wall%20buildings%2C%20golden%20lights%20reflected%20on%20water%2C%20light%20show%2C%20photorealistic&image_size=landscape_4_3', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg'],
    content: '篁岭晒秋最佳机位：晒秋观景台日落前一小时，光线打在红辣椒上颜色最饱和，记好时间！',
    likes: 892,
    comments: 120,
    category: '摄影圈'
  }
];
