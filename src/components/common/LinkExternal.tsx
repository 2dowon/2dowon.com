import { cn } from "@/lib/utils";
import AutoLink from "./AutoLink";

const LinkExternal = ({ className, ...props }: React.ComponentProps<"a">) => {
  return (
    <AutoLink
      className={cn("text-primary transition hover:opacity-60", className)}
      {...props}
    />
  );
};

export default LinkExternal;
