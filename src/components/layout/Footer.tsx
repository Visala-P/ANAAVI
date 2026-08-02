import { Link } from "react-router-dom";
import { Logo } from "@/components/shared/Logo";
import { Container } from "@/components/ui/Container";
import { NAV_ITEMS, FOOTER_LINKS, SOCIAL_LINKS, SITE_TAGLINE } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-2/40">
      <Container className="flex flex-col gap-12 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              {SITE_TAGLINE} Built for people who expect their tools to be fast,
              secure, and quietly powerful.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <social.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted">
              Navigate
            </h3>
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted">
              Legal
            </h3>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {year} ANAAVI. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Designed &amp; Developed for ANAAVI
          </p>
        </div>
      </Container>
    </footer>
  );
}
