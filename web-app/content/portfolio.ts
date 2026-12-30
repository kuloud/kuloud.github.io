// 这里的内容会公开发布到首页和机器可读接口。
export const site = "https://kuloud.github.io/";
export const language = "zh-CN";
export const review = {
  status: "pending",
  note: "个人资料待复核。作品仅展示公开案例，企业项目已脱敏。",
};

export const profile = {
  name: "Kuloud",
  roles: ["全栈开发者", "开源创作者"],
  location: "杭州，中国",
  locationEn: "Hangzhou, China",
  summary: "专注于移动端与 Web 开发，探索 AI 与交互设计的可能。",
  bio: "我是 Kuloud，一名生活在杭州的开发者。我用 Kotlin 和 Flutter 开发移动应用，也用 React 构建 Web 产品。遇到反复要解决的问题，我喜欢把它做成开源工具。",
  github: "https://github.com/kuloud",
  email: "xkuloud@gmail.com",
};

export const projects = [
  {
    id: "agricultural-collaboration",
    name: "多主体农业服务协作平台",
    title: "企业技术支持 · 脱敏架构案例",
    tags: ["Go", "Gin", "PostgreSQL", "Taro", "React", "OpenAPI"],
    detail:
      "种植户向门店下单后，可能分几次提货。平台让门店、品牌方和运营人员在各自权限内查看同一笔订单的履约进度，交易双方在线下结算。",
    architecture: [
      {
        topic: "组织边界与权限",
        text: "一名成员可能代表不同组织操作。服务端根据订单归属、成员关系和角色核验每次请求，成员退出或负责人交接后，旧页面也不能继续沿用原权限。",
      },
      {
        topic: "订单与分次履约",
        text: "将订购数量与实际交付记录分开。每次提货单独核销，发生差错时保留纠正记录，方便门店核对已交付数量和剩余数量。",
      },
      {
        topic: "多端接口兼容",
        text: "小程序与管理后台共用 Go 服务。通过 OpenAPI 生成 TypeScript 类型，在持续集成中检查接口变更，并针对旧版小程序做兼容性回归。",
      },
    ],
  },
  {
    id: "jianbing",
    name: "煎饼切克闹",
    title: "微信小游戏 · 低多边形模拟经营",
    tags: ["Cocos Creator", "TypeScript", "微信小游戏", "本地存档"],
    detail:
      "从一辆早餐推车开始，在 180 秒里听清街坊的口味，摊饼、加料、切饼、收钱。收摊后挑选经营能力、雇用帮手，把小摊慢慢开成早餐店。",
    architecture: [
      {
        topic: "一局游戏与长期经营",
        text: "单局记录顾客订单、食材和出餐进度，跨局保存店面等级、帮手和限时能力。收摊时统计帮手代劳的次数，让玩家看见每次升级的作用。",
      },
      {
        topic: "中途退出后如何续摊",
        text: "开摊时把采购清单、扣款和初始局面一起保存。再次进入时直接恢复最近一次成功保存的局面和余额，避免重复扣款。结算失败时也只重试保存同一份结果。",
      },
      {
        topic: "存档写入与版本兼容",
        text: "交付和收款后立即保存，连续制饼操作则合并写入。通过轮换快照防止迟到的写入覆盖结算结果。遇到无法识别的新版存档时暂停加载，保留玩家已有进度。",
      },
    ],
  },
];
