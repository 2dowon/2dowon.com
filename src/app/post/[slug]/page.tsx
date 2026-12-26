import "@/styles/code.css";
import "@/styles/prose.css";

import { baseOpenGraph } from "@/data/site.const";
import Giscus from "@/components/Giscus";
import CustomMDX from "@/components/mdx/CustomMdx";
import AuthorCard from "@/components/post/AuthorCard";
import RelatedPosts from "@/components/post/RelatedPosts";
import TableOfContents from "@/components/post/TableOfContents";
import TagList from "@/components/post/TagList";
import { formatDate } from "@/utils/date.util";
import { getPost, getPosts, getReadingMinutes } from "@/utils/mdx.utils";
import { getTableOfContents } from "@/utils/toc.util";
import { notFound } from "next/navigation";

interface IPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: IPostPageProps) {
  const { slug } = await params;

  const post = getPosts().find((post) => post.slug === slug);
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

export const dynamic = "force-static";
export const revalidate = false;

export async function generateStaticParams() {
  const posts = getPosts();

  const blogPostList: { slug: string }[] = [];
  for (const { slug } of posts) {
    blogPostList.push({ slug });
  }

  return blogPostList;
}

export default async function PostPage({ params }: IPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  const { metadata, content } = post ?? {};
  const { title = "", date = "", tags = [] } = metadata ?? {};

  if (!post) {
    notFound();
  }

  const tableOfContents = getTableOfContents(content!);

  return (
    <section className="relative mx-[1rem] my-[1.5rem] pc:mx-auto pc:my-[3rem] pc:w-[50rem]">
      <div className="pb-[1rem] md:pb-[1.5rem]">
        <h1 className="title text-2xl font-bold md:text-3xl">{title}</h1>

        <p className="mt-[0.5rem] text-sm text-zinc-600 pc:mt-[1rem]">
          {formatDate(date)} · {getReadingMinutes(content!)}분
        </p>

        <TagList tags={tags} className="mt-[0.7rem]" />
      </div>

      <TableOfContents items={tableOfContents} />

      <article className="prose">
        <CustomMDX source={content!} />
      </article>

      <AuthorCard className="mt-[5rem]" />
      <RelatedPosts slug={slug} className="mt-[3rem]" />

      <Giscus />
    </section>
  );
}
