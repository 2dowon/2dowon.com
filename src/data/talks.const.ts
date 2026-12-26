export interface ITalk {
  /** YYYY-MM-DD */
  date: string;
  title: string;
  href: string;
}

export const talks: ITalk[] = [
  {
    date: "2025-03-08",
    title: "쑥떡쑥떡 컨퍼런스",
    href: "/post/metoring-as-a-non-technical-developer",
  },
];
