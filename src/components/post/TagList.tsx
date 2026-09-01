import { cn } from "@/lib/utils";
import { getTagLabel } from "@/utils/const/tag.const";
import Link from "next/link";

interface ITagListProps {
  tags: string[];
  /** 강조할 태그 (태그 목록 페이지에서 현재 보고 있는 태그) */
  activeTag?: string;
  /** 태그 이름 뒤에 붙일 글 수 */
  countMap?: Record<string, number>;
  /** 전체 글 목록으로 돌아가는 "All" 태그를 앞에 붙인다 */
  allCount?: number;
  className?: string;
}

const tagClassName = (isActive: boolean) =>
  cn(
    "inline-block rounded-[0.3rem] px-[0.5rem] py-[0.15rem] text-xs transition",
    isActive
      ? "bg-slate-800 text-white"
      : "bg-slate-100 text-gray-4 hover:bg-slate-200",
  );

const TagCount = ({ count }: { count?: number }) => {
  if (count === undefined) {
    return null;
  }

  return <span className="ml-[0.3rem] opacity-60">{count}</span>;
};

const TagList = ({
  tags,
  activeTag,
  countMap,
  allCount,
  className,
}: ITagListProps) => {
  if (tags.length === 0) {
    return null;
  }

  return (
    <ul className={cn("flex flex-wrap gap-[0.4rem]", className)}>
      {allCount !== undefined && (
        <li>
          <Link href="/archives" className={tagClassName(!activeTag)}>
            All
            <TagCount count={allCount} />
          </Link>
        </li>
      )}

      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={`/tags/${encodeURIComponent(tag)}`}
            className={tagClassName(tag === activeTag)}
          >
            #{getTagLabel(tag)}
            <TagCount count={countMap?.[tag]} />
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default TagList;
