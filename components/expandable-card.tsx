"use client";

import { useId } from "react";
import { Plus } from "lucide-react";
import type { TakeawayCard } from "@/content/takeaways";

export function ExpandableCard({
  card,
  open,
  onToggle,
}: {
  card: TakeawayCard;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();

  return (
    <div
      className={`ink-card h-full !gap-0 !p-0 transition-colors duration-300 ${
        open ? "border-[var(--nf-ink)]" : ""
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full flex-col items-stretch p-3.5 text-left focus-visible:outline-none"
      >
        <span className="flex items-center justify-between">
          <span className="ink-mono text-[9px] tracking-[0.1em] text-[var(--nf-accent)]">
            {card.n}
          </span>
          <span
            className={`grid h-6 w-6 place-items-center border transition-all duration-300 ${
              open
                ? "rotate-45 border-[var(--nf-inv)] bg-[var(--nf-inv)] text-[var(--nf-inv-ink)]"
                : "border-[var(--nf-line-strong)] text-[var(--nf-muted)]"
            }`}
            aria-hidden="true"
          >
            <Plus size={12} />
          </span>
        </span>
        <span className="mt-3 block font-serif text-[15px] leading-snug text-[var(--nf-ink)]">
          {card.title}
        </span>
        <span className="ink-mono mt-3 block text-[8.5px] uppercase tracking-[0.1em] text-[var(--nf-faint)]">
          {open ? "Hide explanation" : "Show explanation"}
        </span>
      </button>

      <div id={panelId} className="ink-acc-panel px-3.5" data-open={open} role="region">
        <div>
          <p className="!px-0 !pb-3 !pt-0 text-[11.5px] leading-[1.5] text-[var(--nf-muted)]">
            {card.explanation}
          </p>
          <p className="ink-mono mb-3 inline-block border border-[var(--nf-line)] bg-[var(--nf-paper)] px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.06em] text-[var(--nf-faint)]">
            {card.reference}
          </p>
        </div>
      </div>
    </div>
  );
}
