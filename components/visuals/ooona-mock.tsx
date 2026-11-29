"use client";

import { useState } from "react";
import { AlertCircle, Check, Maximize2, Settings2 } from "lucide-react";
import { waveformBars } from "@/components/ui-bits";

type Event = {
  id: string;
  start: string;
  end: string;
  source: string[];
  target: string[];
  cps: string;
  cpl: number;
  status: "ok" | "warn";
  left: string;
  width: string;
};

const events: Event[] = [
  {
    id: "12",
    start: "00:00:42,120",
    end: "00:00:44,880",
    source: ["I told you the lab closes at six.", "You never listen."],
    target: ["Te dije que el laboratorio", "cierra a las seis."],
    cps: "16.4",
    cpl: 24,
    status: "ok",
    left: "12%",
    width: "20%",
  },
  {
    id: "13",
    start: "00:00:45,200",
    end: "00:00:47,640",
    source: ["Then maybe I should stop coming."],
    target: ["Entonces quizá debería dejar de venir."],
    cps: "17.2",
    cpl: 38,
    status: "warn",
    left: "34%",
    width: "24%",
  },
  {
    id: "14",
    start: "00:00:48,000",
    end: "00:00:49,400",
    source: ["Don’t. Please."],
    target: ["No. Por favor."],
    cps: "10.7",
    cpl: 13,
    status: "ok",
    left: "60%",
    width: "16%",
  },
];

const bars = waveformBars(64, 31);

export function OoonaMock() {
  const [activeId, setActiveId] = useState("12");
  const active = events.find((event) => event.id === activeId) ?? events[0];

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-2)]">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface)] px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded bg-[var(--accent)] text-[0.5rem] font-bold text-white">
            O
          </span>
          <span className="mono text-[0.62rem] text-[var(--muted)]">
            OOONA Edu · ep04_es.srt
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[var(--muted)]">
          <Settings2 size={11} />
          <Maximize2 size={11} />
        </div>
      </div>

      <div className="grid gap-px bg-[var(--line)] sm:grid-cols-[1.55fr_1fr]">
        <div className="bg-[var(--surface)]">
          {/* Video */}
          <div className="relative m-2 aspect-[16/8] overflow-hidden rounded-lg bg-[linear-gradient(120deg,#3b2670,#6b49c8_55%,#241640)]">
            <div
              aria-hidden="true"
              className="absolute -right-6 top-2 h-20 w-20 rounded-full bg-[#ffd9a8] opacity-50 blur-sm"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-1/2 w-full rounded-t-[100%] bg-[#1c1136] opacity-70"
            />
            <div className="safe-frame" style={{ inset: "9%" }} />
            <span className="mono absolute right-2 top-2 rounded bg-black/35 px-1.5 py-0.5 text-[0.5rem] text-white/85">
              {active.start}
            </span>
            <div className="absolute inset-x-0 bottom-3 px-4">
              <p className="text-center text-[0.8rem] font-medium leading-snug text-white">
                {active.target.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
            <span className="mono absolute bottom-2 left-2 rounded bg-black/40 px-1.5 py-0.5 text-[0.45rem] uppercase tracking-[0.14em] text-white/70">
              subtitle overlay
            </span>
          </div>

          {/* Timeline */}
          <div className="px-2 pb-2">
            <div className="flex items-center justify-between px-1 pb-1">
              <span className="mono text-[0.5rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                timeline
              </span>
              <span className="mono text-[0.48rem] text-[var(--muted)]">
                00:00:40 to 00:00:52
              </span>
            </div>
            <div className="relative h-[86px] rounded-md border border-[var(--line)] bg-[var(--code-bg)] px-1">
              <div className="absolute inset-x-1 bottom-6 top-1 flex items-center gap-[1.5px] opacity-70">
                {bars.map((value, index) => (
                  <span
                    key={index}
                    className="block flex-1 rounded-full bg-[var(--line-strong)]"
                    style={{ height: `${Math.round(value * 100)}%` }}
                  />
                ))}
              </div>
              <span className="absolute bottom-6 left-[52%] top-1 w-px bg-[#e08a3c]" />
              <span className="absolute bottom-6 left-[79%] top-1 w-px bg-[#e08a3c]" />
              {events.map((event) => (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => setActiveId(event.id)}
                  aria-pressed={event.id === activeId}
                  aria-label={`Subtitle event ${event.id}, ${event.start}`}
                  className={`absolute bottom-1 flex h-5 items-center justify-center rounded-sm border px-1 transition-colors ${
                    event.id === activeId
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                      : event.status === "warn"
                        ? "border-[#c2752f] bg-[#f6e1c9] text-[#8a4d13]"
                        : "border-[#7a5bd6] bg-[#e4dbff] text-[#4a2fa0]"
                  }`}
                  style={{ left: event.left, width: event.width }}
                >
                  <span className="mono text-[0.48rem] leading-none">ST {event.id}</span>
                </button>
              ))}
              <span className="absolute bottom-0 left-0 right-0 flex justify-between px-1 pb-0.5">
                {["42s", "45s", "48s"].map((time) => (
                  <span key={time} className="mono text-[0.42rem] text-[var(--muted)]">
                    {time}
                  </span>
                ))}
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 px-1">
              <span className="mono text-[0.45rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                speed
              </span>
              <div className="speedbar h-1 flex-1">
                <span className="s-ok" style={{ width: "45%" }} />
                <span className="s-warn" style={{ width: "15%" }} />
                <span className="s-high" style={{ width: "15%" }} />
                <span className="s-bad" style={{ width: "25%" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Editor */}
        <div className="bg-[var(--surface)] p-2.5">
          <div className="flex items-center justify-between">
            <span className="mono text-[0.5rem] uppercase tracking-[0.12em] text-[var(--muted)]">
              text editor
            </span>
            <span className="mono flex items-center gap-0.5 text-[0.5rem] text-[var(--bad)]">
              <AlertCircle size={9} /> 1 alert
            </span>
          </div>

          <div className="mt-1.5 flex gap-2">
            <div className="w-12 shrink-0">
              <div className="grid gap-1">
                {events.map((event) => (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => setActiveId(event.id)}
                    className={`mono w-full rounded px-1 py-1.5 text-[0.48rem] transition-colors ${
                      event.id === activeId
                        ? "bg-[var(--accent-soft)] text-[var(--accent-strong)]"
                        : "text-[var(--muted)] hover:bg-[var(--surface-2)]"
                    }`}
                    aria-pressed={event.id === activeId}
                  >
                    {event.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="rounded-md border border-[var(--line)] bg-[var(--code-bg)] p-2">
                <p className="mono text-[0.43rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                  {active.start} → {active.end}
                </p>
                <p className="mono mt-1 text-[0.56rem] leading-snug text-[var(--muted)]">
                  {active.source.join(" ")}
                </p>
                <div className="my-1.5 border-t border-dashed border-[var(--line)]" />
                <p className="text-[0.62rem] leading-snug text-[var(--ink)]">
                  {active.target.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>

              <div className="mt-2 grid gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="mono text-[0.45rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                    CPL
                  </span>
                  <span
                    className={`mono text-[0.5rem] ${
                      active.status === "warn" ? "text-[var(--high)]" : "text-[var(--ok)]"
                    }`}
                  >
                    {active.cpl}/42
                  </span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-[var(--surface-3)]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, (active.cpl / 42) * 100)}%`,
                      background:
                        active.status === "warn" ? "var(--high)" : "var(--ok)",
                    }}
                  />
                </div>

                <div className="mt-0.5 flex items-center justify-between rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-1.5 py-1">
                  <span className="mono text-[0.45rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                    CPS
                  </span>
                  <span className="mono text-[0.52rem] text-[var(--heading)]">
                    {active.cps}
                  </span>
                  {active.status === "ok" ? (
                    <Check size={10} className="text-[var(--ok)]" />
                  ) : (
                    <AlertCircle size={10} className="text-[var(--high)]" />
                  )}
                </div>

                <div className="mt-0.5 rounded-md border border-[var(--line)] p-1.5">
                  <p className="mono text-[0.43rem] uppercase tracking-[0.08em] text-[var(--muted)]">
                    hotkeys
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {["INS", "DEL", "PLAY", "SPLIT"].map((key) => (
                      <span
                        key={key}
                        className="mono rounded border border-[var(--line)] bg-[var(--surface-2)] px-1 py-0.5 text-[0.4rem] text-[var(--muted)]"
                      >
                        {key}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
