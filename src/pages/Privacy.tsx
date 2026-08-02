import { Seo } from "@/components/shared/Seo";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

const SECTIONS = [
  {
    title: "What we collect",
    body: "ANAAVI collects only what's needed to run your account and improve reliability: your email address, device type, and basic usage metrics. We never sell this information to advertisers or data brokers.",
  },
  {
    title: "How your conversations are handled",
    body: "Conversations are encrypted in transit and at rest. You can delete your history at any time, and deleted data is purged from active systems within 30 days.",
  },
  {
    title: "Third-party sharing",
    body: "We don't share personal data with third parties for marketing purposes. Limited data may be shared with infrastructure providers strictly to operate the service, under contractual confidentiality terms.",
  },
  {
    title: "Your controls",
    body: "You can export or delete your data from account settings at any time. Contact our support team if you need help exercising any privacy right available in your region.",
  },
];

export function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Read how ANAAVI collects, uses, and protects your data."
      />
      <section className="py-24 sm:py-32">
        <Container className="mx-auto flex max-w-3xl flex-col gap-10">
          <div className="flex flex-col gap-4">
            <Badge>Legal</Badge>
            <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Privacy Policy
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
