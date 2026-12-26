import fs from "fs";
import matter from "gray-matter";
import path from "path";
import type {
  IMetadata,
  IPost,
  IPreparedPost,
  IReadingInfo,
  ITag,
} from "./interfaces/mdx.interface";
import { readPrepared } from "./prepared.util.ts";
import { getTableOfContents } from "./toc.util.ts";

const POST_DIR = path.join(process.cwd(), "post");
const PUBLIC_DIR = path.join(process.cwd(), "public");

/** 글은 `post/글-주소/index.mdx`에 둔다. post 바로 아래에 둔 글은 조용히 빠지지 않게 빌드를 멈춘다 */
function isPostDir(name: string): boolean {
  if (path.extname(name) === ".mdx") {
    throw new Error(
      `post/${name}: 글은 post/${path.basename(name, ".mdx")}/index.mdx에 두어야 합니다`,
    );
  }

  return fs.statSync(path.join(POST_DIR, name)).isDirectory();
}

/**
 * 글에 적은 이미지의 주소와 파일 위치를 찾는다. 파일이 없으면 빌드를 멈춰 깨진 이미지가 배포되지 않게 한다.
 * `./그림.png`는 글 폴더에서, `/static/...`은 public에서 찾는다. 외부 이미지는 주소를 그대로 돌려준다.
 */
export function getPostImage(
  imagePath: string,
  slug = "",
): { url: string; filePath?: string } {
  if (/^[a-z]+:/i.test(imagePath)) {
    return { url: imagePath };
  }

  const isInPublic = imagePath.startsWith("/");
  const filePath = isInPublic
    ? path.join(PUBLIC_DIR, imagePath)
    : path.join(POST_DIR, slug, imagePath);

  // 서버 함수에는 이미지와 public을 담지 않으므로(next.config.mjs) 그때는 검사하지 않는다
  if (fs.existsSync(PUBLIC_DIR) && !fs.existsSync(filePath)) {
    throw new Error(
      `${path.relative(process.cwd(), filePath)}: 글에 적은 이미지 파일이 없습니다${slug && ` (글 주소: ${slug})`}`,
    );
  }

  // 글 폴더의 이미지는 next.config.mjs가 public/static/post에 맞춰 둔다
  const url = isInPublic
    ? imagePath
    : path.posix.join("/static/post", slug, imagePath);

  return { url: url.split("/").map(encodeURIComponent).join("/"), filePath };
}

/** 프론트매터의 tags를 항상 문자열 배열로 정규화한다 (배열 · 쉼표 문자열 모두 허용) */
function normalizeTags(value: unknown): string[] {
  const rawTags = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];

  const tags = rawTags
    .map((tag) => String(tag).trim().toLowerCase())
    .filter(Boolean);

  return Array.from(new Set(tags));
}

/**
 * 프론트매터를 검사한다. 잘못 적은 글이 있으면 글 주소와 함께 빌드를 멈춘다.
 * thumbnail은 줄째로 빼면 자동으로 만든 이미지를 쓴다. 적어 놓고 비워 두면 실수로 보고 멈춘다.
 */
function parseMetadata(data: Record<string, unknown>, slug: string): IMetadata {
  const getText = (key: keyof IMetadata) => {
    const value = data[key];
    if (typeof value !== "string" || !value.trim()) {
      throw new Error(
        `post/${slug}/index.mdx: 프론트매터의 "${key}" 값이 없거나 문자열이 아닙니다`,
      );
    }
    return value;
  };

  const date = getText("date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(
      `post/${slug}/index.mdx: 프론트매터의 "date"는 YYYY-MM-DD로 적어야 합니다`,
    );
  }

  return {
    title: getText("title"),
    date,
    summary: getText("summary"),
    thumbnail:
      data.thumbnail === undefined
        ? `/post/${encodeURIComponent(slug)}/cover.png`
        : getPostImage(getText("thumbnail"), slug).url,
    tags: normalizeTags(data.tags),
  };
}

function readPost(slug: string): IPost {
  const { data, content } = matter(
    fs.readFileSync(path.join(POST_DIR, slug, "index.mdx"), "utf-8"),
  );

  return {
    slug,
    metadata: parseMetadata(data, slug),
    content: content.trim(),
  };
}

/** 글 파일을 모두 읽고 검사해 최신순으로 반환한다 */
function loadPosts(): IPost[] {
  return fs
    .readdirSync(POST_DIR)
    .filter(isPostDir)
    .map(readPost)
    .sort((a, b) => b.metadata.date.localeCompare(a.metadata.date));
}

/** 본문에서 읽는 시간과 목차를 계산해 더한다 */
export function addReadingInfo<T extends Pick<IPost, "content">>(
  source: T,
): T & IReadingInfo {
  return {
    ...source,
    readingMinutes: getReadingMinutes(source.content),
    toc: getTableOfContents(source.content),
  };
}

/** 글 파일을 직접 읽는다. 빌드 전 스크립트와 개발 서버가 함께 써서 두 결과가 같다 */
export function loadPreparedPosts(): IPreparedPost[] {
  return loadPosts().map(addReadingInfo);
}

/** 모든 글을 최신순으로 반환한다. 개발할 때는 고친 글이 바로 보이도록 매번 다시 읽는다 */
export function getPosts(): IPreparedPost[] {
  return process.env.NODE_ENV === "production"
    ? readPrepared().posts
    : loadPreparedPosts();
}

/** 글 화면에 보이는 읽는 시간과 목차 */
export function getReadingInfo(slug: string): IReadingInfo | undefined {
  return getPosts().find((post) => post.slug === slug);
}

export function getPost(slug: string): IPost | undefined {
  return getPosts().find((post) => post.slug === slug);
}

/** 전체 글에서 쓰인 태그를 글 수가 많은 순으로 반환한다 */
export function getTags(): ITag[] {
  const countMap = new Map<string, number>();

  getPosts().forEach(({ metadata }) => {
    metadata.tags.forEach((tag) => {
      countMap.set(tag, (countMap.get(tag) ?? 0) + 1);
    });
  });

  return [...countMap.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getPostsByTag(tag: string): IPost[] {
  return getPosts().filter(({ metadata }) => metadata.tags.includes(tag));
}

/** 공백·코드 블록을 뺀 글자 수로 읽는 시간을 어림한다 (분당 500자 기준) */
export function getReadingMinutes(content: string): number {
  const text = content.replace(/```[\s\S]*?```/g, "").replace(/\s+/g, "");
  return Math.max(1, Math.round(text.length / 500));
}

/** 겹치는 태그가 많은 순, 같으면 최신 순으로 관련 글을 고른다 */
export function getRelatedPosts(slug: string, limit = 3): IPost[] {
  const posts = getPosts();
  const tags = posts.find((post) => post.slug === slug)?.metadata.tags ?? [];
  const overlap = (post: IPost) =>
    post.metadata.tags.filter((tag) => tags.includes(tag)).length;

  return posts
    .filter((post) => post.slug !== slug)
    .sort((a, b) => overlap(b) - overlap(a))
    .slice(0, limit);
}
