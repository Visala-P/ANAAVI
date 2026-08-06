import { motion } from "framer-motion";

interface RefSectionHeadProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function RefSectionHead({
  eyebrow,
  title,
  description,
}: RefSectionHeadProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="mb-14 max-w-xl"
    >
      <div className="mb-[18px] inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-3.5 py-1.5 font-mono text-[12.5px] uppercase tracking-[0.08em] text-primary dark:border-[#232B4A] dark:bg-[rgba(47,191,160,0.06)] dark:text-[#2FBFA0]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2FBFA0]" />
        {eyebrow}
      </div>
      <h2 className="mb-4 font-serifDisplay text-[24px] font-semibold leading-[1.15] text-foreground dark:text-[#F3F5FB] sm:text-[28px] lg:text-[34px]">
        {title}
      </h2>
      <p className="text-[16.5px] text-muted dark:text-[#97A1B8]">{description}</p>
    </motion.div>
  );
}
