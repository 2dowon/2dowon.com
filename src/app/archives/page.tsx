import Title from "@/components/common/Title";
import PageContainer from "@/components/layout/PageContainer";
import ArchivePostList from "@/components/post/ArchivePostList";
import TagFilter from "@/components/post/TagFilter";
import { getPosts } from "@/utils/mdx.utils";

export const metadata = {
  title: "Archives",
  //   description: "Read my archives.",
};

export default function Page() {
  return (
    <PageContainer>
      <Title>Archives</Title>

      <TagFilter className="mb-[3rem]" />

      <ArchivePostList posts={getPosts()} />
    </PageContainer>
  );
}
