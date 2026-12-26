import Link from "next/link";

/** 사이트 안의 주소는 화면 전환으로, 바깥 주소는 새 탭으로 연다 */
const AutoLink = ({ href = "", ...props }: React.ComponentProps<"a">) => {
  if (href.startsWith("/")) {
    return <Link href={href} {...props} />;
  }

  if (href.startsWith("#")) {
    return <a href={href} {...props} />;
  }

  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
};

export default AutoLink;
