import * as articleComponents from "@/components/article";
import AutoLink from "@/components/common/AutoLink";
import { slugify } from "@/utils/toc.util";
import { evaluate } from "@mdx-js/mdx";
import { MDXComponents } from "mdx/types";
import { isValidElement, type ReactNode } from "react";
import * as runtime from "react/jsx-runtime";
import rehypePrettyCode, { type Options } from "rehype-pretty-code";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import remarkUnwrapImages from "remark-unwrap-images";
import Callout from "./Callout";
import CustomImage from "./CustomImage";

/** `## \`code\` 제목`처럼 인라인 요소가 섞인 헤딩에서도 순수 텍스트만 뽑아낸다. */
function getTextFromChildren(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return children.toString();
  }

  if (Array.isArray(children)) {
    return children.map(getTextFromChildren).join("");
  }

  if (isValidElement<{ children?: ReactNode }>(children)) {
    return getTextFromChildren(children.props.children);
  }

  return "";
}

function createHeading(Tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") {
  const Heading = ({ children }: { children?: ReactNode }) => {
    const slug = slugify(getTextFromChildren(children));

    return (
      <Tag id={slug}>
        <a href={`#${slug}`} className="anchor" />
        {children}
      </Tag>
    );
  };

  Heading.displayName = `Heading(${Tag})`;

  return Heading;
}

const components: MDXComponents = {
  h1: createHeading("h1"),
  h2: createHeading("h2"),
  h3: createHeading("h3"),
  h4: createHeading("h4"),
  h5: createHeading("h5"),
  h6: createHeading("h6"),
  a: AutoLink,
  hr: () => <hr className="my-[3rem]" />,
  Callout,
  ...articleComponents,
};

const prettyCodeOptions: Options = {
  keepBackground: true,
  theme: "github-dark-default",
};

const CustomMdx = async ({
  source,
  postSlug,
}: {
  source: string;
  /** 본문의 `./그림.png`를 찾을 글 폴더 */
  postSlug?: string;
}) => {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkUnwrapImages, remarkGfm, remarkBreaks],
    rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
  });

  return (
    <Content
      components={{
        ...components,
        img: (props) => <CustomImage {...props} postSlug={postSlug} />,
      }}
    />
  );
};

export default CustomMdx;
