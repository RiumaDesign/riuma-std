import Link from "next/link";
import { owner } from "@/data/owner";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: "GitHub", href: owner.socials.github },
    { label: "Behance", href: owner.socials.behance },
    { label: "Dribbble", href: owner.socials.dribbble },
    { label: "Pinterest", href: owner.socials.pinterest },
    { label: "LinkedIn", href: owner.socials.linkedin },
    { label: "Instagram", href: owner.socials.instagram },
  ];

  return (
    <footer className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand & Identity statement */}
          <div className="md:col-span-6 space-y-4">
            <Link
              href="/"
              className="inline-block text-xl font-bold tracking-tight text-[var(--text-primary)] hover:opacity-80 transition-opacity"
            >
              RIUMA STD
            </Link>
            <p className="text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
              A personal digital studio founded &amp; operated by{" "}
              <span className="text-[var(--text-primary)] font-medium">
                {owner.name}
              </span>
              . Digital work, software engineering, and visual systems built with craft and restraint.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Based in {owner.location} · {owner.education.institution}
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
              Index
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/work"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Selected Work
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  About &amp; Philosophy
                </Link>
              </li>
              <li>
                <Link
                  href="/journal"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Journal &amp; Notes
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Direct Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* External Social Profiles */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
              Platforms
            </div>
            <ul className="space-y-2 text-sm">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors group"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom microcopy */}
        <div className="pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
          <div>
            &copy; {currentYear} RIUMA STD. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Built with intention.</span>
            <span>·</span>
            <span>TypeScript + Next.js</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
