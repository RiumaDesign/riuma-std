import { journey } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="w-full py-20 border-t border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-2">
            Chronology
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            Experience &amp; Journey
          </h2>
          <p className="text-sm md:text-base text-[var(--text-secondary)] mt-3 leading-relaxed">
            The ongoing trajectory of Slamet Rifaudin through software engineering, academic explorations, and building Riuma STD.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="space-y-12 relative before:absolute before:inset-0 before:left-4 md:before:left-32 before:w-px before:bg-[var(--border-subtle)]">
          {journey.map((item) => (
            <div
              key={item.year}
              className="relative flex flex-col md:flex-row items-start gap-6 md:gap-12 pl-10 md:pl-0"
            >
              {/* Year indicator */}
              <div className="md:w-32 md:text-right shrink-0">
                <span className="inline-block font-mono text-xl md:text-2xl font-black text-[var(--text-primary)]">
                  {item.year}
                </span>
                <div className="text-xs font-mono text-[var(--text-muted)]">
                  {item.period}
                </div>
              </div>

              {/* Dot on line */}
              <div className="absolute left-3.5 md:left-31.5 top-2 w-2 h-2 rounded-full bg-[var(--text-primary)] ring-4 ring-[var(--bg-primary)] -translate-x-1/2" />

              {/* Content Card */}
              <div className="flex-1 p-6 md:p-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                    <div className="text-xs font-mono text-[var(--text-muted)]">
                      {item.organization}
                    </div>
                  </div>

                  <span className="text-xs font-mono px-2 py-0.5 rounded-sm bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)] self-start">
                    {item.type}
                  </span>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2 mb-6">
                  <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
                    Key Milestones
                  </div>
                  <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[var(--text-primary)] font-mono">→</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology badges */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--border-subtle)]">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-sm bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
