"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  AudioLines,
  Clock3,
  Cloud,
  Eye,
  GraduationCap,
} from "lucide-react";
import { shifts } from "@/content/chapter";
import { Reveal, SectionHeading } from "@/components/ui-bits";

const icons = {
  eye: Eye,
  clock: Clock3,
  audio: AudioLines,
  cloud: Cloud,
  graduation: GraduationCap,
} as const;

export function ShiftTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const shift = shifts[index];
  const Icon = icons[shift.icon];

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        if (!sectionRef.current || !pinRef.current) return;

        const trigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 68px",
          end: "+=2600",
          pin: pinRef.current,
          pinSpacing: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const next = Math.min(
              shifts.length - 1,
              Math.floor(self.progress * shifts.length + 0.0001),
            );
            setIndex(next);
          },
        });

        return () => trigger.kill();
      },
    );

    return () => mm.revert();
  }, []);

  const goTo = (next: number) => {
    setIndex(next);
    if (typeof window === "undefined") return;
    const st = ScrollTrigger.getAll().find(
      (trigger) => trigger.trigger === sectionRef.current,
    );
    if (st) {
      const top = st.start + (st.end - st.start) * ((next + 0.15) / shifts.length);
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      document
        .getElementById(`shift-card-${next}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section id="update" className="scroll-mt-24">
      <div ref={sectionRef} className="relative">
        <div
          ref={pinRef}
          className="shift-desktop flex min-h-[calc(100vh-68px)] items-center bg-[linear-gradient(180deg,var(--page),var(--page-deep))] py-8"
        >
          <div className="wrap">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <SectionHeading
                  eyebrow="2025 → 2026 · what changed"
                  title={
                    <>
                      The chapter is a snapshot.
                      <br className="hidden sm:block" /> The industry kept moving.
                    </>
                  }
                />
                <p className="max-w-xs text-[0.84rem] leading-relaxed text-[var(--muted)]">
                  Chapter 4 describes 2023–2024 tools. By 2026, five constraints
                  had been answered — at least in part.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
              <div>
                <ol className="grid gap-1.5">
                  {shifts.map((item, itemIndex) => {
                    const ItemIcon = icons[item.icon];
                    const active = itemIndex === index;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => goTo(itemIndex)}
                          aria-current={active ? "step" : undefined}
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            active
                              ? "bg-[var(--surface)] shadow-[var(--shadow-soft)]"
                              : "hover:bg-[color-mix(in_srgb,var(--surface)_55%,transparent)]"
                          }`}
                        >
                          <span
                            className={`mono text-[0.62rem] ${
                              active
                                ? "text-[var(--accent-strong)]"
                                : "text-[var(--muted)]"
                            }`}
                          >
                            {String(itemIndex + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${
                              active
                                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"
                                : "border-[var(--line)] text-[var(--muted)]"
                            }`}
                          >
                            <ItemIcon size={13} aria-hidden="true" />
                          </span>
                          <span
                            className={`text-[0.85rem] leading-tight ${
                              active
                                ? "font-medium text-[var(--heading)]"
                                : "text-[var(--muted)]"
                            }`}
                          >
                            {item.dimension}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-5 flex items-center gap-3 px-3">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--surface-3)]">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent),var(--lavender-300))] transition-[width] duration-500"
                      style={{ width: `${((index + 1) / shifts.length) * 100}%` }}
                    />
                  </div>
                  <span className="mono text-[0.6rem] text-[var(--muted)]">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(shifts.length).padStart(2, "0")}
                  </span>
                </div>

                <p className="mono mt-5 px-3 text-[0.58rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                  scroll to scrub · click to jump
                </p>
              </div>

              <div className="relative">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.article
                    key={shift.id}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="card overflow-hidden lg:min-h-[440px]"
                    aria-live="polite"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] px-5 py-5 sm:px-7">
                      <div>
                        <p className="mono text-[0.6rem] uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                          Dimension {String(index + 1).padStart(2, "0")} ·{" "}
                          {shift.dimension}
                        </p>
                        <h3 className="mt-2 font-serif text-[clamp(1.35rem,2.4vw,1.8rem)] leading-tight">
                          {shift.takeaway}
                        </h3>
                      </div>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                    </div>

                    <div className="grid gap-px bg-[var(--line)] sm:grid-cols-2">
                      <div className="bg-[var(--surface)] p-5 sm:p-6">
                        <span className="mono inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-2 py-0.5 text-[0.58rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                          2025 baseline
                        </span>
                        <p className="mt-3 text-[0.87rem] leading-relaxed text-[var(--muted)]">
                          {shift.baseline}
                        </p>
                      </div>
                      <div className="bg-[color-mix(in_srgb,var(--accent-soft)_55%,var(--surface))] p-5 sm:p-6">
                        <span className="mono inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-2 py-0.5 text-[0.58rem] uppercase tracking-[0.12em] text-[var(--accent-strong)]">
                          2026 reality
                        </span>
                        <p className="mt-3 text-[0.87rem] leading-relaxed text-[var(--ink)]">
                          {shift.reality}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-5 sm:px-7">
                      <p className="text-[0.88rem] leading-relaxed text-[var(--muted)]">
                        {shift.detail}
                      </p>
                      <div className="mt-5 flex items-start gap-2 border-t border-[var(--line)] pt-4">
                        <ArrowRight
                          size={14}
                          className="mt-1 shrink-0 text-[var(--accent-strong)]"
                          aria-hidden="true"
                        />
                        <p className="text-[0.82rem] leading-relaxed text-[var(--heading)]">
                          {shift.takeaway}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Stacked fallback for mobile and reduced motion ---------------- */}
        <div className="shift-fallback section">
          <div className="wrap">
            <Reveal>
              <SectionHeading
                eyebrow="2025 → 2026 · what changed"
                title={
                  <>
                    The chapter is a snapshot.
                    <br className="hidden sm:block" /> The industry kept moving.
                  </>
                }
                lead="Chapter 4 describes 2023–2024 tools. By 2026, five constraints had been answered — at least in part."
              />
            </Reveal>
            <div className="mt-10 grid gap-4">
              {shifts.map((item, itemIndex) => {
                const ItemIcon = icons[item.icon];
                return (
                  <article
                    key={item.id}
                    id={`shift-card-${itemIndex}`}
                    className="card overflow-hidden"
                  >
                    <div className="flex items-center gap-3 border-b border-[var(--line)] px-5 py-4">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                        <ItemIcon size={16} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="mono text-[0.56rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                          Dimension {String(itemIndex + 1).padStart(2, "0")}
                        </p>
                        <h3 className="font-serif text-[1.05rem] text-[var(--heading)]">
                          {item.dimension}
                        </h3>
                      </div>
                    </div>
                    <div className="grid gap-px bg-[var(--line)] sm:grid-cols-2">
                      <div className="bg-[var(--surface)] p-4">
                        <span className="mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                          2025 baseline
                        </span>
                        <p className="mt-2 text-[0.84rem] leading-relaxed text-[var(--muted)]">
                          {item.baseline}
                        </p>
                      </div>
                      <div className="bg-[var(--accent-soft)] p-4">
                        <span className="mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--accent-strong)]">
                          2026 reality
                        </span>
                        <p className="mt-2 text-[0.84rem] leading-relaxed text-[var(--ink)]">
                          {item.reality}
                        </p>
                      </div>
                    </div>
                    <p className="px-4 py-4 text-[0.82rem] leading-relaxed text-[var(--muted)]">
                      {item.detail}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
