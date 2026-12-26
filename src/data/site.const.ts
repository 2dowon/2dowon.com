import type { Metadata } from "next";

export const siteConfig = {
  title: "2dowon blog",
  description: "깊이 파기 위해 넓게 삽질하는 공간입니다.",
  menus: [
    {
      label: "Timeline",
      path: "/timeline",
    },
    {
      label: "Archives",
      path: "/archives",
    },
    {
      label: "Notes",
      path: "/notes",
    },
    {
      label: "About",
      path: "/about",
    },
  ],
};

/**
 * 모든 페이지가 함께 쓰는 Open Graph 값.
 * 페이지에서 openGraph를 정의하면 레이아웃 값이 통째로 사라지므로 이 값을 함께 펼쳐 넣는다.
 * 제목과 설명은 비워 두면 Next.js가 그 페이지의 title과 description으로 채운다.
 */
export const baseOpenGraph = {
  siteName: siteConfig.title,
  locale: "ko_KR",
  // canonical처럼 현재 경로 기준 상대 주소다
  url: "./",
} satisfies Metadata["openGraph"];
