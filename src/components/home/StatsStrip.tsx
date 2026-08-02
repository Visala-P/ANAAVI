import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { STATS } from "@/lib/data/about";

export function StatsStrip() {
  return (
    <section className="border-y border-border bg-surface-2/40 py-14">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="flex flex-col items-center text-center sm:items-start sm:text-left"
            >
              <span className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-1 text-sm text-muted">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
