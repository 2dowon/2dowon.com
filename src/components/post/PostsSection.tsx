import { getPosts } from "@/utils/mdx.utils";
import WritingPostItem from "./WritingPostItem";

const PostsSection = ({ className = "" }: { className?: string }) => {
  const posts = getPosts();

  return (
    <div className={className}>
      {posts.map((post, index) => (
        <WritingPostItem
          key={`writing_post_${post.slug}`}
          post={post}
          // 첫 화면에 보이는 첫 줄만 먼저 받는다
          priority={index < 2}
        />
      ))}
    </div>
  );
};

export default PostsSection;
