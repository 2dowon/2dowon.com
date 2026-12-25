import { formatDate } from "@/utils/date.util";
import { IPost } from "@/utils/interfaces/mdx.interface";
import uniqueId from "lodash/uniqueId";
import Image from "next/image";
import Link from "next/link";

const WritingPostItem = ({
  post,
  priority = false,
}: {
  post: IPost;
  priority?: boolean;
}) => {
  const { slug, metadata } = post;
  const { title, summary, date, thumbnail } = metadata;

  return (
    <Link href={`/post/${slug}`} className="flex flex-col gap-y-[1rem]">
      <div className="group relative aspect-video h-auto w-full overflow-hidden rounded-[0.4rem] border border-gray-2 transition-transform duration-200 hover:-translate-y-[0.7rem] dark:border-none">
        <Image
          key={uniqueId("WritingPostThumbnail")}
          src={thumbnail}
          alt={`${title} post thumbnail`}
          fill
          sizes="(max-width: 599px) 100vw, 40vw"
          className="object-cover"
          preload={priority}
          fetchPriority={priority ? "high" : undefined}
        />
        <div className="absolute z-10 h-full w-full pc:group-hover:bg-black pc:group-hover:opacity-50" />
        <p className="invisible absolute bottom-[0.5rem] z-20 px-[1rem] text-base font-medium text-white pc:group-hover:visible">
          {summary}
        </p>
      </div>

      <div>
        <p className="mb-[0.5rem] text-end text-sm text-gray-6">
          {formatDate(date, false)}
        </p>
        <p className="text-base font-extrabold underline-offset-4">{title}</p>
        {/* 모바일은 hover가 없어 요약을 제목 아래에 보여준다 */}
        <p className="mt-[0.3rem] text-sm text-gray-6 pc:hidden">{summary}</p>
      </div>
      <></>
    </Link>
  );
};

export default WritingPostItem;
