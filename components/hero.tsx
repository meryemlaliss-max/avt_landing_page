"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, BookOpen, Clock3, Pause, Play, Sparkles } from "lucide-react";
import { chapter } from "@/content/chapter";
import { useTheme } from "@/components/providers";
import { Waveform, waveformBars } from "@/components/ui-bits";
import { InkSculpture } from "@/components/ink/sculpture";
import { useReducedMotion } from "@/components/ink/bits";

const captions = [
  { lang: "EN", lines: ["I told you the lab closes at six.", "You never listen."] },
  { lang: "ES", lines: ["Te dije que el laboratorio", "cierra a las seis."] },
  { lang: "FR", lines: ["Je t’ai dit que le labo", "ferme à six heures."] },
  { lang: "DE", lines: ["Ich sagte doch, das Labor", "schließt um sechs."] },
];

const ticks = [
  "Chapter 4 · pp. 181-212",
  "Bolaños García-Escribano (2025)",
  "Updated for 2026",
];

const bars = waveformBars(44, 19);

export function Hero() {
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const [tickOut, setTickOut] = useState(false);
  const [seed, setSeed] = useState(7);

  useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % captions.length),
      3400,
    );
    return () => window.clearInterval(timer);
  }, [reduced, paused]);

  useEffect(() => {
    if (reduced) return;
    let inner = 0;
    const timer = window.setInterval(() => {
      setTickOut(true);
      inner = window.setTimeout(() => {
        setTick((current) => (current + 1) % ticks.length);
        setTickOut(false);
      }, 420);
    }, 3800);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(inner);
    };
  }, [reduced]);

  const caption = captions[index];
  const colors =
    theme === "dark"
      ? { ink: "#e9e6f2", bg: "#121114" }
      : { ink: "#191622", bg: "#fbfbfb" };

  return (
    <section id="top" className="ink-sec" aria-label="Introduction">
      <div className="ink-hero-grid">
        <div className="ink-hero-copy">
          <div className="mb-4 flex flex-wrap items-center gap-2 px-[clamp(16px,3vw,32px)]">
            <span className="ink-chip ink-chip--accent">
              <BookOpen size={11} aria-hidden="true" />
              Chapter 4 · pp. 181-212
            </span>
            <span className="ink-chip">
              <Clock3 size={11} aria-hidden="true" />
              {chapter.readingTime} read
            </span>
            <span className="ink-chip">
              <Sparkles size={11} aria-hidden="true" />
              2026 update
            </span>
          </div>

          <div className="ink-band">
            <h1 className="ink-h1">
              <span className="ink-h1-top">Technology in</span>{" "}
              <span className="ink-h1-acc">audiovisual translation</span>
            </h1>
            <p className="ink-hero-sub">From generative AI to cloud editors</p>
            <span className={`ink-tick ${tickOut ? "ink-tick-out" : ""}`}>
              {ticks[tick]}
            </span>
          </div>

          <div className="ink-hero-body">
            <p className="ink-lede">
              A subtitle file is not a paragraph, and an image is not decoration. This
              guide follows machine translation from the timeline to the cloud, and into
              2026.
            </p>

            <div className="ink-ctas">
              <a href="#genai" className="ink-btn ink-btn-dark">
                Start reading
                <ArrowDown size={13} className="ink-btn-arrow" aria-hidden="true" />
              </a>
              <a href="#update" className="ink-frame ink-btn ink-btn-ghost">
                Jump to the 2026 update
                <ArrowRight size={13} className="ink-btn-arrow" aria-hidden="true" />
              </a>
            </div>

            <div className="ink-proof">
              {[
                ["09", "min read"],
                ["04", "cloud editors"],
                ["05", "shifts by 2026"],
              ].map(([number, label]) => (
                <span key={label} className="ink-proof-item">
                  <span className="ink-proof-num">{number}</span>
                  <span className="ink-proof-lbl">{label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="ink-art">
          <div className="ink-ticks" aria-hidden="true">
            <span>N 00°</span>
            <span>FORGE · 3D</span>
          </div>
          <InkSculpture
            seed={seed}
            colors={colors}
            reduced={reduced}
            onReforge={() =>
              setSeed((current) => ((current * 48271 + 11) % 2147483647) % 100000)
            }
          />
          <span className="ink-art-hint">Drag to rotate · Click to reforge</span>
          <span className="ink-art-seed">{`seed ${String(seed).padStart(5, "0")}`}</span>
        </div>
      </div>

      {/* Figure 0.1: the subtitle player and its readings */}
      <div className="grid items-center gap-6 border-t border-[var(--nf-line)] px-[clamp(16px,3vw,32px)] py-[clamp(20px,3vw,32px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="ink-card overflow-hidden !p-0">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--nf-line)] bg-[var(--nf-card)] px-3.5 py-2">
            <span className="flex items-center gap-2">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c9b8ff]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#cfc9d8]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#a8a2b2]" />
              </span>
              <span className="ink-mono ml-1 text-[10px] text-[var(--nf-muted)]">
                ch4_experiment.srt
              </span>
            </span>
            <span className="ink-mono flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-[var(--nf-muted)]">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--nf-accent)]" />
              preview
            </span>
          </div>

          <div className="p-2.5">
            <div className="relative aspect-[16/8.6] overflow-hidden bg-[#241848]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(120%_90%_at_78%_12%,#8f6bff_0%,#5a3bb0_38%,#2c1a55_72%,#1a1033_100%)]"
              />
              <div
                aria-hidden="true"
                className="absolute -right-4 top-4 h-20 w-20 rounded-full bg-[#ffd9a8] opacity-90 blur-[1px] sm:h-28 sm:w-28"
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
                className="absolute bottom-[18%] left-[26%] h-16 w-8 rounded-t-full bg-[#140c28] opacity-80"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-[18%] left-[25%] h-4 w-4 rounded-full bg-[#140c28] opacity-80"
              />
              <div className="safe-frame" />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between px-3 py-2.5">
                <span className="ink-mono bg-black/35 px-2 py-1 text-[9px] tracking-[0.12em] text-white/85 backdrop-blur-sm">
                  SCENE 04 · LAB
                </span>
                <span className="ink-mono bg-black/35 px-2 py-1 text-[9px] tracking-[0.08em] text-white/85 backdrop-blur-sm">
                  00:00:42,120
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 px-4 pb-4 pt-10">
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-black/65 via-black/10 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative">
                  <span className="ink-mono mb-1.5 inline-block bg-[var(--nf-accent)] px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] text-white">
                    {caption.lang}
                  </span>
                  <div className="min-h-[2.8rem]" aria-live="off">
                    <div key={caption.lang} className="ink-reveal" data-in="true">
                      {caption.lines.map((line) => (
                        <p
                          key={line}
                          className="text-center text-[0.86rem] font-medium leading-snug text-white sm:text-[0.98rem]"
                          style={{ textShadow: "0 2px 10px rgba(0,0,0,0.55)" }}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="px-3.5 pb-3.5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--nf-inv)] text-[var(--nf-inv-ink)] transition-transform hover:scale-105"
                aria-label={paused ? "Resume subtitle preview" : "Pause subtitle preview"}
              >
                {paused ? <Play size={11} fill="currentColor" /> : <Pause size={11} fill="currentColor" />}
              </button>
              <div className="h-8 flex-1">
                <Waveform bars={bars} />
              </div>
              <span className="ink-mono shrink-0 text-[9.5px] text-[var(--nf-muted)]">
                01:24 / 12:08
              </span>
            </div>

            <div className="relative mt-3 h-5" aria-hidden="true">
              <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-[var(--nf-line)]" />
              <div className="absolute left-[18%] top-1/2 h-[3px] w-[16%] -translate-y-1/2 bg-[var(--nf-inv)]" />
              <div className="absolute left-[40%] top-1/2 h-[3px] w-[14%] -translate-y-1/2 bg-[var(--nf-inv)]" />
              <div className="absolute left-[64%] top-1/2 h-[3px] w-[19%] -translate-y-1/2 bg-[var(--nf-signal,#a8a2b2)]" />
              <span className="absolute left-[18%] top-1/2 h-2.5 w-[1px] -translate-y-1/2 bg-[var(--nf-accent)]" />
              <span className="absolute left-[57%] top-1/2 h-2.5 w-[1px] -translate-y-1/2 bg-[var(--nf-accent)]" />
              <span className="absolute left-[82%] top-1/2 h-2.5 w-[1px] -translate-y-1/2 bg-[var(--nf-accent)]" />
            </div>
          </div>
        </div>

        <div className="flex h-full flex-col justify-center lg:pl-6">
          <p className="ink-label">fig. 0.1</p>
          <p className="mt-3 font-serif text-[clamp(19px,2.2vw,26px)] italic leading-snug text-[var(--nf-ink)]">
            Every element here is a subtitler’s decision.
          </p>
          <div className="mt-5 grid gap-2 border-t border-[var(--nf-line)] pt-4">
            <p className="ink-mono text-[10.5px] tracking-[0.02em] text-[var(--nf-muted)]">
              ST 12 · 2 lines · 38 CPL
            </p>
            <p className="ink-mono text-[10.5px] tracking-[0.02em] text-[var(--nf-muted)]">
              16.4 CPS · readable
            </p>
            <p className="ink-mono text-[10.5px] tracking-[0.02em] text-[var(--nf-faint)]">
              00:00:42,120 → 00:00:44,880
            </p>
          </div>
        </div>
      </div>

      <div className="ink-hero-note">
        <p>
          Based on {chapter.shortSource}. Simplified for newcomers; the chapter remains
          the authority.
        </p>
        <a href="#genai" className="ink-mono flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em]">
          scroll
          <ArrowDown size={11} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
