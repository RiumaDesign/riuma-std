/**
 * Abstract PortfolioProvider Architecture
 * Complies with Section 9 of RIUMA STD Specification:
 * "Siapkan architecture yang memungkinkan portfolio mengambil data dari platform eksternal.
 * Gunakan abstraction PortfolioProvider (GitHubProvider, BehanceProvider, DribbbleProvider, PinterestProvider)."
 */

export interface ExternalWorkItem {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  date?: string;
  stars?: number;
  forks?: number;
  language?: string;
  tags?: string[];
  stats?: { label: string; value: string }[];
  provider: "github" | "behance" | "dribbble" | "pinterest" | "custom";
}

export interface ProviderProfile {
  username: string;
  displayName: string;
  bio: string;
  profileUrl: string;
  avatarUrl?: string;
  followers?: number;
  following?: number;
  publicItemsCount?: number;
}

export interface PortfolioProvider {
  readonly id: string;
  readonly name: string;
  readonly type: "github" | "behance" | "dribbble" | "pinterest" | "custom";
  getProfile(): Promise<ProviderProfile>;
  getProjects(limit?: number): Promise<ExternalWorkItem[]>;
  getStats(): Promise<Record<string, string | number>>;
}

export class GitHubProvider implements PortfolioProvider {
  readonly id = "github";
  readonly name = "GitHub";
  readonly type = "github" as const;

  async getProfile(): Promise<ProviderProfile> {
    return {
      username: "slametrifaudin",
      displayName: "Slamet Rifaudin",
      bio: "Informatics Engineering Student, Developer & Creative Technologist @ Universitas Muhammadiyah Magelang",
      profileUrl: "https://github.com/slametrifaudin",
      publicItemsCount: 32,
    };
  }

  async getProjects(limit = 6): Promise<ExternalWorkItem[]> {
    // Import dynamically from github service for isolation
    const { fetchGitHubRepositories } = await import("./github");
    const repos = await fetchGitHubRepositories();
    return repos.slice(0, limit).map((repo) => ({
      id: repo.name,
      title: repo.name,
      category: repo.language || "Code Repository",
      description: repo.description,
      url: repo.html_url,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language,
      tags: repo.topics,
      provider: "github" as const,
    }));
  }

  async getStats(): Promise<Record<string, string | number>> {
    return {
      totalRepositories: 32,
      totalStars: 48,
      primaryLanguage: "Python / TypeScript",
    };
  }
}

export class BehanceProvider implements PortfolioProvider {
  readonly id = "behance";
  readonly name = "Behance";
  readonly type = "behance" as const;

  async getProfile(): Promise<ProviderProfile> {
    return {
      username: "slametrifaudin",
      displayName: "Riuma Studio / Slamet Rifaudin",
      bio: "Visual design, brand identity & creative design systems",
      profileUrl: "https://behance.net/slametrifaudin",
      publicItemsCount: 8,
    };
  }

  async getProjects(limit = 4): Promise<ExternalWorkItem[]> {
    const works: ExternalWorkItem[] = [
      {
        id: "behance-riuma-identity",
        title: "RIUMA STD Visual Identity",
        category: "Branding & Typography",
        description: "Minimalist brand identity system and geometric wordmark guidelines for personal digital studio.",
        url: "https://behance.net/slametrifaudin",
        tags: ["Branding", "Typography", "Visual Identity"],
        provider: "behance",
      },
      {
        id: "behance-veloce-pos",
        title: "Veloce POS Design System",
        category: "UI/UX & Product Design",
        description: "High-contrast tactile POS terminal interface with streamlined cashier ergonomics.",
        url: "https://behance.net/slametrifaudin",
        tags: ["UI/UX", "Design System", "Product Design"],
        provider: "behance",
      },
    ];
    return works.slice(0, limit);
  }

  async getStats(): Promise<Record<string, string | number>> {
    return {
      caseStudies: 8,
      category: "Visual Identity & Systems",
    };
  }
}

export class DribbbleProvider implements PortfolioProvider {
  readonly id = "dribbble";
  readonly name = "Dribbble";
  readonly type = "dribbble" as const;

  async getProfile(): Promise<ProviderProfile> {
    return {
      username: "slametrifaudin",
      displayName: "Slamet Rifaudin",
      bio: "Tactile UI explorations, dark mode dashboards & micro-interactions",
      profileUrl: "https://dribbble.com/slametrifaudin",
      publicItemsCount: 19,
    };
  }

  async getProjects(limit = 4): Promise<ExternalWorkItem[]> {
    const shots: ExternalWorkItem[] = [
      {
        id: "dribbble-obsidian-telemetry",
        title: "Obsidian Telemetry Dashboard",
        category: "UI Exploration",
        description: "Dark-mode IoT telemetry visualization with monochromatic sparklines and latency gauges.",
        url: "https://dribbble.com/slametrifaudin",
        tags: ["Dark Mode", "Dashboard", "Telemetry"],
        provider: "dribbble",
      },
      {
        id: "dribbble-micro-pos",
        title: "Thermal Receipt Receipt Flow",
        category: "Micro-Interaction",
        description: "Seamless spring animation for POS transaction authorization and receipt animation.",
        url: "https://dribbble.com/slametrifaudin",
        tags: ["Motion", "Interaction", "Finance"],
        provider: "dribbble",
      },
    ];
    return shots.slice(0, limit);
  }

  async getStats(): Promise<Record<string, string | number>> {
    return {
      shots: 19,
      discipline: "UI & Interaction",
    };
  }
}

export class PinterestProvider implements PortfolioProvider {
  readonly id = "pinterest";
  readonly name = "Pinterest";
  readonly type = "pinterest" as const;

  async getProfile(): Promise<ProviderProfile> {
    return {
      username: "slametrifaudin",
      displayName: "Slamet Rifaudin",
      bio: "Visual references, industrial design, architecture & Swiss graphic design",
      profileUrl: "https://pinterest.com/slametrifaudin",
      publicItemsCount: 14,
    };
  }

  async getProjects(limit = 4): Promise<ExternalWorkItem[]> {
    const pins: ExternalWorkItem[] = [
      {
        id: "pinterest-swiss-type",
        title: "Swiss Typography & Grid Systems",
        category: "Visual References",
        description: "Curated collection of International Typographic Style posters and geometric editorial layouts.",
        url: "https://pinterest.com/slametrifaudin",
        tags: ["Typography", "Editorial", "Swiss Style"],
        provider: "pinterest",
      },
      {
        id: "pinterest-industrial-tech",
        title: "Industrial Enclosures & Hardware",
        category: "Industrial Aesthetics",
        description: "Functional enclosures, tactile mechanical keyboards, and precision DIN-rail assemblies.",
        url: "https://pinterest.com/slametrifaudin",
        tags: ["Hardware", "Industrial Design", "Electronics"],
        provider: "pinterest",
      },
    ];
    return pins.slice(0, limit);
  }

  async getStats(): Promise<Record<string, string | number>> {
    return {
      boards: 14,
      pins: "1.2k+",
    };
  }
}

export class CustomProvider implements PortfolioProvider {
  readonly id = "custom";
  readonly name = "Studio Archive";
  readonly type = "custom" as const;

  async getProfile(): Promise<ProviderProfile> {
    return {
      username: "riuma",
      displayName: "Riuma STD Archive",
      bio: "Offline research papers, laboratory prototypes, and engineering RFCs",
      profileUrl: "/work",
    };
  }

  async getProjects(): Promise<ExternalWorkItem[]> {
    return [];
  }

  async getStats(): Promise<Record<string, string | number>> {
    return {
      internalProjects: 6,
      status: "Active Index",
    };
  }
}

export const registeredProviders: Record<string, PortfolioProvider> = {
  github: new GitHubProvider(),
  behance: new BehanceProvider(),
  dribbble: new DribbbleProvider(),
  pinterest: new PinterestProvider(),
  custom: new CustomProvider(),
};
