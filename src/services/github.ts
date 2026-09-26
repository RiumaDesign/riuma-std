export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
  is_fork: boolean;
}

export const fallbackRepositories: GitHubRepository[] = [
  {
    id: 101,
    name: "riuqa",
    full_name: "slametrifaudin/riuqa",
    description: "AI-powered software quality & AST-based code maintainability analyzer for developers and students.",
    html_url: "https://github.com/slametrifaudin/riuqa",
    language: "Python",
    stargazers_count: 18,
    forks_count: 4,
    topics: ["ast", "code-quality", "software-metrics", "ai", "streamlit"],
    updated_at: "2026-09-24T10:14:00Z",
    is_fork: false,
  },
  {
    id: 102,
    name: "veloce-pos",
    full_name: "slametrifaudin/veloce-pos",
    description: "High-velocity multi-outlet point-of-sale platform with offline transactional buffering.",
    html_url: "https://github.com/slametrifaudin/veloce-pos",
    language: "TypeScript",
    stargazers_count: 14,
    forks_count: 2,
    topics: ["nextjs", "pos", "offline-first", "postgresql", "tailwind"],
    updated_at: "2026-09-18T14:32:00Z",
    is_fork: false,
  },
  {
    id: 103,
    name: "smart-energy-meter",
    full_name: "slametrifaudin/smart-energy-meter",
    description: "ESP32 + PZEM-004T AC energy telemetry logger streaming real-time metrics over TLS MQTT.",
    html_url: "https://github.com/slametrifaudin/smart-energy-meter",
    language: "C++",
    stargazers_count: 9,
    forks_count: 1,
    topics: ["esp32", "iot", "mqtt", "influxdb", "grafana", "freertos"],
    updated_at: "2026-08-30T09:20:00Z",
    is_fork: false,
  },
  {
    id: 104,
    name: "sentinels-packet-lab",
    full_name: "slametrifaudin/sentinels-packet-lab",
    description: "Network packet dissecting workbench for identifying scan signatures, ARP poisoning, and DNS entropy.",
    html_url: "https://github.com/slametrifaudin/sentinels-packet-lab",
    language: "Python",
    stargazers_count: 7,
    forks_count: 0,
    topics: ["scapy", "network-security", "wireshark", "pcap", "fastapi"],
    updated_at: "2026-09-02T16:45:00Z",
    is_fork: false,
  },
];

export async function fetchGitHubRepositories(): Promise<GitHubRepository[]> {
  const username = process.env.GITHUB_USERNAME || "slametrifaudin";
  const token = process.env.GITHUB_TOKEN;

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "Riuma-STD-Portfolio",
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=10`,
      {
        headers,
        next: { revalidate: 3600 }, // Cache for 1 hour
      }
    );

    if (!response.ok) {
      // In development or when rate-limited, safely fall back to curated mock data
      return fallbackRepositories;
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      return fallbackRepositories;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data.map((repo: any) => ({
      id: repo.id,
      name: repo.name,
      full_name: repo.full_name,
      description: repo.description || "Experimental repository at Riuma STD.",
      html_url: repo.html_url,
      language: repo.language || "Plain Text",
      stargazers_count: repo.stargazers_count || 0,
      forks_count: repo.forks_count || 0,
      topics: repo.topics || [],
      updated_at: repo.updated_at,
      is_fork: repo.fork || false,
    }));
  } catch {
    // Return reliable fallback data
    return fallbackRepositories;
  }
}
