"use client";

import { blogVersions } from "@/data/blogHistory.const";
import { cn } from "@/lib/utils";
import { formatMonth } from "@/utils/date.util";
import Image from "next/image";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import BlogLivePreview from "./BlogLivePreview";

const BlogHistoryTabs = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // "/blog-history?tab=v2"처럼 들어오면 그 탭을 연다. 화면이 그려지기 전에 바꿔 첫 탭이 비치지 않게 한다
  useLayoutEffect(() => {
    const tab = new URLSearchParams(window.location.search).get("tab");
    const index = blogVersions.findIndex(({ id }) => id === tab);
    if (index !== -1) {
      // 정적 페이지라 서버에서는 주소의 쿼리를 알 수 없다
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveIndex(index);
    }
  }, []);

  const selectTab = (index: number) => {
    setActiveIndex(index);
    window.history.replaceState(null, "", `?tab=${blogVersions[index].id}`);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) {
      return;
    }

    event.preventDefault();
    const nextIndex =
      (activeIndex + step + blogVersions.length) % blogVersions.length;
    selectTab(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label="시기"
        className="mb-[1.5rem] flex flex-wrap gap-[0.5rem]"
        onKeyDown={handleKeyDown}
      >
        {blogVersions.map(({ id, start, platform }, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-controls={`panel-${id}`}
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectTab(index)}
              className={cn(
                "rounded-full border px-[1rem] py-[0.5rem] text-sm font-medium transition-colors",
                isActive
                  ? "border-slate-800 bg-slate-800 text-white"
                  : "border-gray-1 hover:border-slate-800",
              )}
            >
              <span className="mr-[0.4rem] tabular-nums opacity-60">
                {formatMonth(start)}
              </span>
              {platform}
            </button>
          );
        })}
      </div>

      {blogVersions.map((version, index) => (
        <div
          key={version.id}
          role="tabpanel"
          id={`panel-${version.id}`}
          aria-labelledby={`tab-${version.id}`}
          hidden={index !== activeIndex}
          className="overflow-hidden rounded-[0.8rem] border border-gray-1"
        >
          {version.image ? (
            <Image
              src={version.image}
              alt={version.imageAlt}
              width={1000}
              height={570}
              preload={index === 0}
              fetchPriority={index === 0 ? "high" : undefined}
              sizes="(max-width: 599px) 100vw, 50rem"
              className="h-auto w-full border-b border-gray-1"
            />
          ) : (
            version.link && (
              <BlogLivePreview
                src={version.link.href}
                label={version.imageAlt}
              />
            )
          )}

          <div className="p-[1.3rem]">
            <p className="text-sm text-gray-6">
              {version.id} · {formatMonth(version.start)} –{" "}
              {version.end ? formatMonth(version.end) : "지금"} ·{" "}
              {version.stack}
            </p>
            <h2 className="mt-[0.2rem] mb-[0.4rem] text-xl font-bold tracking-tight">
              {version.title}
            </h2>
            <p className="text-base leading-relaxed">{version.description}</p>
            {version.link && (
              <a
                href={version.link.href}
                className="mt-[0.7rem] inline-block text-sm text-primary-blue underline-offset-4 hover:underline"
              >
                {version.link.label} →
              </a>
            )}
          </div>
        </div>
      ))}
    </>
  );
};

export default BlogHistoryTabs;
