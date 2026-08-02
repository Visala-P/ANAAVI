import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { buttonVariants } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-border bg-surface-2 px-8 py-16 text-center sm:px-16"
        >
          <div
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,hsl(var(--primary)/0.18),transparent_70%)]"
            aria-hidden="true"
          />
          <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to think faster with ANAAVI?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted">
            Download the app today, or explore the API to bring ANAAVI into
            what you're already building.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/download"
              className={buttonVariants({ size: "lg" })}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download for free
            </Link>
            <Link
              to="/contact"
              className={buttonVariants({ variant: "outline", size: "lg", className: "group" })}
            >
              Talk to us
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
