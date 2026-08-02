import type { NavItem, SocialLink } from "@/types";
import { AtSign, Code2, Briefcase, PlayCircle } from "lucide-react";

export const SITE_NAME = "ANAAVI";

export const SITE_TAGLINE = "Intelligence, engineered for everyone.";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Features", path: "/features" },
  { label: "Download", path: "/download" },
  { label: "Benchmarks", path: "/benchmarks" },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: "Privacy", path: "/privacy" },
  { label: "Terms", path: "/terms" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "X (Twitter)", href: "https://twitter.com", icon: AtSign },
  { label: "GitHub", href: "https://github.com", icon: Code2 },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Briefcase },
  { label: "YouTube", href: "https://youtube.com", icon: PlayCircle },
];

export const THEME_STORAGE_KEY = "anaavi-theme";
