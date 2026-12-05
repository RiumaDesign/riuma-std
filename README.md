# RIUMA STD — Central Portfolio Hub

> **"Digital work, technology & visual experience."**
> A personal digital studio founded and operated by **Slamet Rifaudin**.

---

## 1. Overview & Concept

**RIUMA STD** is a central portfolio hub and personal digital studio for **Slamet Rifaudin** — an Informatics Engineering student at Universitas Muhammadiyah Magelang, full-stack developer, UI/UX designer, and creative technologist.

Built under the guiding philosophy:
> **"Less decoration, more content and craftsmanship."**

The studio eschews generic startup templates, excessive gradients, and noisy animations in favor of Swiss typographic rigor, disciplined monochrome palettes, ample whitespace, and comprehensive engineering case studies.

---

## 2. Tech Stack

- **Framework**: Next.js 16 (App Router with Turbopack)
- **Language**: TypeScript (Strict typing across data models & providers)
- **Styling**: Tailwind CSS v4 with custom dark mode variants and CSS token variables
- **Typography**: Geist Sans & Geist Mono (System fallback to precision sans & monospace)
- **Icons**: Modular Lucide Icons & Standalone SVG brand glyphs
- **Architecture**: Modular Provider Pattern (`PortfolioProvider`, `GitHubProvider`, `BehanceProvider`, etc.)
- **SEO**: Dynamic JSON-LD structured data (`Person`, `Organization`, `WebSite`), `sitemap.ts`, `robots.ts`

---

## 3. Directory Structure

```text
src/
├── app/
│   ├── layout.tsx                # Root layout with ThemeProvider, SEO metadata & JSON-LD
│   ├── page.tsx                  # Home hub (Hero, Work, Hub, About, Skills, Journey, Journal, Contact)
│   ├── globals.css               # Color tokens (paper alabaster & obsidian dark mode)
│   ├── work/
│   │   ├── page.tsx              # All works aggregator with category filter
│   │   └── [id]/
│   │       └── page.tsx          # Full case study template (Architecture, Specs, Diff, Telemetry)
│   ├── about/
│   │   └── page.tsx              # Dedicated About page (Slamet Rifaudin story & academic context)
│   ├── journal/
│   │   ├── page.tsx              # Editorial technical notes archive
│   │   └── [slug]/
│   │       └── page.tsx          # Full article reader layout
│   ├── contact/
│   │   └── page.tsx              # Dedicated contact form & direct reach-out channels
│   ├── api/
│   │   ├── contact/route.ts      # Contact message submission endpoint
│   │   └── github/route.ts       # GitHub repository data endpoint
│   ├── robots.ts                 # Automated search engine robots.txt
│   └── sitemap.ts                # Dynamic sitemap index
├── components/
│   ├── Navbar.tsx                # Sticky blurred navigation with mobile drawer
│   ├── Footer.tsx                # Minimal footer with studio credentials & microcopy
│   ├── Hero.tsx                  # Typographic hero with studio statements & role badges
│   ├── SelectedWork.tsx          # Editorial work showcase grid
│   ├── ProjectCard.tsx           # Large project card with preview image & tags
│   ├── PlatformHub.tsx           # Aggregator for GitHub, Behance, Dribbble, etc.
│   ├── AboutSection.tsx          # Summary of operator identity and philosophy
│   ├── SkillsSection.tsx         # Typography-based skill matrix (no percentage bars)
│   ├── ExperienceSection.tsx     # Chronological journey timeline (2024–2026)
│   ├── JournalSection.tsx        # Technical notes preview
│   ├── ContactSection.tsx        # Validated form with one-click email copy
│   ├── ThemeToggle.tsx           # Segmented Light / Dark / System controller
│   ├── ThemeProvider.tsx         # Context managing theme states and localStorage
│   ├── Icons.tsx                 # Independent SVG icons for GitHub, Behance, etc.
│   └── JsonLd.tsx                # Schema.org structured metadata
├── data/
│   ├── owner.ts                  # Slamet Rifaudin profile, social links, bio
│   ├── projects.ts               # Case study definitions (RiuQA, Veloce, Energy Meter, etc.)
│   ├── platforms.ts              # Social and portfolio aggregator registry
│   ├── skills.ts                 # Categorized skills without progress bars
│   ├── experience.ts             # Chronological timeline milestones
│   └── journal.ts                # Technical blog posts & code reflections
├── services/
│   ├── providers.ts              # PortfolioProvider interface & platform adapters
│   └── github.ts                 # GitHub REST API service with graceful fallback
└── public/
    └── images/
        ├── slamet-rifaudin.svg   # Minimalist portrait monogram vector
        └── projects/             # High-fidelity SVG interface previews & schematics
```

---

## 4. Key Highlights & Features

### 4.1 Editorial Project Case Studies
Every project (e.g. `RiuQA`, `Veloce POS`, `Smart Energy Meter`, `Sentinels Packet Lab`) features a comprehensive case study including:
- Specification Metadata Table (Year, Role, Context, Status)
- Problem Definition & Methodology
- Architectural Stack & Topology Map
- Interactive / Telemetry Artifacts
- Quantifiable Outcomes & Test Results

### 4.2 Portfolio Integration Hub (Provider Architecture)
Complies with Section 7–9 of specification:
- Aggregates **GitHub, Behance, Dribbble, Pinterest, LinkedIn, Instagram, and YouTube**.
- Built with an extensible `PortfolioProvider` interface:
  ```typescript
  interface PortfolioProvider {
    readonly id: string;
    readonly name: string;
    getProfile(): Promise<ProviderProfile>;
    getProjects(limit?: number): Promise<ExternalWorkItem[]>;
    getStats(): Promise<Record<string, string | number>>;
  }
  ```
- Works out-of-the-box with verified fallback data and can be connected directly to external APIs via environment variables (`GITHUB_TOKEN`, `GITHUB_USERNAME`).

### 4.3 Clean Dark Mode
- Supports **Light**, **Dark**, and **System** preference.
- Tailored neutral tones: Alabaster off-white (`#FAF9F6`) in light mode; Obsidian charcoal (`#0C0D0E`) in dark mode. No eye-straining neon highlights.

### 4.4 Typography-Based Skills & Milestones
- Replaces generic progress bars with functional domain categorization:
  - *Development* (Python, TypeScript, PHP, SQL, C/C++)
  - *Technology & Infrastructure* (Docker, Linux, ESP32, MQTT, PCAP, Scapy)
  - *Design & Creative Systems* (Figma, UI/UX, Typography, Design Tokens)
  - *Methods & QA* (AST Analysis, Testing, Offline-First)

---

## 5. Development & Deployment

### Run Locally
```bash
# Clone repository
git clone https://github.com/RiumaDesign/riuma-std.git
cd riuma-std

# Install dependencies
npm install

# Optional: configure GitHub API credentials
cp .env.example .env.local

# Run the development server
npm run dev

# Or build the production bundle
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to view the live studio.

### Production Deployment
Easily deployed to [Vercel](https://vercel.com) or any Node.js container with zero extra configuration. All routes are pre-rendered statically with `generateStaticParams` for sub-second edge delivery.

---

## 6. License & Credits

Designed and engineered for **Slamet Rifaudin** — **RIUMA STD**.  
Licensed under the [MIT License](LICENSE). © 2026 Slamet Rifaudin (Riuma Design). Built with intention.
