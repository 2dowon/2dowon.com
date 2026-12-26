import { baseUrl } from "./url.const";

interface IPeriod {
  /** 시작 월 (YYYY-MM) */
  start: string;
  /** 끝난 월. 지금도 이어지고 있으면 비워 둔다 */
  end?: string;
}

export interface ICareer extends IPeriod {
  company: string;
  companyLink: string;
  companyLogo: string;
  role: string;
  summary: string;
}

export interface IProject extends IPeriod {
  title: string;
  titleLink?: string;
  description: string;
  /** 다른 활동에 포함된 프로젝트라 타임라인에는 따로 싣지 않는다 */
  hideInTimeline?: boolean;
}

export interface IHistoryItem extends IPeriod {
  content: string;
  /** 타임라인에서 시작 시점에 붙일 제목 */
  startTitle: string;
  /** 타임라인에서 끝난 시점에 붙일 제목. 없으면 싣지 않는다 */
  endTitle?: string;
}

export const careers: ICareer[] = [
  {
    company: "모두싸인",
    companyLink: "https://modusign.co.kr/",
    companyLogo: "/static/images/company/modusign.png",
    role: "Frontend Engineer",
    start: "2025-04",
    summary: "AI 계약 관리(CLM) 프로덕트 '캐비닛'의 웹 프론트엔드",
  },
  {
    company: "노써치",
    companyLink: "https://nosearch.com/",
    companyLogo: "/static/images/company/nosearch.png",
    role: "Frontend Developer",
    start: "2021-12",
    end: "2024-12",
    summary: "가전 리뷰 미디어 커머스",
  },
];

export const projects: IProject[] = [
  {
    title: "2dowon.com",
    titleLink: baseUrl,
    start: "2024-09",
    description: "직접 만들어 운영 중인 기술 블로그",
  },
  {
    title: "Goodsduck",
    titleLink: "https://youtu.be/CPJONwdI1OA",
    start: "2021-06",
    end: "2021-11",
    description: "아이돌 굿즈 중고 거래 플랫폼 (소프트웨어 마에스트로 12기)",
    hideInTimeline: true,
  },
];

export const skills = [
  "TypeScript, React, Next.js, TanStack Query, TailwindCSS",
  "Vitest, Testing Library, Storybook",
  "Flutter, Vercel, Supabase",
];

export const activities: IHistoryItem[] = [
  {
    start: "2022-06",
    end: "2024-06",
    content: "소프트웨어 마에스트로 엑스퍼트 1~3기",
    startTitle: "소프트웨어 마에스트로 엑스퍼트 활동 시작",
  },
  {
    start: "2021-04",
    end: "2021-11",
    content: "소프트웨어 마에스트로 12기 수료",
    startTitle: "소프트웨어 마에스트로 12기 연수 시작",
  },
];

export const educations: IHistoryItem[] = [
  {
    start: "2024-03",
    content: "한국방송통신대학교 컴퓨터과학과",
    startTitle: "한국방송통신대학교 컴퓨터과학과 편입",
  },
  {
    start: "2015-03",
    end: "2020-02",
    content: "숭실대학교 정보사회학과 / 언론홍보학과",
    startTitle: "숭실대학교 입학",
    endTitle: "숭실대학교 졸업",
  },
];
