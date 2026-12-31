// 这里的内容会公开发布到首页和机器可读接口。
export const site = "https://kuloud.github.io/";
export const language = "zh-CN";
export const review = {
  status: "confirmed",
  note: "作品仅展示公开案例，企业项目已脱敏。",
};

export const profile = {
  name: "Kuloud",
  roles: ["技术架构师", "AI Agent 开发者"],
  rolesEn: [
    "Software Architect",
    "AI Agent Developer",
    "Independent Product Developer",
  ],
  focus: [
    "Software Architecture",
    "AI Agents",
    "Context Engineering",
    "Workflow Automation",
    "Product Engineering",
  ],
  interests: [
    "AI-native Applications",
    "Human-Agent Collaboration",
    "Creative Technology",
    "Game Development",
  ],
  location: "杭州，中国",
  locationEn: "Hangzhou, China",
  summary:
    "专注于复杂系统架构与智能体应用，探索 AI 时代软件的构建方式与人机协作的可能。",
  bio: [
    "我是 Kuloud，一名生活在杭州的技术架构师。",
    "从移动应用、跨平台框架到企业级业务系统，我长期关注软件架构、工程效率与产品体验。喜欢从复杂的业务问题中提炼清晰的领域模型，构建可演进、可维护的系统。",
    "当下，我的工作重心正在向 AI Agent 转移。围绕上下文管理、工具调用、智能体协作与自动化工作流，探索如何让 AI 更深入地参与软件研发、产品运营与内容创作。",
    "我也在持续实践独立产品开发，从企业服务到游戏设计，从开发者工具到 AI 原生应用，将技术探索转化为真实可用的产品。",
    "相信好的架构能够驾驭复杂性，而好的工具能够拓展人的创造力。",
  ].join("\n\n"),
  expertise: [
    {
      name: "系统架构",
      nameEn: "System Architecture",
      description:
        "领域建模、多端协同、数据一致性与工程化交付，关注复杂业务系统的长期演进。",
      tags: ["Go", "TypeScript", "PostgreSQL", "OpenAPI", "Docker"],
    },
    {
      name: "智能体与自动化",
      nameEn: "AI Agents",
      description:
        "探索智能体的上下文工程、工具集成、技能体系与多智能体协作，构建可复用的智能工作流。",
      tags: ["LLM", "Agent Skills", "MCP", "Context Engineering", "Automation"],
    },
    {
      name: "产品工程",
      nameEn: "Product Engineering",
      description:
        "从产品设计到全栈实现，覆盖 Web、移动端、小程序与跨平台应用。",
      tags: ["React", "Next.js", "Flutter", "Kotlin", "Taro"],
    },
    {
      name: "创意技术",
      nameEn: "Creative Technology",
      description:
        "探索游戏交互、实时渲染、创意编程与生成式 AI 在内容创作中的应用。",
      tags: ["Cocos Creator", "WebGL", "Generative AI", "Motion"],
    },
  ],
  philosophy: "岁月予我的厚待，是眼前广袤的世界。",
  tagline: "Building systems. Exploring intelligence. Creating possibilities.",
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
