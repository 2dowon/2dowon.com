import { getTagLabel } from "@/data/tag.const";
import { tilPosts } from "@/data/tilPosts.const";
import { getPosts } from "@/utils/mdx.utils";
import { getNotes } from "@/utils/note.util";
import type { ISearchItem } from "./searchItems.util";

const getPostItems = (): ISearchItem[] =>
  getPosts().map(({ slug, metadata }) => ({
    type: "글",
    title: metadata.title,
    date: metadata.date,
    href: `/post/${slug}`,
    labels: metadata.tags.map(getTagLabel),
    summary: metadata.summary,
  }));

const getNoteItems = (): ISearchItem[] =>
  getNotes().map(({ slug, metadata }) => ({
    type: "짧은 글",
    title: metadata.title,
    date: metadata.date,
    href: `/notes/${slug}`,
    labels: metadata.tags.map(getTagLabel),
  }));

const getTilItems = (): ISearchItem[] =>
  tilPosts.map(({ title, date, href, category }) => ({
    type: "TIL",
    title,
    date,
    href,
    labels: [category],
  }));

/** 검색할 글을 최신순으로 모은다. 글의 종류가 늘면 여기에 한 줄을 더한다 */
export const getSearchIndex = (): ISearchItem[] =>
  [...getPostItems(), ...getNoteItems(), ...getTilItems()].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
