import fs from "fs";
import {
  PHASE_DEVELOPMENT_SERVER,
  PHASE_PRODUCTION_BUILD,
} from "next/constants.js";
import path from "path";

/**
 * 글 폴더의 이미지를 public에 맞춰 둔다. 주소는 mdx.utils.ts의 getPostImage와 같아야 한다.
 * 라우트로 내보낸 이미지는 next/image가 크기를 줄이지 못하고, 번들러로 불러오면 주소에
 * 해시가 붙어 옛 주소를 넘겨 줄 수 없어서 정적 파일로 둔다.
 */
const PUBLIC_POST_DIR = "public/static/post";

/** 글과 코드, .DS_Store 같은 숨김 파일은 내보내지 않는다 */
const isPublicFile = (filePath) =>
  !/^\.|\.(mdx|tsx?)$/.test(path.basename(filePath));

const copyPostImages = () =>
  fs.cpSync("post", PUBLIC_POST_DIR, { recursive: true, filter: isPublicFile });

/** 개발 중에 넣은 이미지도 바로 보이게 한다 */
const watchPostImages = () =>
  fs.watch("post", { recursive: true }, (_event, fileName) => {
    if (!isPublicFile(fileName)) {
      return;
    }

    try {
      copyPostImages();
    } catch {
      // 복사하는 사이에 파일이 옮겨지거나 지워진 것이라 다음 변경 때 다시 맞춰진다
    }
  });

/**
 * 글마다 폴더를 만들기 전에 쓰던 이미지 주소. 이미 공유된 링크가 깨지지 않게 새 주소로 넘긴다.
 * [글 주소, 옛 파일 이름의 앞부분]으로 적는다. 새 글은 적지 않는다.
 */
const movedPostImages = [
  ["goodbye-2023", "2023_cover|2024_[12356]"],
  ["metoring-as-a-non-technical-developer", "sookduck-conf"],
  ...[
    "a-review-of-bside-potenday-409",
    "detect-page-navigation-in-next-app-router",
    "do-you-use-clouser-often",
    "flutter-app-crashed-by-cached-network-image",
    "goodbye-soma-expert",
    "is-ssr-good-for-seo",
    "knou-2024",
    "open-good-modal-using-parallel-routes-and-intercepting-routes",
    "performance-optimization-with-hooks",
    "type-widening-and-type-narrowing",
  ].map((slug) => [slug, slug]),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
  // 이미지는 빌드할 때만 읽으므로 서버 함수에 담지 않는다. 글은 없는 태그 주소를 열 때 읽으므로 남긴다
  outputFileTracingExcludes: {
    "/*": [
      "./public/**/*",
      // Turbopack은 !(*.mdx) 같은 패턴을 모르고 대소문자를 가리므로 확장자를 모두 적는다
      "./post/**/*.{png,jpg,jpeg,gif,webp,avif,svg,PNG,JPG,JPEG}",
    ],
    // 자동 썸네일의 글꼴도 빌드할 때만 쓴다
    "/post/*/cover.png": ["./assets/**/*"],
  },
  redirects: () =>
    movedPostImages.map(([slug, prefix]) => ({
      source: `/static/images/post/writing/:file((?:${prefix}).+)`,
      destination: `/static/post/${slug}/:file`,
      permanent: true,
    })),
};

// Next가 한 프로세스에서 설정을 두 번 읽으므로 처음 한 번만 맞춘다
let isPrepared = false;

export default function getNextConfig(phase) {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  if (!isPrepared && (isDev || phase === PHASE_PRODUCTION_BUILD)) {
    isPrepared = true;
    // 지운 글의 이미지가 남지 않게 비우고 시작한다
    fs.rmSync(PUBLIC_POST_DIR, { recursive: true, force: true });
    copyPostImages();

    if (isDev) {
      watchPostImages();
    }
  }

  return nextConfig;
}
