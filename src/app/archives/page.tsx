import Title from "@/components/common/Title";
import PostsByYear from "@/components/post/PostsByYear";
import TagList from "@/components/post/TagList";
import { getPosts, getTags } from "@/utils/mdx.utils";

export const metadata = {
  title: "Archives",
  //   description: "Read my archives.",
};

export default function Page() {
  const posts = getPosts();
  const tags = getTags();

  return (
    <section className="mx-[1rem] mb-[10rem] mt-[2rem] pc:mx-auto pc:mt-[3rem] pc:w-[50rem]">
      <Title>Archives</Title>

      <TagList
        tags={tags.map(({ name }) => name)}
        countMap={Object.fromEntries(
          tags.map(({ name, count }) => [name, count]),
        )}
        allCount={posts.length}
        className="mb-[3rem]"
      />

      <PostsByYear posts={posts} />
    </section>
  );
}
