import type { PropsWithChildren } from "react";

/** 본문 너비(50rem)에 맞춘 페이지 영역 */
const PageContainer = ({ children }: PropsWithChildren) => {
  return (
    <section className="mx-[1rem] mt-[2rem] mb-[10rem] pc:mx-auto pc:mt-[3rem] pc:w-[50rem]">
      {children}
    </section>
  );
};

export default PageContainer;
