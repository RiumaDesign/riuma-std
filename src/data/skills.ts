export interface SkillCategory {
  title: string;
  subtitle: string;
  description: string;
  skills: {
    name: string;
    focus?: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Development",
    subtitle: "Languages & Frameworks",
    description: "Core programming languages and engineering environments used to construct reliable software systems.",
    skills: [
      { name: "Python", focus: "AST Analysis, Automation, Data, FastAPI" },
      { name: "TypeScript", focus: "Full-Stack Web, Type-Safe Architectures" },
      { name: "JavaScript (ESNext)", focus: "Modern DOM, Async APIs, Node.js" },
      { name: "PHP", focus: "Backend APIs, Classic Web Systems, Laravel" },
      { name: "HTML5 & Semantic Markup", focus: "Accessibility (a11y), SEO, Document Flow" },
      { name: "CSS3 / Modern Styling", focus: "Tailwind CSS, CSS Grid, Responsive Design" },
      { name: "SQL", focus: "PostgreSQL, MySQL, SQLite, Relational Modeling" },
      { name: "C / C++", focus: "Microcontroller Firmware, ESP32, Memory Discipline" },
    ],
  },
  {
    title: "Technology & Infrastructure",
    subtitle: "Protocols & Systems",
    description: "Operational tools, network inspection utilities, hardware protocols, and server infrastructure.",
    skills: [
      { name: "Git & GitHub", focus: "Branching workflows, CI automation, Code reviews" },
      { name: "Linux / POSIX Shell", focus: "Debian/Ubuntu, Bash scripting, systemd" },
      { name: "Docker", focus: "Containerization, multi-stage builds" },
      { name: "RESTful & WebSocket APIs", focus: "Contract design, realtime telemetry" },
      { name: "ESP32 & MicroPython", focus: "Embedded IoT, FreeRTOS, GPIO interfacing" },
      { name: "MQTT & LoRaWAN", focus: "Lightweight IoT messaging protocols" },
      { name: "Network Security & PCAP", focus: "Wireshark, Scapy, transport protocol forensics" },
    ],
  },
  {
    title: "Design & Creative Systems",
    subtitle: "Aesthetics & Ergonomics",
    description: "Visual thinking, design systems, typography hierarchy, and interface usability.",
    skills: [
      { name: "UI/UX Architecture", focus: "User flow mapping, wireframing, heuristic testing" },
      { name: "Figma", focus: "Design tokens, auto-layout, design systems" },
      { name: "Adobe Illustrator", focus: "Vector geometry, brand marks, icon design" },
      { name: "Adobe Photoshop", focus: "Editorial photography grading, visual textures" },
      { name: "Typography & Layout", focus: "Swiss grids, micro-type scales, whitespace rhythm" },
      { name: "Creative Technology", focus: "Generative canvas, tactile web interactions" },
    ],
  },
  {
    title: "Methods & QA",
    subtitle: "Craft & Integrity",
    description: "Systematic quality assurance, testing standards, and development workflows.",
    skills: [
      { name: "Static Code Analysis", focus: "Cyclomatic complexity, AST auditing, linting" },
      { name: "Unit & Integration Testing", focus: "PyTest, Jest, test-driven methodologies" },
      { name: "Offline-First Design", focus: "Service workers, IndexedDB client caching" },
      { name: "Documentation & Markdown", focus: "Clear engineering notes and architectural RFCs" },
    ],
  },
];
