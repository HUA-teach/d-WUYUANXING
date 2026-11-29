// pages/aiService/index.js - AI 客服（纯前端模拟对话）
// 通过关键词规则生成回复，不请求任何接口

let seq = 0;
const nextId = () => `m${++seq}`;

// 关键词 → 回复规则（按顺序匹配，命中即返回）
const RULES = [
  {
    keys: ['退', '退款', '取消订单'],
    reply: '门票 / 酒店订单支持在线申请退款：进入「我的 → 我的订单」找到对应订单，点击「申请退款」，未核销的订单会在 1-3 个工作日内原路退回。需要我帮你定位订单吗？'
  },
  {
    keys: ['订单码', '核销', '二维码', '订单号'],
    reply: '订单码在「我的 → 我的订单 → 订单详情」里，页面会展示二维码和订单号，到店出示给商家扫码核销即可；也可以直接报订单号让商家查询。'
  },
  {
    keys: ['改期', '改入住', '入住日期', '换房'],
    reply: '入住日期如需修改，请在入住前一天 18:00 前联系酒店前台（订单详情页可一键呼叫客服）。节假日房源紧张时可能无法改期，建议尽早操作。'
  },
  {
    keys: ['发票', '开票'],
    reply: '支持开具电子发票：订单详情页点击「申请发票」，填写抬头与税号，发票会在 24 小时内发送至你的手机号。'
  },
  {
    keys: ['门票', '价格', '多少钱'],
    reply: '婺源各景区门票：篁岭晒秋 145 元、灵岩洞 80 元、婺女洲 120 元、李坑 60 元、江湾 60 元，月亮湾与庆源免费开放。首页「门票」入口可查看限时特惠。'
  },
  {
    keys: ['导航', '怎么去', '路线', '位置'],
    reply: '在「目的地」页面可以查看所有景区点位地图，点击景点后按「开始导航」即可获取路线、距离与语音导航指引。'
  },
  {
    keys: ['停车', '车位'],
    reply: '篁岭景区设有游客中心停车场，小车 20 元/天；婺女洲、李坑均有配套停车场，节假日建议早到。'
  },
  {
    keys: ['天气', '下雨'],
    reply: '婺源山区天气多变，建议出发前查看实时天气。雨后晨雾大概率出现，拍月亮湾反而更出片；记得备一件薄外套和防滑鞋。'
  },
  {
    keys: ['你好', '在吗', 'hi', 'hello'],
    reply: '你好呀～我是婺源行 AI 客服，可以帮你查订单、退改、门票价格、路线导航等问题，直接告诉我就好。'
  }
];

const FALLBACK =
  '这个问题我还在学习中～你可以试试问我：订单退款、订单码在哪看、怎么改入住日期、门票价格、怎么去篁岭。也可以点击下方快捷问题。';

function replyOf(text) {
  const t = (text || '').toLowerCase();
  for (let i = 0; i < RULES.length; i++) {
    if (RULES[i].keys.some((k) => t.indexOf(k.toLowerCase()) >= 0)) {
      return RULES[i].reply;
    }
  }
  return FALLBACK;
}

Page({
  data: {
    messages: [
      { id: nextId(), role: 'bot', text: '您好，我是婺源行 AI 客服 👋\n订单、退改、门票、路线都可以问我，也可以点下面的快捷问题。' }
    ],
    draft: '',
    quick: ['门票怎么退', '订单码在哪看', '怎么改入住日期', '篁岭门票多少钱'],
    toView: '',
    typing: false
  },

  onInput(e) {
    this.setData({ draft: e.detail.value });
  },

  onQuick(e) {
    this.send(e.currentTarget.dataset.text);
  },

  onSend() {
    this.send(this.data.draft);
  },

  // 发送消息并生成 mock 回复
  send(rawText) {
    const text = (rawText || '').trim();
    if (!text) {
      wx.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }
    const messages = this.data.messages.concat({ id: nextId(), role: 'user', text });
    this.setData({ messages, draft: '', toView: `msg-${messages.length - 1}` });

    // 模拟「对方正在输入」，延迟后追加回复
    this.setData({ typing: true });
    setTimeout(() => {
      const reply = replyOf(text);
      const list = this.data.messages.concat({ id: nextId(), role: 'bot', text: reply });
      this.setData({ messages: list, typing: false, toView: `msg-${list.length - 1}` });
    }, 600);
  }
});
