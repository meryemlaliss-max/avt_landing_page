"use client";

import { ArrowUp, Moon, Sun } from "lucide-react";
import { chapter, navItems } from "@/content/chapter";
import { useTheme } from "@/components/providers";

export function Footer() {
  const { theme, toggleTheme } = useTheme();

  return (
    <footer className="ink-sec">
      <div className="ink-foot">
        <div>
          <a className="ink-brand" href="#top" aria-label="Back to top">
            <span className="ink-brand-mark">
              <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
                <rect x="1" y="3" width="18" height="2.4" />
                <rect x="1" y="8.8" width="14" height="2.4" />
                <rect x="1" y="14.6" width="9" height="2.4" />
              </svg>
            </span>
            <span>
              <span className="ink-brand-name">{chapter.title}</span>
              <span className="ink-brand-sub">pp. 181-212 · Routledge, 2025</span>
            </span>
          </a>
          <p className="ink-foot-tag">
            {chapter.subtitle}. A study aid for translation and linguistics students, based
            on {chapter.shortSource}.
          </p>
        </div>

        <div>
          <h4>Chapter map</h4>
          <ul>
            {navItems.slice(0, 4).map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Continue</h4>
          <ul>
            {navItems.slice(4).map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Note</h4>
          <p className="text-[11.5px] leading-relaxed text-[var(--nf-muted)]">
            Screens are illustrative recreations of the interfaces described in the
            chapter, not official product screenshots.
          </p>
          <a href="#top" className="ink-btn ink-btn-ghost mt-3 !px-3 !py-2">
            Back to top
            <ArrowUp size={12} />
          </a>
        </div>

        <div className="ink-foot-bar">
          <span className="ink-mono text-[9.5px] uppercase tracking-[0.08em]">
            Educational summary · not a substitute for the chapter
          </span>
          <span className="ink-status">
            <i className="ink-live" aria-hidden="true" />
            Updated for 2026
          </span>
          <button
            type="button"
            className="ink-theme"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={13} /> : <Moon size={13} />}
            {theme === "dark" ? "Dark" : "Light"}
          </button>
        </div>
      </div>
    </footer>
  );
}
