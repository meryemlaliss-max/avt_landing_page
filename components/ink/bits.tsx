"use client";

import { useEffect, useRef, useState } from "react";

/* Shared primitives for the ink shell: reduced motion, in-view reveals,
   corner brackets, framed panels, section headings and the name marquee. */

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof matchMedia !== "function") return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return reduced;
}

export function useInView<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.12,
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver !== "function") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);

  return [ref, inView] as const;
}

export function Brackets() {
  return (
    <>
      <span className="ink-c ink-c-tl" aria-hidden="true" />
      <span className="ink-c ink-c-tr" aria-hidden="true" />
      <span className="ink-c ink-c-bl" aria-hidden="true" />
      <span className="ink-c ink-c-br" aria-hidden="true" />
    </>
  );
}

export function InkReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-in={inView}
      className={`ink-reveal ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

export function SectionHead({
  tag,
  title,
  sub,
  id,
  align = "left",
  aside,
}: {
  tag: React.ReactNode;
  title: React.ReactNode;
  sub?: React.ReactNode;
  id?: string;
  align?: "left" | "center";
  aside?: React.ReactNode;
}) {
  return (
    <div
      className={`ink-head ${align === "center" ? "ink-head--center" : ""} ${
        aside ? "sm:flex-row sm:items-end sm:justify-between" : ""
      }`}
    >
      <div className="flex flex-col gap-3">
        <span className="ink-tag">{tag}</span>
        <h2 id={id} className="ink-h2">
          {title}
        </h2>
        {sub ? <p className="ink-sub">{sub}</p> : null}
      </div>
      {aside}
    </div>
  );
}

/* A drawn mark for the marquee. Generic geometry, never a real logo. */
export function SourceGlyph({ index }: { index: number }) {
  const k = index % 6;
  return (
    <svg width="20" height="18" viewBox="0 0 22 20" aria-hidden="true" fill="currentColor">
      {k === 0 && <path d="M2 2h6v3H5v3h3v10H2zM12 2h7v6h-3V5h-4zM12 10h4v3h3v4h-7z" />}
      {k === 1 && (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="7" cy="10" r="4.5" />
          <circle cx="15" cy="10" r="4.5" />
        </g>
      )}
      {k === 2 && (
        <g>
          <ellipse cx="11" cy="10" rx="9" ry="6.5" />
          <ellipse cx="11" cy="10" rx="4" ry="2.6" fill="var(--nf-paper)" />
        </g>
      )}
      {k === 3 && <path d="M2 16 8 4h3L5 16zm8 0 6-12h3l-6 12z" />}
      {k === 4 && (
        <g>
          <path d="M11 1.5 19 5.5v8L11 18.5 3 13.5v-8z" />
          <circle cx="11" cy="10" r="2.6" fill="var(--nf-paper)" />
        </g>
      )}
      {k === 5 && (
        <g>
          <rect x="2" y="3" width="4" height="14" rx="2" />
          <rect x="9" y="6" width="4" height="11" rx="2" />
          <rect x="16" y="9" width="4" height="8" rx="2" />
        </g>
      )}
    </svg>
  );
}

export function NameMarquee({ names, label }: { names: string[]; label: string }) {
  return (
    <div className="ink-marquee" aria-label={label}>
      <div className="ink-marquee-row">
        {[...names, ...names].map((name, index) => (
          <span
            key={`${name}-${index}`}
            className="ink-logo"
            aria-hidden={index >= names.length ? "true" : undefined}
          >
            <SourceGlyph index={index % names.length} />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

/* Counting number for the hero/stat strips: "09", "04", "05". */
export function StatValue({ value, run }: { value: string; run: boolean }) {
  const target = Number.parseFloat(value.replace(/[^\d.]/g, ""));
  const [shown, setShown] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!run) return;
    if (reduced || !Number.isFinite(target)) {
      setShown(Number.isFinite(target) ? target : 0);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      setShown(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, reduced]);

  if (!Number.isFinite(target)) return <>{value}</>;
  const decimals = value.includes(".") ? 1 : 0;
  const pad = /^0\d/.test(value) ? 2 : 0;
  return <>{shown.toFixed(decimals).padStart(pad, "0")}</>;
}
