import type { PricingPlan } from "@/types";

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Personal",
    price: "Free",
    cadence: "",
    description: "Everything you need to try ANAAVI across your devices.",
    features: [
      "Unlimited on-device conversations",
      "Sync across 2 devices",
      "Standard response speed",
      "Community support",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$16",
    cadence: "/month",
    description: "For people who use ANAAVI as part of their daily work.",
    features: [
      "Everything in Personal",
      "Unlimited device sync",
      "Priority response speed",
      "Custom workflows & automations",
      "Email support within 24 hours",
    ],
    highlighted: true,
    cta: "Start Pro trial",
  },
  {
    name: "Team",
    price: "$28",
    cadence: "/user/month",
    description: "Shared workspaces and controls for growing teams.",
    features: [
      "Everything in Pro",
      "Shared team workspaces",
      "Admin roles & permissions",
      "Usage analytics dashboard",
      "Priority support with SLA",
    ],
    cta: "Talk to sales",
  },
];
