"use client";

import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import type { TakeawayCard } from "@/content/takeaways";

const EASE_OUT = "easeOut" as const;

export function ExpandableCard({
  card,
  open,
  onToggle,
}: {
  card: TakeawayCard;
  open: boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();
  const panelId = useId();

  const panelMotion = reduce
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.2, ease: EASE_OUT },
      }
    : {
        initial: { height: 0, opacity: 0 },
        animate: { height: "auto", opacity: 1 },
        exit: { height: 0, opacity: 0 },
        transition: { duration: 0.45, ease: EASE_OUT },
      };

  const stagger = (delay: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2, delay: 0 } }
      : {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.3, ease: EASE_OUT, delay },
        };

  return (
    <motion.div
      layout={!reduce}
      transition={{ duration: reduce ? 0 : 0.45, ease: EASE_OUT }}
      whileHover={reduce ? undefined : { y: -3 }}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border transition-colors duration-300 ${
        open
          ? "border-[var(--line-strong)] bg-[var(--surface-2)]"
          : "border-[var(--line)] bg-[var(--surface)]"
      } hover:shadow-[var(--shadow-lift)]`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full flex-col px-3.5 py-3.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--page)]"
      >
        <span className="mono text-[0.58rem] text-[var(--accent-strong)]">
          {card.n}
        </span>
        <span className="mt-2 block text-[0.92rem] leading-snug text-[var(--heading)]">
          {card.title}
        </span>
        <span className="mt-3 flex justify-end">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)] transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-white">
            <motion.span
              className="flex"
              animate={{ rotate: open ? 45 : 0 }}
              transition={{ duration: reduce ? 0 : 0.3, ease: EASE_OUT }}
            >
              <Plus
                size={14}
                role="img"
                aria-label={open ? "Hide explanation" : "Show explanation"}
              />
            </motion.span>
          </span>
        </span>
      </button>

      <div id={panelId} className="overflow-hidden">
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div key="panel" {...panelMotion}>
              <motion.div
                {...stagger(0)}
                className="mx-3.5 h-px bg-[var(--line-strong)]"
              />
              <motion.p
                {...stagger(0.06)}
                className="px-3.5 pt-2.5 text-[0.72rem] leading-[1.45] text-[var(--muted)]"
              >
                {card.explanation}
              </motion.p>
              <motion.span
                {...stagger(0.12)}
                className="mono mx-3.5 mt-2 inline-flex rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-2 py-0.5 text-[0.55rem] uppercase tracking-[0.08em] text-[var(--accent-strong)]"
              >
                {card.reference}
              </motion.span>
              <div className="h-3.5" />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
