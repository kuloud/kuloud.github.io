import { language, profile, projects, review, site } from "@/content/portfolio";

const metadata = { version: "1.1", language, site, review };
export const profileDocument = { ...metadata, profile };
export const projectsDocument = {
  ...metadata,
  version: "2.0",
  projects: projects.map((p) => ({ ...p, url: site + "#project-" + p.id })),
};

export const indexText = `# ${profile.name} · 个人作品集

> ${profile.roles.join(" / ")} · ${profile.summary}

${review.note}

## Read-only resources

- [Profile](${site}profile.json): 个人介绍、技术方向、兴趣与公开联系方式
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

${profile.rolesEn.join(" / ")} · ${profile.locationEn}

${profile.summary}

${profile.bio}

## 技术方向

${profile.expertise.map((area) => `### ${area.name} · ${area.nameEn}\n\n${area.description}\n\n${area.tags.join(" · ")}`).join("\n\n")}

- Focus: ${profile.focus.join(", ")}
- Interests: ${profile.interests.join(", ")}

## 个人理念

> ${profile.philosophy}

${profile.tagline}

## 联系方式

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
  description: profile.summary,
  mainEntity: {
    "@type": "Person",
    "@id": site + "#about",
    name: profile.name,
    description: profile.bio,
    jobTitle: profile.roles,
    knowsAbout: profile.focus,
    slogan: profile.tagline,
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
