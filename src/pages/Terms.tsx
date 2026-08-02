import { Seo } from "@/components/shared/Seo";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

const SECTIONS = [
  {
    title: "Using ANAAVI",
    body: "By using ANAAVI, you agree to use the service lawfully and not to attempt to disrupt, reverse-engineer, or abuse the platform or its underlying models.",
  },
  {
    title: "Accounts",
    body: "You're responsible for keeping your account credentials secure. Let us know immediately if you suspect unauthorized access to your account.",
  },
  {
    title: "Subscription & billing",
    body: "Paid plans renew automatically until cancelled. You can cancel anytime from account settings, and you'll retain access through the end of your current billing period.",
  },
  {
    title: "Limitation of liability",
    body: "ANAAVI is provided 'as is.' While we work hard to keep responses accurate and the service reliable, we can't guarantee the platform will be error-free at all times.",
  },
  {
    title: "Changes to these terms",
    body: "We may update these terms as ANAAVI evolves. We'll notify active users of material changes before they take effect.",
  },
];

export function Terms() {
  return (
    <>
      <Seo
        title="Terms of Service"
        description="Review the terms and conditions for using ANAAVI's apps and services."
      />
      <section className="py-24 sm:py-32">
        <Container className="mx-auto flex max-w-3xl flex-col gap-10">
          <div className="flex flex-col gap-4">
            <Badge>Legal</Badge>
            <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Terms of Service
            </h1>
            <p className="text-sm text-muted">Last updated: July 2026</p>
          </div>

          <div className="flex flex-col gap-8">
            {SECTIONS.map((section) => (
              <div key={section.title} className="flex flex-col gap-2">
                <h2 className="font-display text-xl font-semibold">
                  {section.title}
                </h2>
                <p className="leading-relaxed text-muted">{section.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
