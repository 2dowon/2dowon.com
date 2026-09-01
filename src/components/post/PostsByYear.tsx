import { IPost } from "@/utils/interfaces/mdx.interface";
import { groupPostsByYear } from "@/utils/mdx.utils";
import ArchivePostItem from "./ArchivePostItem";

const PostsByYear = ({ posts }: { posts: IPost[] }) => {
  const postsByYear = groupPostsByYear(posts);

  return (
    <div className="space-y-[2.5rem]">
      {postsByYear.map(({ year, posts: yearPosts }) => (
        <section key={year}>
          <h2 className="mb-[0.7rem] text-lg font-bold text-black-10 dark:text-gray-5">{year}</h2>

          <div className="flex flex-col space-y-[0.5rem] md:space-y-[1rem]">
            {yearPosts.map((post) => (
              <ArchivePostItem key={`year_post_${post.slug}`} post={post} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default PostsByYear;
