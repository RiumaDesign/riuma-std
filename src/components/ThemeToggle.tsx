"use client";

import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Laptop } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme selector"
      className="inline-flex items-center gap-0.5 p-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-xs"
    >
      <button
        onClick={() => setTheme("light")}
        aria-label="Light mode"
        title="Light mode"
        className={`p-1.5 rounded-full transition-all duration-200 cursor-pointer ${
          theme === "light"
            ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs"
            : "hover:text-[var(--text-primary)] opacity-70 hover:opacity-100"
        }`}
      >
        <Sun className="w-3.5 h-3.5" />
      </button>

      <button
        onClick={() => setTheme("dark")}
        aria-label="Dark mode"
        title="Dark mode"
        className={`p-1.5 rounded-full transition-all duration-200 cursor-pointer ${
          theme === "dark"
            ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs"
            : "hover:text-[var(--text-primary)] opacity-70 hover:opacity-100"
        }`}
      >
        <Moon className="w-3.5 h-3.5" />
      </button>

      <button
        onClick={() => setTheme("system")}
        aria-label="System preference"
        title="System preference"
        className={`p-1.5 rounded-full transition-all duration-200 cursor-pointer ${
          theme === "system"
            ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs"
            : "hover:text-[var(--text-primary)] opacity-70 hover:opacity-100"
        }`}
      >
        <Laptop className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
