import { notFound } from "next/navigation";
import Link from "next/link";
import { journalPosts } from "@/data/journal";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Clock, Calendar, Tag, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return journalPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = journalPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Find next post
  const currentIndex = journalPosts.findIndex((p) => p.slug === slug);
  const nextPost =
    currentIndex < journalPosts.length - 1
      ? journalPosts[currentIndex + 1]
      : journalPosts[0];

  return (
    <article className="w-full py-12 md:py-20">
      <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-12">
        {/* Back Link */}
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Journal Archive</span>
        </Link>

        {/* Article Header */}
        <div className="space-y-4 pb-8 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(post.date)}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span>·</span>
            <span className="text-[var(--text-primary)] font-semibold">
              {post.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
            {post.title}
          </h1>

          <p className="text-lg text-[var(--text-secondary)] font-light">
            {post.subtitle}
          </p>

          <div className="pt-2 flex items-center gap-3 text-xs font-mono text-[var(--text-muted)]">
            <span>By Slamet Rifaudin</span>
            <span>·</span>
            <span>RIUMA STD Editorial Notes</span>
          </div>
        </div>

        {/* Article Body Content */}
        <div className="space-y-8 text-base text-[var(--text-secondary)] leading-relaxed">
          {post.content.map((block, idx) => (
            <div key={idx} className="space-y-4">
              {block.heading && (
                <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] pt-4">
                  {block.heading}
                </h2>
              )}

              {block.paragraph && <p>{block.paragraph}</p>}

              {block.quote && (
                <blockquote className="p-6 my-6 rounded-md border-l-2 border-[var(--text-primary)] bg-[var(--bg-secondary)]/50 text-[var(--text-primary)] font-serif italic text-lg leading-relaxed">
                  &ldquo;{block.quote}&rdquo;
                </blockquote>
              )}

              {block.code && (
                <div className="my-6 rounded-md overflow-hidden border border-[var(--border-subtle)] bg-[var(--code-bg)]">
                  <div className="px-4 py-2 bg-[var(--bg-card)] border-b border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider flex items-center justify-between">
                    <span>{block.code.language}</span>
                    <span>CODE SNIPPET</span>
                  </div>
                  <pre className="p-4 overflow-x-auto font-mono text-xs text-[var(--text-primary)] leading-relaxed">
                    <code>{block.code.snippet}</code>
                  </pre>
                </div>
              )}

              {block.list && (
                <ul className="space-y-2 pl-4">
                  {block.list.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-[var(--text-primary)] font-mono">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Tags footer */}
        <div className="pt-8 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2.5 py-1 rounded-sm bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Next article link */}
        <div className="pt-8 border-t border-[var(--border-subtle)]">
          <Link
            href={`/journal/${nextPost.slug}`}
            className="p-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-all block group"
          >
            <div className="text-xs font-mono text-[var(--text-muted)] mb-1 flex items-center justify-between">
              <span>Read Next Article</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="text-lg font-bold text-[var(--text-primary)]">
              {nextPost.title}
            </div>
            <div className="text-xs text-[var(--text-secondary)] mt-1">
              {nextPost.readTime} · {nextPost.category}
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
