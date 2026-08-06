import { Compass, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import type { ValueCardItem } from "@/types";

export const VALUES: ValueCardItem[] = [
  {
    icon: ShieldCheck,
    title: "Privacy by default",
    description:
      "We design every feature assuming your data should stay yours — because it should.",
  },
  {
    icon: Sparkles,
    title: "Craft over hype",
    description:
      "We'd rather ship something small and excellent than something big and rushed.",
  },
  {
    icon: Compass,
    title: "Clarity always",
    description:
      "No dark patterns, no confusing settings. What you see is what actually happens.",
  },
  {
    icon: HeartHandshake,
    title: "Built with people",
    description:
      "Our roadmap is shaped by the people who use ANAAVI every day, not just internal guesses.",
  },
];
