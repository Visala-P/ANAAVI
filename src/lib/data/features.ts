import {
  BrainCircuit,
  ShieldCheck,
  Zap,
  CloudCog,
  Lock,
  Laptop,
} from "lucide-react";
import type { FeatureItem } from "@/types";

export const FEATURES: FeatureItem[] = [
  {
    icon: BrainCircuit,
    title: "AI Powered",
    description:
      "A reasoning engine tuned for real tasks — writing, planning, and problem-solving that adapts to how you work.",
  },
  {
    icon: ShieldCheck,
    title: "Secure",
    description:
      "End-to-end encryption on every session, with zero-knowledge storage for anything you don't choose to share.",
  },
  {
    icon: Zap,
    title: "Fast",
    description:
      "Sub-second responses powered by an optimized inference stack, even on modest hardware.",
  },
  {
    icon: CloudCog,
    title: "Cloud Sync",
    description:
      "Pick up exactly where you left off — your history and settings follow you across every device.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description:
      "No ad targeting, no data resale. You decide what's remembered, and you can erase it anytime.",
  },
  {
    icon: Laptop,
    title: "Cross Platform",
    description:
      "One consistent experience on Windows, macOS, Linux, Android, and iOS — no feature left behind.",
  },
  
];
