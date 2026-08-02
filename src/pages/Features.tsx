import { Seo } from "@/components/shared/Seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/features/FeatureCard";
import { FEATURES } from "@/lib/data/features";
import { CTASection } from "@/components/home/CTASection";

export function Features() {
  return (
    <>
      <Seo
        title="Features"
        description="Explore what makes ANAAVI fast, secure, and ready for real work — from AI reasoning to cross-platform sync."
      />
      <section className="py-24 sm:py-32">
        <Container className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Capabilities"
            title="Everything ANAAVI brings to the table"
            description="Each feature is designed to work quietly in the background, so the only thing you notice is how much faster you move."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, index) => (
              <FeatureCard key={feature.title} feature={feature} index={index} />
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
