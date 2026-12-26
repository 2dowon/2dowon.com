import AutoLink from "@/components/common/AutoLink";
import { slugify } from "@/utils/toc.util";
import { evaluate } from "@mdx-js/mdx";
import { MDXComponents } from "mdx/types";
import { createElement, isValidElement, type ReactNode } from "react";
import * as runtime from "react/jsx-runtime";
import rehypePrettyCode, { type Options } from "rehype-pretty-code";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import remarkUnwrapImages from "remark-unwrap-images";
import Callout from "./Callout";
import CustomCode from "./CustomCode";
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

function createHeading(level: 1 | 2 | 3 | 4 | 5 | 6) {
  const Heading = ({ children }: { children?: ReactNode }) => {
    const slug = slugify(getTextFromChildren(children));

    return createElement(
      `h${level}`,
      { id: slug },
      [
        createElement("a", {
          href: `#${slug}`,
          key: `link-${slug}`,
          className: "anchor",
        }),
      ],
      children,
    );
  };

  Heading.displayName = `Heading${level}`;

  return Heading;
}

const components: MDXComponents = {
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  a: AutoLink,
  img: CustomImage,
  pre: CustomCode,
  hr: ({ ...props }: React.HTMLAttributes<HTMLHRElement>) => (
    <hr aria-orientation="horizontal" {...props} className="my-[3rem]" />
  ),
  Callout,
};

const prettyCodeOptions: Options = {
  keepBackground: true,
  theme: "github-dark-default",
};

const CustomMdx = async ({ source }: { source?: string }) => {
  if (!source) {
    return null;
  }

  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkUnwrapImages, remarkGfm, remarkBreaks],
    rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
  });

  return <Content components={components} />;
};

export default CustomMdx;
