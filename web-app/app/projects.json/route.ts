import { projectsDocument } from "@/lib/agent";

export const dynamic = "force-static";

export function GET() {
  return Response.json(projectsDocument);
}
