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
  Workflow,
  PanelsTopLeft,
  Orbit,
  Network,
  Gamepad2,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { Button } from "@/components/ui/button";
import { Sculpture } from "@/components/sculpture";

import { profile, projects } from "@/content/portfolio";

const { github, email: mail } = profile;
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
  const game = p.id === "jianbing";
  const Icon = game ? Gamepad2 : Network;
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="card group text-left">
          <div className={game ? "cover game" : "cover"} aria-hidden>
            <div className="layers">
              <i />
              <i />
              <i />
              <Icon strokeWidth={1.5} />
            </div>
          </div>
          <div className="flex items-center justify-between pt-5">
            <h3>{p.name}</h3>
            <ArrowUpRight className="transition group-hover:rotate-45" />
          </div>
          <p className="mt-1 text-sm text-violet-300">{p.title}</p>
          <p className="mt-3 leading-7 text-zinc-400">{p.detail}</p>
          <span className="mt-4 inline-block text-sm">查看架构设计 →</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-10 bg-black/70 backdrop-blur-md" />
        <Dialog.Content className="modal fixed z-20 top-1/2 left-1/2 max-h-[90dvh] w-[90%] max-w-2xl -translate-1/2 overflow-auto rounded-3xl border border-white/15 bg-[#111118] p-6 sm:p-9">
          <Dialog.Close aria-label="关闭" className="absolute right-6 top-6">
            <X />
          </Dialog.Close>
          <Icon className="mb-6 size-9 text-violet-300" />
          <Dialog.Title className="text-2xl sm:text-3xl font-semibold">
            {p.name}
          </Dialog.Title>
          <p className="mt-2">{p.title}</p>
          <Dialog.Description className="my-6 leading-7 text-zinc-300">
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
          <dl className="space-y-5 border-t border-white/10 pt-6">
            {p.architecture.map(({ topic, text }, i) => (
              <div key={topic}>
                <dt className="font-semibold">
                  <span
                    aria-hidden
                    className="mr-3 font-mono text-sm text-violet-300"
                  >
                    0{i + 1}
                  </span>
                  {topic}
                </dt>
                <dd className="mt-2 text-[15px] leading-7 text-zinc-300">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const expertiseIcons: Record<string, typeof Network> = {
  "System Architecture": Layers,
  "AI Agents": Workflow,
  "Product Engineering": PanelsTopLeft,
  "Creative Technology": Orbit,
};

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
            {profile.name}
          </a>
          <nav className="flex items-center">
            <a href="#work">作品</a>
            <a href="#about">关于我</a>
            <a href="#expertise" className="hidden md:inline">
              技术方向
            </a>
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
                <span className="dot" /> {profile.locationEn.toUpperCase()}
              </div>
              <h1>
                Hi, I’m <span>{profile.name}</span>
                <b>.</b>
              </h1>
              <h2>
                {profile.roles.map((role, i) => (
                  <span key={role}>
                    {i > 0 && <em> / </em>}
                    {role}
                  </span>
                ))}
              </h2>
              <p>{profile.summary}</p>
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
            </div>
            <div className="grid gap-x-7 gap-y-12 md:grid-cols-2">
              {projects.map((p) => (
                <motion.div
                  key={p.id}
                  id={"project-" + p.id}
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
            className="section-title grid gap-8 md:grid-cols-[1fr_2fr]"
          >
            <h2>
              关于我 <small>About</small>
            </h2>
            <div>
              <div className="mb-6 max-w-[42em] space-y-4 text-base leading-8 text-zinc-300 lg:text-lg lg:leading-9">
                {profile.bio.split("\n\n").map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="flex items-center gap-2 text-sm text-zinc-400">
                <MapPin size={16} />
                {profile.location}
              </p>
            </div>
          </section>
          <section id="expertise" aria-labelledby="expertise-title">
            <div className="section-title">
              <h2 id="expertise-title">
                技术方向 <small>Expertise</small>
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {profile.expertise.map((area) => {
                const Icon = expertiseIcons[area.nameEn] ?? Network;
                return (
                  <motion.article
                    key={area.nameEn}
                    initial={{ y: 18 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="specialty flex flex-col gap-5 rounded-3xl border border-white/10 p-6 sm:p-8"
                  >
                    <div className="flex items-center gap-4">
                      <Icon
                        className="size-8 text-violet-300"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                      <div>
                        <h3>{area.name}</h3>
                        <span lang="en" className="text-sm text-zinc-400">
                          {area.nameEn}
                        </span>
                      </div>
                    </div>
                    <p className="mb-auto leading-7 text-zinc-300">
                      {area.description}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {area.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-white/6 px-3 py-1 text-[13px] text-zinc-300"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                );
              })}
            </div>
          </section>
          <section aria-label="个人理念" className="mt-20 text-center">
            <p className="text-xl leading-relaxed font-medium text-violet-200 text-balance sm:text-3xl">
              {profile.philosophy}
            </p>
            <p
              lang="en"
              className="mt-4 text-sm text-balance text-zinc-400 sm:text-base"
            >
              {profile.tagline}
            </p>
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
        <footer className="flex flex-wrap gap-3 justify-between border-t border-white/10 py-8 text-sm text-zinc-400">
          © {new Date().getFullYear()} {profile.name}
          <a href="/llms.txt" lang="en">
            For AI Agents
          </a>
          <a className="flex items-center gap-2" href="#top">
            回到顶部 <ArrowUp size={15} />
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}
