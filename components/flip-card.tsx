"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

const FLIP_EASE = [0.22, 1, 0.36, 1] as const;

export function FlipCard({
  front,
  back,
  flipped,
  onToggle,
  ariaLabel,
  className = "",
  frontClassName = "card card--flat rounded-[var(--radius)] p-3.5",
  backClassName = "rounded-[var(--radius)] border p-3.5",
}: {
  front: React.ReactNode;
  back: React.ReactNode;
  flipped: boolean;
  onToggle: () => void;
  ariaLabel: string;
  className?: string;
  frontClassName?: string;
  backClassName?: string;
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
    "absolute inset-0 flex flex-col overflow-hidden rounded-[2px] transition-shadow duration-300 group-hover:shadow-[var(--shadow-lift)] group-focus-visible:shadow-[var(--shadow-lift)]";

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-pressed={flipped}
      aria-label={ariaLabel}
      className={`group relative block w-full rounded-[2px] text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--nf-page)] ${className}`}
      style={{ perspective: 1200 }}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <motion.span
        className="relative block h-full w-full"
        style={{ transformStyle: reduce ? undefined : "preserve-3d" }}
        animate={reduce ? { opacity: 1 } : { rotateY: flipped ? 180 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.6, ease: FLIP_EASE }}
      >
        {/* Front */}
        <motion.span
          className={`${face} ${frontClassName}`}
          style={{ backfaceVisibility: reduce ? undefined : "hidden" }}
          animate={{ opacity: reduce ? (flipped ? 0 : 1) : 1 }}
          transition={{ duration: reduce ? 0.18 : 0, ease: "easeOut" }}
          aria-hidden={flipped}
        >
          {front}
        </motion.span>

        {/* Back */}
        <motion.span
          className={`${face} text-white ${backClassName}`}
          style={{
            transform: reduce ? undefined : "rotateY(180deg)",
            backfaceVisibility: reduce ? undefined : "hidden",
            background:
              "linear-gradient(155deg, #5e4c80 0%, #352d45 52%, #17141d 100%)",
            borderColor: "rgba(255, 255, 255, 0.22)",
          }}
          animate={{ opacity: reduce ? (flipped ? 1 : 0) : 1 }}
          transition={{ duration: reduce ? 0.18 : 0, ease: "easeOut" }}
          aria-hidden={!flipped}
        >
          <motion.span
            className="flex min-h-0 flex-1 flex-col"
            animate={
              reduce ? undefined : { opacity: flipped ? 1 : 0, y: flipped ? 0 : 6 }
            }
            transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : 0.18, ease: "easeOut" }}
          >
            {back}
          </motion.span>
        </motion.span>
      </motion.span>
    </motion.button>
  );
}
