export interface JournalPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  category: "Architecture" | "Engineering" | "Security" | "Design";
  tags: string[];
  excerpt: string;
  coverImage?: string;
  content: {
    heading?: string;
    paragraph?: string;
    quote?: string;
    code?: { language: string; snippet: string };
    list?: string[];
  }[];
}

export const journalPosts: JournalPost[] = [
  {
    slug: "building-a-better-portfolio-architecture",
    title: "Building a Better Portfolio Architecture",
    subtitle: "Moving beyond static CVs toward a central aggregator and studio hub.",
    date: "2026-09-26",
    readTime: "4 min read",
    category: "Architecture",
    tags: ["Architecture", "Next.js", "Design Systems", "Web"],
    excerpt:
      "Why personal portfolios should act as unified hubs aggregating GitHub, Behance, and hardware telemetry rather than static, unmaintained resume cards.",
    content: [
      {
        heading: "The Pitfall of the Static Developer Portfolio",
        paragraph:
          "Most developer portfolios fall into one of two traps: either they are abandoned static landing pages frozen in the year they were built, or they are gaudy showcase templates packed with spinning 3D blobs, particle explosions, and skill progress bars that say nothing about how a developer truly thinks.",
      },
      {
        paragraph:
          "When designing Riuma STD, I established a core rule: 'Less decoration, more content and craftsmanship.' A portfolio shouldn't just be an advertisement—it should serve as an operational headquarters. It should curate projects into meaningful case studies while maintaining real-time bridges to GitHub, Behance, and research logs.",
      },
      {
        quote: "A personal digital studio is not a static business card. It is a living workshop index.",
      },
      {
        heading: "Decoupled Provider Architecture",
        paragraph:
          "Rather than hardcoding static links or making fragile client-side requests directly from React components, we adopted a clean Provider pattern. Each external platform (GitHub, Behance, Dribbble) implements a uniform interface:",
      },
      {
        code: {
          language: "typescript",
          snippet: `interface PortfolioProvider {
  name: string;
  getProfile(): Promise<ProviderProfile>;
  getProjects(limit?: number): Promise<ProviderProject[]>;
  getStats(): Promise<ProviderStats>;
}`,
        },
      },
      {
        paragraph:
          "This architecture ensures that if an external platform rate-limits an API call or changes its authentication schema, our static fallback seamlessly takes over without breaking user navigation or Lighthouse scores.",
      },
      {
        heading: "Restrained Typographic Rhythm",
        paragraph:
          "Typography does the heavy lifting. By limiting the design to two harmonious typefaces—a crisp sans-serif for body reading and a precise monospaced font for technical telemetry—the interface communicates calm authority.",
      },
    ],
  },
  {
    slug: "designing-a-multi-outlet-inventory-system",
    title: "Designing a Multi-Outlet POS & Inventory System",
    subtitle: "Overcoming connection drops with client-side transactional buffering.",
    date: "2026-09-18",
    readTime: "6 min read",
    category: "Engineering",
    tags: ["PostgreSQL", "Offline First", "Next.js", "IndexedDB"],
    excerpt:
      "A technical walkthrough of how Veloce POS maintains checkout throughput during network outages using optimistic queues and cryptographic sync reconciliation.",
    content: [
      {
        heading: "The Cost of a 3-Second Network Stall",
        paragraph:
          "In a bustling cafe during the morning rush, a cashier cannot wait for a remote server round-trip to print a receipt. If the cloud connection stutters, lines form immediately. Traditional web POS software often fails the fundamental reliability test of brick-and-mortar retail.",
      },
      {
        heading: "The Solution: Client-Side Transactional Buffering",
        paragraph:
          "During the architectural design of Veloce POS, we structured checkout processing around an offline-first paradigm. Every scanned barcode and tendered sale is immediately written to browser IndexedDB, generating an instant local ESC/POS thermal print job.",
      },
      {
        list: [
          "Instant barcode scanner keystroke capture via dedicated window listeners.",
          "Immediate cryptographic hash generation for each receipt batch.",
          "Background Service Worker synchronization queue polling for network heartbeat.",
          "Server-side idempotency keys preventing duplicate invoice commits.",
        ],
      },
      {
        paragraph:
          "By decoupling the physical checkout event from the remote cloud write, cashiers experience zero perceived latency even during complete internet dropouts.",
      },
    ],
  },
  {
    slug: "exploring-network-security-with-scapy",
    title: "Exploring Network Security with Scapy & PCAP Dissection",
    subtitle: "From raw ethernet frames to automated anomaly detection.",
    date: "2026-09-04",
    readTime: "5 min read",
    category: "Security",
    tags: ["Network Security", "Python", "Scapy", "Wireshark"],
    excerpt:
      "Building Sentinels Packet Lab to inspect TCP three-way handshakes, detect stealth port scans, and isolate malicious payload exfiltration.",
    content: [
      {
        heading: "Beyond Wireshark's Filter Bar",
        paragraph:
          "Wireshark is the gold standard for manual frame inspection, but diagnosing attack traffic in large PCAP files requires programmatic filtering. Writing automated dissectors in Python with Scapy allows us to isolate stealthy reconnaissance patterns that fly under the radar of standard firewall counters.",
      },
      {
        heading: "Detecting the SYN-Stealth Scan",
        paragraph:
          "A classic Nmap SYN scan sends TCP SYN packets without ever completing the handshake with an ACK. When the target responds with SYN-ACK, the scanner immediately sends an RST frame, preventing the connection from logging in standard application sockets.",
      },
      {
        code: {
          language: "python",
          snippet: `def detect_syn_scan(pcap_stream, threshold=30):
    syn_counters = defaultdict(set)
    for pkt in pcap_stream:
        if pkt.haslayer(TCP) and pkt[TCP].flags == "S":
            syn_counters[pkt[IP].src].add(pkt[TCP].dport)
    
    # Flag source IPs scanning more than threshold distinct ports
    return {ip: len(ports) for ip, ports in syn_counters.items() if len(ports) >= threshold}`,
        },
      },
      {
        paragraph:
          "Sentinels Packet Lab incorporates these heuristics into an accessible, responsive dashboard that visually flags suspicious hosts and graphs protocol entropy.",
      },
    ],
  },
  {
    slug: "the-case-for-ast-software-quality-metrics",
    title: "Why We Built RiuQA: The Case for Abstract Syntax Tree Metrics",
    subtitle: "Static code health without the bloat of enterprise analysis servers.",
    date: "2026-08-20",
    readTime: "5 min read",
    category: "Engineering",
    tags: ["Software QA", "AST", "Python", "Code Quality"],
    excerpt:
      "Examining how AST parsing can evaluate cyclomatic complexity, coupling, and maintainability in sub-second timelines.",
    content: [
      {
        heading: "Why Cyclomatic Complexity Still Matters",
        paragraph:
          "Code readability is not subjective aesthetic preference—it is directly correlated to defect density. When a function's cyclomatic complexity exceeds 10, the cognitive load required to verify every edge case multiplies exponentially.",
      },
      {
        paragraph:
          "RiuQA was engineered to provide immediate feedback to software engineering students and developers before code is committed. By traversing the Abstract Syntax Tree directly in memory, we extract function metrics, nesting depth, and parameter bloat in milliseconds.",
      },
      {
        quote: "If a function cannot be comprehended in a single breath, it is a liability waiting to surface.",
      },
    ],
  },
];
