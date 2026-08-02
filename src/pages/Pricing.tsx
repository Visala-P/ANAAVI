import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Seo } from "@/components/shared/Seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { PRICING_PLANS } from "@/lib/data/pricing";

export function Pricing() {
  return (
    <>
      <Seo
        title="Pricing"
        description="Simple, transparent pricing for individuals and teams using ANAAVI."
      />
      <section className="py-24 sm:py-32">
        <Container className="flex flex-col gap-16">
          <SectionHeading
            eyebrow="Pricing"
            title="Plans that scale with you"
            description="Start for free. Upgrade only when ANAAVI has already become part of how you work."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_PLANS.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={cn(
                  "relative flex flex-col gap-6 rounded-2xl border p-8",
                  plan.highlighted
                    ? "border-primary/50 bg-surface shadow-glow lg:-translate-y-3"
                    : "border-border bg-surface"
                )}
              >
                {plan.highlighted ? (
                  <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most popular
                  </span>
                ) : null}

                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-lg font-semibold">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted">{plan.description}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  {plan.cadence ? (
                    <span className="text-sm text-muted">{plan.cadence}</span>
                  ) : null}
                </div>

                <ul className="flex flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={cn(
                    buttonVariants({
                      variant: plan.highlighted ? "primary" : "secondary",
                      size: "lg",
                    }),
                    "mt-auto w-full"
                  )}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-sm text-muted">
            Need a custom plan for a larger organization?{" "}
            <Link to="/contact" className="font-medium text-primary hover:underline">
              Get in touch
            </Link>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
