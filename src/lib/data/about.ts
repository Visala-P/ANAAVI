import { Compass, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import type { StatItem, TimelineItem, ValueCardItem } from "@/types";

export const STATS: StatItem[] = [
  { value: "2.4M+", label: "Prompts answered daily" },
  { value: "180+", label: "Countries with active users" },
  { value: "99.98%", label: "Uptime over the last year" },
  { value: "40ms", label: "Median response latency" },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2021",
    title: "The idea",
    description:
      "Three engineers, tired of choosing between capable AI and private AI, start sketching ANAAVI on a whiteboard.",
  },
  {
    year: "2022",
    title: "First model, first users",
    description:
      "A closed beta ships to 200 early testers. The feedback is blunt: make it faster, make it trustworthy.",
  },
  {
    year: "2023",
    title: "Public launch",
    description:
      "ANAAVI opens to everyone with end-to-end encrypted sessions and a redesigned reasoning core.",
  },
  {
    year: "2024",
    title: "Cross-platform",
    description:
      "Desktop and mobile apps ship in the same week, unifying the experience across every device.",
  },
  {
    year: "2025",
    title: "Built for developers",
    description:
      "The ANAAVI API and SDKs launch, putting the same engine behind thousands of third-party products.",
  },
];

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
