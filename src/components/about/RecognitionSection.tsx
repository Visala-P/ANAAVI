import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { RECOGNITION_FEATURE } from "@/lib/data/system";

export function RecognitionSection() {
  return (
    <section className="relative bg-background py-24 lg:py-[120px] dark:bg-[#010312]">
      <Container className="mx-auto w-full max-w-[1180px] px-8">
        <div className="max-w-3xl">
          <Badge className="mb-8 border-border bg-surface-2 px-4 py-2 font-mono text-[12.5px] tracking-[0.18em] text-primary dark:border-[#232B4A] dark:bg-[rgba(47,191,160,0.06)] dark:text-[#2FBFA0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2FBFA0]" />
            VALIDATION 
          </Badge>
          <h2 className="max-w-none font-display text-[24px] font-semibold leading-[1.15] tracking-tight text-foreground dark:text-[#F3F5FB] sm:text-[28px] lg:text-[34px]">
            Independently validated, still early.
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mt-10 rounded-[28px] border border-border bg-surface px-6 py-10 shadow-soft dark:border-[#232B4A] dark:bg-[#0D1226] dark:shadow-[0_0_0_1px_rgba(35,43,74,0.1)] lg:px-10 lg:py-14"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[280px_1fr] lg:gap-10">
            <div className="flex justify-start lg:justify-center">
              <div className="inline-flex rounded-full border border-[#8B6CF7]/40 bg-[rgba(139,108,247,0.08)] px-5 py-3 font-mono text-[12.5px] uppercase tracking-[0.14em] text-[#E6B949]">
                {RECOGNITION_FEATURE.badge}
              </div>
            </div>

            <div className="max-w-3xl">
              <h3 className="font-display text-[18px] font-semibold leading-[1.15] text-foreground dark:text-[#F3F5FB] sm:text-[20px] lg:text-[22px]">
                {RECOGNITION_FEATURE.title}
              </h3>
              <p className="mt-4 max-w-2xl text-[16.5px] leading-[1.6] text-muted dark:text-[#97A1B8]">
                {RECOGNITION_FEATURE.description}
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}