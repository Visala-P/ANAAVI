import { Link } from "react-router-dom";
import logoPlaceholder from "@/assets/logo-placeholder.png";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  iconClassName?: string;
}

export function Logo({ className, iconClassName }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label={`${SITE_NAME} home`}
      className={cn("flex items-center gap-2.5 text-foreground", className)}
    >
      <img
        src={logoPlaceholder}
        alt=""
        aria-hidden="true"
        className={cn("h-8 w-10", iconClassName)}
      />

      <span
        className={cn(
          "font-display font-bold tracking-tight",
          "text-lg lg:text-l",
          "text-foreground dark:bg-[linear-gradient(120deg,#b78a3e_0%,#e6c58b_65%)] dark:bg-clip-text dark:text-transparent",
          iconClassName
        )}
      >
        {SITE_NAME}
      </span>
    </Link>
  );
}
