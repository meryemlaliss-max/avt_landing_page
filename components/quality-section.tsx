"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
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
                card={card}
                flipped={openCard === card.n}
                onToggle={() =>
                  setOpenCard((current) => (current === card.n ? null : card.n))
                }
                className="h-[288px]"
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
