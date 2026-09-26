"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { owner } from "@/data/owner";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { IconGithub } from "./Icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[var(--bg-primary)]/85 backdrop-blur-md border-b border-[var(--border-subtle)] py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo / Wordmark */}
          <Link
            href="/"
            className="group flex flex-col focus:outline-hidden"
            aria-label="RIUMA STD Home"
          >
            <span className="font-bold tracking-tight text-lg md:text-xl text-[var(--text-primary)] transition-opacity group-hover:opacity-80">
              RIUMA STD
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-[var(--text-muted)] -mt-1 hidden sm:inline-block">
              Studio &amp; Lab
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-colors duration-200 ${
                    isActive
                      ? "text-[var(--text-primary)] font-semibold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right actions: Social quick link & Theme Toggle */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={owner.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors p-1"
              title="GitHub"
            >
              <IconGithub className="w-4 h-4" />
            </a>

            <div className="h-4 w-px bg-[var(--border-subtle)]" />

            <ThemeToggle />
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[var(--text-primary)] focus:outline-hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[var(--bg-primary)]/98 backdrop-blur-lg pt-24 px-6 md:hidden flex flex-col justify-between pb-12 animate-in fade-in duration-200">
          <nav className="flex flex-col gap-6">
            <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-2">
              Navigation
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-2xl font-medium tracking-tight ${
                  pathname === link.href
                    ? "text-[var(--text-primary)] font-bold pl-2 border-l-2 border-[var(--text-primary)]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Socials & Identity */}
          <div className="pt-8 border-t border-[var(--border-subtle)] flex flex-col gap-4">
            <div className="text-xs font-mono text-[var(--text-muted)]">
              {owner.name} — {owner.role}
            </div>
            <div className="flex flex-wrap gap-4 text-xs font-mono text-[var(--text-secondary)]">
              <a
                href={owner.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
              >
                GitHub <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={owner.socials.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
              >
                Behance <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={owner.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
              >
                LinkedIn <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
