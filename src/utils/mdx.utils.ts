import fs from "fs";
import matter from "gray-matter";
import path from "path";
import {
  IMetadata,
  IPost,
  IPostsByYear,
  ITag,
} from "./interfaces/mdx.interface";

const POST_DIR = path.join(process.cwd(), "post");

interface ParsedFrontmatter {
  metadata: IMetadata;
  content: string;
}

/** 프론트매터의 tags를 항상 문자열 배열로 정규화한다 (배열 · 쉼표 문자열 모두 허용) */
function normalizeTags(value: unknown): string[] | undefined {
  const rawTags = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];

  const tags = rawTags
    .map((tag) => String(tag).trim().toLowerCase())
    .filter(Boolean);

  return tags.length > 0 ? Array.from(new Set(tags)) : undefined;
}

function parseFrontmatter(fileContent: string): ParsedFrontmatter {
  const { data, content } = matter(fileContent);

  return {
    metadata: {
      ...data,
      tags: normalizeTags(data.tags),
    } as IMetadata,
    content: content.trim(),
  };
}

function getMDXFiles(dir: string): string[] {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function readMDXFile(filePath: string): ParsedFrontmatter {
  const rawContent = fs.readFileSync(filePath, "utf-8");
  return parseFrontmatter(rawContent);
}

/** 최신 글이 먼저 오도록 정렬한다 */
function sortByDateDesc(posts: IPost[]): IPost[] {
  return [...posts].sort((a, b) =>
    new Date(a.metadata.date) > new Date(b.metadata.date) ? -1 : 1,
  );
}

export function getPosts(): IPost[] {
  const posts = getMDXFiles(POST_DIR).map((file) => {
    const { metadata, content } = readMDXFile(path.join(POST_DIR, file));
    const slug = path.basename(file, path.extname(file));

    return {
      metadata,
      year: metadata.date.slice(0, 4),
      slug,
      content,
    };
  });

  return sortByDateDesc(posts);
}

export function getPost(slug: string): IPost | null {
  const filePath = path.join(POST_DIR, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const { metadata, content } = readMDXFile(filePath);

  return {
    metadata,
    year: metadata.date.slice(0, 4),
    slug,
    content,
  };
}

/** 글을 연도별로 묶어 최근 연도부터 반환한다 */
export function groupPostsByYear(posts: IPost[]): IPostsByYear[] {
  const yearMap = new Map<string, IPost[]>();

  sortByDateDesc(posts).forEach((post) => {
    yearMap.set(post.year, [...(yearMap.get(post.year) ?? []), post]);
  });

  return [...yearMap.entries()]
    .map(([year, yearPosts]) => ({ year, posts: yearPosts }))
    .sort((a, b) => Number(b.year) - Number(a.year));
}

/** 전체 글에서 쓰인 태그를 글 수가 많은 순으로 반환한다 */
export function getTags(): ITag[] {
  const countMap = new Map<string, number>();

  getPosts().forEach(({ metadata }) => {
    metadata.tags?.forEach((tag) => {
      countMap.set(tag, (countMap.get(tag) ?? 0) + 1);
    });
  });

  return [...countMap.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getPostsByTag(tag: string): IPost[] {
  return getPosts().filter(({ metadata }) => metadata.tags?.includes(tag));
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
    post.metadata.tags?.filter((tag) => tags.includes(tag)).length ?? 0;

  return posts
    .filter((post) => post.slug !== slug)
    .sort((a, b) => overlap(b) - overlap(a))
    .slice(0, limit);
}
