import Image from "next/image";
import Link from "next/link";
import { owner } from "@/data/owner";
import { journey } from "@/data/experience";
import {
  GraduationCap,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Terminal,
  Layers,
  Sparkles,
  Mail,
} from "lucide-react";

export const metadata = {
  title: "About — Riuma STD & Slamet Rifaudin",
  description:
    "Learn about Slamet Rifaudin, an Informatics Engineering student at Universitas Muhammadiyah Magelang, and the story behind Riuma STD.",
};

export default function AboutPage() {
  return (
    <div className="w-full py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-6 md:px-12 space-y-20">
        {/* Top Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
            Principal Operator &amp; Studio Philosophy
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[var(--text-primary)]">
            About Riuma STD
          </h1>
          <p className="text-lg md:text-xl font-light text-[var(--text-secondary)] leading-relaxed">
            A personal digital studio operating at the confluence of software engineering, disciplined visual design, and creative technology.
          </p>
        </div>

        {/* Profile Card & Portrait Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-4 border-t border-[var(--border-subtle)]">
          {/* Portrait Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-4/5 w-full rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-xs">
              <Image
                src="/images/slamet-rifaudin.svg"
                alt="Slamet Rifaudin — Principal of Riuma STD"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Profile Spec */}
            <div className="p-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-muted)]">NAME</span>
                <span className="text-[var(--text-primary)] font-bold">{owner.name}</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-muted)]">ROLE</span>
                <span className="text-[var(--text-primary)]">{owner.role}</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-muted)]">DEGREE</span>
                <span className="text-[var(--text-primary)]">S1 Teknik Informatika</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-muted)]">INSTITUTION</span>
                <span className="text-[var(--text-primary)]">Universitas Muhammadiyah Magelang</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-muted)]">LOCATION</span>
                <span className="text-[var(--text-primary)]">{owner.location}</span>
              </div>
            </div>
          </div>

          {/* Detailed Biography Column */}
          <div className="lg:col-span-7 space-y-6 text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Craft, Technology &amp; Restraint
            </h2>

            {owner.bioLong.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <div className="p-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 space-y-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                Academic Background
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Currently pursuing an undergraduate degree in Informatics Engineering (S1 Teknik Informatika) at <strong>Universitas Muhammadiyah Magelang</strong>. Research interests include static software analysis, AST complexity parsing, embedded IoT telemetry over MQTT, and packet forensics.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[var(--text-primary)] text-[var(--bg-primary)] text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch</span>
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border border-[var(--border-strong)] text-[var(--text-primary)] text-sm font-medium hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <span>Explore Works</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Areas of Interest Grid */}
        <div className="space-y-8 pt-8 border-t border-[var(--border-subtle)]">
          <div>
            <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-1">
              Disciplines &amp; Fields
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
              Areas of Focus
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {owner.areasOfInterest.map((area) => (
              <div
                key={area}
                className="p-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors"
              >
                <div className="text-xs font-mono text-[var(--text-muted)] mb-4">
                  DOMAIN
                </div>
                <div className="font-semibold text-sm text-[var(--text-primary)]">
                  {area}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chronological Journey */}
        <div className="space-y-10 pt-8 border-t border-[var(--border-subtle)]">
          <div>
            <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-1">
              Timeline
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
              Personal &amp; Studio Journey
            </h2>
          </div>

          <div className="space-y-6">
            {journey.map((item) => (
              <div
                key={item.year}
                className="p-6 md:p-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-col md:flex-row gap-6 items-start"
              >
                <div className="md:w-32 shrink-0">
                  <span className="font-mono text-2xl font-black text-[var(--text-primary)]">
                    {item.year}
                  </span>
                  <div className="text-xs font-mono text-[var(--text-muted)]">
                    {item.period}
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {item.organization}
                    </span>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-sm bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
