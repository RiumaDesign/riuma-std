import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <section id="skills" className="w-full py-20 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-2">
            Technical Competencies
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            Skills &amp; Capabilities
          </h2>
          <p className="text-sm md:text-base text-[var(--text-secondary)] mt-3 leading-relaxed">
            Organized by functional domains. Prioritizing architectural understanding, operational reliability, and clean execution over superficial metrics.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 md:p-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="text-lg md:text-xl font-bold tracking-tight text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    {category.subtitle}
                  </span>
                </div>

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-6">
                  {category.description}
                </p>

                {/* Typography-Based Skill Grid */}
                <div className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-2.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-1 hover:border-[var(--border-strong)] transition-colors"
                    >
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {skill.name}
                      </span>
                      {skill.focus && (
                        <span className="text-xs font-mono text-[var(--text-muted)]">
                          {skill.focus}
                        </span>
                      )}
                    </div>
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
