import { motion } from "framer-motion";
import { RefSectionHead } from "@/components/about/RefSectionHead";
import { PROBLEM_STATS } from "@/lib/data/system";

export function ProblemSection() {
  return (
    <section className="relative bg-background py-24 lg:py-[120px] dark:bg-[#010312]">
      <div className="mx-auto w-full max-w-[1180px] px-8">
        <RefSectionHead
          eyebrow="The Problem"
          title="Consistent care shouldn't depend on geography or income."
          description="Trained therapists for neurodiverse children are limited in number, concentrated in urban centres, and often financially out of reach — a gap that has nothing to do with a child's potential."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-3 dark:border-[#232B4A] dark:bg-[#232B4A]"
        >
          {PROBLEM_STATS.map((stat) => (
            <div key={stat.value} className="bg-surface px-8 py-10 dark:bg-[#0D1226]">
              <span className="mb-2.5 block bg-gradient-to-r from-[#6B46C1] to-[#C9A44C] bg-clip-text font-display text-[44px] font-semibold text-transparent dark:from-[#8B6CF7] dark:to-[#2FBFA0]">
                {stat.value}
              </span>
              <p className="text-[14.5px] text-muted dark:text-[#97A1B8]">
                {stat.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
