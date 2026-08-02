import { motion } from "framer-motion";
import { RefSectionHead } from "@/components/about/RefSectionHead";
import { APPROACH_PHASES } from "@/lib/data/system";

export function ApproachTimeline() {
  return (
    <section className="relative bg-background py-24 lg:py-[120px] dark:bg-[#010312]">
      <div className="mx-auto w-full max-w-[1180px] px-8">
        <RefSectionHead
          eyebrow="The Approach"
          title="Six phases, shaped with clinical guidance."
          description="Every activity follows the same cycle: model the behaviour, prompt gently, wait, reinforce, and gradually step back as independence grows."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {APPROACH_PHASES.map((phase, index) => (
            <motion.div
              key={phase.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="min-h-[190px] rounded-[14px] border border-border bg-surface p-[22px_18px] dark:border-[#232B4A] dark:bg-[#0D1226]"
            >
              <span className="mb-3.5 block font-mono text-[12.5px] text-accent dark:text-[#C9A44C]">
                {phase.number}
              </span>
              <h4 className="mb-2.5 font-display text-[15.5px] font-semibold leading-[1.3] text-foreground dark:text-[#F3F5FB]">
                {phase.title}
              </h4>
              <p className="text-[12.8px] leading-[1.5] text-muted dark:text-[#97A1B8]">
                {phase.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
