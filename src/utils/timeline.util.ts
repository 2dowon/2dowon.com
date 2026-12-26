import { blogVersions } from "@/data/blogHistory.const";
import { activities, careers, educations, projects } from "@/data/resume.const";
import { talks } from "@/data/talks.const";
import { tilPosts } from "@/data/tilPosts.const";
import { getPosts, getReadingMinutes } from "./mdx.utils";
import { getNotes } from "./note.util";

export interface ITimelineItem {
  type:
    | "글"
    | "짧은 글"
    | "TIL"
    | "경력"
    | "프로젝트"
    | "활동"
    | "학업"
    | "발표"
    | "블로그";
  /** YYYY-MM 또는 YYYY-MM-DD */
  date: string;
  title: string;
  href?: string;
  readingMinutes?: number;
  category?: string;
  /** 있으면 접어 두고, 펼쳤을 때 보여 준다 */
  items?: ITimelineItem[];
}

export interface ITimelineYear {
  year: string;
  items: ITimelineItem[];
}

/** 한 달에 TIL이 이보다 많으면 한 줄로 접는다 */
const MAX_TIL_PER_MONTH = 3;

/** TIL이 몰린 달은 경력·활동이 묻히지 않도록 한 줄로 접는다 */
function getTilItems(): ITimelineItem[] {
  const itemsByMonth = Map.groupBy(
    tilPosts.map((post): ITimelineItem => ({ type: "TIL", ...post })),
    ({ date }) => date.slice(0, 7),
  );

  return [...itemsByMonth].flatMap(([month, items]) =>
    items.length > MAX_TIL_PER_MONTH
      ? [{ type: "TIL", date: month, title: `글 ${items.length}편`, items }]
      : items,
  );
}

/** "2025-03-17" → "3월 17일", "2025-04" → "4월" */
export function formatTimelineDate(date: string): string {
  const [, month, day] = date.split("-").map(Number);
  return day ? `${month}월 ${day}일` : `${month}월`;
}

/** 글과 이력을 한 줄기로 섞어 최근 연도부터 반환한다 */
export function getTimeline(): ITimelineYear[] {
  const items: ITimelineItem[] = [
    ...getPosts().map(({ slug, metadata, content }): ITimelineItem => ({
      type: "글",
      date: metadata.date,
      title: metadata.title,
      href: `/post/${slug}`,
      readingMinutes: getReadingMinutes(content),
    })),
    ...getNotes().map(({ slug, metadata, content }): ITimelineItem => ({
      type: "짧은 글",
      date: metadata.date,
      title: metadata.title,
      href: `/notes/${slug}`,
      readingMinutes: getReadingMinutes(content),
    })),
    ...getTilItems(),
    ...careers.map(({ company, start }): ITimelineItem => ({
      type: "경력",
      date: start,
      title: `${company} 합류`,
    })),
    ...projects
      .filter(({ hideInTimeline }) => !hideInTimeline)
      .map(({ title, start }): ITimelineItem => ({
        type: "프로젝트",
        date: start,
        title: `${title} 시작`,
      })),
    ...activities.map(({ startTitle, start }): ITimelineItem => ({
      type: "활동",
      date: start,
      title: startTitle,
    })),
    ...educations.flatMap(
      ({ startTitle, endTitle, start, end }): ITimelineItem[] => [
        { type: "학업", date: start, title: startTitle },
        ...(end && endTitle
          ? [{ type: "학업" as const, date: end, title: endTitle }]
          : []),
      ],
    ),
    // 지금 블로그(end 없음)는 프로젝트에 이미 있다
    ...blogVersions
      .filter(({ end }) => end)
      .map(({ id, platform, start }): ITimelineItem => ({
        type: "블로그",
        date: start,
        title: `${platform} 블로그 시작`,
        href: `/blog-history?tab=${id}`,
      })),
    ...talks.map((talk): ITimelineItem => ({ type: "발표", ...talk })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return [...Map.groupBy(items, ({ date }) => date.slice(0, 4))].map(
    ([year, yearItems]) => ({ year, items: yearItems }),
  );
}
