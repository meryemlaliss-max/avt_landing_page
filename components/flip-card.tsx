"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCw } from "lucide-react";
import type { QualityFlipCard } from "@/content/quality";

const FLIP_EASE = [0.22, 1, 0.36, 1] as const;

export function FlipCard({
  card,
  flipped,
  onToggle,
  className = "",
}: {
  card: QualityFlipCard;
  flipped: boolean;
  onToggle: () => void;
  className?: string;
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!flipped) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onToggle();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [flipped, onToggle]);

  const face =
    "absolute inset-0 flex flex-col rounded-[var(--radius)] border p-3.5 transition-shadow duration-300 group-hover:shadow-[var(--shadow-lift)] group-focus-visible:shadow-[var(--shadow-lift)]";

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-pressed={flipped}
      aria-label={`Flip card: ${card.title}`}
      className={`group relative block w-full rounded-[var(--radius)] text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--page)] ${className}`}
      style={{ perspective: 1200 }}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <motion.span
        className="relative block h-full w-full"
        style={{ transformStyle: reduce ? undefined : "preserve-3d" }}
        animate={reduce ? { opacity: 1 } : { rotateY: flipped ? 180 : 0 }}
        transition={
          reduce ? { duration: 0 } : { duration: 0.6, ease: FLIP_EASE }
        }
      >
        {/* Front */}
        <motion.span
          className={`${face} card card--flat`}
          style={{ backfaceVisibility: reduce ? undefined : "hidden" }}
          animate={{ opacity: reduce ? (flipped ? 0 : 1) : 1 }}
          transition={{ duration: reduce ? 0.18 : 0, ease: "easeOut" }}
          aria-hidden={flipped}
        >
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
        </motion.span>

        {/* Back */}
        <motion.span
          className={`${face} text-white`}
          style={{
            transform: reduce ? undefined : "rotateY(180deg)",
            backfaceVisibility: reduce ? undefined : "hidden",
            background:
              "linear-gradient(150deg, #b9a2f0 0%, #8d6ee6 45%, #6a45c9 100%)",
            borderColor: "rgba(255, 255, 255, 0.28)",
          }}
          animate={{ opacity: reduce ? (flipped ? 1 : 0) : 1 }}
          transition={{ duration: reduce ? 0.18 : 0, ease: "easeOut" }}
          aria-hidden={!flipped}
        >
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
        </motion.span>
      </motion.span>
    </motion.button>
  );
}
