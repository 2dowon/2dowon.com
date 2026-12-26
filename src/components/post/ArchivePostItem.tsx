import AutoLink from "@/components/common/AutoLink";
import { formatYYMMDD } from "@/utils/date.util";

interface IArchivePostItemProps {
  href: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
}

const ArchivePostItem = ({ href, title, date }: IArchivePostItemProps) => {
  return (
    <AutoLink href={href}>
      <div className="group flex items-center justify-between text-black-4">
        <p className="text-base break-all underline-offset-4 group-hover:underline">
          {title}
        </p>
        <p className="ml-[0.5rem] text-end text-xs md:text-sm">
          {formatYYMMDD(date)}
        </p>
      </div>
    </AutoLink>
  );
};

export default ArchivePostItem;
