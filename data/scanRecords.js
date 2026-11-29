// data/scanRecords.js - 识别页「最近识别」与「识别收藏」（mock）

const scanHistory = [
  { id: 'h1', name: '篁岭晒秋', cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg' },
  { id: 'h2', name: '月亮湾', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20Moon%20Bay%2C%20crescent%20shaped%20green%20island%20surrounded%20by%20emerald%20river%2C%20morning%20mist%2C%20Huizhou%20village%20in%20background%2C%20photorealistic%20landscape%20travel%20photography&image_size=landscape_4_3' },
  { id: 'h3', name: '婺女洲夜景', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wunvzhou%20resort%20in%20Wuyuan%20at%20night%2C%20Huizhou%20style%20white%20wall%20buildings%2C%20golden%20lights%20reflected%20on%20water%2C%20light%20show%2C%20photorealistic&image_size=landscape_4_3' },
  { id: 'h4', name: '李坑古村', cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg' },
  { id: 'h5', name: '灵岩洞', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3' },
  { id: 'h6', name: '彩虹桥', cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg' }
];

const scanFavorites = [
  { id: 'f1', name: '徽派马头墙', cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg' },
  { id: 'f2', name: '晒匾红辣椒', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lingyan%20Cave%20in%20Wuyuan%20Jiangxi%2C%20karst%20cave%20interior%20with%20stalactites%20and%20colorful%20lighting%2C%20wooden%20walkway%2C%20photorealistic&image_size=landscape_4_3' },
  { id: 'f3', name: '砖雕门楼', cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Wuyuan_Jiangwan_20120331-01.jpg/960px-Wuyuan_Jiangwan_20120331-01.jpg' },
  { id: 'f4', name: '古村晨雾', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuyuan%20Moon%20Bay%2C%20crescent%20shaped%20green%20island%20surrounded%20by%20emerald%20river%2C%20morning%20mist%2C%20Huizhou%20village%20in%20background%2C%20photorealistic%20landscape%20travel%20photography&image_size=landscape_4_3' },
  { id: 'f5', name: '油纸伞', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wunvzhou%20resort%20in%20Wuyuan%20at%20night%2C%20Huizhou%20style%20white%20wall%20buildings%2C%20golden%20lights%20reflected%20on%20water%2C%20light%20show%2C%20photorealistic&image_size=landscape_4_3' },
  { id: 'f6', name: '婺源油菜花', cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg' }
];

module.exports = { scanHistory, scanFavorites };
