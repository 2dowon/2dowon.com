import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  email,
  githubLink,
  linkedinLink,
  profileImageLink,
} from "@/utils/const/url.const";
import Link from "next/link";
import Image from "../common/Image";
import ContactIcon from "./ContactIcon";

export type TContactsType = "github" | "linkedin" | "email" | "blogHistory";

interface IContact {
  key: TContactsType;
  link: string;
  tooltipText: string;
  iconClassName: string;
}

const contactsMap: IContact[] = [
  {
    key: "github",
    link: githubLink,
    tooltipText: "Github",
    iconClassName: "h-[1.3rem] w-[1.3rem]",
  },
  {
    key: "linkedin",
    link: linkedinLink,
    tooltipText: "LinkedIn",
    iconClassName: "h-[1.3rem] w-[1.3rem]",
  },
  {
    key: "email",
    link: `mailto:${email}`,
    tooltipText: email,
    iconClassName: "h-[1.5rem] w-[1.5rem]",
  },
  {
    key: "blogHistory",
    link: "/blog-history",
    tooltipText: "Blog History",
    iconClassName: "h-[1.5rem] w-[1.5rem]",
  },
];

const Profile = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex flex-col items-center gap-y-[1rem] ${className}`}>
      <Image
        src={profileImageLink}
        alt="profile"
        width={700}
        height={700}
        className="h-[7rem] w-[7rem] rounded-full object-contain"
      />

      <div className="flex flex-col items-center">
        <p className="text-2xl font-semibold text-black">이도원</p>

        <TooltipProvider delayDuration={0}>
          <div className="mt-[1rem] flex space-x-[1rem]">
            {contactsMap.map(({ key, link, tooltipText, iconClassName }) => {
              const isInternal = link.startsWith("/");

              return (
                <Tooltip key={key}>
                  <TooltipTrigger asChild>
                    <Link
                      href={link}
                      aria-label={tooltipText}
                      target={isInternal ? undefined : "_blank"}
                      rel={isInternal ? undefined : "noopener noreferrer"}
                    >
                      <ContactIcon
                        iconType={key}
                        iconClassName={iconClassName}
                      />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>{tooltipText}</p>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        </TooltipProvider>
      </div>
    </div>
  );
};

export default Profile;
