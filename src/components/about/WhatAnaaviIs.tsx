import { motion } from "framer-motion";
import { RefSectionHead } from "@/components/about/RefSectionHead";
import { CORE_PRINCIPLES } from "@/lib/data/system";

export function WhatAnaaviIs() {
  return (
    <section className="relative bg-background py-24 lg:py-[120px] dark:bg-[#010312]">
      <div className="mx-auto w-full max-w-[1180px] px-8">
        <RefSectionHead
          eyebrow="What Anaavi Is"
          title="Three requirements shaped every technical decision."
          description="Anaavi is not a general-purpose conversational AI adapted for children. It is built from the ground up around the specific needs of neurodiverse interaction."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CORE_PRINCIPLES.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-border bg-surface p-9 pt-9 transition-colors duration-200 hover:border-primary/30 hover:bg-surface-2 hover:shadow-soft dark:border-[#232B4A] dark:bg-[#0D1226] dark:hover:border-transparent dark:hover:bg-[#131A33] dark:hover:shadow-[0_0_0_1px_#8B6CF7,0_20px_50px_rgba(139,108,247,0.12)]"
            >
              <div
                className="mb-[22px] flex h-11 w-11 items-center justify-center rounded-[11px] border border-border bg-surface-2 dark:border-[#232B4A] dark:bg-[#131A33]"
                style={{ color: principle.accent }}
              >
                <principle.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-3 font-serifDisplay text-[18px] font-semibold text-foreground dark:text-[#F3F5FB]">
                {principle.title}
              </h3>
              <p className="text-[15px] text-muted dark:text-[#97A1B8]">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
