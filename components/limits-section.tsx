"use client";

import { useState } from "react";
import { Clock, EyeOff, Lock, Plus, RotateCw, Ruler, Sparkles } from "lucide-react";
import { behaviourPatterns, limitations, limitsCopy } from "@/content/limits";
import { FlipCard } from "@/components/flip-card";
import { InkReveal, SectionHead } from "@/components/ink/bits";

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
    <section id="lab" className="ink-sec ink-pad">
      <InkReveal>
        <SectionHead
          tag={limitsCopy.eyebrow}
          title={
            <>
              <span>Why raw LLM output</span>
              <span>
                is not a <span className="ink-serif">finished subtitle</span>
              </span>
            </>
          }
          sub={limitsCopy.lead}
          aside={<span className="ink-chip ink-chip--accent mb-1">{limitsCopy.reference}</span>}
        />
      </InkReveal>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        <InkReveal>
          <div className="ink-card h-full">
            <div className="ink-card-head">
              <h3 className="ink-h3">{limitsCopy.limitationsTitle}</h3>
              <span className="ink-label">four limits</span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {limitations.map((item) => {
                const Icon = icons[item.icon];
                return (
                  <FlipCard
                    key={item.title}
                    ariaLabel={`Flip card: ${item.title}`}
                    flipped={flippedId === item.title}
                    onToggle={() =>
                      setFlippedId((current) =>
                        current === item.title ? null : item.title,
                      )
                    }
                    className="h-[254px]"
                    frontClassName="ink-flip-front"
                    backClassName="ink-flip-back"
                    front={
                      <>
                        <span className="flex items-center justify-between">
                          <span className="grid h-7 w-7 place-items-center border border-[var(--nf-line)] bg-[var(--nf-card)] text-[var(--nf-ink)] transition-transform duration-300 group-hover:-translate-y-1">
                            <Icon size={13} aria-hidden="true" />
                          </span>
                          <span className="ink-mono text-[8px] uppercase tracking-[0.12em] text-[var(--nf-faint)]">
                            limits
                          </span>
                        </span>
                        <span className="mt-2.5 block font-serif text-[clamp(0.9rem,1.1vw,1.02rem)] leading-snug text-[var(--nf-ink)]">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-[clamp(0.7rem,0.78vw,0.78rem)] leading-[1.5] text-[var(--nf-muted)]">
                          {item.body}
                        </span>
                        <span className="ink-mono mt-auto flex items-center gap-1.5 pt-2 text-[8.5px] uppercase tracking-[0.1em] text-[var(--nf-accent)]">
                          <RotateCw size={9} aria-hidden="true" />
                          Click to flip
                        </span>
                      </>
                    }
                    back={
                      <>
                        <span className="flex items-center gap-1.5">
                          <Icon size={11} className="shrink-0 text-white/75" aria-hidden="true" />
                          <span className="font-serif text-[clamp(0.82rem,0.95vw,0.94rem)] leading-snug text-white">
                            {item.title}
                          </span>
                        </span>
                        <span className="mt-1 block text-[clamp(0.6rem,0.7vw,0.65rem)] leading-[1.4] text-white/95">
                          {item.explanation}
                        </span>
                        <span className="mt-1 block border border-white/25 bg-white/10 p-1.5 font-mono text-[clamp(0.54rem,0.62vw,0.6rem)] leading-[1.35] text-white/95">
                          <span className="mb-0.5 block text-[8px] uppercase tracking-[0.12em] text-white/60">
                            Example
                          </span>
                          {item.example}
                        </span>
                        <span className="mt-1 block text-[clamp(0.6rem,0.68vw,0.65rem)] leading-[1.35] text-white/90">
                          <span className="font-semibold text-white">Why it matters: </span>
                          {item.why}
                        </span>
                        <span className="ink-mono mt-auto flex items-center gap-1.5 pt-1.5 text-[8px] uppercase tracking-[0.1em] text-white/70">
                          <RotateCw size={9} aria-hidden="true" />
                          Click to flip back
                        </span>
                      </>
                    }
                  />
                );
              })}
            </div>
          </div>
        </InkReveal>

        <InkReveal delay={0.08}>
          <div className="flex h-full flex-col gap-3">
            <div className="ink-card">
              <div className="ink-card-head">
                <h3 className="ink-h3">{limitsCopy.patternsTitle}</h3>
                <span className="ink-label">01 to 05</span>
              </div>

              <ul className="ink-acc">
                {behaviourPatterns.map((pattern) => {
                  const open = openId === pattern.n;
                  return (
                    <li key={pattern.n} className="ink-acc-item">
                      <button
                        type="button"
                        className="ink-acc-btn"
                        aria-expanded={open}
                        aria-controls={`pattern-${pattern.n}`}
                        onClick={() => setOpenId(open ? "" : pattern.n)}
                      >
                        <span className="flex items-baseline gap-2.5">
                          <span className="ink-mono text-[9px] text-[var(--nf-faint)]">
                            {pattern.n}
                          </span>
                          {pattern.title}
                        </span>
                        <Plus size={13} aria-hidden="true" />
                      </button>
                      <div
                        className="ink-acc-panel"
                        id={`pattern-${pattern.n}`}
                        data-open={open}
                        role="region"
                      >
                        <div>
                          <p>{pattern.explanation}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="ink-callout">
              <Sparkles size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              {limitsCopy.callout}
            </p>
          </div>
        </InkReveal>
      </div>
    </section>
  );
}
