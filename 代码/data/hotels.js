// data/hotels.js - 酒店预订页数据（mock）

const hotel = {
  id: 'h1',
  name: '婺源徽派山居度假酒店',
  cover: 'https://picsum.photos/id/787/750/500',
  images: [
    'https://picsum.photos/id/787/750/500',
    'https://picsum.photos/id/1082/750/500',
    'https://picsum.photos/id/3/750/500'
  ],
  rating: 4.7,
  reviewCount: 1286,
  address: '江西省上饶市婺源县文公北路 88 号',
  tags: ['徽派庭院', '含双早', '免费停车', '近婺女洲'],
  desc: '坐落于婺源县城核心区，白墙黛瓦徽派庭院建筑，推窗即见山水。步行 10 分钟可达婺女洲，出行便利。',
  rooms: [
    {
      id: 'r1',
      name: '徽派庭院大床房',
      cover: 'https://picsum.photos/id/787/300/200',
      price: 468,
      bed: '1.8m 大床',
      guests: '可住 2 人',
      facilities: ['独立卫浴', '免费 WiFi', '含双早', '空调'],
      left: 5
    },
    {
      id: 'r2',
      name: '山景双床房',
      cover: 'https://picsum.photos/id/1082/300/200',
      price: 528,
      bed: '2 张 1.2m 床',
      guests: '可住 2 人',
      facilities: ['独立卫浴', '免费 WiFi', '含双早', '阳台'],
      left: 3
    },
    {
      id: 'r3',
      name: '亲子家庭套房',
      cover: 'https://picsum.photos/id/3/300/200',
      price: 698,
      bed: '大床 + 单人床',
      guests: '可住 3 人',
      facilities: ['独立卫浴', '免费 WiFi', '含三早', '儿童用品'],
      left: 2
    }
  ]
};

module.exports = { hotel };
