import Title from "@/components/common/Title";
import { cn } from "@/lib/utils";
import {
  formatTimelineDate,
  getTimeline,
  type ITimelineItem,
} from "@/utils/timeline.util";
import Link from "next/link";

export const metadata = {
  title: "Timeline",
  description: "글, 경력, 프로젝트, 활동, 발표를 시간순으로 모은 기록",
};

/** 파란 점으로 강조할 이력. 나머지는 속이 빈 회색 점으로 표시한다 */
const HIGHLIGHT_TYPES: ITimelineItem["type"][] = ["경력", "활동", "학업"];

const TimelineTitle = ({ title, href }: ITimelineItem) => {
  if (!href) {
    return <p className="font-semibold">{title}</p>;
  }

  return (
    <Link
      href={href}
      className="font-semibold underline-offset-4 hover:underline"
      {...(href.startsWith("http") && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
    >
      {title}
    </Link>
  );
};

const TimelineEntry = (item: ITimelineItem) => {
  const { type, date, title, category, readingMinutes, items } = item;

  return (
    <>
      <p className="text-sm leading-6 text-gray-6">
        {formatTimelineDate(date)} · {type}
        {category && ` · ${category}`}
        {readingMinutes && ` · ${readingMinutes}분`}
      </p>
      {items ? (
        <details>
          <summary className="w-fit cursor-pointer font-semibold underline-offset-4 hover:underline">
            {title}
          </summary>
          <ol className="mt-[0.8rem] space-y-[0.8rem]">
            {items.map((child) => (
              <li key={`${child.date}_${child.title}`}>
                <TimelineEntry {...child} />
              </li>
            ))}
          </ol>
        </details>
      ) : (
        <TimelineTitle {...item} />
      )}
    </>
  );
};

export default function Page() {
  return (
    <section className="mx-[1rem] mt-[2rem] mb-[10rem] pc:mx-auto pc:mt-[3rem] pc:w-[50rem]">
      <Title>Timeline</Title>

      {getTimeline().map(({ year, items }) => (
        <section key={year} className="flex">
          <h2 className="w-[3.5rem] shrink-0 text-lg leading-6 font-bold pc:w-[5rem]">
            {year}
          </h2>

          <ol className="flex-1 border-l border-gray-1 pb-[1.5rem] pl-[1.3rem]">
            {items.map((item) => (
              <li
                key={`${item.date}_${item.title}`}
                className="relative pb-[1.3rem]"
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-[0.45rem] -left-[1.3rem] h-[0.5rem] w-[0.5rem] -translate-x-1/2 rounded-full border",
                    HIGHLIGHT_TYPES.includes(item.type)
                      ? "border-primary-blue bg-primary-blue"
                      : "border-gray-5 bg-background",
                  )}
                />
                <TimelineEntry {...item} />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </section>
  );
}
