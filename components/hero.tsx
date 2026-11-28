"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, BookOpen, Clock3, Sparkles } from "lucide-react";
import { chapter } from "@/content/chapter";
import { Waveform, waveformBars } from "@/components/ui-bits";

const captions = [
  {
    lang: "EN",
    lines: ["I told you the lab closes at six.", "You never listen."],
  },
  {
    lang: "ES",
    lines: ["Te dije que el laboratorio", "cierra a las seis."],
  },
  {
    lang: "FR",
    lines: ["Je t’ai dit que le labo", "ferme à six heures."],
  },
  {
    lang: "DE",
    lines: ["Ich sagte doch, das Labor", "schließt um sechs."],
  },
];

const bars = waveformBars(46, 19);

export function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % captions.length),
      3200,
    );
    return () => window.clearInterval(timer);
  }, [reduce, paused]);

  const caption = captions[index];

  return (
    <section id="top" className="relative overflow-hidden pt-[68px]">
      <div className="wrap grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:pb-24 lg:pt-20">
        <div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="chip chip--accent">
              <BookOpen size={12} />
              Chapter 4 · pp. 181–212
            </span>
            <span className="chip">
              <Clock3 size={12} />
              {chapter.readingTime} read
            </span>
            <span className="chip">
              <Sparkles size={12} />
              2026 update
            </span>
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[clamp(2.65rem,6.2vw,4.6rem)] leading-[0.98] tracking-[-0.03em]"
          >
            Technology in
            <br />
            <span className="text-gradient">audiovisual</span>
            <br />
            translation
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-serif text-[clamp(1.15rem,2.2vw,1.5rem)] italic text-[var(--accent-strong)]"
          >
            From generative AI to cloud editors
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lead mt-6"
          >
            A subtitle file is not a paragraph, and an image is not decoration.
            This guide walks through what happens when machine translation meets
            the millisecond, the line break and the scene — then follows the
            technology into the cloud, and into 2026.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href="#start" className="btn btn-primary">
              Start with AVT basics
              <ArrowDown size={15} />
            </a>
            <a href="#update" className="btn btn-outline">
              Jump to the 2026 update
              <ArrowRight size={15} />
            </a>
          </motion.div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--line)] pt-5">
            {[
              ["05", "AVT modalities"],
              ["04", "cloud editors"],
              ["05", "shifts by 2026"],
            ].map(([number, label]) => (
              <div key={label} className="flex items-baseline gap-2">
                <span className="mono text-lg font-semibold text-[var(--heading)]">
                  {number}
                </span>
                <span className="text-[0.78rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Player card ------------------------------------------------ */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26, rotate: -0.8 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="absolute -right-6 -top-8 h-40 w-40 rounded-full bg-[var(--lavender-300)] opacity-40 blur-3xl"
          />
          <div className="card grain relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#f2a4b7]" />
                  <span className="h-2 w-2 rounded-full bg-[#f0cf8a]" />
                  <span className="h-2 w-2 rounded-full bg-[#a7dcc2]" />
                </span>
                <span className="mono ml-1 text-[0.67rem] text-[var(--muted)]">
                  ch4_experiment.srt
                </span>
              </div>
              <span className="mono flex items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                preview
              </span>
            </div>

            <div className="p-2.5">
              <div className="film-still relative aspect-[16/10] overflow-hidden rounded-[1.05rem] bg-[#241848]">
                {/* abstract film still, drawn entirely in CSS */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(120%_90%_at_78%_12%,#8f6bff_0%,#5a3bb0_38%,#2c1a55_72%,#1a1033_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-6 top-6 h-28 w-28 rounded-full bg-[#ffd9a8] opacity-90 blur-[1px] sm:h-36 sm:w-36"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[46%] w-[115%] rounded-t-[100%] bg-[#2a1a52] opacity-80"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 right-[-10%] h-[62%] w-[70%] rounded-t-[90%] bg-[#3a2470] opacity-70"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-[18%] left-[26%] h-20 w-10 rounded-t-full bg-[#140c28] opacity-80 sm:h-24"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-[18%] left-[25%] h-5 w-5 rounded-full bg-[#140c28] opacity-80"
                />
                <div className="safe-frame" />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between px-3.5 py-3">
                  <span className="mono rounded-md bg-black/35 px-2 py-1 text-[0.58rem] tracking-[0.12em] text-white/85 backdrop-blur-sm">
                    SCENE 04 · LAB
                  </span>
                  <span className="mono rounded-md bg-black/35 px-2 py-1 text-[0.58rem] tracking-[0.08em] text-white/85 backdrop-blur-sm">
                    00:00:42,120
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 px-4 pb-5 pt-10">
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-black/65 via-black/10 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <span className="mono mb-1.5 inline-block rounded-sm bg-[#7c5cfc] px-1.5 py-0.5 text-[0.55rem] font-semibold tracking-[0.14em] text-white">
                      {caption.lang}
                    </span>
                    <div className="min-h-[3.2rem]" aria-live="off">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={caption.lang}
                          initial={reduce ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.3 }}
                        >
                          {caption.lines.map((line) => (
                            <p
                              key={line}
                              className="text-center text-[0.92rem] font-medium leading-snug text-white sm:text-[1.05rem]"
                              style={{ textShadow: "0 2px 10px rgba(0,0,0,0.55)" }}
                            >
                              {line}
                            </p>
                          ))}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-4 pb-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPaused((value) => !value)}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-white transition-transform hover:scale-105"
                  aria-label={paused ? "Resume subtitle preview" : "Pause subtitle preview"}
                >
                  {paused ? (
                    <span className="ml-0.5 block h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-white" />
                  ) : (
                    <span className="flex gap-[3px]">
                      <span className="block h-3 w-[3px] rounded-sm bg-white" />
                      <span className="block h-3 w-[3px] rounded-sm bg-white" />
                    </span>
                  )}
                </button>
                <div className="h-9 flex-1">
                  <Waveform bars={bars} />
                </div>
                <span className="mono shrink-0 text-[0.63rem] text-[var(--muted)]">
                  01:24 / 12:08
                </span>
              </div>

              <div className="relative mt-3 h-7" aria-hidden="true">
                <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-[var(--surface-3)]" />
                <div className="absolute left-[18%] top-1/2 h-[3px] w-[16%] -translate-y-1/2 rounded-full bg-[var(--accent)]" />
                <div className="absolute left-[40%] top-1/2 h-[3px] w-[14%] -translate-y-1/2 rounded-full bg-[var(--accent)]" />
                <div className="absolute left-[64%] top-1/2 h-[3px] w-[19%] -translate-y-1/2 rounded-full bg-[var(--lavender-300)]" />
                <span className="absolute left-[18%] top-1/2 h-3 w-[1px] -translate-y-1/2 bg-[#e08a3c]" />
                <span className="absolute left-[57%] top-1/2 h-3 w-[1px] -translate-y-1/2 bg-[#e08a3c]" />
                <span className="absolute left-[82%] top-1/2 h-3 w-[1px] -translate-y-1/2 bg-[#e08a3c]" />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
                <span className="mono text-[0.6rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                  ST 12 · 2 lines · 38 CPL
                </span>
                <span className="badge-status status-ok">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  16.4 CPS · readable
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 px-1">
            <p className="text-[0.72rem] text-[var(--muted)]">
              A preview, not a finished file. Every element here is a decision a
              subtitler makes.
            </p>
            <span className="mono shrink-0 text-[0.6rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
              fig. 0.1
            </span>
          </div>
        </motion.div>
      </div>

      <div className="wrap">
        <div className="flex items-center justify-between border-t border-[var(--line)] py-5">
          <p className="max-w-xl text-[0.78rem] leading-relaxed text-[var(--muted)]">
            Based on {chapter.shortSource}. Definitions are simplified for
            newcomers; the chapter remains the authority.
          </p>
          <a href="#start" className="scroll-cue shrink-0">
            <span>scroll</span>
            <ArrowDown size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
