import { motion } from "framer-motion";
import { RefSectionHead } from "@/components/about/RefSectionHead";
import { PIPELINE_STEPS } from "@/lib/data/system";

export function PipelineSteps() {
  return (
    <section className="relative bg-background py-24 lg:py-[120px] dark:bg-[#010312]">
      <div className="mx-auto w-full max-w-[1180px] px-8">
        <RefSectionHead
          eyebrow="INFRASTRUCTURE"
          title="A five-layer pipeline, in the order signal actually flows."
          description="Each layer has one responsibility and hands off to the next — perception never touches memory directly, and reasoning never touches language generation directly."
        />

        <div className="ml-[22px] border-l border-border dark:border-[#232B4A]">
          {PIPELINE_STEPS.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative py-0 pb-14 pl-11 last:pb-0"
            >
              <span
                className="absolute -left-[6px] top-0.5 h-[11px] w-[11px] rounded-full border-2 border-primary bg-background dark:border-[#2FBFA0] dark:bg-[#010312]"
                aria-hidden="true"
              />
              <span className="mb-2 block font-mono text-[13px] uppercase tracking-wide text-muted dark:text-[#5C6480]">
                {item.step} — {item.category}
              </span>
              <h3 className="mb-2.5 font-display text-[18px] font-semibold text-foreground dark:text-[#F3F5FB]">
                {item.title}
              </h3>
              <p className="max-w-[800px] text-[15.5px] text-muted dark:text-[#97A1B8]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
