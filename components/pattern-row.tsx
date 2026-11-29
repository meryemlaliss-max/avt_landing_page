"use client";

import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import type { BehaviourPattern } from "@/content/limits";

const EASE_OUT = "easeOut" as const;

export function PatternRow({
  pattern,
  open,
  onToggle,
}: {
  pattern: BehaviourPattern;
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
        transition: { duration: 0.4, ease: EASE_OUT },
      };

  return (
    <div
      className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
        open
          ? "border-[var(--line-strong)] bg-[var(--surface-2)]"
          : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-2.5 px-2.5 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--page)]"
      >
        <span className="mono shrink-0 text-[0.58rem] text-[var(--accent-strong)]">
          {pattern.n}
        </span>
        <span className="min-w-0 flex-1 text-[clamp(0.78rem,0.9vw,0.92rem)] leading-snug text-[var(--heading)]">
          {pattern.title}
        </span>
        <motion.span
          aria-hidden="true"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: reduce ? 0 : 0.25, ease: EASE_OUT }}
        >
          <Plus size={13} />
        </motion.span>
      </button>

      <div id={panelId} className="overflow-hidden">
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div key="panel" {...panelMotion}>
              <p className="px-2.5 pb-2 pl-[2.55rem] text-[clamp(0.68rem,0.78vw,0.8rem)] leading-[1.5] text-[var(--muted)]">
                {pattern.explanation}
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
