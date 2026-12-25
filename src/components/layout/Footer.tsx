import {
  email,
  githubLink,
  linkedinLink,
  rssPath,
} from "@/utils/const/url.const";

const footerLinks = [
  { label: "GitHub", href: githubLink },
  { label: "LinkedIn", href: linkedinLink },
  { label: "Email", href: `mailto:${email}` },
  { label: "RSS", href: rssPath },
  { label: "Blog History", href: "/blog-history" },
];

const Footer = () => {
  return (
    <footer className="py-[2rem] text-center text-sm text-slate-500">
      <ul className="mb-[0.7rem] flex flex-wrap justify-center gap-x-[1rem] gap-y-[0.3rem]">
        {footerLinks.map(({ label, href }) => (
          <li key={label}>
            <a href={href} className="underline-offset-4 hover:underline">
              {label}
            </a>
          </li>
        ))}
      </ul>
      © {new Date().getFullYear()}. 2dowon all rights reserved.
    </footer>
  );
};

export default Footer;
