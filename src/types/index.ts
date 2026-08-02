import type { LucideIcon } from "lucide-react";

export type Theme = "light" | "dark";

export interface NavItem {
  label: string;
  path: string;
}

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ValueCardItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export type PlatformId = "windows" | "macos" | "linux" | "android" | "ios";

export interface DownloadPlatform {
  id: PlatformId;
  name: string;
  icon: LucideIcon;
  description: string;
  requirements: string[];
  version: string;
  size: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
