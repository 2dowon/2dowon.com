import {
  activities,
  careers,
  educations,
  projects,
} from "@/app/about/resume.const";
import { blogVersions } from "@/app/blog-history/blogHistory.const";
import { getPosts, getReadingMinutes } from "./mdx.utils";

export interface ITimelineItem {
  type: "글" | "경력" | "프로젝트" | "활동" | "학업" | "발표" | "블로그";
  /** YYYY-MM 또는 YYYY-MM-DD */
  date: string;
  title: string;
  href?: string;
  readingMinutes?: number;
}

export interface ITimelineYear {
  year: string;
  items: ITimelineItem[];
}

const talks: ITimelineItem[] = [
  {
    type: "발표",
    date: "2025-03-08",
    title: "쑥떡쑥떡 컨퍼런스",
    href: "/post/metoring-as-a-non-technical-developer",
  },
];

/** "2025.04 ~ 현재" → "2025-04" */
function getStartMonth(period: string): string {
  return period.split("~")[0].trim().replace(".", "-");
}

/** "2025-03-17" → "3월 17일", "2025-04" → "4월" */
export function formatTimelineDate(date: string): string {
  const [, month, day] = date.split("-").map(Number);
  return day ? `${month}월 ${day}일` : `${month}월`;
}

/** 글과 이력을 한 줄기로 섞어 최근 연도부터 반환한다 */
export function getTimeline(): ITimelineYear[] {
  const items: ITimelineItem[] = [
    ...getPosts().map(({ slug, metadata, content }) => ({
      type: "글" as const,
      date: metadata.date,
      title: metadata.title,
      href: `/post/${slug}`,
      readingMinutes: getReadingMinutes(content),
    })),
    ...careers.map(({ company, period }) => ({
      type: "경력" as const,
      date: getStartMonth(period),
      title: `${company} 합류`,
    })),
    ...projects.map(({ title, period }) => ({
      type: "프로젝트" as const,
      date: getStartMonth(period),
      title: `${title} 시작`,
    })),
    ...activities.map(({ startTitle, period }) => ({
      type: "활동" as const,
      date: getStartMonth(period),
      title: startTitle,
    })),
    ...educations.map(({ startTitle, period }) => ({
      type: "학업" as const,
      date: getStartMonth(period),
      title: startTitle,
    })),
    // 지금 블로그(end 없음)는 프로젝트에 이미 있다
    ...blogVersions
      .filter(({ end }) => end)
      .map(({ platform, start }) => ({
        type: "블로그" as const,
        date: getStartMonth(start),
        title: `${platform} 블로그 시작`,
        href: "/blog-history",
      })),
    ...talks,
  ].sort((a, b) => b.date.localeCompare(a.date));

  const yearMap = new Map<string, ITimelineItem[]>();
  items.forEach((item) => {
    const year = item.date.slice(0, 4);
    yearMap.set(year, [...(yearMap.get(year) ?? []), item]);
  });

  return [...yearMap.entries()].map(([year, yearItems]) => ({
    year,
    items: yearItems,
  }));
}
