"use client";

import { siteConfig } from "@/data/site.const";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const isCurrentMenu = (path: string, pathname: string) =>
  // 태그 목록은 Archives에서 이어지는 화면이다
  pathname === path || (path === "/archives" && pathname.startsWith("/tags/"));

const HeaderNav = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="주 메뉴" className="flex items-center gap-x-[0.3rem]">
      {siteConfig.menus.map(({ label, path }) => {
        const isCurrent = isCurrentMenu(path, pathname);

        return (
          <Link
            key={label}
            href={path}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "rounded-[0.4rem] px-[0.5rem] py-[0.3rem] text-base font-semibold tracking-tight transition-colors hover:bg-slate-100",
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
