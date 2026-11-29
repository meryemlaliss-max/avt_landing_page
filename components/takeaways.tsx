"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { takeawayCards } from "@/content/takeaways";
import { ExpandableCard } from "@/components/expandable-card";
import { Reveal } from "@/components/ui-bits";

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
    <section id="takeaways" className="section-fit scroll-mt-24">
      <div className="wrap flex min-h-0 flex-col justify-center">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[clamp(1.7rem,3vw,2.4rem)]">
              Five takeaways
            </h2>
            <p className="eyebrow">
              <Sparkles size={12} aria-hidden="true" />
              if you remember nothing else
            </p>
          </div>
        </Reveal>
        <div className="mt-4 grid items-start gap-2.5 sm:grid-cols-2 lg:min-h-[336px] lg:grid-cols-5">
          {takeawayCards.map((card, index) => (
            <Reveal key={card.n} delay={index * 0.03}>
              <ExpandableCard
                card={card}
                open={openCard === card.n}
                onToggle={() =>
                  setOpenCard((current) => (current === card.n ? null : card.n))
                }
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
