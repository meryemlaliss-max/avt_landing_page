"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navItems } from "@/content/chapter";
import { useTheme } from "@/components/providers";
import { Brackets } from "@/components/ink/bits";

function Mark() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
      <rect x="1" y="3" width="18" height="2.4" />
      <rect x="1" y="8.8" width="14" height="2.4" />
      <rect x="1" y="14.6" width="9" height="2.4" />
    </svg>
  );
}

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState("genai");
  const [open, setOpen] = useState(false);
  const linksRef = useRef<HTMLDivElement | null>(null);
  const [caret, setCaret] = useState({ x: 0, on: false });

  useEffect(() => {
    const ids = navItems.map((item) => item.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!sections.length || typeof IntersectionObserver !== "function") return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-32% 0px -58% 0px", threshold: [0.01, 0.2, 0.5] },
    );

    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useLayoutEffect(() => {
    const box = linksRef.current;
    if (!box) return;
    const place = () => {
      const el = box.querySelector('[aria-current="true"]') as HTMLElement | null;
      setCaret(
        el ? { x: el.offsetLeft + el.offsetWidth / 2 - 5, on: true } : { x: 0, on: false },
      );
    };
    place();
    if (typeof ResizeObserver !== "function") return;
    const ro = new ResizeObserver(place);
    ro.observe(box);
    return () => ro.disconnect();
  }, [active]);

  return (
    <header className="ink-nav">
      <div className="ink-frame">
        <Brackets />
        <nav className="ink-navbar" aria-label="Chapter sections">
          <a className="ink-brand" href="#top" aria-label="Technology in audiovisual translation, back to top">
            <span className="ink-brand-mark">
              <Mark />
            </span>
            <span>
              <span className="ink-brand-name">Technology in AVT</span>
              <span className="ink-brand-sub">Chapter 4 · study guide</span>
            </span>
          </a>

          <div className="ink-links" ref={linksRef}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="ink-link"
                aria-current={active === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            ))}
            <svg
              className="ink-caret"
              viewBox="0 0 10 6"
              aria-hidden="true"
              style={{ transform: `translateX(${caret.x}px)`, opacity: caret.on ? 1 : 0 }}
            >
              <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </div>

          <div className="ink-nav-end">
            <button
              type="button"
              onClick={toggleTheme}
              className="ink-icon-btn"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <a href="#quiz" className="ink-btn ink-btn-ghost hidden sm:inline-flex">
              Take the quiz
            </a>

            <button
              type="button"
              className="ink-icon-btn ink-menu-btn"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        {open ? (
          <div className="ink-mobile">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="ink-link"
                aria-current={active === item.id ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <span className="ink-mono text-[10px] text-[var(--nf-faint)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  );
}
