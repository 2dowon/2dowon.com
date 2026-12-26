"use client";

import { cn } from "@/lib/utils";
import { ITocItem } from "@/utils/interfaces/mdx.interface";
import { useEffect, useState } from "react";

const TocList = ({
  items,
  activeUrl,
  isNested = false,
}: {
  items: ITocItem[];
  activeUrl: string;
  isNested?: boolean;
}) => (
  <ul className={cn("list-none", isNested ? "pl-[0.75rem]" : "mt-[0.5rem]")}>
    {items.map(({ url, title, items: subItems }) => (
      <li key={url}>
        <div className="py-[0.25rem] leading-tight">
          <a href={url} className="no-underline">
            <span
              className={cn(
                "transition-colors",
                isNested ? "text-[0.6875rem]" : "text-xs",
                url === activeUrl
                  ? "font-medium text-tx"
                  : "text-gray-4 hover:text-tx",
              )}
            >
              {title}
            </span>
          </a>
        </div>

        {subItems && (
          <TocList items={subItems} activeUrl={activeUrl} isNested />
        )}
      </li>
    ))}
  </ul>
);

const TableOfContents = ({ items }: { items: ITocItem[] }) => {
  /** 지금 읽고 있는 헤딩의 해시 링크 (e.g. `#제목`) */
  const [activeUrl, setActiveUrl] = useState("");

  useEffect(() => {
    if (!items.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveUrl(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "0px 0px -90% 0px", threshold: 0.1 },
    );

    const observe = (item: ITocItem) => {
      const element = document.getElementById(item.url.slice(1));
      if (element) {
        observer.observe(element);
      }
      item.items?.forEach(observe);
    };

    items.forEach(observe);

    return () => observer.disconnect();
  }, [items]);

  if (!items.length) {
    return null;
  }

  return (
    <>
      <details className="mb-[2rem] rounded-[0.5rem] border border-gray-1 px-[1rem] py-[0.7rem] xl:hidden">
        <summary className="cursor-pointer text-sm font-medium">목차</summary>

        <TocList items={items} activeUrl={activeUrl} />
      </details>

      <nav className="absolute top-0 left-full hidden h-full xl:block">
        <div className="sticky top-[calc(var(--header-height)+2rem)] w-[14rem] animate-in pl-[3rem] duration-500 fade-in slide-in-from-left-2">
          <h2 className="text-[0.625rem] font-medium tracking-widest text-gray-4">
            ON THIS PAGE
          </h2>

          <TocList items={items} activeUrl={activeUrl} />
        </div>
      </nav>
    </>
  );
};

export default TableOfContents;
