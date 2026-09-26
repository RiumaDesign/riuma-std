export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: "Development" | "UI/UX" | "IoT" | "Security" | "Experiments";
  year: number;
  role: string;
  client: string;
  status: "Completed" | "In Active Development" | "Prototype";
  description: string;
  overview: string;
  heroImage: string;
  problem: string;
  process: string[];
  solution: string;
  technologies: string[];
  features: {
    title: string;
    description: string;
  }[];
  architecture: {
    description: string;
    diagramLabel: string;
    stack: { layer: string; tools: string }[];
  };
  screenshots: {
    title: string;
    caption: string;
    image: string;
  }[];
  results: string[];
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  behanceUrl?: string;
  dribbbleUrl?: string;
}

export const projects: Project[] = [
  {
    id: "riuqa",
    number: "01",
    title: "RiuQA",
    tagline: "AI-Powered Software Quality & Code Health Assessment",
    category: "Development",
    year: 2026,
    role: "Lead Developer & System Architect",
    client: "Personal Research & Studio Project",
    status: "Completed",
    description:
      "An automated code health and software quality assessment suite combining Abstract Syntax Tree (AST) static analysis with heuristic AI inspection.",
    overview:
      "RiuQA was conceived to bridge the gap between heavy, cumbersome enterprise static analyzers and fast, readable developer feedback loops. It parses multi-language source trees, identifies cyclomatic complexity spikes, flags potential anti-patterns, and summarizes code smell density in an interactive dashboard.",
    heroImage: "/images/projects/riuqa-hero.svg",
    problem:
      "Traditional static analysis tools either require complex CI/CD infrastructure with steep learning curves or produce noisy reports filled with low-priority warnings. Students and small development teams often ship unmaintained codebases with undetected architectural debt.",
    process: [
      "Benchmarked open-source static analysis algorithms and AST extraction techniques for Python and JavaScript.",
      "Engineered an AST visitor pipeline to calculate Halstead metrics, cyclomatic complexity, and coupling indices.",
      "Designed a clean, single-glance editorial dashboard presenting code quality rankings from Grade A through E.",
      "Integrated heuristic LLM prompt pipelines to generate actionable refactoring recipes alongside AST detections.",
    ],
    solution:
      "RiuQA delivers immediate local or repository-linked analysis in under 5 seconds. It computes maintainability index scores, visualizes dependency trees, and outputs structured markdown recommendations that developers can directly apply to pull requests.",
    technologies: [
      "Python",
      "Abstract Syntax Tree (AST)",
      "Streamlit",
      "LangChain",
      "Pydantic",
      "Plotly",
      "Docker",
    ],
    features: [
      {
        title: "AST-Based Structural Parsing",
        description: "Deep traversal of source files without executing untrusted code, evaluating nesting depth and branch entropy.",
      },
      {
        title: "Maintainability Radar",
        description: "Visual spider-graph benchmarking cyclomatic complexity against community standards and clean code conventions.",
      },
      {
        title: "Automated Refactor Blueprint",
        description: "Contextual code transformations generated to break monolithic functions into testable modular units.",
      },
      {
        title: "Exportable Audit Reports",
        description: "Generate executive PDF and markdown documentation ready for engineering reviews or academic evaluation.",
      },
    ],
    architecture: {
      description: "Decoupled pipeline: File Ingestion -> AST Lexer/Parser -> Heuristic Metric Engine -> AI Advisor -> Interactive Reactive UI.",
      diagramLabel: "RiuQA Pipeline Topology",
      stack: [
        { layer: "Presentation", tools: "Streamlit Custom CSS & Modern Reactive Layout" },
        { layer: "Analysis Engine", tools: "Python ast, radon, vulture for dead code" },
        { layer: "Inference Layer", tools: "Local & Cloud LLM API with structured JSON schemas" },
        { layer: "Packaging", tools: "Containerized Docker build with multi-stage caching" },
      ],
    },
    screenshots: [
      {
        title: "Code Health Overview",
        caption: "High-level summary displaying overall repository score and high-risk file hotspots.",
        image: "/images/projects/riuqa-screen-1.svg",
      },
      {
        title: "Refactoring Inspector",
        caption: "Side-by-side diff comparison suggesting idiomatic function decomposition.",
        image: "/images/projects/riuqa-screen-2.svg",
      },
    ],
    results: [
      "Analyzed over 45 academic and open-source repositories with zero false-positive syntax crashes.",
      "Reduced code smell discovery time from 20 minutes of manual code review to 8 seconds of automated evaluation.",
      "Demonstrated as an academic case study in Software Quality Assurance at Universitas Muhammadiyah Magelang.",
    ],
    featured: true,
    githubUrl: "https://github.com/slametrifaudin/riuqa",
    liveUrl: "https://riuqa.riuma.studio",
  },
  {
    id: "veloce-pos",
    number: "02",
    title: "Veloce POS",
    tagline: "Multi-Outlet Cloud POS & Real-Time Inventory Control",
    category: "Development",
    year: 2025,
    role: "Full-Stack Engineer & UI/UX Designer",
    client: "Retail & F&B Client / Commercial System",
    status: "Completed",
    description:
      "A high-velocity point-of-sale platform featuring instant barcode scanning, multi-warehouse inventory syncing, and offline-first transactional caching.",
    overview:
      "Veloce POS was crafted for fast-paced retail and boutique coffee shops that require frictionless checkout operations. The system maintains continuous operational capability even during network drops using local IndexedDB buffers, synchronizing ledger state immediately upon reconnection.",
    heroImage: "/images/projects/veloce-hero.svg",
    problem:
      "Traditional cloud point-of-sale systems fail catastrophically during intermittent internet disruptions, causing customer queues to stall. Meanwhile, independent multi-branch merchants struggle to track inter-warehouse transfer slips.",
    process: [
      "Interviewed local retail store managers to identify checkout bottlenecks and keystroke friction.",
      "Designed a keyboard-first POS terminal UX with immediate barcode scanner hotkeys and minimal modal interruptions.",
      "Implemented an optimistic UI update model backed by Service Workers and local database synchronization.",
      "Constructed a multi-tenant relational schema to isolate store branches while enabling consolidated reporting.",
    ],
    solution:
      "A lightning-fast web terminal built with Next.js and PostgreSQL. Veloce completes transactions in under 3 taps or a single barcode scan, with instant thermal receipt generation and automated reorder alerts.",
    technologies: [
      "TypeScript",
      "Next.js App Router",
      "PostgreSQL",
      "Prisma ORM",
      "Tailwind CSS",
      "IndexedDB",
      "Zustand",
    ],
    features: [
      {
        title: "Offline-Resilient Checkout",
        description: "Queue transactions in local encrypted storage when offline; auto-commit when the connection restores.",
      },
      {
        title: "Multi-Branch Stock Allocation",
        description: "Real-time stock transfer manifests with QR-verification between main warehouse and satellite branches.",
      },
      {
        title: "Thermal ESC/POS Driver",
        description: "Direct Bluetooth and WebUSB printing to 58mm/80mm thermal receipt printers without vendor bloatware.",
      },
      {
        title: "Sales Analytics Pulse",
        description: "Live gross margins, hourly peak traffic, and top-selling SKU telemetry via lightweight SVG charts.",
      },
    ],
    architecture: {
      description: "Hybrid Client-Cloud Sync Architecture with local transaction queue and cloud reconciliation.",
      diagramLabel: "Veloce Data Synchronization Flow",
      stack: [
        { layer: "Client Interface", tools: "Next.js App Router, Tailwind CSS, Lucide Icons" },
        { layer: "Offline Persistence", tools: "Browser IndexedDB via Dexie.js & Service Worker" },
        { layer: "API & Business Logic", tools: "Next.js Server Actions & Edge Middleware" },
        { layer: "Database", tools: "PostgreSQL on Supabase with Row-Level Security" },
      ],
    },
    screenshots: [
      {
        title: "POS Checkout Terminal",
        caption: "Streamlined cashier interface with category tabs, search-as-you-type, and tender split.",
        image: "/images/projects/veloce-screen-1.svg",
      },
      {
        title: "Warehouse Stock Matrix",
        caption: "Centralized stock ledger highlighting low-inventory thresholds and pending incoming shipments.",
        image: "/images/projects/veloce-screen-2.svg",
      },
    ],
    results: [
      "Achieved sub-150ms transaction latency on low-power Intel Celeron POS terminals.",
      "Zero transaction loss recorded during deliberate simulated WAN disconnect tests.",
      "Deployed across 3 pilot retail branches in Central Java.",
    ],
    featured: true,
    githubUrl: "https://github.com/slametrifaudin/veloce-pos",
    liveUrl: "https://veloce.riuma.studio",
  },
  {
    id: "smart-energy-meter",
    number: "03",
    title: "Smart Energy Meter",
    tagline: "ESP32 IoT High-Precision Energy Telemetry & Power Analytics",
    category: "IoT",
    year: 2025,
    role: "Embedded Hardware & Firmware Developer",
    client: "Academic Laboratory & Personal IoT Project",
    status: "Completed",
    description:
      "A non-invasive electrical telemetry monitor utilizing ESP32 microcontroller, PZEM-004T AC sensor, and MQTT telemetry pipelines for real-time kilowatt-hour tracking.",
    overview:
      "Developed to monitor residential and laboratory power usage with commercial-grade accuracy. The device samples voltage, current, active power, frequency, and power factor at 1Hz, publishing telemetry through a TLS-secured MQTT broker to a localized time-series database.",
    heroImage: "/images/projects/energy-hero.svg",
    problem:
      "Standard utility meters offer zero granular insight into instantaneous load spikes or power quality defects (such as low power factors and harmonic distortions). Commercial IoT energy meters are often closed-source and cloud-locked.",
    process: [
      "Calibrated the PZEM-004T optical-isolated CT sensor against a Fluke true-RMS multimeter for verification.",
      "Wrote non-blocking ESP32 firmware in C++ using FreeRTOS tasks to separate sensor polling from WiFi transmission.",
      "Implemented an onboard web captive portal for seamless WiFi SSID credential provisioning.",
      "Built Grafana dashboards displaying cost forecasts based on Indonesian PLN tariff tier calculation.",
    ],
    solution:
      "An open, independent hardware unit encapsulated in a custom DIN-rail mountable enclosure that streams metrics directly to local and cloud dashboards, with threshold notifications dispatched via Telegram Bot.",
    technologies: [
      "ESP32 Microcontroller",
      "C++ / Arduino Core",
      "FreeRTOS",
      "PZEM-004T v3.0",
      "MQTT (Mosquitto)",
      "InfluxDB",
      "Grafana",
    ],
    features: [
      {
        title: "True-RMS AC Sampling",
        description: "Accurate monitoring of Voltage (80-260V), Current (0-100A), Active Power, and Power Factor.",
      },
      {
        title: "Fault & Overcurrent Cutoff Alert",
        description: "Sub-second notification alerts when wattage exceeds configured safety thresholds.",
      },
      {
        title: "Automated Tariff Projection",
        description: "Calculates cumulative rupiah costs based on dynamic kilowatt-hour progressive pricing.",
      },
      {
        title: "Local Offline Logging",
        description: "SD-card buffering preserves power logs in the event of home network downtime.",
      },
    ],
    architecture: {
      description: "Sensor Modbus RTU -> ESP32 FreeRTOS Kernel -> MQTT Broker -> InfluxDB Time Series -> Grafana.",
      diagramLabel: "IoT Telemetry Pipeline",
      stack: [
        { layer: "Firmware Core", tools: "ESP32 dual-core Xtensa LX6, FreeRTOS tasks" },
        { layer: "Physical Layer", tools: "PZEM-004T current transformer with optocoupler isolation" },
        { layer: "Messaging", tools: "MQTT over TLS port 8883" },
        { layer: "Observability", tools: "InfluxDB v2 + Grafana dashboard provisioning" },
      ],
    },
    screenshots: [
      {
        title: "Live Telemetry Gauge",
        caption: "Real-time voltage, ampere draw, and power factor waveform visualization.",
        image: "/images/projects/energy-screen-1.svg",
      },
      {
        title: "Hardware Enclosure Prototype",
        caption: "Modular breadboard and DIN-rail enclosure with isolated AC mains safety barriers.",
        image: "/images/projects/energy-screen-2.svg",
      },
    ],
    results: [
      "Delivered within 0.8% accuracy compared to certified utility calibration meters.",
      "Monitored continuous laboratory power consumption for 90 days with 99.8% uptime.",
      "Awarded outstanding research project score in Embedded Systems course.",
    ],
    featured: true,
    githubUrl: "https://github.com/slametrifaudin/smart-energy-meter",
  },
  {
    id: "sentinels-packet-lab",
    number: "04",
    title: "Sentinels Packet Lab",
    tagline: "Network Security & Protocol Dissector Workbench",
    category: "Security",
    year: 2026,
    role: "Security Researcher & Developer",
    client: "Network Security Research",
    status: "Completed",
    description:
      "A network traffic examination toolkit built to dissect PCAP stream captures, detect port scanning signatures, and visualize ARP spoofing attempts.",
    overview:
      "Designed as a hands-on laboratory environment for understanding packet flows, TCP handshakes, and transport layer anomalies. Sentinels parses raw `.pcap` dumps, maps conversation endpoints geo-spatially, and highlights suspicious flag combinations.",
    heroImage: "/images/projects/sentinels-hero.svg",
    problem:
      "Enterprise packet analyzers like Wireshark are extraordinarily deep but lack rapid contextual heuristic summaries for network security students diagnosing attack patterns.",
    process: [
      "Engineered automated Scapy filters to isolate SYN scan bursts, FIN stealth scans, and UDP flood attempts.",
      "Built a protocol hierarchy visualization displaying TCP/UDP payload distributions across ephemeral ports.",
      "Implemented a statistical entropy algorithm to identify encrypted payload exfiltration tunnels.",
      "Created reproducible virtual test environments simulating MITM ARP poisoning attacks in isolated Docker networks.",
    ],
    solution:
      "A fast, responsive web interface that converts raw network dumps into clear visual incident timelines with clear mitigation directives.",
    technologies: [
      "Python",
      "Scapy",
      "Wireshark / TShark",
      "NetworkX",
      "FastAPI",
      "React",
      "Tailwind CSS",
    ],
    features: [
      {
        title: "Signature & Heuristic Detector",
        description: "Detects Nmap stealth scans, ping sweeps, and irregular ICMP payload lengths.",
      },
      {
        title: "Conversation Topology Graph",
        description: "Visual node graph mapping source-destination IP interactions and port distributions.",
      },
      {
        title: "DNS Query Auditor",
        description: "Inspects anomalous DNS queries, flagging high-entropy subdomain tunneling attempts.",
      },
    ],
    architecture: {
      description: "PCAP Stream -> Scapy / TShark Demuxer -> Heuristic Anomaly Classifier -> Graph Renderer.",
      diagramLabel: "Packet Processing Architecture",
      stack: [
        { layer: "Ingestion Engine", tools: "Python 3.12, Scapy packet dissection, libpcap" },
        { layer: "Detection Heuristics", tools: "Custom rule engine matching Snort-compatible patterns" },
        { layer: "API Server", tools: "FastAPI with async websocket event streaming" },
        { layer: "User Interface", tools: "Next.js, D3.js force-directed network topology" },
      ],
    },
    screenshots: [
      {
        title: "Attack Flow Timeline",
        caption: "Detection timeline isolating a distributed port sweep and identifying source IP coordinates.",
        image: "/images/projects/sentinels-screen-1.svg",
      },
    ],
    results: [
      "Dissected 500MB PCAP captures in under 12 seconds with low memory footprint.",
      "Successfully recognized 100% of simulated SYN flood and ARP cache poisoning tests in lab trials.",
    ],
    featured: true,
    githubUrl: "https://github.com/slametrifaudin/sentinels-packet-lab",
  },
  {
    id: "aura-minimalist-theme",
    number: "05",
    title: "Aura Design System",
    tagline: "Editorial Component System for Creative Technologists",
    category: "UI/UX",
    year: 2025,
    role: "Design Lead & Front-End Developer",
    client: "Studio Design System",
    status: "Completed",
    description:
      "A high-craft design system and Tailwind token repository based on Swiss typography, purposeful whitespace, and restrained monochrome aesthetics.",
    overview:
      "Aura is the foundational visual grammar powering Riuma STD projects. It establishes strict typographic modular scales, semantic monochrome color tokens, and accessible interactive primitives that reject gratuitous ornamentation in favor of content clarity.",
    heroImage: "/images/projects/aura-hero.svg",
    problem:
      "Modern web templates are excessively cluttered with gaudy gradients, hyperactive animations, and bloated component libraries that obscure genuine project value.",
    process: [
      "Researched classic editorial typography and international typographic style principles.",
      "Constructed a comprehensive Figma token library linking 8pt baseline grids to responsive layouts.",
      "Authored accessible, keyboard-navigable React primitives respecting WCAG 2.1 AAA contrast guidelines.",
      "Documented design tokens with clear guidance on whitespace, microcopy, and reduced-motion states.",
    ],
    solution:
      "A production-ready React component catalog featuring editorial layout grids, subtle transitions, dark-mode parity, and zero non-essential decorative noise.",
    technologies: [
      "Figma",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Storybook",
    ],
    features: [
      {
        title: "Typographic Modular Scale",
        description: "Balanced proportions designed for editorial readability across all screen breakpoints.",
      },
      {
        title: "Dual Mode Neutral Contrast",
        description: "Carefully calibrated off-white alabaster and deep obsidian palettes that prevent eye fatigue.",
      },
      {
        title: "Micro-Interaction Primitives",
        description: "Subtle hover reveals, smooth drawer transitions, and responsive editorial card layouts.",
      },
    ],
    architecture: {
      description: "Figma Token Spec -> Tailwind v4 CSS Theme Variables -> Accessible React Primitives.",
      diagramLabel: "Design Token Architecture",
      stack: [
        { layer: "Design Tokens", tools: "Figma Variables & JSON Design Tokens specification" },
        { layer: "CSS Foundations", tools: "Tailwind CSS v4 custom theme and semantic classes" },
        { layer: "Components", tools: "Radix UI headless primitives with custom editorial styling" },
      ],
    },
    screenshots: [
      {
        title: "Type Scale & Token Spec",
        caption: "Hierarchical typography tokens paired with precise line heights and letter-spacing formulas.",
        image: "/images/projects/aura-screen-1.svg",
      },
    ],
    results: [
      "Achieved 100/100 Lighthouse accessibility rating across all implementations.",
      "Reduced CSS payload size to less than 12KB gzip through utility-first token compilation.",
    ],
    featured: false,
    dribbbleUrl: "https://dribbble.com/slametrifaudin",
    behanceUrl: "https://behance.net/slametrifaudin",
  },
  {
    id: "karsa-agro",
    number: "06",
    title: "Karsa Agro Telemetry",
    tagline: "LoRaWAN Microclimate & Soil Condition Monitoring Node",
    category: "IoT",
    year: 2024,
    role: "Hardware Prototyper & Telemetry Specialist",
    client: "Agricultural Research Trial",
    status: "Completed",
    description:
      "Solar-powered field sensor node measuring soil electrical conductivity, moisture, NPK estimates, and ambient microclimate conditions.",
    overview:
      "Developed for precision horticulture in rural farming areas with zero cellular reception. Karsa Agro nodes broadcast encrypted telemetry over long-range LoRa radio to a central gateway connected to a cloud aggregation dashboard.",
    heroImage: "/images/projects/karsa-hero.svg",
    problem:
      "Irrigation scheduling in rural farming often relies on guesswork, leading to fertilizer waste or drought-stressed crop yields without actionable real-time field data.",
    process: [
      "Assembled ultra-low power ESP32 hardware with deep-sleep power cycling consuming under 15uA during sleep.",
      "Calibrated RS485 Modbus soil sensors measuring moisture, temperature, and electrical conductivity.",
      "Configured a single-channel LoRaWAN gateway forwarding uplink packets via MQTT.",
      "Designed a responsive field dashboard providing watering recommendations based on transpiration curves.",
    ],
    solution:
      "A rugged IP67-rated solar sensor station operating continuously for months without maintenance, saving up to 30% of irrigation water usage.",
    technologies: [
      "ESP32",
      "MicroPython",
      "LoRa / SX1276",
      "RS485 Modbus",
      "MQTT",
      "Node.js",
      "Chart.js",
    ],
    features: [
      {
        title: "Long Range Radio Telemetry",
        description: "Transmits sensor metrics reliably over 4 kilometers line-of-sight in rural terrain.",
      },
      {
        title: "Solar Deep-Sleep Management",
        description: "Recharges from a 2W solar panel with lithium iron phosphate (LiFePO4) battery chemistry.",
      },
      {
        title: "Soil Moisture Threshold Alarms",
        description: "Pushes SMS and Telegram alerts to farm operators when soil tension drops below target levels.",
      },
    ],
    architecture: {
      description: "Sensor Node -> LoRa 915MHz Uplink -> Local Gateway -> Cloud Telemetry API -> Web Dashboard.",
      diagramLabel: "Karsa Agro Telemetry Path",
      stack: [
        { layer: "Edge Sensor Node", tools: "ESP32, MicroPython, Modbus-RTU, SX1276 LoRa transceiver" },
        { layer: "Gateway", tools: "Raspberry Pi LoRa Gateway running ChirpStack packet forwarder" },
        { layer: "Cloud Backend", tools: "Node.js REST API with TimescaleDB time-series storage" },
      ],
    },
    screenshots: [
      {
        title: "Field Sensor Telemetry",
        caption: "Soil moisture curve overlay with ambient humidity and rainfall correlation.",
        image: "/images/projects/karsa-screen-1.svg",
      },
    ],
    results: [
      "Operated 180 continuous days outdoors without battery depletion or communication dropouts.",
      "Assisted local farmers in reducing excessive irrigation cycles by 28%.",
    ],
    featured: false,
    githubUrl: "https://github.com/slametrifaudin/karsa-agro",
  },
];
