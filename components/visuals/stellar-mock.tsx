"use client";

import { useState } from "react";
import { Volume2, Waves } from "lucide-react";
import { waveformBars } from "@/components/ui-bits";

const dialogue = waveformBars(72, 11);
const music = waveformBars(72, 47);

export function StellarMock() {
  const [ducking, setDucking] = useState(true);

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-2)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface)] px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded bg-[#2b1c4d] text-[0.48rem] font-bold text-[#b9a4ff]">
            S
          </span>
          <span className="mono text-[0.62rem] text-[var(--muted)]">
            Stellar · AD_mix_v4
          </span>
        </div>
        <button
          type="button"
          onClick={() => setDucking((value) => !value)}
          aria-pressed={ducking}
          className={`mono flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[0.48rem] uppercase tracking-[0.1em] transition-colors ${
            ducking
              ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"
              : "border-[var(--line)] text-[var(--muted)]"
          }`}
        >
          <Waves size={9} />
          ducking {ducking ? "on" : "off"}
        </button>
      </div>

      <div className="grid gap-px bg-[var(--line)] sm:grid-cols-[0.85fr_1.15fr]">
        <div className="bg-[var(--surface)] p-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[linear-gradient(150deg,#1f1536,#4a2f7d_60%,#1b1130)]">
            <div
              aria-hidden="true"
              className="absolute bottom-[22%] left-[26%] h-16 w-9 rounded-t-full bg-[#0f0a1c] opacity-80"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-[22%] left-[25%] h-4 w-4 rounded-full bg-[#0f0a1c] opacity-80"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[34%] bg-[#120c22] opacity-70"
            />
            <span className="mono absolute left-1.5 top-1.5 rounded bg-black/40 px-1 py-0.5 text-[0.42rem] text-white/80">
              monitor
            </span>
            <div className="absolute inset-x-2 bottom-2 rounded bg-black/45 px-1.5 py-1 backdrop-blur-sm">
              <p className="mono text-[0.42rem] uppercase tracking-[0.1em] text-[#ffd6a1]">
                AD 04
              </p>
              <p className="text-[0.56rem] leading-snug text-white">
                She opens the letter. Her hands begin to shake.
              </p>
            </div>
          </div>
          <div className="mono mt-2 grid grid-cols-2 gap-1 text-[0.44rem] text-[var(--muted)]">
            <span className="rounded border border-[var(--line)] px-1 py-0.5">
              WPM 158 / 165
            </span>
            <span className="rounded border border-[var(--line)] px-1 py-0.5">
              fade 0.4s ✓
            </span>
            <span className="rounded border border-[var(--line)] px-1 py-0.5">
              gap 1.9s
            </span>
            <span className="rounded border border-[var(--line)] px-1 py-0.5">
              duck −18 dB
            </span>
          </div>
        </div>

        <div className="bg-[var(--surface)] p-2.5">
          <div className="flex items-center justify-between">
            <span className="mono text-[0.5rem] uppercase tracking-[0.12em] text-[var(--muted)]">
              audio timeline
            </span>
            <span className="mono flex items-center gap-1 text-[0.44rem] text-[var(--muted)]">
              <Volume2 size={9} /> −18 dB
            </span>
          </div>

          <div className="mt-2 space-y-2">
            {/* Dialogue */}
            <div>
              <div className="mb-0.5 flex justify-between">
                <span className="mono text-[0.44rem] uppercase tracking-[0.08em] text-[var(--muted)]">
                  dialogue
                </span>
                <span className="mono text-[0.4rem] text-[var(--muted)]">stereo</span>
              </div>
              <div className="flex h-8 items-center gap-[1px] overflow-hidden rounded border border-[var(--line)] bg-[var(--code-bg)] px-1">
                {dialogue.map((value, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-full bg-[var(--line-strong)]"
                    style={{ height: `${Math.round(value * 90)}%` }}
                  />
                ))}
              </div>
            </div>

            {/* AD */}
            <div>
              <div className="mb-0.5 flex justify-between">
                <span className="mono text-[0.44rem] uppercase tracking-[0.08em] text-[var(--accent-strong)]">
                  AD narration
                </span>
                <span className="mono text-[0.4rem] text-[var(--muted)]">take 03</span>
              </div>
              <div className="relative h-9 overflow-hidden rounded border border-[color-mix(in_srgb,var(--accent)_35%,transparent)] bg-[var(--accent-soft)]">
                <div className="absolute inset-y-1 left-[8%] right-[46%] rounded-sm border border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] px-1 py-0.5">
                  <span className="mono text-[0.4rem] leading-tight text-[var(--accent-strong)]">
                    She opens the letter.
                  </span>
                </div>
                <div className="absolute inset-y-1 left-[56%] right-[10%] rounded-sm border border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] px-1 py-0.5">
                  <span className="mono text-[0.4rem] leading-tight text-[var(--accent-strong)]">
                    Her hands shake.
                  </span>
                </div>
              </div>
            </div>

            {/* Music + ducking */}
            <div>
              <div className="mb-0.5 flex justify-between">
                <span className="mono text-[0.44rem] uppercase tracking-[0.08em] text-[var(--muted)]">
                  music & effects
                </span>
                <span className="mono text-[0.4rem] text-[var(--muted)]">ducking</span>
              </div>
              <div className="relative h-14 overflow-hidden rounded border border-[var(--line)] bg-[var(--code-bg)] px-1">
                <div className="absolute inset-x-1 bottom-0 top-4 flex items-end gap-[1px]">
                  {music.map((value, index) => {
                    const inDuck =
                      index / music.length > 0.08 && index / music.length < 0.9;
                    const height = ducking && inDuck ? value * 0.45 : value;
                    return (
                      <span
                        key={index}
                        className="block flex-1 rounded-sm bg-[var(--tone-blue)] transition-[height,opacity] duration-500"
                        style={{
                          height: `${Math.round(height * 100)}%`,
                          opacity: ducking && inDuck ? 0.4 : 0.7,
                        }}
                      />
                    );
                  })}
                </div>
                <svg
                  viewBox="0 0 100 20"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0 4 H10 L14 15 H88 L92 4 H100"
                    fill="none"
                    stroke="#e0853b"
                    strokeWidth="1"
                    strokeDasharray="3 2"
                    style={{ transition: "opacity 300ms ease", opacity: ducking ? 1 : 0 }}
                  />
                  <path
                    d="M0 4 H100"
                    fill="none"
                    stroke="#e0853b"
                    strokeWidth="1"
                    strokeDasharray="3 2"
                    style={{ transition: "opacity 300ms ease", opacity: ducking ? 0 : 1 }}
                  />
                </svg>
                <span className="mono absolute right-1 top-1 rounded bg-[var(--surface)] px-1 text-[0.36rem] text-[var(--high)]">
                  −18 dB
                </span>
              </div>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap gap-1">
            {["ASR gap-find", "NMT draft", "stem split"].map((chip) => (
              <span
                key={chip}
                className="mono rounded-full border border-[var(--line)] px-1.5 py-0.5 text-[0.4rem] text-[var(--muted)]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
