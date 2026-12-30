import { indexText } from "@/lib/agent";

export const dynamic = "force-static";

export function GET() {
  return new Response(indexText);
}
