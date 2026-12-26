import { baseUrl } from "@/data/url.const";
import { getPosts, getPostsByTag, getTags } from "@/utils/mdx.utils";
import type { MetadataRoute } from "next";

/** 수정일은 글 날짜로 알 수 있는 화면에만 적는다 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();

  return [
    ...["", "/archives"].map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: posts[0]?.metadata.date,
    })),
    ...["/timeline", "/about", "/blog-history"].map((path) => ({
      url: `${baseUrl}${path}`,
    })),
    ...getTags().map(({ name }) => ({
      url: `${baseUrl}/tags/${encodeURIComponent(name)}`,
      lastModified: getPostsByTag(name)[0]?.metadata.date,
    })),
    ...posts.map(({ slug, metadata }) => ({
      url: `${baseUrl}/post/${slug}`,
      lastModified: metadata.date,
    })),
  ];
}
