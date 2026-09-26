"use client";

import { useState } from "react";
import { owner } from "@/data/owner";
import {
  Mail,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from "lucide-react";
import {
  IconGithub,
  IconLinkedin,
  IconBehance,
  IconInstagram,
} from "./Icons";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(owner.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = "Name is required";
    if (!formState.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formState.subject.trim()) newErrors.subject = "Subject is required";
    if (!formState.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormState({ name: "", email: "", subject: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full py-20 border-t border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Personal Context & Direct Email */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-2">
                Initiate Conversation
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
                Let&apos;s connect.
              </h2>
            </div>

            <div className="space-y-4 text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                I&apos;m <strong className="text-[var(--text-primary)]">{owner.name}</strong>. For engineering collaborations, software QA discussions, creative design systems, or technical inquiries, feel free to reach out.
              </p>
              <p>
                Whether you need a dedicated full-stack developer, a disciplined UI/UX designer, or want to discuss IoT telemetry and network security, I welcome thoughtful messages.
              </p>
            </div>

            {/* Direct Email Plaque with Copy Button */}
            <div className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 overflow-hidden">
                <Mail className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                <span className="font-mono text-xs md:text-sm text-[var(--text-primary)] truncate">
                  {owner.socials.email}
                </span>
              </div>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all cursor-pointer shrink-0"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Channels List */}
            <div className="pt-4 space-y-3">
              <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
                Channels
              </div>
              <div className="flex flex-wrap gap-3 text-xs font-mono text-[var(--text-secondary)]">
                <a
                  href={owner.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 p-2 rounded-sm border border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                >
                  <IconGithub className="w-3.5 h-3.5" />
                  GitHub
                  <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
                </a>

                <a
                  href={owner.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 p-2 rounded-sm border border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                >
                  <IconLinkedin className="w-3.5 h-3.5" />
                  LinkedIn
                  <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
                </a>

                <a
                  href={owner.socials.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 p-2 rounded-sm border border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                >
                  <IconBehance className="w-3.5 h-3.5" />
                  Behance
                  <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
                </a>

                <a
                  href={owner.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 p-2 rounded-sm border border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                >
                  <IconInstagram className="w-3.5 h-3.5" />
                  Instagram
                  <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Message Form */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)]">
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-6">
              Send a Message
            </h3>

            {submitStatus === "success" && (
              <div className="mb-6 p-4 rounded-sm bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-mono">
                ✓ Message dispatched successfully. Thank you for connecting with Slamet Rifaudin / Riuma STD.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mb-6 p-4 rounded-sm bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-mono">
                ✕ Message transmission encountered an issue. Please email {owner.socials.email} directly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    placeholder="Your Name"
                    className={`w-full px-3.5 py-2.5 rounded-sm border ${
                      errors.name
                        ? "border-rose-500"
                        : "border-[var(--border-subtle)]"
                    } bg-[var(--bg-secondary)]/50 text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:outline-hidden transition-colors`}
                  />
                  {errors.name && (
                    <span className="text-[11px] font-mono text-rose-500 mt-1 block">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="name@domain.com"
                    className={`w-full px-3.5 py-2.5 rounded-sm border ${
                      errors.email
                        ? "border-rose-500"
                        : "border-[var(--border-subtle)]"
                    } bg-[var(--bg-secondary)]/50 text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:outline-hidden transition-colors`}
                  />
                  {errors.email && (
                    <span className="text-[11px] font-mono text-rose-500 mt-1 block">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                >
                  Subject *
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState({ ...formState, subject: e.target.value })
                  }
                  placeholder="Software Collaboration / Technical Discussion"
                  className={`w-full px-3.5 py-2.5 rounded-sm border ${
                    errors.subject
                      ? "border-rose-500"
                      : "border-[var(--border-subtle)]"
                  } bg-[var(--bg-secondary)]/50 text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:outline-hidden transition-colors`}
                />
                {errors.subject && (
                  <span className="text-[11px] font-mono text-rose-500 mt-1 block">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  placeholder="Describe your project, context, or question..."
                  className={`w-full px-3.5 py-2.5 rounded-sm border ${
                    errors.message
                      ? "border-rose-500"
                      : "border-[var(--border-subtle)]"
                  } bg-[var(--bg-secondary)]/50 text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:outline-hidden transition-colors resize-none`}
                />
                {errors.message && (
                  <span className="text-[11px] font-mono text-rose-500 mt-1 block">
                    {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-[var(--text-primary)] text-[var(--bg-primary)] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? "Transmitting..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
