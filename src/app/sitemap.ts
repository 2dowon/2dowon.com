import { baseUrl } from "@/utils/const/url.const";
import { getPosts, getTags } from "@/utils/mdx.utils";

export default async function sitemap() {
  const posts = getPosts().map((post) => ({
    url: `${baseUrl}/post/${post.slug}`,
    lastModified: post.metadata.date,
  }));

  const tags = getTags().map(({ name }) => ({
    url: `${baseUrl}/tags/${encodeURIComponent(name)}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  const routes = ["", "/timeline", "/archives", "/about", "/blog-history"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date().toISOString().split("T")[0],
    }),
  );

  return [...routes, ...tags, ...posts];
}
