import { Layers } from "lucide-react";
import EmailIcon from "../icons/EmailIcon";
import GithubIcon from "../icons/GithubIcon";
import LinkedinIcon from "../icons/LinkedinIcon";
import { TContactsType } from "./Profile";

const icons: Record<
  TContactsType,
  React.ComponentType<{ className?: string }>
> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: EmailIcon,
  blogHistory: Layers,
};

const ContactIcon = ({
  iconType,
  iconClassName,
}: {
  iconType: TContactsType;
  iconClassName: string;
}) => {
  const IconComponent = icons[iconType];

  return (
    <div className="h-[1.3rem] w-[1.3rem]">
      <IconComponent className={iconClassName} />
    </div>
  );
};

export default ContactIcon;
