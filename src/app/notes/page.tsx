import SubTitle from "@/components/common/SubTitle";
import Title from "@/components/common/Title";
import PageContainer from "@/components/layout/PageContainer";
import ArchivePostItem from "@/components/post/ArchivePostItem";
import { tilPosts } from "@/data/tilPosts.const";
import { getNotes } from "@/utils/note.util";

export const metadata = {
  title: "Notes",
  description: "짧은 글과 2020~2022년에 쓴 TIL 목록",
};

export default function Page() {
  const notes = getNotes();
  const tilPostsByYear = Map.groupBy(tilPosts, ({ date }) => date.slice(0, 4));

  return (
    <PageContainer>
      <Title>Notes</Title>

      {notes.length > 0 && (
        <div className="mb-[4rem] flex flex-col space-y-[0.5rem] md:space-y-[1rem]">
          {notes.map(({ slug, metadata }) => (
            <ArchivePostItem
              key={slug}
              href={`/notes/${slug}`}
              title={metadata.title}
              date={metadata.date}
            />
          ))}
        </div>
      )}

      <section>
        <SubTitle>예전 TIL</SubTitle>

        <div className="space-y-[0.8rem]">
          {[...tilPostsByYear].map(([year, posts]) => (
            <details key={year}>
              <summary className="w-fit cursor-pointer font-semibold underline-offset-4 hover:underline">
                {year}년 · 글 {posts.length}편
              </summary>

              <div className="mt-[0.8rem] mb-[1.5rem] flex flex-col space-y-[0.5rem] md:space-y-[1rem]">
                {posts.map(({ href, title, date }) => (
                  <ArchivePostItem
                    key={href}
                    href={href}
                    title={title}
                    date={date}
                  />
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>
    </PageContainer>
  );
}
