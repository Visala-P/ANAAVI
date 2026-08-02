import { Link } from "react-router-dom";
import { BarChart3, ShieldCheck, Zap } from "lucide-react";
import { Seo } from "@/components/shared/Seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const PERFORMANCE_METRICS = [
  {
    value: "15fps",
    description: "Sustained perception pipeline throughput at 640×480 resolution",
  },
  {
    value: "<4ms",
    description: "API status response time across 1,000 consecutive requests",
  },
  {
    value: "0.83-0.94",
    description: "Mood-classification precision / recall across five emotional categories",
  },
  {
    value: "0",
    description: "Spurious difficulty changes across stress-tested emotional volatility scenarios",
  },
];

const BENCHMARKS = [
  {
    title: "Responsiveness",
    description: "Tracks how quickly ANAAVI responds during everyday usage and repeated interactions.",
    icon: Zap,
  },
  {
    title: "Privacy posture",
    description: "Highlights the offline-first, local-processing model that keeps user data on device.",
    icon: ShieldCheck,
  },
  {
    title: "Consistency",
    description: "Shows how the assistant behaves across different device profiles and interaction patterns.",
    icon: BarChart3,
  },
];

export function Benchmarks() {
  return (
    <>
      <Seo
        title="Benchmarks"
        description="See how ANAAVI is evaluated across responsiveness, privacy, and consistency metrics."
      />
      <section className="bg-background py-24 sm:py-32 dark:bg-[#010312]">
        <Container className="flex flex-col gap-16">
          <SectionHeading
            eyebrow="Benchmarks"
            title="How ANAAVI is measured"
            description="This page collects the evaluation dimensions we use when comparing product behavior, privacy posture, and reliability."
          />

          <div className="space-y-6 text-left">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
              {PERFORMANCE_METRICS.map((metric) => (
                <div
                  key={metric.value}
                  className="flex min-h-[220px] flex-col rounded-[20px] border border-border bg-surface p-6 shadow-soft dark:border-[#232B4A] dark:bg-[#0D1226] dark:shadow-[0_0_0_1px_rgba(35,43,74,0.18)]"
                >
                  <span className="mb-5 font-mono text-[30px] leading-none tracking-[-0.04em] text-accent dark:text-[#2FBFA0] sm:text-[34px]">
                    {metric.value}
                  </span>
                  <p className="max-w-[18rem] text-[14px] leading-6 text-muted dark:text-[#97A1B8] sm:text-[15px]">
                    {metric.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {BENCHMARKS.map((benchmark) => {
              const Icon = benchmark.icon;

              return (
                <div
                  key={benchmark.title}
                  className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 shadow-soft dark:border-[#232B4A] dark:bg-[#0D1226] dark:shadow-[0_0_0_1px_rgba(35,43,74,0.12)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-primary dark:bg-[#131A33] dark:text-[#2FBFA0]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[18px] font-semibold text-foreground dark:text-[#F3F5FB]">
                    {benchmark.title}
                  </h3>
                  <p className="text-[15px] leading-6 text-muted dark:text-[#97A1B8]">{benchmark.description}</p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-surface p-8 lg:flex-row lg:items-center lg:justify-between dark:border-[#232B4A] dark:bg-[#0D1226]">
            <div className="max-w-2xl">
              <h3 className="font-display text-[24px] font-semibold text-foreground dark:text-[#F3F5FB]">
                Want the full comparison setup?
              </h3>
              <p className="mt-2 text-[15px] text-muted dark:text-[#97A1B8]">
                Pair this page with the About section to see the product story, or head to Features for a closer look at the core flow.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/about" className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}>
                Learn more
              </Link>
              <Link to="/features" className={cn(buttonVariants({ size: "lg" }))}>
                Explore features
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}