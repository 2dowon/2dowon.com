import AutoLink from "@/components/common/AutoLink";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { getItemDescription, type ISearchItem } from "./searchItems.util";

interface ISearchResultItemProps extends Pick<
  React.ComponentProps<"a">,
  "id" | "onClick" | "onMouseMove"
> {
  item: ISearchItem;
  /** 지금 방향키로 고른 결과 */
  isActive: boolean;
}

const SearchResultItem = ({
  item,
  isActive,
  ...props
}: ISearchResultItemProps) => {
  const { type, title, date, href } = item;

  return (
    // 초점은 검색어 칸에 두고 방향키로 고르므로 Tab으로는 들르지 않는다
    <AutoLink
      href={href}
      role="option"
      aria-selected={isActive}
      tabIndex={-1}
      className={cn(
        "flex items-start gap-x-[0.7rem] rounded-[0.5rem] px-[0.5rem] py-[0.55rem]",
        isActive && "bg-slate-100",
      )}
      {...props}
    >
      <span
        className={cn(
          "w-[2.8rem] shrink-0 rounded-[0.3rem] border text-center text-xs leading-5 font-medium",
          type === "글"
            ? "border-slate-800 bg-slate-800 text-white"
            : "border-gray-2 bg-background text-gray-6",
        )}
      >
        {type}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-base leading-snug font-medium break-words break-keep">
          {title}
          {!href.startsWith("/") && (
            <ArrowUpRight
              role="img"
              aria-label="새 탭에서 열림"
              className="ml-[0.2rem] inline h-[0.9rem] w-[0.9rem] text-gray-5"
            />
          )}
        </span>
        <span className="mt-[0.1rem] block truncate text-sm text-gray-6">
          {getItemDescription(item)}
        </span>
      </span>

      <span className="shrink-0 text-sm leading-snug text-gray-6 tabular-nums">
        {date.slice(0, 4)}
      </span>
    </AutoLink>
  );
};

export default SearchResultItem;
