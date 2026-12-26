import fs from "fs";
import matter from "gray-matter";
import path from "path";
import type {
  IMetadata,
  IPost,
  IReadingInfo,
} from "./interfaces/mdx.interface";
import { addReadingInfo } from "./mdx.utils.ts";
import { readPrepared } from "./prepared.util.ts";

const NOTE_DIR = path.join(process.cwd(), "note");

/** 요약과 썸네일 없이 제목과 날짜만으로 올리는 짧은 글 */
export interface INote extends Pick<IPost, "slug" | "content">, IReadingInfo {
  metadata: Pick<IMetadata, "title" | "date" | "tags">;
}

const isDateText = (value: unknown): value is string =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value));

/** 프론트매터를 검사한다. 잘못 적은 글이 있으면 파일 이름과 함께 빌드를 멈춘다 */
function parseMetadata(
  { title, date, tags }: Record<string, unknown>,
  fileName: string,
): INote["metadata"] {
  if (typeof title !== "string" || !title.trim()) {
    throw new Error(
      `note/${fileName}: 프론트매터의 "title" 값이 없거나 문자열이 아닙니다`,
    );
  }

  // 따옴표가 없으면 YAML이 날짜로 바꾸면서 2025-13-45 같은 값도 조용히 넘긴다
  if (!isDateText(date)) {
    throw new Error(
      `note/${fileName}: 프론트매터의 "date"는 "2025-03-17"처럼 따옴표로 감싼 YYYY-MM-DD로 적어야 합니다`,
    );
  }

  return {
    title,
    date,
    // 배열과 쉼표 문자열 모두 "react,next.js"가 된다
    tags: String(tags ?? "")
      .split(",")
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean),
  };
}

function readNote(fileName: string): INote {
  const { data, content } = matter(
    fs.readFileSync(path.join(NOTE_DIR, fileName), "utf-8"),
  );

  return addReadingInfo({
    slug: path.basename(fileName, ".mdx"),
    metadata: parseMetadata(data, fileName),
    content: content.trim(),
  });
}

/** 짧은 글 파일을 모두 읽고 검사해 최신순으로 반환한다. 빌드 전 스크립트와 개발 서버가 함께 쓴다 */
export function loadNotes(): INote[] {
  // git은 빈 폴더를 담지 못해, 짧은 글이 하나도 없으면 폴더도 없다
  if (!fs.existsSync(NOTE_DIR)) {
    return [];
  }

  return fs
    .readdirSync(NOTE_DIR)
    .filter((fileName) => path.extname(fileName) === ".mdx")
    .map(readNote)
    .sort((a, b) => b.metadata.date.localeCompare(a.metadata.date));
}

/** 모든 짧은 글을 최신순으로 반환한다. 개발할 때는 고친 글이 바로 보이도록 매번 다시 읽는다 */
export function getNotes(): INote[] {
  return process.env.NODE_ENV === "production"
    ? readPrepared().notes
    : loadNotes();
}

export function getNote(slug: string): INote | undefined {
  return getNotes().find((note) => note.slug === slug);
}
