import { SOCIAL_LINKS } from "@/lib/constants";

export function SocialLinks() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4">
      <h3 className="font-display text-[14px] font-semibold uppercase tracking-wider text-muted">
        Follow ANAAVI
      </h3>
      <div className="flex items-center gap-2.5">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={social.label}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-primary/40 hover:text-primary"
          >
            <social.icon className="h-[15px] w-[15px]" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
