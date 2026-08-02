import { Mail, MapPin, Phone } from "lucide-react";
import { Seo } from "@/components/shared/Seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapPlaceholder } from "@/components/contact/MapPlaceholder";
import { SocialLinks } from "@/components/contact/SocialLinks";

export function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        description="Get in touch with the ANAAVI team for support, partnerships, or general questions."
      />
      <section className="py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Contact"
            title="We'd love to hear from you"
            description="Questions about ANAAVI, partnership ideas, or just feedback — the team reads every message."
            align="left"
            className="[&_h2]:text-[26px] [&_h2]:sm:text-[30px] [&_h2]:lg:text-[36px] [&_p]:text-[16px] [&_p]:sm:text-[17px]"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <ContactForm />

            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-[14px] font-medium uppercase tracking-wide">Email</p>
                    <p className="text-sm text-muted">hello@anaavi.ai</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-[14px] font-medium uppercase tracking-wide">Phone</p>
                    <p className="text-sm text-muted">+1 (415) 555-0138</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-[14px] font-medium uppercase tracking-wide">Office</p>
                    <p className="text-sm text-muted">
                      548 Market Street, San Francisco, CA
                    </p>
                  </div>
                </div>
              </div>

              <MapPlaceholder />
              <SocialLinks />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
