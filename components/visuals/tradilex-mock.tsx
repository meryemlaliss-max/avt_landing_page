import { Check, Play } from "lucide-react";

const steps = [
  { n: "01", title: "Warm-up", meta: "5 min" },
  { n: "02", title: "View the clip", meta: "8 min" },
  { n: "03", title: "AVT task", meta: "25 min" },
  { n: "04", title: "Reflect", meta: "10 min" },
];

const rubric = [
  { label: "Linguistic accuracy & register" },
  { label: "Length, duration & synchrony" },
  { label: "Condensation & segmentation" },
  { label: "Sound & music description" },
  { label: "Paralinguistics & character ID" },
];

export function TradilexMock() {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-2)]">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface)] px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded bg-[#1b3a34] text-[0.48rem] font-bold text-[#7ee0b0]">
            T
          </span>
          <span className="mono text-[0.62rem] text-[var(--muted)]">
            TRADILEX · class EN–ES 04
          </span>
        </div>
        <span className="mono rounded bg-[var(--ok-soft)] px-1.5 py-0.5 text-[0.46rem] uppercase tracking-[0.1em] text-[var(--ok)]">
          join code 4K2P
        </span>
      </div>

      <div className="grid gap-px bg-[var(--line)] sm:grid-cols-[0.9fr_1.1fr]">
        <div className="bg-[var(--surface)] p-2.5">
          <p className="mono text-[0.5rem] uppercase tracking-[0.12em] text-[var(--muted)]">
            lesson sequence
          </p>
          <ol className="mt-2 grid gap-1">
            {steps.map((step, index) => {
              const active = index === 2;
              const done = index < 2;
              return (
                <li
                  key={step.n}
                  className={`flex items-center gap-2 rounded-md border px-2 py-1.5 ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--line)]"
                  }`}
                >
                  <span
                    className={`mono grid h-4 w-4 shrink-0 place-items-center rounded-full text-[0.4rem] ${
                      done
                        ? "bg-[var(--ok)] text-white"
                        : active
                          ? "bg-[var(--accent)] text-white"
                          : "border border-[var(--line-strong)] text-[var(--muted)]"
                    }`}
                  >
                    {done ? <Check size={8} /> : step.n}
                  </span>
                  <span className="flex-1 text-[0.62rem] text-[var(--ink)]">
                    {step.title}
                  </span>
                  <span className="mono text-[0.42rem] text-[var(--muted)]">
                    {step.meta}
                  </span>
                  {active ? (
                    <Play size={8} className="text-[var(--accent-strong)]" />
                  ) : null}
                </li>
              );
            })}
          </ol>

          <div className="mt-2 rounded-md border border-[var(--line)] bg-[var(--code-bg)] p-2">
            <div className="flex items-center justify-between">
              <span className="mono text-[0.44rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                simplified editor
              </span>
              <span className="mono text-[0.4rem] text-[var(--ok)]">saved</span>
            </div>
            <div className="mono mt-1 flex gap-2 text-[0.44rem] text-[var(--accent-strong)]">
              <span>IN 00:12</span>
              <span>OUT 00:15</span>
            </div>
            <p className="mt-1 text-[0.58rem] leading-snug text-[var(--ink)]">
              The letter was never sent.
            </p>
            <div className="mt-1 flex items-center gap-2">
              <span className="mono rounded-full border border-[var(--line)] px-1 py-0 text-[0.4rem] text-[var(--muted)]">
                CPL 31/42
              </span>
              <span className="mono rounded-full border border-[var(--line)] px-1 py-0 text-[0.4rem] text-[var(--muted)]">
                14 CPS
              </span>
            </div>
          </div>
        </div>

        <div className="bg-[var(--surface)] p-2.5">
          <div className="flex items-center justify-between">
            <p className="mono text-[0.5rem] uppercase tracking-[0.12em] text-[var(--muted)]">
              rubric · 5 × 20%
            </p>
            <span className="mono text-[0.46rem] text-[var(--accent-strong)]">4.2 / 5</span>
          </div>
          <div className="mt-2 grid gap-2">
            {rubric.map((item, index) => (
              <div key={item.label}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[0.52rem] leading-tight text-[var(--muted)]">
                    {item.label}
                  </span>
                  <span className="mono shrink-0 text-[0.4rem] text-[var(--muted)]">
                    20%
                  </span>
                </div>
                <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-[var(--surface-3)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{ width: `${weightFor(index)}%`, opacity: 0.55 + index * 0.08 }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-md border border-dashed border-[var(--line-strong)] p-2">
            <p className="mono text-[0.42rem] uppercase tracking-[0.1em] text-[var(--accent-strong)]">
              instructor note
            </p>
            <p className="mt-1 text-[0.56rem] leading-relaxed text-[var(--muted)]">
              Strong condensation. Check that the SDH line identifies the speaker
              when the shot changes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function weightFor(index: number) {
  return [86, 74, 92, 68, 80][index] ?? 70;
}
