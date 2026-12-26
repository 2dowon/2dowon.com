import { IPost } from "@/utils/interfaces/mdx.interface";
import ArchivePostItem from "./ArchivePostItem";

const ArchivePostList = ({ posts }: { posts: IPost[] }) => {
  return (
    <div className="flex flex-col space-y-[0.5rem] md:space-y-[1rem]">
      {posts.map(({ slug, metadata }) => (
        <ArchivePostItem
          key={`archive_post_${slug}`}
          href={`/post/${slug}`}
          title={metadata.title}
          date={metadata.date}
        />
      ))}
    </div>
  );
};

export default ArchivePostList;
