import { getSearchIndex } from "@/components/search/searchIndex.util";

export const dynamic = "force-static";

export function GET() {
  return Response.json(getSearchIndex());
}
