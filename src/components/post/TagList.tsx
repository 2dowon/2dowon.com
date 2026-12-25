import { cn } from "@/lib/utils";
import { getTagLabel } from "@/utils/const/tag.const";
import Link from "next/link";

interface ITagListProps {
  tags: string[];
  className?: string;
}

const TagList = ({ tags, className }: ITagListProps) => {
  if (tags.length === 0) {
    return null;
  }

  return (
    <ul className={cn("flex flex-wrap gap-[0.4rem]", className)}>
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={`/tags/${encodeURIComponent(tag)}`}
            className="inline-block rounded-[0.3rem] bg-slate-100 px-[0.5rem] py-[0.15rem] text-xs text-gray-4 transition hover:bg-slate-200"
          >
            #{getTagLabel(tag)}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default TagList;
