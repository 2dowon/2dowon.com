import { baseUrl } from "@/utils/const/url.const";
import { getPosts, getTags } from "@/utils/mdx.utils";

export default async function sitemap() {
  let posts = getPosts().map((post) => ({
    url: `${baseUrl}/post/${post.slug}`,
    lastModified: post.metadata.date,
  }));

  let tags = getTags().map(({ name }) => ({
    url: `${baseUrl}/tags/${encodeURIComponent(name)}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  let routes = ["", "/timeline", "/archives", "/about", "/blog-history"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date().toISOString().split("T")[0],
    }),
  );

  return [...routes, ...tags, ...posts];
}
