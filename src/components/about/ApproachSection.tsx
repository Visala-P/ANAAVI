import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { APPROACH_PHASES } from "@/lib/data/system";

export function ApproachSection() {
  return (
    <section className="relative bg-background py-24 lg:py-[120px] dark:bg-[#010312]">
      <Container className="flex flex-col gap-14">
        <div className="max-w-3xl">
          <Badge className="mb-8 border-border bg-surface-2 px-4 py-2 font-mono text-[12.5px] tracking-[0.18em] text-primary dark:border-[#232B4A] dark:bg-[rgba(47,191,160,0.06)] dark:text-[#2FBFA0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2FBFA0]" />
            THE APPROACH
          </Badge>
          <h2 className="max-w-[12ch] font-display text-[24px] font-semibold leading-[1.15] tracking-tight text-foreground dark:text-[#F3F5FB] sm:text-[28px] lg:text-[34px]">
            Six phases, shaped with clinical guidance.
          </h2>
          <p className="mt-5 max-w-[46rem] text-[16.5px] leading-[1.6] text-muted dark:text-[#97A1B8]">
            Every activity follows the same cycle: model the behaviour, prompt
            gently, wait, reinforce, and gradually step back as independence
            grows.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid grid-cols-1 gap-5 lg:grid-cols-6"
        >
          {APPROACH_PHASES.map((phase, index) => (
            <motion.article
              key={phase.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-[20px] border border-border bg-surface px-6 py-8 shadow-soft dark:border-[#232B4A] dark:bg-[#0D1226] dark:shadow-[0_0_0_1px_rgba(35,43,74,0.2)]"
            >
              <div className="mb-6 font-mono text-[13px] uppercase tracking-[0.14em] text-accent dark:text-[#E6B949]">
                {phase.step}
              </div>
              <h3 className="mb-4 font-display text-[18px] font-semibold leading-[1.15] text-foreground dark:text-[#F3F5FB]">
                {phase.title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-muted dark:text-[#97A1B8]">
                {phase.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}