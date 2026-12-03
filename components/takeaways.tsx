"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { takeawayCards } from "@/content/takeaways";
import { ExpandableCard } from "@/components/expandable-card";
import { InkReveal } from "@/components/ink/bits";

export function Takeaways() {
  const [openCard, setOpenCard] = useState<string | null>(null);

  useEffect(() => {
    if (!openCard) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenCard(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openCard]);

  return (
    <section id="takeaways" className="ink-sec ink-pad">
      <InkReveal>
        <div className="ink-head sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-3">
            <span className="ink-tag">
              <Sparkles size={11} className="mr-1.5 inline-block" aria-hidden="true" />
              if you remember nothing else
            </span>
            <h2 className="ink-h2">Five takeaways</h2>
          </div>
          <span className="ink-mono mb-1 text-[9px] uppercase tracking-[0.12em] text-[var(--nf-faint)]">
            click a card
          </span>
        </div>
      </InkReveal>

      <div className="grid items-start gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {takeawayCards.map((card, index) => (
          <InkReveal key={card.n} delay={index * 0.03}>
            <ExpandableCard
              card={card}
              open={openCard === card.n}
              onToggle={() => setOpenCard((current) => (current === card.n ? null : card.n))}
            />
          </InkReveal>
        ))}
      </div>
    </section>
  );
}
