import { siteConfig } from "@/data/site.const";
import {
  COVER_TITLE_LINE_HEIGHT,
  COVER_TITLE_WIDTH,
  fitCoverTitle,
} from "@/utils/cover.util";
import { formatDate } from "@/utils/date.util";
import { getPost, getPosts } from "@/utils/mdx.utils";
import { readFile } from "fs/promises";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import path from "path";

interface ICoverRouteProps {
  params: Promise<{ slug: string }>;
}

const FONT_PATH = path.join(process.cwd(), "assets/fonts/Pretendard-Bold.otf");
const LOGO_PATH = path.join(process.cwd(), "public/static/images/logo.png");

// 이미지는 모두 빌드할 때 만들어 두고, 그 밖의 주소는 바로 404로 보낸다
export const dynamic = "force-static";
export const dynamicParams = false;

// 썸네일을 적은 글도 함께 만들어, 글꼴이나 경로가 깨지면 새 글을 쓰기 전에 빌드에서 드러나게 한다
export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

/** thumbnail을 적지 않은 글의 썸네일. 제목과 날짜로 만든다 */
export async function GET(_request: Request, { params }: ICoverRouteProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    notFound();
  }

  const { title, date } = post.metadata;
  const [font, logo] = await Promise.all([
    readFile(FONT_PATH),
    readFile(LOGO_PATH, "base64"),
  ]);

  const { words, fontSize, maxLines } = fitCoverTitle(title);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        // 목록에서는 16:9로 보여 양옆이 40px씩 잘리므로 좌우를 넉넉히 비운다
        padding: "64px 100px",
        borderBottom: "16px solid #3b82f6",
        backgroundColor: "#fff",
        fontFamily: "Pretendard",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${logo}`}
          alt=""
          width={72}
          height={72}
        />
        <span style={{ fontSize: 34, color: "#717276" }}>
          {siteConfig.title}
        </span>
      </div>

      {/* 한글은 글자 사이 어디서나 줄이 바뀌므로 단어마다 따로 담아 단어 사이에서만 바뀌게 한다 */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          columnGap: "0.23em",
          width: COVER_TITLE_WIDTH,
          maxHeight: fontSize * COVER_TITLE_LINE_HEIGHT * maxLines,
          overflow: "hidden",
          fontSize,
          lineHeight: COVER_TITLE_LINE_HEIGHT,
          color: "#020817",
        }}
      >
        {words.map((word, index) => (
          <span key={index} style={{ wordBreak: "break-word" }}>
            {word}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", fontSize: 34, color: "#3b82f6" }}>
        {formatDate(date)}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Pretendard", data: font, weight: 700 }],
    },
  );
}
