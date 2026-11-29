// data/orders.js - 订单数据（mock，含订单码）
const orders = [
  {
    id: 'o1',
    type: '酒店',
    title: '婺源徽派山居度假酒店 · 徽派庭院大床房',
    cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Wuyuan_Jiangwan_20120331-01.jpg/960px-Wuyuan_Jiangwan_20120331-01.jpg',
    date: '2026-11-28 至 2026-11-29',
    amount: 468,
    status: '待入住',
    statusColor: 'green',
    code: 'WY20261128001',
    payMethod: '微信支付'
  },
  {
    id: 'o2',
    type: '门票',
    title: '篁岭晒秋 · 双人套票',
    cover: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg',
    date: '2026-11-30',
    amount: 258,
    status: '待使用',
    statusColor: 'orange',
    code: 'WY20261128002',
    payMethod: '支付宝'
  },
  {
    id: 'o3',
    type: '机票',
    title: '南昌 → 上饶 RY8921',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=airplane%20wing%20above%20a%20sea%20of%20clouds%20at%20sunrise%2C%20travel%20photography%2C%20photorealistic&image_size=landscape_4_3',
    date: '2026-12-02 07:20',
    amount: 320,
    status: '已完成',
    statusColor: 'gray',
    code: 'WY20261128003',
    payMethod: '银行卡'
  }
];

module.exports = { orders };
