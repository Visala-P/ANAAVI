import { Apple, Laptop, MonitorSmartphone, Smartphone, Terminal } from "lucide-react";
import type { DownloadPlatform } from "@/types";

export const DOWNLOAD_PLATFORMS: DownloadPlatform[] = [
  {
    id: "windows",
    name: "Windows",
    icon: MonitorSmartphone,
    description:
      "A native desktop app with global shortcuts, offline drafts, and deep system integration.",
    requirements: ["Windows 10 or later", "64-bit processor", "4 GB RAM minimum", "500 MB free storage"],
    version: "v2.4.0",
    size: "142 MB",
  },
  {
    id: "macos",
    name: "macOS",
    icon: Apple,
    description:
      "Built for Apple Silicon with a menu-bar companion and full Spotlight-style quick actions.",
    requirements: ["macOS 13 Ventura or later", "Apple Silicon or Intel", "4 GB RAM minimum", "480 MB free storage"],
    version: "v2.4.0",
    size: "138 MB",
  },
  {
    id: "linux",
    name: "Linux",
    icon: Terminal,
    description:
      "A lightweight AppImage and .deb package with a CLI companion for terminal-first workflows.",
    requirements: ["Ubuntu 22.04+ / Fedora 38+", "64-bit processor", "4 GB RAM minimum", "420 MB free storage"],
    version: "v2.4.0",
    size: "128 MB",
  },
  {
    id: "android",
    name: "Android",
    icon: Smartphone,
    description:
      "A fast, distraction-free mobile app with on-device shortcuts and voice input.",
    requirements: ["Android 10 or later", "ARM64 device", "2 GB RAM minimum", "180 MB free storage"],
    version: "v2.4.0",
    size: "64 MB",
  },
  {
    id: "ios",
    name: "iOS",
    icon: Laptop,
    description:
      "A native iPhone and iPad app with Siri Shortcuts, widgets, and Face ID–locked history.",
    requirements: ["iOS 16 or later", "iPhone 11 or newer", "iPad (8th gen) or newer", "160 MB free storage"],
    version: "v2.4.0",
    size: "58 MB",
  },
];
