// data/hotels.js - 酒店预订数据（纯 mock，参考美团订房）
const hotel = {
  id: 'h1',
  name: '婺源篁岭山居度假酒店',
  cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huizhou%20style%20boutique%20hotel%20exterior%2C%20white%20walls%20and%20black%20tiles%2C%20wooden%20courtyard%2C%20photorealistic%20hotel%20photography&image_size=landscape_4_3',
  gallery: [
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huizhou%20style%20boutique%20hotel%20exterior%2C%20white%20walls%20and%20black%20tiles%2C%20wooden%20courtyard%2C%20photorealistic%20hotel%20photography&image_size=landscape_4_3',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20boutique%20hotel%20room%20with%20wooden%20furniture%20and%20Huizhou%20style%20lattice%20window%2C%20warm%20lighting%2C%20photorealistic&image_size=landscape_4_3',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hotel%20courtyard%20with%20bamboo%2C%20stone%20path%20and%20white%20wall%20Huizhou%20architecture%2C%20photorealistic&image_size=landscape_4_3'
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
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=deluxe%20hotel%20room%20with%20two%20beds%20and%20wooden%20decor%2C%20photorealistic%20interior%20photography&image_size=landscape_4_3',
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
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hotel%20double%20room%20with%20large%20bed%20and%20Huizhou%20style%20window%2C%20photorealistic%20interior&image_size=landscape_4_3',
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
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=family%20suite%20hotel%20room%20with%20living%20area%2C%20warm%20wood%20tones%2C%20photorealistic%20interior&image_size=landscape_4_3',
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
