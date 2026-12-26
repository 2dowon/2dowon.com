import Title from "@/components/common/Title";
import ArchivePostList from "@/components/post/ArchivePostList";
import TagFilter from "@/components/post/TagFilter";
import { getPosts } from "@/utils/mdx.utils";

export const metadata = {
  title: "Archives",
  //   description: "Read my archives.",
};

export default function Page() {
  return (
    <section className="mx-[1rem] mt-[2rem] mb-[10rem] pc:mx-auto pc:mt-[3rem] pc:w-[50rem]">
      <Title>Archives</Title>

      <TagFilter className="mb-[3rem]" />

      <ArchivePostList posts={getPosts()} />
    </section>
  );
}
