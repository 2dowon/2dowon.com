import SubTitle from "@/components/common/SubTitle";
import Title from "@/components/common/Title";
import SubHeader from "@/components/layout/SubHeader";
import ArchivePostItem from "@/components/post/ArchivePostItem";
import TagList from "@/components/post/TagList";
import { getTagLabel } from "@/utils/const/tag.const";
import { getPosts, getPostsByTag, getTags } from "@/utils/mdx.utils";
import { notFound } from "next/navigation";

interface ITagPageProps {
  params: { tag: string };
}

export function generateStaticParams() {
  return getTags().map(({ name }) => ({ tag: name }));
}

export function generateMetadata({ params }: ITagPageProps) {
  const label = getTagLabel(decodeURIComponent(params.tag));

  return {
    title: `#${label}`,
    description: `${label} 태그가 붙은 글 목록`,
  };
}

export default function Page({ params }: ITagPageProps) {
  const tag = decodeURIComponent(params.tag);
  const posts = getPostsByTag(tag);

  if (posts.length === 0) {
    notFound();
  }

  const tags = getTags();
  const countMap = Object.fromEntries(
    tags.map(({ name, count }) => [name, count]),
  );

  return (
    <section className="mx-[1rem] mb-[10rem] pc:mx-auto pc:w-[50rem]">
      <SubHeader />

      <Title>#{getTagLabel(tag)}</Title>

      <TagList
        tags={tags.map(({ name }) => name)}
        activeTag={tag}
        countMap={countMap}
        allCount={getPosts().length}
        className="mb-[3rem]"
      />

      <SubTitle>{posts.length}개의 글</SubTitle>
      <div className="flex flex-col space-y-[0.5rem] md:space-y-[1rem]">
        {posts
          .sort((a, b) =>
            new Date(a.metadata.date) > new Date(b.metadata.date) ? -1 : 1,
          )
          .map((post) => (
            <ArchivePostItem key={`tag_post_${post.slug}`} post={post} />
          ))}
      </div>
    </section>
  );
}
