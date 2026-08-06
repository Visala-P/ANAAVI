import { Seo } from "@/components/shared/Seo";
import { Hero } from "@/components/home/Hero";
import { CTASection } from "@/components/home/CTASection";

export function Home() {
  return (
    <>
      <Seo
        title="Intelligence, That Cares"
        description="Anaavi builds fast, secure, and privacy-first AI software that works the way you do — across Windows, macOS, Linux, Android, and iOS."
      />
      <Hero />
      <CTASection />
    </>
  );
}
