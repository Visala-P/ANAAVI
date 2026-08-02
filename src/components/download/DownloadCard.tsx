import { motion } from "framer-motion";
import { Check, Clock } from "lucide-react";
import type { DownloadPlatform } from "@/types";

interface DownloadCardProps {
  platform: DownloadPlatform;
  index: number;
}

export function DownloadCard({ platform, index }: DownloadCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 text-primary">
            <platform.icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold">
              {platform.name}
            </h3>
            <p className="text-xs text-muted">
              {platform.version} · {platform.size}
            </p>
          </div>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-muted">
        {platform.description}
      </p>

      <div className="flex flex-col gap-2 rounded-xl bg-surface-2 p-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">
          System requirements
        </span>
        <ul className="flex flex-col gap-1.5">
          {platform.requirements.map((requirement) => (
            <li
              key={requirement}
              className="flex items-start gap-2 text-sm text-foreground"
            >
              <Check
                className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary"
                aria-hidden="true"
              />
              {requirement}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        disabled
        aria-disabled="true"
        className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-surface-2 text-sm font-medium text-muted cursor-not-allowed"
      >
        <Clock className="h-4 w-4" aria-hidden="true" />
        Coming soon
      </button>
    </motion.article>
  );
}
