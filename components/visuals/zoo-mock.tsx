"use client";

import { useState } from "react";
import { Mic, Pause, Play, Square } from "lucide-react";
import styles from "./rythmo.module.css";

const lines = [
  { speaker: "MARA", text: "Probablemente mamá prepara la cena.", lips: ["Probablemente", "mamá"] },
  { speaker: "ELÍAS", text: "Pero papá nunca me escucha.", lips: ["Pero", "papá"] },
  { speaker: "MARA", text: "Baja la voz, por favor.", lips: ["Baja", "voz", "por"] },
];

export function ZooMock() {
  const [playing, setPlaying] = useState(true);
  const [take, setTake] = useState(3);

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-2)]">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface)] px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded bg-[#1c1740] text-[0.48rem] font-bold text-[#c9b8ff]">
            Z
          </span>
          <span className="mono text-[0.62rem] text-[var(--muted)]">
            ZOOdubs · S02E04_dub_es
          </span>
        </div>
        <span className="mono rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[0.48rem] uppercase tracking-[0.12em] text-[var(--accent-strong)]">
          translator
        </span>
      </div>

      <div className="grid gap-px bg-[var(--line)] sm:grid-cols-[1.5fr_1fr]">
        <div className="bg-[var(--surface)] p-2">
          <div className="relative aspect-[16/7] overflow-hidden rounded-lg bg-[linear-gradient(120deg,#241640,#5a3fa8_58%,#1c1233)]">
            <div
              aria-hidden="true"
              className="absolute left-[18%] top-[26%] h-11 w-11 rounded-full bg-[#ffd7b0] opacity-60"
            />
            <div
              aria-hidden="true"
              className="absolute left-[14%] top-[52%] h-12 w-20 rounded-t-full bg-[#160e2a] opacity-70"
            />
            <div
              aria-hidden="true"
              className="absolute right-[16%] top-[38%] h-14 w-14 rounded-full bg-[#c9b8ff] opacity-25 blur-[2px]"
            />
            <span className="mono absolute left-2 top-2 rounded bg-black/35 px-1.5 py-0.5 text-[0.45rem] text-white/80">
              SC 12 · MEDIUM SHOT
            </span>
            <span className="mono absolute bottom-2 right-2 rounded bg-black/35 px-1.5 py-0.5 text-[0.45rem] text-white/80">
              00:01:04,220
            </span>
          </div>

          <div className={`${styles.band} mt-2`}>
            <span className={styles.playhead} aria-hidden="true" />
            <span className={styles.fadeLeft} aria-hidden="true" />
            <span className={styles.fadeRight} aria-hidden="true" />
            <div className={`${styles.track} ${playing ? "" : styles.paused}`}>
              {lines.map((line) => (
                <span key={line.text} className={styles.phrase}>
                  <span className={styles.speaker}>{line.speaker}</span>
                  {line.text.split(" ").map((word, index) => {
                    const clean = word.replace(/[.,]/g, "");
                    const isLip = line.lips.includes(clean);
                    return (
                      <span
                        key={`${line.text}-${index}`}
                        className={isLip ? styles.marker : undefined}
                      >
                        {word}
                      </span>
                    );
                  })}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPlaying((value) => !value)}
                className="grid h-6 w-6 place-items-center rounded-full bg-[var(--accent)] text-white"
                aria-label={playing ? "Pause rythmo band" : "Play rythmo band"}
              >
                {playing ? <Pause size={10} /> : <Play size={10} />}
              </button>
              <span className="mono flex items-center gap-1 text-[0.48rem] text-[var(--muted)]">
                <Square size={8} /> loop 04
              </span>
            </div>
            <span className="mono text-[0.48rem] uppercase tracking-[0.1em] text-[var(--accent-strong)]">
              take {String(take).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setTake((value) => (value % 6) + 1)}
              className="mono flex items-center gap-1 rounded-full border border-[var(--line)] px-1.5 py-0.5 text-[0.46rem] text-[var(--muted)] hover:border-[var(--accent)]"
            >
              <Mic size={8} /> record
            </button>
          </div>
          <p className="mono mt-1.5 px-1 text-[0.46rem] leading-relaxed text-[var(--muted)]">
            <span className="text-[#e0578a]">━</span> bilabial p / b / m and
            labiodental f / v are marked for lip-sync.
          </p>
        </div>

        <div className="bg-[var(--surface)] p-2.5">
          <p className="mono text-[0.5rem] uppercase tracking-[0.12em] text-[var(--muted)]">
            script · two columns
          </p>
          <div className="mt-2 grid gap-2">
            {lines.map((line) => (
              <div key={line.text} className="rounded-md border border-[var(--line)] p-1.5">
                <div className="flex items-center justify-between">
                  <span className="mono text-[0.45rem] uppercase tracking-[0.1em] text-[var(--accent-strong)]">
                    {line.speaker}
                  </span>
                  <span className="mono text-[0.42rem] text-[var(--muted)]">16 wpm</span>
                </div>
                <p className="mt-0.5 text-[0.6rem] leading-snug text-[var(--ink)]">
                  {line.text}
                </p>
                <p className="mono mt-0.5 text-[0.46rem] leading-snug text-[var(--muted)]">
                  {line.text === lines[0].text
                    ? "Probably mum is making dinner."
                    : line.text === lines[1].text
                      ? "But dad never listens to me."
                      : "Keep your voice down, please."}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-2 rounded-md border border-[var(--line)] bg-[var(--surface-2)] p-1.5">
            <div className="flex items-center justify-between">
              <span className="mono text-[0.44rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                mic level
              </span>
              <span className="mono text-[0.44rem] text-[var(--ok)]">room ok</span>
            </div>
            <div className="mt-1 flex h-4 items-end gap-[2px]">
              {[0.2, 0.4, 0.7, 0.95, 0.6, 0.35, 0.5, 0.8, 0.45, 0.25, 0.15, 0.3].map(
                (value, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-sm bg-[var(--accent)]"
                    style={{ height: `${value * 100}%`, opacity: 0.35 + value * 0.5 }}
                  />
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
