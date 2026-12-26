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
  // 본문 이미지의 크기는 빌드할 때만 읽으므로 서버 함수에 public을 담지 않는다
  outputFileTracingExcludes: {
    // 자동 썸네일의 글꼴도 빌드할 때만 쓴다
    "/post/*/cover.png": ["./assets/**/*"],
    "/post/*": ["./public/**/*"],
    "/notes/*": ["./public/**/*"],
  },
};

export default nextConfig;
