"use client";

import { siteConfig } from "@/data/site.const";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const isCurrentMenu = (path: string, pathname: string) =>
  pathname === path ||
  pathname.startsWith(`${path}/`) ||
  // 태그 목록은 Archives에서 이어지는 화면이다
  (path === "/archives" && pathname.startsWith("/tags/"));

const HeaderNav = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="주 메뉴" className="flex items-center pc:gap-x-[0.3rem]">
      {siteConfig.menus.map(({ label, path }) => {
        const isCurrent = isCurrentMenu(path, pathname);

        return (
          <Link
            key={label}
            href={path}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "rounded-[0.4rem] px-[0.35rem] py-[0.3rem] text-sm font-semibold tracking-tight transition-colors hover:bg-slate-100 pc:px-[0.5rem] pc:text-base",
              isCurrent ? "text-black" : "text-gray-6",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
};

export default HeaderNav;
