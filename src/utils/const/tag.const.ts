/**
 * 태그 slug(URL·프론트매터에 쓰는 값)에 대한 표시 이름.
 * 한글로 부르는 게 자연스러운 태그와 대소문자를 살려야 하는 태그를 여기서 관리한다.
 * 매핑이 없으면 slug를 그대로 보여준다.
 */
export const tagDisplayNames: Record<string, string> = {
  retrospect: "회고",
  mentoring: "멘토링",
  performance: "Performance",
  javascript: "JavaScript",
  typescript: "TypeScript",
  react: "React",
  "next.js": "Next.js",
  flutter: "Flutter",
  git: "Git",
  seo: "SEO",
};

export function getTagLabel(tag: string): string {
  return tagDisplayNames[tag] ?? tag;
}
