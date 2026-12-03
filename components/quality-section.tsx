"use client";

import { useState } from "react";
import { ArrowRight, Check, RotateCw } from "lucide-react";
import { workflow } from "@/content/chapter";
import { qualityFlipCards } from "@/content/quality";
import { FlipCard } from "@/components/flip-card";
import { InkReveal, SectionHead } from "@/components/ink/bits";

export function QualitySection() {
  const [openCard, setOpenCard] = useState<string | null>(null);

  return (
    <section id="quality" className="ink-sec ink-pad">
      <InkReveal>
        <SectionHead
          tag="Quality & pedagogy"
          title={
            <>
              <span>Project management is</span>
              <span>
                part of <span className="ink-serif">translation quality</span>
              </span>
            </>
          }
          sub="Platforms, automated checks and style guides hold a multilingual project together. Human judgement still closes it."
        />
      </InkReveal>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {qualityFlipCards.map((card, index) => (
          <InkReveal key={card.n} delay={index * 0.04}>
            <FlipCard
              ariaLabel={`Flip card: ${card.title}`}
              flipped={openCard === card.n}
              onToggle={() => setOpenCard((current) => (current === card.n ? null : card.n))}
              className="h-[300px]"
              frontClassName="ink-flip-front"
              backClassName="ink-flip-back"
              front={
                <>
                  <span className="ink-mono text-[9px] tracking-[0.12em] text-[var(--nf-faint)]">
                    {card.n}
                  </span>
                  <span className="mt-2.5 block font-serif text-[1.02rem] leading-snug text-[var(--nf-ink)]">
                    {card.title}
                  </span>
                  <span className="mt-2 block text-[12px] leading-relaxed text-[var(--nf-muted)]">
                    {card.front}
                  </span>
                  <span className="ink-mono mt-auto flex items-center gap-1.5 pt-2 text-[8.5px] uppercase tracking-[0.12em] text-[var(--nf-accent)]">
                    <RotateCw size={10} aria-hidden="true" />
                    Click to flip
                  </span>
                </>
              }
              back={
                <>
                  <span className="flex items-baseline gap-2">
                    <span className="ink-mono text-[8.5px] tracking-[0.12em] text-white/60">
                      {card.n}
                    </span>
                    <span className="font-serif text-[0.95rem] leading-snug text-white">
                      {card.title}
                    </span>
                  </span>
                  <span className="mt-2 block text-[11px] leading-[1.45] text-white/95">
                    {card.explanation}
                  </span>
                  {card.note ? (
                    <span className="mt-1 block text-[10px] italic leading-snug text-white/65">
                      {card.note}
                    </span>
                  ) : null}
                  <span className="mt-1.5 flex flex-wrap gap-1">
                    {card.pills.map((pill) => (
                      <span
                        key={pill}
                        className="border border-white/30 bg-white/10 px-1.5 py-0.5 text-[10px] leading-tight text-white"
                      >
                        {pill}
                      </span>
                    ))}
                  </span>
                  <span className="mt-2 block text-[10.5px] leading-[1.4] text-white/90">
                    <span className="font-semibold text-white">Why it matters: </span>
                    {card.why}
                  </span>
                  <span className="ink-mono mt-auto flex items-center gap-1.5 pt-2 text-[8px] uppercase tracking-[0.12em] text-white/65">
                    <RotateCw size={9} aria-hidden="true" />
                    Click to flip back
                  </span>
                </>
              }
            />
          </InkReveal>
        ))}
      </div>

      <InkReveal delay={0.1}>
        <div className="ink-card mt-3 !p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="ink-label">Simple workflow</p>
            <span className="ink-mono text-[9px] text-[var(--nf-faint)]">04 steps</span>
          </div>
          <ol className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:items-center">
            {workflow.map((step, index) => (
              <li key={step} className="flex flex-1 items-center gap-1.5">
                <span className="flex flex-1 items-center gap-1.5 border border-[var(--nf-line)] bg-[var(--nf-paper)] px-2.5 py-1.5">
                  <span className="ink-mono text-[8.5px] text-[var(--nf-faint)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Check size={11} className="shrink-0 text-[var(--nf-accent)]" aria-hidden="true" />
                  <span className="text-[11.5px] leading-tight text-[var(--nf-ink)]">{step}</span>
                </span>
                {index < workflow.length - 1 ? (
                  <ArrowRight
                    size={11}
                    className="hidden shrink-0 text-[var(--nf-faint)] sm:block"
                    aria-hidden="true"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </InkReveal>
    </section>
  );
}
