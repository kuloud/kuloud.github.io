import { language, profile, projects, review, site } from "@/content/portfolio";

const metadata = { version: "1.0", language, site, review };
export const profileDocument = { ...metadata, profile };
export const projectsDocument = {
  ...metadata,
  version: "2.0",
  projects: projects.map((p) => ({ ...p, url: site + "#project-" + p.id })),
};

export const indexText = `# ${profile.name} · 个人作品集

> ${profile.summary}

${review.note}

## Read-only resources

- [Profile](${site}profile.json): 个人介绍、公开联系方式与 GitHub
- [Selected projects](${site}projects.json): 作品说明、技术栈和架构决策
- [Full Markdown](${site}llms-full.txt): 全部公开资料与精选作品
- [OpenAPI](${site}openapi.json): JSON 接口定义

## Website

- [Portfolio](${site}): 个人作品集
- [GitHub](${profile.github}): 公开仓库
`;

export const fullText = `# ${profile.name}

> ${review.note}

${profile.roles.join(" / ")} · ${profile.location}

${profile.summary}

${profile.bio}

- [个人站点](${site})
- [GitHub](${profile.github})
- Email: ${profile.email}

## 精选作品

${projectsDocument.projects
  .map(
    (p) => `### [${p.name}](${p.url}) · ${p.title}

${p.detail}

- 技术栈：${p.tags.join("、")}

${p.architecture.map((section) => `#### ${section.topic}\n\n${section.text}`).join("\n\n")}`,
  )
  .join("\n\n")}
`;

export const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site,
  inLanguage: language,
  description: review.note,
  mainEntity: {
    "@type": "Person",
    "@id": site + "#about",
    name: profile.name,
    description: profile.bio,
    sameAs: [profile.github],
    url: site,
    email: profile.email,
  },
  hasPart: projectsDocument.projects.map((p) => ({
    "@type": "TechArticle",
    name: p.name,
    url: p.url,
    description: p.detail,
    articleBody: p.architecture
      .map((item) => item.topic + "\n" + item.text)
      .join("\n\n"),
    keywords: p.tags,
    author: { "@id": site + "#about" },
  })),
};
