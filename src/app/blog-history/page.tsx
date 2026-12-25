import Title from "@/components/common/Title";
import BlogHistoryTabs from "./BlogHistoryTabs";

export const metadata = {
  title: "Blog History",
  description: "2020년부터 지금까지 옮겨 다닌 네 번의 블로그 이야기",
};

export default function Page() {
  return (
    <section className="mx-[1rem] mb-[10rem] mt-[2rem] pc:mx-auto pc:mt-[3rem] pc:w-[50rem]">
      <Title>Blog History</Title>

      <p className="mb-[2rem] text-base leading-relaxed">
        2020년부터 플랫폼을 바꿔 가며 네 번의 블로그를 만들었습니다.
      </p>

      <BlogHistoryTabs />
    </section>
  );
}
