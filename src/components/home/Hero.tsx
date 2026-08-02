import { motion, type Variants } from "framer-motion";
import { ArrowRight, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { buttonVariants } from "@/components/ui/Button";
import { ParticlesBackground } from "@/components/home/ParticlesBackground";
import { NeuralConstellation } from "@/components/home/NeuralConstellation";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: EASE_OUT_EXPO },
  }),
};

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-16 sm:pt-24 lg:pb-32">
      <div className="absolute inset-0 -z-20 bg-dot-grid opacity-40" />
      <div
        className="absolute inset-x-0 top-[-10%] -z-10 h-[640px] animate-pulse-glow bg-[radial-gradient(60%_60%_at_50%_0%,#5e5ad4_0%,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-[-20%] -z-10 h-[480px] bg-[radial-gradient(50%_50%_at_50%_100%,hsl(var(--accent)/0.15),transparent_70%)]"
        aria-hidden="true"
      />
      <ParticlesBackground />

      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col items-start gap-6">

            <motion.h1 
  variants={fadeUp} 
  initial="hidden" 
  animate="show" 
  custom={0.1} 
  className="max-w-xl text-balance font-display text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-5xl dark:text-white"
> 
  Every mind learns differently, <span className="bg-gradient-to-r from-[#5e5ad4] via-[#726eeb] to-[#7394ee] bg-clip-text text-transparent">Anaavi learns that too.</span>
</motion.h1>



            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.2}
              className="max-w-lg text-pretty text-base text-muted sm:text-lg"
            >
              Anaavi is an adaptive, completely private, local AI companion that meets neurodiverse children exactly where they are through comforting, emotion-aware interactions, providing steady, reliable guidance without relying on cloud servers or requiring a clinician in the room.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.3}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <Link
                to="/about"
                className={buttonVariants({ size: "lg", className: "group" })}
              >
                Learn more
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/benchmarks"
                className={buttonVariants({ variant: "secondary", size: "lg", className: "group" })}
              >
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                Benchmarks
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <NeuralConstellation />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
