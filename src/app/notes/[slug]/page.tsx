import "@/styles/code.css";
import "@/styles/prose.css";

import Giscus from "@/components/Giscus";
import PageContainer from "@/components/layout/PageContainer";
import CustomMdx from "@/components/mdx/CustomMdx";
import { baseOpenGraph } from "@/data/site.const";
import { getTagLabel } from "@/data/tag.const";
import { formatDate } from "@/utils/date.util";
import { getReadingMinutes } from "@/utils/mdx.utils";
import { getNote, getNotes } from "@/utils/note.util";
import { notFound } from "next/navigation";

interface INotePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: INotePageProps) {
  const { slug } = await params;

  // 파일 이름이 한글이면 주소에서는 인코딩되어 들어온다
  const note = getNote(decodeURIComponent(slug));
  if (!note) {
    return;
  }

  const { title, date: publishedTime } = note.metadata;

  return {
    title,
    openGraph: {
      ...baseOpenGraph,
      // 비워 두면 "| 2dowon"이 붙은 제목이 들어간다
      title,
      type: "article",
      publishedTime,
    },
  };
}

// 짧은 글은 모두 빌드할 때 만들어지므로 그 밖의 주소는 바로 404로 보낸다
export const dynamicParams = false;

export function generateStaticParams() {
  return getNotes().map(({ slug }) => ({ slug }));
}

export default async function NotePage({ params }: INotePageProps) {
  const { slug } = await params;
  const note = getNote(decodeURIComponent(slug));
  if (!note) {
    notFound();
  }

  const { metadata, content } = note;
  const { title, date, tags } = metadata;

  return (
    <PageContainer>
      <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>

      <p className="mt-[0.5rem] text-sm text-zinc-600 pc:mt-[1rem]">
        {formatDate(date)} · {getReadingMinutes(content)}분
        {/* 태그 화면에는 글만 모으므로 링크 없이 이름만 적는다 */}
        {tags.length > 0 &&
          ` · ${tags.map((tag) => `#${getTagLabel(tag)}`).join(" ")}`}
      </p>

      <article className="prose">
        <CustomMdx source={content} />
      </article>

      <Giscus />
    </PageContainer>
  );
}
