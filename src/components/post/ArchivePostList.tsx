import { IPost } from "@/utils/interfaces/mdx.interface";
import ArchivePostItem from "./ArchivePostItem";

const ArchivePostList = ({ posts }: { posts: IPost[] }) => {
  return (
    <div className="flex flex-col space-y-[0.5rem] md:space-y-[1rem]">
      {posts.map((post) => (
        <ArchivePostItem key={`archive_post_${post.slug}`} post={post} />
      ))}
    </div>
  );
};

export default ArchivePostList;
