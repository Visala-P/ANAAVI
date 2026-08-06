import { motion } from "framer-motion";

interface RefSectionHeadProps {
  eyebrow: string;
  title: string;
  description?: string;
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
      className="mb-16 max-w-xl"
    >
      <div className="mb-[18px] inline-flex items-center gap-2 rounded-full border border-border bg-[#2FBFA0]/[0.08] px-3.5 py-1.5 font-mono text-[12.5px] uppercase tracking-[0.08em] text-[#1F9C82] dark:text-[#2FBFA0]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#1F9C82] dark:bg-[#2FBFA0]" />
        {eyebrow}
      </div>
      <h2 className="mb-4 font-serifDisplay text-[28px] font-semibold leading-[1.15] text-foreground sm:text-[34px] lg:text-[42px]">
        {title}
      </h2>
      {description ? (
        <p className="text-[16.5px] text-muted">{description}</p>
      ) : null}
    </motion.div>
  );
}
