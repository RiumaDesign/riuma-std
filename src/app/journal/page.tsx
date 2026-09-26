import Link from "next/link";
import { journalPosts } from "@/data/journal";
import { formatDate } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Journal & Technical Notes — RIUMA STD",
  description:
    "Editorial notes, development architecture, and technical reflections by Slamet Rifaudin.",
};

export default function JournalPage() {
  return (
    <div className="w-full py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-6 md:px-12 space-y-12">
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
            Technical Logs &amp; Essays
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-[var(--text-primary)]">
            Journal / Notes
          </h1>
          <p className="text-base md:text-lg text-[var(--text-secondary)] leading-relaxed">
            Observations, architectural write-ups, and process breakdowns covering software quality, offline systems, network security, and design tokens.
          </p>
        </div>

        {/* Articles List */}
        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {journalPosts.map((post) => (
            <article
              key={post.slug}
              className="py-10 group flex flex-col md:flex-row md:items-baseline justify-between gap-6"
            >
              <div className="md:w-56 shrink-0">
                <span className="text-xs font-mono text-[var(--text-muted)] block">
                  {formatDate(post.date)}
                </span>
                <span className="text-xs font-mono text-[var(--text-secondary)] mt-1 inline-block">
                  {post.readTime} · {post.category}
                </span>
              </div>

              <div className="flex-1 space-y-3">
                <Link
                  href={`/journal/${post.slug}`}
                  className="inline-flex items-center gap-2 group-hover:text-[var(--text-secondary)] transition-colors"
                >
                  <h2 className="text-xl md:text-2xl font-bold text-[var(--text-primary)]">
                    {post.title}
                  </h2>
                  <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
                </Link>

                <p className="text-xs font-mono text-[var(--text-muted)]">
                  {post.subtitle}
                </p>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-sm bg-[var(--bg-secondary)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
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
    </div>
  );
}
