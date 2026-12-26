import "@/styles/code.css";
import "@/styles/prose.css";

import Giscus from "@/components/Giscus";
import CustomMdx from "@/components/mdx/CustomMdx";
import AuthorCard from "@/components/post/AuthorCard";
import RelatedPosts from "@/components/post/RelatedPosts";
import TableOfContents from "@/components/post/TableOfContents";
import TagList from "@/components/post/TagList";
import { baseOpenGraph } from "@/data/site.const";
import { formatDate } from "@/utils/date.util";
import { getPost, getPosts, getReadingInfo } from "@/utils/mdx.utils";
import { notFound } from "next/navigation";

interface IPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: IPostPageProps) {
  // 파일 이름이 한글이면 주소에서는 인코딩되어 들어온다
  const slug = decodeURIComponent((await params).slug);

  const post = getPost(slug);
  if (!post) {
    return;
  }

  const {
    title,
    date: publishedTime,
    summary: description,
    thumbnail,
  } = post.metadata;

  return {
    title,
    description,
    openGraph: {
      ...baseOpenGraph,
      // 비워 두면 "| 2dowon"이 붙은 제목이 들어간다
      title,
      type: "article",
      publishedTime,
      images: [{ url: thumbnail }],
    },
  };
}

// 글은 모두 빌드할 때 만들어지므로 그 밖의 주소는 바로 404로 보낸다
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export default async function PostPage({ params }: IPostPageProps) {
  const slug = decodeURIComponent((await params).slug);
  const post = getPost(slug);
  if (!post) {
    notFound();
  }

  const { metadata, content } = post;
  const { title, date, tags } = metadata;
  const readingInfo = getReadingInfo(post.slug);

  return (
    <section className="relative mx-[1rem] my-[1.5rem] pc:mx-auto pc:my-[3rem] pc:w-[50rem]">
      <div className="pb-[1rem] md:pb-[1.5rem]">
        <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>

        <p className="mt-[0.5rem] text-sm text-zinc-600 pc:mt-[1rem]">
          {formatDate(date)} · {readingInfo?.readingMinutes}분
        </p>

        <TagList tags={tags} className="mt-[0.7rem]" />
      </div>

      <TableOfContents items={readingInfo?.toc ?? []} />

      <article className="prose">
        <CustomMdx source={content} postSlug={slug} />
      </article>

      <AuthorCard className="mt-[5rem]" />
      <RelatedPosts slug={slug} className="mt-[3rem]" />

      <Giscus />
    </section>
  );
}
