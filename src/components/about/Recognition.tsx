import { motion } from "framer-motion";
import { RefSectionHead } from "@/components/about/RefSectionHead";
import RECOGNITION_DATA from "@/lib/data/system";

const RECOGNITION = RECOGNITION_DATA as {
  badge: string;
  title: string;
  description: string;
};

export function Recognition() {
  return (
    <section className="relative bg-background py-24 lg:py-[120px] dark:bg-[#010312]">
      <div className="mx-auto w-full max-w-[1180px] px-8">
        <RefSectionHead
          eyebrow="Recognition"
          title="Independently validated, still early." description={""}        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-start gap-10 rounded-[20px] border border-border bg-surface p-11 sm:flex-row sm:items-center dark:border-[#232B4A] dark:bg-[#0D1226]"
        >
            <span className="whitespace-nowrap rounded-full border border-[rgba(201,164,76,0.4)] bg-[rgba(201,164,76,0.08)] px-4 py-2 font-mono text-xs text-accent dark:bg-[rgba(201,164,76,0.06)] dark:text-[#C9A44C]">
            {RECOGNITION.badge}
          </span>
          <div>
            <h3 className="mb-2 font-display text-[22px] font-semibold text-foreground dark:text-[#F3F5FB]">
              {RECOGNITION.title}
            </h3>
            <p className="max-w-[520px] text-[15px] text-muted dark:text-[#97A1B8]">
              {RECOGNITION.description}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
