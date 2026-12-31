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
    version: "2.1.0",
    description: review.note,
  },
  servers: [{ url: site }],
  paths: {
    "/profile.json": get(
      "getProfile",
      "Read the public profile and areas of expertise",
      object({
        ...common,
        profile: object({
          name: string,
          roles: strings,
          rolesEn: strings,
          focus: strings,
          interests: strings,
          expertise: {
            type: "array",
            items: object({
              name: string,
              nameEn: string,
              description: string,
              tags: strings,
            }),
          },
          philosophy: string,
          tagline: string,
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
      "List selected projects and architecture decisions",
      object({
        ...common,
        projects: {
          type: "array",
          items: object({
            name: string,
            id: string,
            title: string,
            detail: string,
            tags: strings,
            architecture: {
              type: "array",
              items: object({ topic: string, text: string }),
            },
            url: uri,
          }),
        },
      }),
    ),
  },
};
