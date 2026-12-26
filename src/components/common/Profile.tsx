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
} from "@/data/url.const";
import { Layers } from "lucide-react";
import EmailIcon from "../icons/EmailIcon";
import GithubIcon from "../icons/GithubIcon";
import LinkedinIcon from "../icons/LinkedinIcon";
import AutoLink from "./AutoLink";
import Image from "./Image";

interface IContact {
  label: string;
  href: string;
  Icon: React.ComponentType<{ className?: string }>;
  iconClassName: string;
}

const contacts: IContact[] = [
  {
    label: "Github",
    href: githubLink,
    Icon: GithubIcon,
    iconClassName: "h-[1.3rem] w-[1.3rem]",
  },
  {
    label: "LinkedIn",
    href: linkedinLink,
    Icon: LinkedinIcon,
    iconClassName: "h-[1.3rem] w-[1.3rem]",
  },
  {
    label: email,
    href: `mailto:${email}`,
    Icon: EmailIcon,
    iconClassName: "h-[1.5rem] w-[1.5rem]",
  },
  {
    label: "Blog History",
    href: "/blog-history",
    Icon: Layers,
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
            {contacts.map(({ label, href, Icon, iconClassName }) => (
              <Tooltip key={href}>
                <TooltipTrigger asChild>
                  <AutoLink href={href} aria-label={label}>
                    <div className="h-[1.3rem] w-[1.3rem]">
                      <Icon className={iconClassName} />
                    </div>
                  </AutoLink>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <p>{label}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </div>
    </div>
  );
};

export default Profile;
