import Image from "next/image";
import Link from "next/link";
import { owner } from "@/data/owner";
import { ArrowRight, GraduationCap, MapPin, CheckCircle2 } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="w-full py-20 border-t border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Portrait Monogram & Profile Plaque */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-4/5 w-full rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-xs">
              <Image
                src="/images/slamet-rifaudin.svg"
                alt="Slamet Rifaudin — Principal of Riuma STD"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Profile Specification Plaque */}
            <div className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-muted)]">OPERATOR</span>
                <span className="text-[var(--text-primary)] font-bold">{owner.name}</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-muted)]">ACADEMIC</span>
                <span className="text-[var(--text-primary)]">S1 Teknik Informatika</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-muted)]">INSTITUTION</span>
                <span className="text-[var(--text-primary)]">Univ. Muhammadiyah Magelang</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-muted)]">BASE</span>
                <span className="text-[var(--text-primary)]">{owner.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Principles */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-2">
                Identity &amp; Philosophy
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
                About Riuma STD
              </h2>
            </div>

            {/* Pull Quote */}
            <blockquote className="text-xl md:text-2xl font-light text-[var(--text-primary)] border-l-2 border-[var(--text-primary)] pl-6 leading-relaxed">
              &ldquo;Less decoration, more content and craftsmanship. Where software rigor meets visual thinking.&rdquo;
            </blockquote>

            {/* Biography Paragraphs */}
            <div className="space-y-4 text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                I&apos;m <strong className="text-[var(--text-primary)]">Slamet Rifaudin</strong>, an Informatics Engineering student and developer based in Indonesia. I founded <strong>Riuma STD</strong> as a creative technology playground and independent engineering studio.
              </p>
              <p>
                My work centers on the belief that software should be robust under the hood, yet serene and straightforward on the surface. Rather than filling products with superfluous marketing noise or bloated libraries, I focus on clean architecture, responsive ergonomics, and strict typographic hierarchy.
              </p>
              <p>
                Currently pursuing my undergraduate degree in Informatics Engineering at <strong>Universitas Muhammadiyah Magelang</strong>, my academic and independent research concentrates on static software analysis (AST), network traffic dissection, and resilient IoT edge computing.
              </p>
            </div>

            {/* Areas of Work / Areas of Interest */}
            <div className="pt-4 space-y-3">
              <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
                Areas of Focus &amp; Research
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {owner.areasOfInterest.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2 p-2.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 text-xs font-mono text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--text-primary)] shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Link to full About page */}
            <div className="pt-4 flex items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:underline"
              >
                <span>Read Full Studio Background &amp; Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
