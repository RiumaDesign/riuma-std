export interface PlatformStats {
  label: string;
  value: string;
}

export interface PlatformItem {
  id: string;
  name: string;
  type: "github" | "behance" | "dribbble" | "pinterest" | "linkedin" | "instagram" | "youtube";
  handle: string;
  tagline: string;
  description: string;
  url: string;
  enabled: boolean;
  featured: boolean;
  category: "Code & Open Source" | "Visual & UI Design" | "Inspiration & Media" | "Network & Career";
  stats: PlatformStats[];
  highlights: string[];
}

export const socialPlatforms: PlatformItem[] = [
  {
    id: "github",
    name: "GitHub",
    type: "github",
    handle: "@slametrifaudin",
    tagline: "Code, software architecture & open-source repositories",
    description: "Primary engineering forge containing public repositories, research tools, IoT firmware, and academic projects.",
    url: "https://github.com/slametrifaudin",
    enabled: true,
    featured: true,
    category: "Code & Open Source",
    stats: [
      { label: "Repositories", value: "32+" },
      { label: "Stars", value: "48" },
      { label: "Top Lang", value: "Python / TS" },
    ],
    highlights: ["riuqa", "veloce-pos", "smart-energy-meter", "sentinels-packet-lab"],
  },
  {
    id: "behance",
    name: "Behance",
    type: "behance",
    handle: "@slametrifaudin",
    tagline: "Visual design, brand identity & creative case studies",
    description: "Deep visual case studies detailing typography systems, product ergonomics, and comprehensive digital identities.",
    url: "https://behance.net/slametrifaudin",
    enabled: true,
    featured: true,
    category: "Visual & UI Design",
    stats: [
      { label: "Case Studies", value: "8" },
      { label: "Curations", value: "Design" },
    ],
    highlights: ["Riuma Visual Identity", "Veloce Design System", "Minimalist Editorial Layouts"],
  },
  {
    id: "dribbble",
    name: "Dribbble",
    type: "dribbble",
    handle: "@slametrifaudin",
    tagline: "UI exploration, micro-interactions & visual experiments",
    description: "Fast interface prototypes, tactile web interactions, mobile concepts, and design token experiments.",
    url: "https://dribbble.com/slametrifaudin",
    enabled: true,
    featured: true,
    category: "Visual & UI Design",
    stats: [
      { label: "Shots", value: "19" },
      { label: "Focus", value: "UI/UX & Systems" },
    ],
    highlights: ["Dark Mode Dashboard", "POS Checkout Motion", "IoT Telemetry Gauges"],
  },
  {
    id: "pinterest",
    name: "Pinterest",
    type: "pinterest",
    handle: "@slametrifaudin",
    tagline: "Visual references, industrial aesthetics & architecture",
    description: "Curated moodboards of Swiss typography, brutalist web layouts, industrial design, and hardware packaging.",
    url: "https://pinterest.com/slametrifaudin",
    enabled: true,
    featured: true,
    category: "Inspiration & Media",
    stats: [
      { label: "Boards", value: "14" },
      { label: "Pins", value: "1.2k" },
    ],
    highlights: ["Swiss Typography", "Brutalist Web Layouts", "Hardware Architecture"],
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    type: "linkedin",
    handle: "slametrifaudin",
    tagline: "Professional trajectory, academic progress & career network",
    description: "Professional updates, engineering milestones, university research activities, and collaborative connections.",
    url: "https://linkedin.com/in/slametrifaudin",
    enabled: true,
    featured: false,
    category: "Network & Career",
    stats: [
      { label: "Network", value: "Informatics" },
      { label: "Location", value: "Indonesia" },
    ],
    highlights: ["S1 Teknik Informatika", "Software Engineering", "Research Milestones"],
  },
  {
    id: "instagram",
    name: "Instagram",
    type: "instagram",
    handle: "@slametrifaudin",
    tagline: "Studio journal, daily process & creative snapshots",
    description: "Casual photographic records of desk setups, breadboard circuitry, design sketches, and studio thoughts.",
    url: "https://instagram.com/slametrifaudin",
    enabled: true,
    featured: false,
    category: "Inspiration & Media",
    stats: [
      { label: "Role", value: "Creative Tech" },
      { label: "Tone", value: "Minimalist" },
    ],
    highlights: ["Hardware Prototypes", "Design Books", "Code Snapshots"],
  },
  {
    id: "youtube",
    name: "YouTube",
    type: "youtube",
    handle: "@slametrifaudin",
    tagline: "Video breakdowns, project demos & hardware walkthroughs",
    description: "Live demonstrations of working prototypes, firmware flashing guides, and technical build logs.",
    url: "https://youtube.com/@slametrifaudin",
    enabled: true,
    featured: false,
    category: "Inspiration & Media",
    stats: [
      { label: "Content", value: "Tech & Demos" },
      { label: "Focus", value: "IoT & Software" },
    ],
    highlights: ["ESP32 Meter Demo", "RiuQA Live AST Walkthrough", "POS Stress Testing"],
  },
];
