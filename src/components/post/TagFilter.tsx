import { cn } from "@/lib/utils";
import { getTagLabel } from "@/utils/const/tag.const";
import { getPosts, getTags } from "@/utils/mdx.utils";
import Link from "next/link";

interface ITagFilterProps {
  /** 현재 보고 있는 태그. 없으면 "All"을 강조한다 */
  activeTag?: string;
  className?: string;
}

interface ITagFilterItemProps {
  href: string;
  label: string;
  count: number;
  isActive: boolean;
}

const TagFilterItem = ({
  href,
  label,
  count,
  isActive,
}: ITagFilterItemProps) => (
  <li>
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "underline-offset-4 hover:underline",
        isActive && "font-bold",
      )}
    >
      {label}
      <sup className="-top-[0.75em] ml-[0.05rem] text-[0.65em]">({count})</sup>
    </Link>
  </li>
);

/** 전체 태그를 글 수와 함께 늘어놓고, 누르면 그 태그의 글 목록으로 이동한다 */
const TagFilter = ({ activeTag, className }: ITagFilterProps) => {
  return (
    <ul
      className={cn(
        "flex flex-wrap gap-x-[0.7rem] gap-y-[0.5rem] text-base md:text-lg",
        className,
      )}
    >
      <TagFilterItem
        href="/archives"
        label="All"
        count={getPosts().length}
        isActive={!activeTag}
      />

      {getTags().map(({ name, count }) => (
        <TagFilterItem
          key={name}
          href={`/tags/${encodeURIComponent(name)}`}
          label={getTagLabel(name)}
          count={count}
          isActive={name === activeTag}
        />
      ))}
    </ul>
  );
};

export default TagFilter;
