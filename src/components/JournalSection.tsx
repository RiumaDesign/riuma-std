import Link from "next/link";
import { journalPosts } from "@/data/journal";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/utils";

export function JournalSection() {
  const latestPosts = journalPosts.slice(0, 3);

  return (
    <section id="journal" className="w-full py-20 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-2">
              Writing &amp; Research Logs
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              Journal / Notes
            </h2>
          </div>

          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors group"
          >
            <span>All Articles ({journalPosts.length})</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Editorial Articles List */}
        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {latestPosts.map((post) => (
            <article
              key={post.slug}
              className="py-8 group flex flex-col md:flex-row md:items-baseline justify-between gap-4 hover:bg-[var(--bg-card)]/50 px-4 -mx-4 rounded-md transition-colors"
            >
              <div className="md:w-48 shrink-0">
                <span className="text-xs font-mono text-[var(--text-muted)] block">
                  {formatDate(post.date)}
                </span>
                <span className="text-xs font-mono text-[var(--text-secondary)] mt-0.5 inline-block">
                  {post.readTime} · {post.category}
                </span>
              </div>

              <div className="flex-1 space-y-2">
                <Link
                  href={`/journal/${post.slug}`}
                  className="inline-flex items-center gap-2 group-hover:text-[var(--text-secondary)] transition-colors"
                >
                  <h3 className="text-lg md:text-xl font-bold text-[var(--text-primary)]">
                    {post.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
                </Link>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-[var(--text-muted)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
