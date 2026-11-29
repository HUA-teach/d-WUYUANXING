// data/postComments.js - 帖子评论（mock，用于互动圈评论气泡轮播与帖子详情）
module.exports = {
  p1: [
    { id: 'c1', user: 'Lisa', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20woman%20traveler%20in%20autumn%20sunlight%2C%20photorealistic%20headshot&image_size=square', text: '晒秋这张太绝了，求机位！' },
    { id: 'c2', user: 'Tony', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20Chinese%20male%20backpacker%20wearing%20a%20backpack%2C%20outdoor%2C%20photorealistic%20headshot&image_size=square', text: '我上周也去了，红辣椒满墙' },
    { id: 'c3', user: '小鹿', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20female%20artist%20holding%20a%20sketchbook%2C%20photorealistic%20headshot&image_size=square', text: '请问门票多少钱呀' }
  ],
  p2: [
    { id: 'c4', user: '阿月', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20friendly%20young%20Chinese%20woman%20traveler%20smiling%2C%20natural%20light%2C%20photorealistic%20headshot&image_size=square', text: '晨雾也太仙了吧' },
    { id: 'c5', user: '老陈', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20male%20photographer%20in%20his%20forties%20holding%20a%20camera%2C%20outdoor%20natural%20light%2C%20photorealistic%20headshot&image_size=square', text: '六点前到才能拍到，别睡懒觉' }
  ],
  p3: [
    { id: 'c6', user: '小导游', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20male%20photographer%20in%20his%20forties%20holding%20a%20camera%2C%20outdoor%20natural%20light%2C%20photorealistic%20headshot&image_size=square', text: '夜场演出几点开始？' },
    { id: 'c7', user: '团子', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20Chinese%20female%20artist%20holding%20a%20sketchbook%2C%20photorealistic%20headshot&image_size=square', text: '金阁水幕秀一定要看' }
  ],
  default: [
    { id: 'cd1', user: '游客A', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20friendly%20young%20Chinese%20woman%20traveler%20smiling%2C%20natural%20light%2C%20photorealistic%20headshot&image_size=square', text: '好想去婺源！' },
    { id: 'cd2', user: '游客B', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20Chinese%20male%20backpacker%20wearing%20a%20backpack%2C%20outdoor%2C%20photorealistic%20headshot&image_size=square', text: '收藏了，下次照着走' }
  ]
};
