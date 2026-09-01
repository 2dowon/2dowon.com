import fs from "fs";
import matter from "gray-matter";
import path from "path";
import { IMetadata, IPost, ITag, TPostType } from "./interfaces/mdx.interface";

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

function getMDXData(dir: string): IPost[] {
  const mdxFiles = getMDXFiles(dir);

  return mdxFiles.map((file) => {
    const { metadata, content } = readMDXFile(path.join(dir, file));
    const slug = path.basename(file, path.extname(file));
    const year = metadata.date.slice(0, 4);

    return {
      metadata,
      year,
      slug,
      content,
    };
  });
}

export function getPosts(type?: TPostType): IPost[] {
  let mdxData: IPost[] = [];

  if (type) {
    mdxData = getMDXData(path.join(process.cwd(), "post", type));
  } else {
    // type이 주어지지 않은 경우 "post" 폴더 내 모든 하위 폴더에서 데이터 검색
    const postDir = path.join(process.cwd(), "post");

    // 모든 하위 폴더 가져오기
    const allTypes = fs.readdirSync(postDir);

    allTypes.forEach((folder) => {
      const folderData = getMDXData(path.join(postDir, folder));
      mdxData = mdxData.concat(folderData);
    });
  }

  return mdxData;
}

export function getPost(slug: string): IPost | null {
  const postDir = path.join(process.cwd(), "post");
  // 모든 하위 폴더 가져오기
  const allTypes = fs.readdirSync(postDir);

  for (const folder of allTypes) {
    const filePath = path.join(postDir, folder, `${slug}.mdx`);

    if (fs.existsSync(filePath)) {
      const { metadata, content } = readMDXFile(filePath);
      return {
        metadata,
        slug,
        content,
      };
    }
  }

  return null;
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
