import { getPosts } from "@/utils/mdx.utils";
import WritingPostItem from "./WritingPostItem";

const PostsSection = ({ className = "" }: { className?: string }) => {
  const posts = getPosts();

  return (
    <div className={className}>
      {posts.map((post) => (
        <WritingPostItem key={`writing_post_${post.slug}`} post={post} />
      ))}
    </div>
  );
};

export default PostsSection;
