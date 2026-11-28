"use client";

import * as Tooltip from "@radix-ui/react-tooltip";
import { motion, useReducedMotion } from "framer-motion";
import { glossary } from "@/content/glossary";

/* ------------------------------------------------------------------ */
/* Scroll reveal                                                       */
/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  delay = 0,
  y = 20,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Inline glossary term with tooltip                                   */
/* ------------------------------------------------------------------ */
export function Term({
  children,
  t,
  definition,
}: {
  children: React.ReactNode;
  t: string;
  definition?: string;
}) {
  const entry = glossary.find(
    (item) =>
      item.term.toLowerCase() === t.toLowerCase() ||
      item.short.toLowerCase() === t.toLowerCase(),
  );
  const body = definition ?? entry?.definition;

  if (!body) return <>{children}</>;

  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <button type="button" className="term">
          {children}
        </button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          sideOffset={7}
          collisionPadding={14}
          className="z-[80] max-w-[19rem] rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-left text-[0.8rem] leading-relaxed text-[var(--ink)] shadow-[var(--shadow-lift)]"
        >
          <span className="mono mb-1 block text-[0.63rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
            {entry?.term ?? t}
          </span>
          {body}
          <Tooltip.Arrow className="fill-[var(--surface)]" width={11} height={5} />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

/* ------------------------------------------------------------------ */
/* Section heading                                                     */
/* ------------------------------------------------------------------ */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  id,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-3xl"
      }
    >
      <p className="eyebrow" style={align === "center" ? { justifyContent: "center" } : undefined}>
        {eyebrow}
      </p>
      <h2 id={id} className="h2 scroll-mt-28">
        {title}
      </h2>
      {lead ? <p className={`lead mt-5 ${align === "center" ? "mx-auto" : ""}`}>{lead}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Deterministic waveform bars (no audio files needed)                 */
/* ------------------------------------------------------------------ */
export function waveformBars(count = 48, seed = 7) {
  const bars: number[] = [];
  let x = seed;
  for (let i = 0; i < count; i += 1) {
    x = (x * 9301 + 49297) % 233280;
    const noise = x / 233280;
    const envelope = 0.32 + 0.68 * Math.sin((i / count) * Math.PI);
    bars.push(Math.max(0.12, envelope * (0.35 + noise * 0.65)));
  }
  return bars;
}

export function Waveform({
  bars,
  className = "",
  activeFrom = 0.22,
  activeTo = 0.58,
  muted = false,
}: {
  bars: number[];
  className?: string;
  activeFrom?: number;
  activeTo?: number;
  muted?: boolean;
}) {
  return (
    <div className={`flex h-full w-full items-center gap-[2px] ${className}`} aria-hidden="true">
      {bars.map((value, index) => {
        const position = index / bars.length;
        const active = position >= activeFrom && position <= activeTo;
        return (
          <span
            key={index}
            className="block flex-1 rounded-full"
            style={{
              height: `${Math.round(value * 100)}%`,
              minWidth: 1,
              background: active
                ? "var(--accent)"
                : muted
                  ? "var(--line-strong)"
                  : "color-mix(in srgb, var(--muted) 38%, transparent)",
              opacity: active ? 0.95 : 0.7,
            }}
          />
        );
      })}
    </div>
  );
}
