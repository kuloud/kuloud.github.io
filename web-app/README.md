# Kuloud Portfolio

An English-only static portfolio built with Next.js, React 19, Tailwind CSS, shadcn/ui, and Motion. Fonts ship with the site.

## Development

Use Node.js 24 and pnpm 10 in this directory.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm build
```

## Content

Edit [content/portfolio.ts](content/portfolio.ts) to update the website, JSON-LD, Markdown, and JSON together. All fields are public. Keep client information, internal names, private repository links, and secrets out of the content.

- The profile contains the bio, expertise, and public contact information. The API retains rolesEn, locationEn, and nameEn for existing consumers.
- Projects appear in array order. Each public ID must be unique and stable. The architecture array describes key design decisions.
- Review status reflects content approval, independently of deployment time.

## Agent resources

All resources support anonymous GET requests.

| Path           | Content                                                   |
| -------------- | --------------------------------------------------------- |
| /llms.txt      | Resource index with absolute URLs                         |
| /llms-full.txt | Full profile and case studies in Markdown                 |
| /profile.json  | Profile, expertise, interests, and contact details        |
| /projects.json | Case studies, technology tags, and architecture decisions |
| /openapi.json  | OpenAPI 3.1 definitions for both JSON resources           |

Filter by technology locally with jq.

```sh
curl -fsSL https://kuloud.github.io/projects.json | jq '.projects[] | select(.tags | index("Go"))'
```

## Deployment

Pushes to main trigger linting and a static build. The build runs scripts/check-portfolio.mjs before GitHub Pages publishes the out directory. Update lib/openapi.ts and the checks when changing the JSON schema.
