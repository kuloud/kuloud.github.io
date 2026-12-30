// 这里的内容会公开发布到首页和机器可读接口。
export const site = "https://kuloud.github.io/";
export const language = "zh-CN";
export const review = {
  status: "pending",
  note: "资料和精选作品尚待复核，可能已过时。项目列表不完整，当前维护状态请查阅对应仓库。",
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
    name: "AMap Flutter",
    repo: "amap_map",
    title: "高德地图 Flutter 插件",
    tags: ["Flutter", "Dart", "iOS", "Android"],
    art: "map",
    detail:
      "在 Flutter 应用里嵌入高德原生地图。通过同一套 Dart 接口控制地图视角、添加标记和绘制路线，减少 Android 与 iOS 两端的重复开发。",
  },
  {
    name: "DFN Vision",
    repo: "DFN-next-client",
    title: "图文语义相似度分析",
    tags: ["Next.js", "Transformers.js", "Web Workers"],
    art: "vision",
    detail:
      "输入一句描述和一张图片的链接，看看它们在语义上有多接近。DFN 模型在浏览器的 Web Worker 中运行，推理时页面仍能响应操作。",
  },
  {
    name: "HiveLocation",
    repo: "HiveLocation",
    title: "Android 后台持续定位",
    tags: ["Kotlin", "Android"],
    art: "location",
    detail:
      "将高德、百度和 Google 的定位服务封装在一起，用示例应用展示 Android 如何在后台持续接收位置更新。",
  },
  {
    name: "DApp Starter",
    repo: "nextjs-appkit-ethers-shadcn-template",
    title: "去中心化应用开发模板",
    tags: ["Next.js", "shadcn/ui", "Ethers", "Jotai"],
    art: "appkit",
    detail:
      "从钱包连接到多链登录，为 Next.js 项目准备好常用功能。使用 Reown AppKit 和 Ethers 接入钱包，以 Jotai 管理应用状态。",
  },
].map((project) => ({
  ...project,
  repository: profile.github + "/" + project.repo,
}));
