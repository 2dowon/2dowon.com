import { careers } from "@/app/about/resume.const";
import Image from "@/components/common/Image";
import { cn } from "@/lib/utils";
import {
  githubLink,
  linkedinLink,
  profileImageLink,
  rssPath,
} from "@/utils/const/url.const";
import Link from "next/link";

const authorLinks = [
  { label: "GitHub", href: githubLink },
  { label: "LinkedIn", href: linkedinLink },
  { label: "RSS", href: rssPath },
];

const AuthorCard = ({ className }: { className?: string }) => {
  const { role, company } = careers[0];

  return (
    <aside
      aria-label="글쓴이"
      className={cn(
        "flex items-center gap-x-[1rem] border-t border-gray-1 pt-[2rem]",
        className,
      )}
    >
      <Image
        src={profileImageLink}
        alt=""
        width={112}
        height={112}
        className="h-[3.5rem] w-[3.5rem] shrink-0 rounded-full object-cover"
      />

      <div>
        <Link
          href="/about"
          className="font-bold underline-offset-4 hover:underline"
        >
          이도원
        </Link>
        <p className="text-sm text-gray-6">
          {role} at {company}
        </p>
        <ul className="mt-[0.2rem] flex gap-x-[0.8rem] text-sm text-gray-6">
          {authorLinks.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className="underline-offset-4 hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default AuthorCard;
