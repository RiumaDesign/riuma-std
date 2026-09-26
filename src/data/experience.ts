export interface JourneyItem {
  year: string;
  period: string;
  role: string;
  organization: string;
  type: "Studio & Engineering" | "Academic & Research" | "Exploration & Foundation";
  description: string;
  highlights: string[];
  technologies: string[];
}

export const journey: JourneyItem[] = [
  {
    year: "2026",
    period: "Present",
    role: "Founder & Creative Technologist",
    organization: "RIUMA STD",
    type: "Studio & Engineering",
    description:
      "Directing Riuma STD as a personal digital studio and portfolio hub. Deepening focus on software quality assurance (AST parsing), network security telemetry, and minimalist web applications.",
    highlights: [
      "Engineered RiuQA: an AI-driven static code quality inspector with AST-level complexity analysis.",
      "Conducted network security dissection research using Scapy and packet forensics.",
      "Architected the Riuma STD central portfolio hub and modular provider integration architecture.",
    ],
    technologies: ["Python", "TypeScript", "Next.js", "AST", "Scapy", "Tailwind CSS"],
  },
  {
    year: "2025",
    period: "2025",
    role: "Informatics Student & Full-Stack Developer",
    organization: "Universitas Muhammadiyah Magelang & Client Projects",
    type: "Academic & Research",
    description:
      "Engineered commercial-grade web systems and embedded IoT hardware. Built cross-platform applications combining hardware sensors with cloud dashboards.",
    highlights: [
      "Designed and developed Veloce POS: a multi-outlet offline-first point of sale system with PostgreSQL.",
      "Constructed Smart Energy Meter using ESP32, PZEM-004T AC sensor, and MQTT telemetry pipelines.",
      "Established Aura Design System: an editorial Swiss-inspired token library for modern web platforms.",
    ],
    technologies: ["TypeScript", "ESP32", "C++", "MQTT", "PostgreSQL", "Figma"],
  },
  {
    year: "2024",
    period: "2024",
    role: "Foundations in Informatics & Hardware",
    organization: "Universitas Muhammadiyah Magelang",
    type: "Exploration & Foundation",
    description:
      "Began intensive undergraduate study in S1 Teknik Informatika. Explored computer science fundamentals, algorithm design, relational databases, and microcontroller prototyping.",
    highlights: [
      "Engineered LoRaWAN agricultural telemetry prototype (Karsa Agro) for rural microclimate tracking.",
      "Built foundation skills across Python, PHP, modern JavaScript, and Linux server management.",
      "Developed an enthusiasm for clean typography and deliberate, non-distracting user interfaces.",
    ],
    technologies: ["Python", "PHP", "MicroPython", "Linux", "SQL", "HTML/CSS"],
  },
];
