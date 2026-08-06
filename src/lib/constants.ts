import type { NavItem} from "@/types";
import { FaLinkedin, FaInstagram } from "react-icons/fa";
export const SITE_NAME = "ANAAVI";

export const SITE_TAGLINE = "Intelligence, that cares.";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Download", path: "/download" },
  { label: "Research", path: "/research" },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: "Privacy", path: "/privacy" },
  { label: "Terms", path: "/terms" },
];

export const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/anaavi/",
    icon: FaLinkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/anaavi.ai",
    icon: FaInstagram,
  },
];

export const THEME_STORAGE_KEY = "anaavi-theme";
