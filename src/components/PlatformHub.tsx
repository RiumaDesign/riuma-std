import { socialPlatforms } from "@/data/platforms";
import { fallbackRepositories } from "@/services/github";
import {
  ArrowUpRight,
  Star,
  GitFork,
  Code,
  Layers,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { IconGithub } from "./Icons";

export function PlatformHub() {
  const enabledPlatforms = socialPlatforms.filter((p) => p.enabled);

  return (
    <section className="w-full py-20 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-2">
            Central Portfolio Aggregator
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            Explore My Work
          </h2>
          <p className="text-sm md:text-base text-[var(--text-secondary)] mt-3 leading-relaxed">
            Riuma STD functions as a central hub connecting software repositories, UI mockups, visual moodboards, and engineering experiments distributed across specialized creative platforms.
          </p>
        </div>

        {/* Platform Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enabledPlatforms.map((platform) => (
            <div
              key={platform.id}
              className="p-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-col justify-between hover:border-[var(--border-strong)] transition-all group"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center font-bold text-sm text-[var(--text-primary)] font-mono">
                      {platform.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-[var(--text-primary)]">
                        {platform.name}
                      </h3>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {platform.handle}
                      </span>
                    </div>
                  </div>

                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:border-[var(--border-strong)] transition-all"
                    aria-label={`Visit ${platform.name}`}
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                  {platform.description}
                </p>

                {/* Stats Bar */}
                {platform.stats && platform.stats.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 py-3 border-y border-[var(--border-subtle)] my-4">
                    {platform.stats.map((stat) => (
                      <div key={stat.label}>
                        <div className="text-[10px] uppercase font-mono text-[var(--text-muted)]">
                          {stat.label}
                        </div>
                        <div className="text-sm font-semibold text-[var(--text-primary)] font-mono">
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Visit Link */}
              <div className="pt-2">
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-primary)] font-medium hover:underline"
                >
                  <span>Visit {platform.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Live/Featured Repositories Sub-Section */}
        <div className="mt-16 pt-12 border-t border-[var(--border-subtle)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <IconGithub className="w-5 h-5 text-[var(--text-primary)]" />
              <h3 className="text-lg md:text-xl font-bold tracking-tight text-[var(--text-primary)]">
                Selected GitHub Repositories
              </h3>
            </div>
            <a
              href="https://github.com/slametrifaudin"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
            >
              <span>View all on GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fallbackRepositories.slice(0, 4).map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-all flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-sm text-[var(--text-primary)] group-hover:text-[var(--text-secondary)] transition-colors">
                      {repo.name}
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                      {repo.language}
                    </span>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-500" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" />
                    {repo.forks_count}
                  </span>
                  <span className="ml-auto text-[11px]">
                    Open Source
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
