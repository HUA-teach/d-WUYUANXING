// data/hotels.js - 酒店预订数据（纯 mock，参考美团订房）
const hotel = {
  id: 'h1',
  name: '婺源篁岭山居度假酒店',
  cover: '/images/real/sixi.jpg',
  gallery: [
    '/images/real/sixi.jpg',
    '/images/real/hotelroom.jpg',
    '/images/real/moonbay.jpg'
  ],
  rating: 4.8,
  stars: 4,
  address: '江西省上饶市婺源县江湾镇篁岭景区旁',
  phone: '0793-7256888',
  tags: ['近景区', '含双早', '免费停车', '亲子友好'],
  // 房型列表
  rooms: [
    {
      id: 'r1',
      name: '徽派大床房',
      cover: '/images/real/hotelroom.jpg',
      price: 388,
      originalPrice: 468,
      bed: '1.8m 大床',
      area: '32㎡',
      maxGuests: 2,
      facilities: ['免费 WiFi', '含双早', '空调', '独立卫浴'],
      left: 5
    },
    {
      id: 'r2',
      name: '徽派双床房',
      cover: '/images/real/hotelroom.jpg',
      price: 428,
      originalPrice: 518,
      bed: '1.2m 双床',
      area: '36㎡',
      maxGuests: 2,
      facilities: ['免费 WiFi', '含双早', '空调', '观景阳台'],
      left: 3
    },
    {
      id: 'r3',
      name: '亲子家庭套房',
      cover: '/images/real/hotelroom.jpg',
      price: 688,
      originalPrice: 828,
      bed: '1.8m + 1.2m',
      area: '55㎡',
      maxGuests: 4,
      facilities: ['免费 WiFi', '含四早', '客厅', '儿童用品'],
      left: 2
    }
  ]
};

module.exports = { hotel };
