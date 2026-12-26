import Title from "@/components/common/Title";
import Link from "next/link";

export const metadata = {
  title: "페이지를 찾을 수 없습니다",
};

export default function NotFound() {
  return (
    <section className="mx-[1rem] mt-[2rem] mb-[10rem] pc:mx-auto pc:mt-[3rem] pc:w-[50rem]">
      <Title>404</Title>

      <p className="mb-[1rem] text-base leading-relaxed">
        페이지를 찾을 수 없습니다. 주소가 바뀌었거나 없는 페이지입니다.
      </p>

      <Link
        href="/"
        className="text-primary-blue underline-offset-4 hover:underline"
      >
        홈으로 가기 →
      </Link>
    </section>
  );
}
