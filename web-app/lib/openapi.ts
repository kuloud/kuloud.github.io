import { profile, site, review } from "@/content/portfolio";

const string = { type: "string" };
const uri = { ...string, format: "uri" };
const strings = { type: "array", items: string };
function object(properties: Record<string, unknown>) {
  return { type: "object", properties, required: Object.keys(properties) };
}
const common = {
  version: string,
  language: string,
  site: uri,
  review: object({ status: string, note: string }),
};
function get(operationId: string, summary: string, schema: object) {
  return {
    get: {
      operationId,
      summary,
      responses: {
        "200": {
          description: summary,
          content: { "application/json": { schema } },
        },
      },
    },
  };
}
export const openapi = {
  openapi: "3.1.0",
  info: {
    title: profile.name + " Portfolio",
    version: "1.0.0",
    description: review.note,
  },
  servers: [{ url: site }],
  paths: {
    "/profile.json": get(
      "getProfile",
      "读取公开个人资料",
      object({
        ...common,
        profile: object({
          name: string,
          roles: strings,
          location: string,
          locationEn: string,
          summary: string,
          bio: string,
          github: uri,
          email: { ...string, format: "email" },
        }),
      }),
    ),
    "/projects.json": get(
      "listProjects",
      "列出精选作品和源码链接",
      object({
        ...common,
        projects: {
          type: "array",
          items: object({
            name: string,
            repo: string,
            title: string,
            detail: string,
            tags: strings,
            repository: uri,
            url: uri,
          }),
        },
      }),
    ),
  },
};
