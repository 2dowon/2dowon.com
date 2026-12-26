import VisitAnalytics from "@/components/common/VisitAnalytics";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { baseOpenGraph, siteConfig } from "@/data/site.const";
import { baseUrl, rssPath } from "@/data/url.const";
import "@/styles/global.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: siteConfig.title,
    template: "%s | 2dowon",
  },
  description: siteConfig.description,
  alternates: {
    // 현재 경로 기준 상대 주소라 페이지마다 자기 자신을 가리킨다
    canonical: "./",
    types: { "application/rss+xml": rssPath },
  },
  openGraph: { ...baseOpenGraph, type: "website" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <meta
          name="google-site-verification"
          content="IXiQxAJ0algRhNn6Rul4WGs668_anc--ScYGpVNRc6w"
        />
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.8/dist/web/variable/pretendardvariable-dynamic-subset.css"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <VisitAnalytics />
      </body>
    </html>
  );
}
