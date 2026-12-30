"use client";

import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Mail,
  X,
  MapPin,
  Layers,
  Image as Picture,
  Navigation,
  Box,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { Button } from "@/components/ui/button";
import { Sculpture } from "@/components/sculpture";

const github = "https://github.com/kuloud";
const mail = "xkuloud@gmail.com";
const projects = [
  {
    name: "AMap Flutter",
    repo: "amap_map",
    title: "高德地图 Flutter 插件",
    tags: ["Flutter", "Dart", "iOS", "Android"],
    icon: Layers,
    art: "map",
    detail:
      "在 Flutter 应用里嵌入高德原生地图。通过同一套 Dart 接口控制地图视角、添加标记和绘制路线，减少 Android 与 iOS 两端的重复开发。",
  },
  {
    name: "DFN Vision",
    repo: "DFN-next-client",
    title: "图文语义相似度分析",
    tags: ["Next.js", "Transformers.js", "Web Workers"],
    icon: Picture,
    art: "vision",
    detail:
      "输入一句描述和一张图片的链接，看看它们在语义上有多接近。DFN 模型在浏览器的 Web Worker 中运行，推理时页面仍能响应操作。",
  },
  {
    name: "HiveLocation",
    repo: "HiveLocation",
    title: "Android 后台持续定位",
    tags: ["Kotlin", "Android"],
    icon: Navigation,
    art: "location",
    detail:
      "将高德、百度和 Google 的定位服务封装在一起，用示例应用展示 Android 如何在后台持续接收位置更新。",
  },
  {
    name: "DApp Starter",
    repo: "nextjs-appkit-ethers-shadcn-template",
    title: "去中心化应用开发模板",
    tags: ["Next.js", "shadcn/ui", "Ethers", "Jotai"],
    icon: Box,
    art: "appkit",
    detail:
      "从钱包连接到多链登录，为 Next.js 项目准备好常用功能。使用 Reown AppKit 和 Ethers 接入钱包，以 Jotai 管理应用状态。",
  },
];
function GitHub() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden
      className="size-[18px]"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38l-.01-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.83 1.22.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.96 0-.88.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.22 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.08-1.87 3.75-3.65 3.95.29.25.54.74.54 1.49l-.01 2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
    </svg>
  );
}
function Project({ p }: { p: (typeof projects)[number] }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="card group text-left">
          <div className={"cover " + p.art} aria-hidden>
            <div className="layers">
              <i />
              <i />
              <i />
              <p.icon strokeWidth={1.5} />
            </div>
          </div>
          <div className="flex items-center justify-between pt-5">
            <h3>{p.name}</h3>
            <ArrowUpRight className="transition group-hover:rotate-45" />
          </div>
          <p className="mt-1 text-[15px] text-zinc-400">{p.title}</p>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-10 bg-black/70 backdrop-blur-md" />
        <Dialog.Content className="modal fixed z-20 top-1/2 left-1/2 max-h-[90dvh] w-[90%] max-w-lg -translate-1/2 overflow-auto rounded-3xl border border-white/15 bg-[#111118] p-8">
          <Dialog.Close aria-label="关闭" className="absolute right-6 top-6">
            <X />
          </Dialog.Close>
          <p.icon className="mb-6 size-9 text-violet-300" />
          <Dialog.Title className="text-3xl font-semibold">
            {p.name}
          </Dialog.Title>
          <p className="mt-2">{p.title}</p>
          <Dialog.Description className="my-6 leading-7 text-zinc-400">
            {p.detail}
          </Dialog.Description>
          <div className="mb-8 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-white/8 px-3 py-1 text-sm"
              >
                {t}
              </span>
            ))}
          </div>
          <Button asChild>
            <a href={github + "/" + p.repo} target="_blank" rel="noreferrer">
              查看源代码 <ArrowUpRight />
            </a>
          </Button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="wrap" id="top">
        <header className="flex items-center justify-between">
          <a href="#top" className="brand inline-flex items-center gap-2">
            <svg width="33" height="33" viewBox="0 0 36 36" aria-hidden>
              <path
                fill="currentColor"
                d="M3 4h7v28H3zm9 13L24 4h9L20 18l13 14h-9L12 19z"
              />
            </svg>
            Kuloud
          </a>
          <nav className="flex items-center">
            <a href="#work">作品</a>
            <a href="#about">关于我</a>
            <a href="#contact">联系</a>
          </nav>
          <Button asChild variant="outline" className="github rounded-full">
            <a
              aria-label="GitHub"
              href={github}
              target="_blank"
              rel="noreferrer"
            >
              <GitHub />
              <span className="hidden sm:inline">GitHub</span>
              <ArrowUpRight className="hidden sm:block" />
            </a>
          </Button>
        </header>
        <main>
          <section className="hero">
            <Sculpture />
            <div className="intro">
              <div className="eyebrow flex items-center gap-3">
                <span className="dot" /> HANGZHOU, CHINA
              </div>
              <h1>
                Hi, I’m <span>Kuloud</span>
                <b>.</b>
              </h1>
              <h2>
                全栈开发者 <em>/</em> 开源创作者
              </h2>
              <p>专注于移动端与 Web 开发，探索 AI 与交互设计的可能。</p>
              <div className="flex gap-4">
                <Button asChild className="cta rounded-full">
                  <a href="#work">
                    查看作品 <ArrowDown />
                  </a>
                </Button>
                <Button asChild variant="outline" className="cta rounded-full">
                  <a href={"mailto:" + mail}>
                    <Mail />
                    联系我
                  </a>
                </Button>
              </div>
            </div>
          </section>
          <section id="work">
            <div className="section-title flex items-center justify-between">
              <h2>
                精选作品 <small>Selected Work</small>
              </h2>
              <a
                href={github + "?tab=repositories"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-white"
              >
                全部项目
                <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="grid gap-x-7 gap-y-12 md:grid-cols-2">
              {projects.map((p) => (
                <motion.div
                  key={p.repo}
                  initial={{ y: 24 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                >
                  <Project p={p} />
                </motion.div>
              ))}
            </div>
          </section>
          <section
            id="about"
            className="section-title grid gap-8 md:grid-cols-2"
          >
            <h2>
              关于我 <small>About</small>
            </h2>
            <div>
              <p className="mb-6 text-lg leading-9 text-zinc-300">
                我是 Kuloud，一名生活在杭州的开发者。我用 Kotlin 和 Flutter
                开发移动应用，也用 React 构建 Web
                产品。遇到反复要解决的问题，我喜欢把它做成开源工具。
              </p>
              <p className="flex items-center gap-2 text-sm text-zinc-400">
                <MapPin size={16} />
                杭州，中国
              </p>
            </div>
          </section>
          <section id="contact" className="section-title">
            <h2>
              联系我 <small>Contact</small>
            </h2>
            <a className="email" href={"mailto:" + mail}>
              {mail} <ArrowUpRight />
            </a>
          </section>
        </main>
        <footer className="flex justify-between border-t border-white/10 py-8 text-sm text-zinc-400">
          © {new Date().getFullYear()} Kuloud
          <a className="flex items-center gap-2" href="#top">
            回到顶部 <ArrowUp size={15} />
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}
