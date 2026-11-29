"use client";

import { useState } from "react";
import { ArrowRight, Check, RotateCw } from "lucide-react";
import { workflow } from "@/content/chapter";
import { qualityFlipCards } from "@/content/quality";
import { FlipCard } from "@/components/flip-card";
import { Reveal, SectionHeading } from "@/components/ui-bits";

export function QualitySection() {
  const [openCard, setOpenCard] = useState<string | null>(null);

  return (
    <section id="quality" className="section-fit scroll-mt-24">
      <div className="wrap flex min-h-0 flex-col justify-center">
        <Reveal>
          <div className="fit-head">
            <SectionHeading
              eyebrow="Quality & pedagogy"
              title="Project management is part of translation quality"
              lead="Platforms, automated checks and style guides hold a multilingual project together. Human judgement still closes it."
            />
          </div>
        </Reveal>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {qualityFlipCards.map((card, index) => (
            <Reveal key={card.n} delay={index * 0.04}>
              <FlipCard
                ariaLabel={`Flip card: ${card.title}`}
                flipped={openCard === card.n}
                onToggle={() =>
                  setOpenCard((current) => (current === card.n ? null : card.n))
                }
                className="h-[288px]"
                front={
                  <>
                    <span className="mono text-[0.6rem] tracking-[0.12em] text-[var(--accent-strong)]">
                      {card.n}
                    </span>
                    <span className="mt-2 block font-serif text-[1rem] leading-snug text-[var(--heading)]">
                      {card.title}
                    </span>
                    <span className="mt-1.5 block text-[0.81rem] leading-relaxed text-[var(--muted)]">
                      {card.front}
                    </span>
                    <span className="mono mt-auto flex items-center gap-1.5 pt-2 text-[0.58rem] uppercase tracking-[0.12em] text-[var(--accent-strong)] opacity-80">
                      <RotateCw size={11} aria-hidden="true" />
                      Click to flip
                    </span>
                  </>
                }
                back={
                  <>
                    <span className="flex items-baseline gap-2">
                      <span className="mono text-[0.58rem] tracking-[0.12em] text-white/70">
                        {card.n}
                      </span>
                      <span className="font-serif text-[0.9rem] leading-snug text-white">
                        {card.title}
                      </span>
                    </span>
                    <span className="mt-1.5 block text-[0.7rem] leading-[1.4] text-white/95">
                      {card.explanation}
                    </span>
                    {card.note ? (
                      <span className="mt-1 block text-[0.62rem] leading-snug text-white/70 italic">
                        {card.note}
                      </span>
                    ) : null}
                    <span className="mt-1.5 flex flex-wrap gap-1">
                      {card.pills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full border border-white/35 bg-white/15 px-1.5 py-0.5 text-[0.58rem] leading-tight text-white"
                        >
                          {pill}
                        </span>
                      ))}
                    </span>
                    <span className="mt-1.5 block text-[0.64rem] leading-[1.35] text-white/90">
                      <span className="font-semibold text-white">Why it matters: </span>
                      {card.why}
                    </span>
                    <span className="mono mt-auto flex items-center gap-1.5 pt-1.5 text-[0.55rem] uppercase tracking-[0.12em] text-white/75">
                      <RotateCw size={10} aria-hidden="true" />
                      Click to flip back
                    </span>
                  </>
                }
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <p className="mono text-[0.55rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              Simple workflow
            </p>
            <ol className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:items-center">
              {workflow.map((step, index) => (
                <li key={step} className="flex flex-1 items-center gap-1.5">
                  <span className="flex flex-1 items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1.5">
                    <Check
                      size={11}
                      className="shrink-0 text-[var(--accent-strong)]"
                      aria-hidden="true"
                    />
                    <span className="text-[0.74rem] leading-tight text-[var(--heading)]">
                      {step}
                    </span>
                  </span>
                  {index < workflow.length - 1 ? (
                    <ArrowRight
                      size={12}
                      className="hidden shrink-0 text-[var(--line-strong)] sm:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
