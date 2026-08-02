import type { Color } from "framer-motion";
import {
  Brain,
  Zap,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Key } from "react";

export interface PipelineStep {
  step: string;
  category: string;
  title: string;
  description: string;
}

export interface Principle {
  accent: Color | undefined;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ProblemStat {
  value: string;
  description: string;
}

export interface ApproachPhase {
  number: Key | null | undefined;
  step: string;
  title: string;
  description: string;
}

export interface RecognitionFeature {
  badge: string;
  title: string;
  description: string;
}

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    step: "01",
    category: "Perception",
    title: "Sense the world",
    description:
      "Input is collected and converted into structured signals the system can reason over — images, audio, and interaction events are turned into features.",
  },
  {
    step: "02",
    category: "Representation",
    title: "Form internal views",
    description:
      "Signals are converted into compact representations that capture relevant context while preserving privacy and fidelity.",
  },
  {
    step: "03",
    category: "Reasoning",
    title: "Plan and decide",
    description:
      "The reasoning core evaluates options, applies constraints, and produces actions or structured outputs for the next stage.",
  },
  {
    step: "04",
    category: "Memory",
    title: "Store and recall",
    description:
      "Longer-term facts and user preferences are safely persisted and retrieved as needed, separate from short-lived perception.",
  },
  {
    step: "05",
    category: "Language",
    title: "Generate responses",
    description:
      "Human-facing text and prompts are produced from the reasoning outputs, keeping generation isolated from raw perception data.",
  },
];

export const CORE_PRINCIPLES: Principle[] = [
  {
    icon: ShieldCheck,
    title: "Safety first",
    description: "Design choices prioritise predictable, safe behaviour over raw capability to protect vulnerable users.",
    accent: undefined
  },
  {
    icon: Brain,
    title: "Specialised by design",
    description: "Architected specifically for neurodiverse interaction patterns rather than general-purpose chat.",
    accent: undefined
  },
  {
    icon: Zap,
    title: "Fast and local",
    description: "Low-latency inference and smart caching make interactions feel immediate and responsive.",
    accent: undefined
  },
];

export const PROBLEM_STATS: ProblemStat[] = [
  {
    value: "1:10,000+",
    description:
      "Estimated ratio of trained developmental therapists to children who could benefit from structured intervention in underserved regions.",
  },
  {
    value: "200–250",
    description:
      "Neurodivergent individuals and families engaged directly during our field research across schools, daycares, and homes.",
  },
  {
    value: "12",
    description:
      "Institutions visited to understand real, on-the-ground therapeutic and clinical needs before writing a single line of the system.",
  },
];

export const APPROACH_PHASES: ApproachPhase[] = [
  {
    step: "PHASE 01",
    title: "Rapport Building",
    description: "Greeting, safe exploration, eye contact, simple imitation, turn-taking.",
    number: undefined
  },
  {
    step: "PHASE 02",
    title: "Social & Communication",
    description: "Imitation, naming, matching, categorisation, simple Q&A.",
    number: undefined
  },
  {
    step: "PHASE 03",
    title: "Emotion Recognition",
    description: "Identifying expressions, connecting feelings to causes.",
    number: undefined
  },
  {
    step: "PHASE 04",
    title: "Conversation Skills",
    description: "Back-and-forth dialogue, WH-questions, scripted role play.",
    number: undefined
  },
  {
    step: "PHASE 05",
    title: "Emotion Regulation",
    description: "Body-signal recognition, guided breathing, grounding strategies.",
    number: undefined
  },
  {
    step: "PHASE 06",
    title: "Real-World Generalisation",
    description: "Memory, routine sequencing, mixed real-world scenarios.",
    number: undefined
  },
];

export const RECOGNITION_FEATURE: RecognitionFeature = {
  badge: "IEEE YESIST26 - FINALIST",
  title: "Selected among global student-led innovation projects.",
  description:
    "A patent filing and an academic research paper documenting the system's methodology and results are currently in progress, alongside continued development.",
};

export default {};
