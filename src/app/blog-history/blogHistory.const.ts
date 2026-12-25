export interface IBlogVersion {
  id: string;
  /** 시작 월 (YYYY.MM) */
  start: string;
  /** 끝난 월. 운영 중이면 비워 둔다 */
  end?: string;
  platform: string;
  stack: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  link: { label: string; href: string };
}

export const blogVersions: IBlogVersion[] = [
  {
    id: "v1",
    start: "2020.09",
    end: "2022.01",
    platform: "티스토리",
    stack: "Tistory",
    title: "개발 공부를 시작하며 연 첫 블로그",
    description:
      '첫 글은 "비전공자가 개발자가 되기 위해"입니다. 일상 글과 월간 회고를 올렸고, 마지막 글인 2022년 1월 회고에 다음 블로그로 옮기는 이야기가 담겨 있습니다.',
    image: "/static/images/blog-history/tistory.jpg",
    imageAlt: "티스토리 블로그 첫 화면",
    link: { label: "직접 가 보기", href: "https://dwon-lee.tistory.com/" },
  },
  {
    id: "v2",
    start: "2020.10",
    end: "2022.01",
    platform: "Gatsby",
    stack: "Gatsby, Netlify",
    title: "매일 배운 것을 따로 모은 TIL 블로그",
    description:
      "Jekyll로 만들다 실패하고 gatsby-starter-bee 테마로 성공했습니다. 티스토리와 함께 썼지만 Netlify 배포가 갑자기 막혔고, 검색이 없고 디자인이 흔해졌다는 아쉬움도 있어 떠났습니다.",
    image: "/static/images/blog-history/gatsby.jpg",
    imageAlt: "2022년 1월 회고 글에 남아 있는 Gatsby 블로그 캡처",
    link: {
      label: "캡처가 실린 글 보기",
      href: "https://dwon-lee.tistory.com/34",
    },
  },
  {
    id: "v3",
    start: "2022.01",
    end: "2022.05",
    platform: "Jekyll",
    stack: "Jekyll, GitHub Pages",
    title: "1년 전에 실패한 Jekyll에 다시 도전",
    description:
      "just-the-docs 테마를 고쳐 왼쪽 분류와 검색을 갖췄습니다. 이때 만든 파란 TDL 로고는 지금 로고의 파란 사각형과 닮았습니다.",
    image: "/static/images/blog-history/jekyll.jpg",
    imageAlt: "Jekyll 블로그 첫 화면",
    link: { label: "직접 가 보기", href: "https://2dowon.github.io/" },
  },
  {
    id: "v4",
    start: "2024.09",
    platform: "Next.js",
    stack: "Next.js",
    title: "테마 없이 직접 만든 지금의 블로그",
    description:
      "2024년 9월 18일에 첫 커밋을 했습니다. 썸네일 카드와 사진이 있는 홈으로 바뀌었고, 2026년에는 목차와 태그, 타임라인이 더해졌습니다.",
    image: "/static/images/blog-history/nextjs.jpg",
    imageAlt: "2026년의 2dowon.com 첫 화면",
    link: { label: "홈으로 가기", href: "/" },
  },
];
