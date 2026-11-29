"use client";

import { useState } from "react";
import { Clock, EyeOff, Lock, RotateCw, Ruler, Sparkles } from "lucide-react";
import { behaviourPatterns, limitations, limitsCopy } from "@/content/limits";
import { FlipCard } from "@/components/flip-card";
import { PatternRow } from "@/components/pattern-row";
import { Reveal, SectionHeading } from "@/components/ui-bits";

const icons = {
  clock: Clock,
  ruler: Ruler,
  eyeOff: EyeOff,
  lock: Lock,
} as const;

export function LimitsSection() {
  const [openId, setOpenId] = useState(behaviourPatterns[0].n);
  const [flippedId, setFlippedId] = useState<string | null>(null);

  return (
    <section id="lab" className="section-fit scroll-mt-24">
      <div className="wrap flex min-h-0 flex-col justify-center">
        <Reveal>
          <div className="fit-head flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <SectionHeading
              eyebrow={limitsCopy.eyebrow}
              title={limitsCopy.title}
              lead={limitsCopy.lead}
            />
            <span className="chip chip--accent mb-1">{limitsCopy.reference}</span>
          </div>
        </Reveal>

        <div className="mt-4 grid min-h-0 gap-3 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)]">
          {/* Left: technical and semiotic limitations ------------- */}
          <Reveal delay={0.06} className="min-h-0 min-w-0">
            <div className="card flex h-full min-h-0 flex-col p-3">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-[clamp(0.95rem,1.1vw,1.12rem)] text-[var(--heading)]">
                  {limitsCopy.limitationsTitle}
                </h3>
                <span className="mono shrink-0 text-[0.54rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                  four limits
                </span>
              </div>

              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {limitations.map((item, index) => {
                  const Icon = icons[item.icon];
                  return (
                    <Reveal key={item.title} delay={0.1 + index * 0.05}>
                      <FlipCard
                        ariaLabel={`Flip card: ${item.title}`}
                        flipped={flippedId === item.title}
                        onToggle={() =>
                          setFlippedId((current) =>
                            current === item.title ? null : item.title,
                          )
                        }
                        className="h-[clamp(226px,26vh,256px)]"
                        frontClassName="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-2.5"
                        backClassName="rounded-xl p-2.5"
                        front={
                          <>
                            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-strong)] transition-transform duration-300 group-hover:-translate-y-1">
                              <Icon size={14} aria-hidden="true" />
                            </span>
                            <span className="mt-1.5 block font-serif text-[clamp(0.78rem,0.9vw,0.92rem)] leading-snug text-[var(--heading)]">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block text-[clamp(0.66rem,0.74vw,0.76rem)] leading-[1.45] text-[var(--muted)]">
                              {item.body}
                            </span>
                            <span className="mono mt-auto flex items-center gap-1.5 pt-1.5 text-[0.53rem] uppercase tracking-[0.1em] text-[var(--accent-strong)] opacity-80">
                              <RotateCw size={10} aria-hidden="true" />
                              Click to flip
                            </span>
                          </>
                        }
                        back={
                          <>
                            <span className="flex items-center gap-1.5">
                              <Icon
                                size={11}
                                className="shrink-0 text-white/80"
                                aria-hidden="true"
                              />
                              <span className="font-serif text-[clamp(0.76rem,0.86vw,0.88rem)] leading-snug text-white">
                                {item.title}
                              </span>
                            </span>
                            <span className="mt-1 block text-[clamp(0.56rem,0.68vw,0.6rem)] leading-[1.32] text-white/95">
                              {item.explanation}
                            </span>
                            <span className="mt-1 block rounded-md bg-white/15 p-1 font-mono text-[clamp(0.5rem,0.6vw,0.56rem)] leading-[1.3] text-white/95">
                              <span className="block text-[0.46rem] uppercase tracking-[0.12em] text-white/70">
                                Example
                              </span>
                              {item.example}
                            </span>
                            <span className="mt-1 block text-[clamp(0.56rem,0.66vw,0.62rem)] leading-[1.3] text-white/90">
                              <span className="font-semibold text-white">
                                Why it matters:{" "}
                              </span>
                              {item.why}
                            </span>
                            <span className="mono mt-auto flex items-center gap-1.5 pt-1 text-[0.46rem] uppercase tracking-[0.1em] text-white/75">
                              <RotateCw size={9} aria-hidden="true" />
                              Click to flip back
                            </span>
                          </>
                        }
                      />
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Right: five behaviour patterns ------------------------ */}
          <Reveal delay={0.1} className="min-h-0 min-w-0">
            <div className="card flex h-full min-h-0 flex-col p-3">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-[clamp(0.95rem,1.1vw,1.12rem)] text-[var(--heading)]">
                  {limitsCopy.patternsTitle}
                </h3>
                <span className="mono shrink-0 text-[0.54rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                  01 to 05
                </span>
              </div>

              <ul className="mt-2.5 flex min-h-0 flex-1 flex-col justify-between gap-1.5">
                {behaviourPatterns.map((pattern) => (
                  <li key={pattern.n} className="min-w-0">
                    <PatternRow
                      pattern={pattern}
                      open={openId === pattern.n}
                      onToggle={() =>
                        setOpenId((current) => (current === pattern.n ? "" : pattern.n))
                      }
                    />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <p className="mt-3 flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--accent-soft)] px-3.5 py-2 text-[clamp(0.72rem,0.85vw,0.84rem)] leading-snug text-[var(--accent-strong)]">
            <Sparkles size={14} className="shrink-0" aria-hidden="true" />
            {limitsCopy.callout}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
