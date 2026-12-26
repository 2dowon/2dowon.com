import { siteConfig } from "@/data/site.const";
import { baseUrl, rssPath } from "@/data/url.const";
import { getPosts } from "@/utils/mdx.utils";

export const dynamic = "force-static";

const xmlEntities: Record<string, string> = {
  "<": "&lt;",
  ">": "&gt;",
  "&": "&amp;",
  "'": "&apos;",
  '"': "&quot;",
};

const escapeXml = (text: string) =>
  text.replace(/[<>&'"]/g, (char) => xmlEntities[char]);

export function GET() {
  const items = getPosts()
    .map(
      ({ slug, metadata }) => `<item>
  <title>${escapeXml(metadata.title)}</title>
  <link>${baseUrl}/post/${encodeURIComponent(slug)}</link>
  <guid>${baseUrl}/post/${encodeURIComponent(slug)}</guid>
  <pubDate>${new Date(metadata.date).toUTCString()}</pubDate>
  <description>${escapeXml(metadata.summary)}</description>
</item>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${escapeXml(siteConfig.title)}</title>
<link>${baseUrl}</link>
<atom:link href="${baseUrl}${rssPath}" rel="self" type="application/rss+xml"/>
<description>${escapeXml(siteConfig.description)}</description>
<language>ko</language>
${items}
</channel></rss>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
