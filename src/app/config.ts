import { baseUrl } from "@/utils/const/url.const";

export const siteConfig = {
  url: baseUrl,
  title: "2down blog",
  description: "",
  copyright: "2dowon © All rights reserved.",
  since: 2024,
  googleAnalyticsId: "",
  author: {
    name: "DOWON LEE",
    photo: "https://avatars.githubusercontent.com/2dowon",
    bio: "Frontend Engineer",
  },
  menus: [
    {
      label: "Timeline",
      path: "/timeline",
    },
    {
      label: "Archives",
      path: "/archives",
    },
    {
      label: "About",
      path: "/about",
    },
  ],
};

// export const seoConfig: DefaultSeoProps = {
//   title: siteConfig.title,
//   description: siteConfig.description,
//   canonical: siteConfig.url,
//   openGraph: {
//     type: "website",
//     locale: "ko-KR",
//     url: siteConfig.url,
//     siteName: siteConfig.title,
//   },
//   additionalMetaTags: [
//     {
//       name: "author",
//       content: siteConfig.author.name,
//     },
//   ],
// };
