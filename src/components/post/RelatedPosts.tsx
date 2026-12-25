import Image from "@/components/common/Image";
import { cn } from "@/lib/utils";
import { getRelatedPosts } from "@/utils/mdx.utils";
import Link from "next/link";

const RelatedPosts = ({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) => {
  return (
    <section className={cn(className)}>
      <h2 className="mb-[1rem] text-lg font-bold">관련 글</h2>

      <ul className="grid gap-[1rem] pc:grid-cols-3">
        {getRelatedPosts(slug).map(({ slug: relatedSlug, metadata }) => (
          <li key={relatedSlug}>
            <Link
              href={`/post/${relatedSlug}`}
              className="group flex items-center gap-[0.8rem] pc:flex-col pc:items-stretch"
            >
              <div className="relative aspect-video w-[7rem] shrink-0 overflow-hidden rounded-[0.4rem] border border-gray-2 pc:w-full">
                <Image
                  src={metadata.thumbnail}
                  alt=""
                  fill
                  sizes="(max-width: 599px) 7rem, 16rem"
                  className="object-cover"
                />
              </div>
              <p className="text-sm font-bold underline-offset-4 group-hover:underline">
                {metadata.title}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default RelatedPosts;
