import {
  activities,
  careers,
  educations,
  projects,
} from "@/app/about/resume.const";
import { blogVersions } from "@/app/blog-history/blogHistory.const";
import { tilPosts } from "@/app/timeline/tilPosts.const";
import { getPosts, getReadingMinutes } from "./mdx.utils";

export interface ITimelineItem {
  type:
    | "글"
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

const talks: ITimelineItem[] = [
  {
    type: "발표",
    date: "2025-03-08",
    title: "쑥떡쑥떡 컨퍼런스",
    href: "/post/metoring-as-a-non-technical-developer",
  },
];

/** 한 달에 TIL이 이보다 많으면 한 줄로 접는다 */
const MAX_TIL_PER_MONTH = 3;

/** TIL이 몰린 달은 경력·활동이 묻히지 않도록 한 줄로 접는다 */
function getTilItems(): ITimelineItem[] {
  const monthMap = new Map<string, ITimelineItem[]>();
  tilPosts.forEach((post) => {
    const month = post.date.slice(0, 7);
    monthMap.set(month, [
      ...(monthMap.get(month) ?? []),
      { type: "TIL", ...post },
    ]);
  });

  return [...monthMap.entries()].flatMap(([month, items]) =>
    items.length > MAX_TIL_PER_MONTH
      ? [
          {
            type: "TIL" as const,
            date: month,
            title: `글 ${items.length}편`,
            items,
          },
        ]
      : items,
  );
}

/** "2025.04 ~ 현재" → "2025-04" */
function getStartMonth(period: string): string {
  return period.split("~")[0].trim().replace(".", "-");
}

/** "2015.03 ~ 2020.02" → "2020-02" */
function getEndMonth(period: string): string {
  return period.split("~")[1].trim().replace(".", "-");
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
    ...getTilItems(),
    ...careers.map(({ company, period }) => ({
      type: "경력" as const,
      date: getStartMonth(period),
      title: `${company} 합류`,
    })),
    ...projects
      .filter(({ hideInTimeline }) => !hideInTimeline)
      .map(({ title, period }) => ({
        type: "프로젝트" as const,
        date: getStartMonth(period),
        title: `${title} 시작`,
      })),
    ...activities.map(({ startTitle, period }) => ({
      type: "활동" as const,
      date: getStartMonth(period),
      title: startTitle,
    })),
    ...educations.flatMap(({ startTitle, endTitle, period }) => [
      {
        type: "학업" as const,
        date: getStartMonth(period),
        title: startTitle,
      },
      ...(endTitle
        ? [
            {
              type: "학업" as const,
              date: getEndMonth(period),
              title: endTitle,
            },
          ]
        : []),
    ]),
    // 지금 블로그(end 없음)는 프로젝트에 이미 있다
    ...blogVersions
      .filter(({ end }) => end)
      .map(({ id, platform, start }) => ({
        type: "블로그" as const,
        date: getStartMonth(start),
        title: `${platform} 블로그 시작`,
        href: `/blog-history?tab=${id}`,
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
