"use client";

import { useEffect, useRef, useState } from "react";

/** iframe 안에서 데스크톱 화면이 나오도록 이 크기로 띄운 뒤 카드 너비에 맞춰 줄인다 */
const VIEW_WIDTH = 1280;
const VIEW_HEIGHT = 730;

const BlogLivePreview = ({ src, label }: { src: string; label: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      // 닫힌 탭은 너비가 0이다. 탭을 처음 열 때 iframe을 불러오고, 닫아도 그대로 둔다
      if (width > 0) {
        setScale(width / VIEW_WIDTH);
      }
    });
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={label}
      className="aspect-[1000/570] overflow-hidden border-b border-gray-1"
    >
      {scale !== null && (
        <iframe
          src={src}
          title={label}
          width={VIEW_WIDTH}
          height={VIEW_HEIGHT}
          scrolling="no"
          tabIndex={-1}
          inert
          className="max-w-none origin-top-left"
          style={{ transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
};

export default BlogLivePreview;
