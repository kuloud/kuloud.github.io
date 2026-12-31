import { language, profile, projects, review, site } from "@/content/portfolio";

const metadata = { version: "1.1", language, site, review };
export const profileDocument = { ...metadata, profile };
export const projectsDocument = {
  ...metadata,
  version: "2.0",
  projects: projects.map((p) => ({ ...p, url: site + "#project-" + p.id })),
};

export const indexText = `# ${profile.name} · Portfolio

> ${profile.roles.join(" / ")} · ${profile.summary}

${review.note}

## Read-only resources

- [Profile](${site}profile.json): Bio, expertise, interests, and public contact details
- [Selected projects](${site}projects.json): Projects, technologies, and architecture decisions
- [Full Markdown](${site}llms-full.txt): Full profile and selected work
- [OpenAPI](${site}openapi.json): JSON API definitions

## Website

- [Portfolio](${site}): Website and case studies
- [GitHub](${profile.github}): Public repositories
`;

export const fullText = `# ${profile.name}

> ${review.note}

${profile.rolesEn.join(" / ")} · ${profile.locationEn}

${profile.summary}

${profile.bio}

## Expertise

${profile.expertise.map((area) => `### ${area.name}\n\n${area.description}\n\n${area.tags.join(" · ")}`).join("\n\n")}

- Focus: ${profile.focus.join(", ")}
- Interests: ${profile.interests.join(", ")}

## Philosophy

> ${profile.philosophy}

${profile.tagline}

## Contact

- [Website](${site})
- [GitHub](${profile.github})
- Email: ${profile.email}

## Selected Work

${projectsDocument.projects
  .map(
    (p) => `### [${p.name}](${p.url}) · ${p.title}

${p.detail}

- Technologies: ${p.tags.join(", ")}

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
