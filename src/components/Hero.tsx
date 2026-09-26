"use client";

import Link from "next/link";
import { owner } from "@/data/owner";
import {
  ArrowDown,
  ArrowRight,
  ExternalLink,
  Code2,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  IconGithub,
  IconLinkedin,
  IconInstagram,
  IconBehance,
  IconDribbble,
} from "./Icons";

export function Hero() {
  return (
    <section className="relative w-full pt-16 md:pt-28 pb-20 md:pb-28 overflow-hidden">
      {/* Decorative baseline line */}
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Monospaced studio tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-muted)] text-xs font-mono mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>PERSONAL DIGITAL STUDIO // EST. 2024</span>
        </div>

        {/* Primary Brand Headline */}
        <div className="space-y-4 max-w-4xl">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[var(--text-primary)] uppercase leading-[0.95]">
            RIUMA STD
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl font-light text-[var(--text-secondary)] tracking-tight">
            {owner.heroHeadline}
          </p>
        </div>

        {/* Owner Relationship & Roles */}
        <div className="mt-8 pt-8 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--text-primary)] font-medium">
              <span>{owner.name}</span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="text-[var(--text-secondary)]">{owner.role}</span>
            </div>

            <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
              {owner.heroStatement} Currently exploring software engineering, quality assurance, and network security through S1 Teknik Informatika at{" "}
              <span className="text-[var(--text-primary)]">
                {owner.education.institution}
              </span>
              .
            </p>

            {/* Micro badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-sm bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                <Code2 className="w-3 h-3 text-[var(--text-primary)]" />
                Developer
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-sm bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                <Layers className="w-3 h-3 text-[var(--text-primary)]" />
                Designer
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-sm bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                <Sparkles className="w-3 h-3 text-[var(--text-primary)]" />
                Creative Technologist
              </span>
            </div>
          </div>

          {/* CTAs and Direct Social Links */}
          <div className="md:col-span-5 flex flex-col gap-6 md:items-end justify-between h-full">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-[var(--text-primary)] text-[var(--bg-primary)] text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <span>View Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm border border-[var(--border-strong)] text-[var(--text-primary)] text-sm font-medium hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <span>About Me</span>
              </Link>
            </div>

            {/* Social Icons Strip */}
            <div className="flex items-center gap-4 text-[var(--text-muted)]">
              <span className="text-xs font-mono text-[var(--text-muted)] mr-1">CONNECT:</span>
              <a
                href={owner.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="hover:text-[var(--text-primary)] transition-colors"
                aria-label="GitHub"
              >
                <IconGithub className="w-4 h-4" />
              </a>
              <a
                href={owner.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="hover:text-[var(--text-primary)] transition-colors"
                aria-label="LinkedIn"
              >
                <IconLinkedin className="w-4 h-4" />
              </a>
              <a
                href={owner.socials.behance}
                target="_blank"
                rel="noopener noreferrer"
                title="Behance"
                className="hover:text-[var(--text-primary)] transition-colors text-xs font-bold"
                aria-label="Behance"
              >
                <IconBehance className="w-4 h-4" />
              </a>
              <a
                href={owner.socials.dribbble}
                target="_blank"
                rel="noopener noreferrer"
                title="Dribbble"
                className="hover:text-[var(--text-primary)] transition-colors text-xs font-bold"
                aria-label="Dribbble"
              >
                <IconDribbble className="w-4 h-4" />
              </a>
              <a
                href={owner.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="hover:text-[var(--text-primary)] transition-colors"
                aria-label="Instagram"
              >
                <IconInstagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Scroll anchor indicator */}
        <div className="mt-16 md:mt-24 flex items-center justify-between text-xs font-mono text-[var(--text-muted)] pt-6 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            <span>SCROLL TO EXPLORE SELECTED WORK</span>
          </div>
          <div>
            <span>LOCATION: ID // 7.4705° S, 110.2178° E</span>
          </div>
        </div>
      </div>
    </section>
  );
}
