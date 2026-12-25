import Title from "@/components/common/Title";
import { cn } from "@/lib/utils";
import { formatTimelineDate, getTimeline } from "@/utils/timeline.util";
import Link from "next/link";

export const metadata = {
  title: "Timeline",
  description: "글, 경력, 프로젝트, 활동, 발표를 시간순으로 모은 기록",
};

export default function Page() {
  return (
    <section className="mx-[1rem] mb-[10rem] mt-[2rem] pc:mx-auto pc:mt-[3rem] pc:w-[50rem]">
      <Title>Timeline</Title>

      {getTimeline().map(({ year, items }) => (
        <section key={year} className="flex">
          <h2 className="w-[3.5rem] shrink-0 text-lg font-bold leading-6 pc:w-[5rem]">
            {year}
          </h2>

          <ol className="flex-1 border-l border-gray-1 pb-[1.5rem] pl-[1.3rem]">
            {items.map(({ type, date, title, href, readingMinutes }) => (
              <li key={`${date}_${title}`} className="relative pb-[1.3rem]">
                <span
                  aria-hidden
                  className={cn(
                    "absolute -left-[1.3rem] top-[0.45rem] h-[0.5rem] w-[0.5rem] -translate-x-1/2 rounded-full border",
                    type === "글"
                      ? "border-gray-5 bg-background"
                      : "border-primary-blue bg-primary-blue",
                  )}
                />
                <p className="text-sm leading-6 text-gray-6">
                  {formatTimelineDate(date)} · {type}
                  {readingMinutes && ` · ${readingMinutes}분`}
                </p>
                {href ? (
                  <Link
                    href={href}
                    className="font-semibold underline-offset-4 hover:underline"
                  >
                    {title}
                  </Link>
                ) : (
                  <p className="font-semibold">{title}</p>
                )}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </section>
  );
}
