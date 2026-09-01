import Title from "@/components/common/Title";
import SubHeader from "@/components/layout/SubHeader";
import PostsByYear from "@/components/post/PostsByYear";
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

      <p className="mb-[1rem] text-sm text-gray-4">{posts.length}개의 글</p>

      <PostsByYear posts={posts} />
    </section>
  );
}
