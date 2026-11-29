"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip as ChartTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Gauge, Ruler } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui-bits";

const presets = [
  "I told you the lab closes at six.",
  "Te dije que el laboratorio cierra a las seis.",
  "Then maybe I should stop coming.",
];

export function SubtitleLab() {
  const [text, setText] = useState(presets[0]);
  const [duration, setDuration] = useState(2.75);
  const [target, setTarget] = useState(17);
  const [cpl, setCpl] = useState(42);

  const metrics = useMemo(() => {
    const chars = text.length;
    const cps = duration > 0 ? chars / duration : 0;
    const ratio = target > 0 ? cps / target : 0;
    const maxChars = Math.floor(target * duration);
    const lines = Math.max(1, Math.ceil(chars / cpl));
    const longest = Math.ceil(chars / lines);

    let status: "ok" | "warn" | "high" | "bad";
    let label: string;
    if (ratio <= 1) {
      status = "ok";
      label = "Comfortable";
    } else if (ratio <= 1.2) {
      status = "warn";
      label = "Slightly fast";
    } else if (ratio <= 1.5) {
      status = "high";
      label = "Too fast";
    } else {
      status = "bad";
      label = "Critical breach";
    }

    const overflowLines = chars > cpl * 2;
    const lineBreach = longest > cpl;

    return {
      chars,
      cps,
      ratio,
      maxChars,
      lines,
      longest,
      status,
      label,
      overflowLines,
      lineBreach,
      fits: chars <= maxChars && !overflowLines && !lineBreach,
    };
  }, [text, duration, target, cpl]);

  const data = useMemo(() => {
    const points: { duration: number; cps: number }[] = [];
    for (let value = 0.5; value <= 8.0001; value += 0.25) {
      points.push({
        duration: Number(value.toFixed(2)),
        cps: Number((metrics.chars / value).toFixed(1)),
      });
    }
    return points;
  }, [metrics.chars]);

  const statusClass = {
    ok: "status-ok",
    warn: "status-warn",
    high: "status-high",
    bad: "status-bad",
  }[metrics.status];

  return (
    <section id="lab" className="section-fit scroll-mt-24">
      <div className="wrap flex min-h-0 flex-col justify-center">
        <Reveal>
          <div className="fit-head">
          <SectionHeading
            eyebrow="Try it · the hidden arithmetic"
            title={
              <>
                Three numbers decide whether
                <br className="hidden sm:block" /> a subtitle is readable
              </>
            }
            lead={
              <>
                Text length, time on screen and reading speed. Change one and the others move.
              </>
            }
          />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="card mt-4 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface-2)] px-4 py-2">
              <span className="mono flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
                <Gauge size={13} />
                subtitle lab · live calculation
              </span>
              <span className="mono text-[0.62rem] text-[var(--muted)]">
                CPL cap {cpl} · target {target} CPS
              </span>
            </div>

            <div className="grid min-h-0 lg:grid-cols-[40fr_60fr]">
              {/* Controls -------------------------------------------- */}
              <div className="min-w-0 border-b border-[var(--line)] p-3 lg:border-b-0 lg:border-r">
                <label
                  htmlFor="lab-text"
                  className="mono block text-[0.62rem] uppercase tracking-[0.16em] text-[var(--muted)]"
                >
                  Subtitle text
                </label>
                <textarea
                  id="lab-text"
                  value={text}
                  onChange={(event) => setText(event.target.value.slice(0, 120))}
                  rows={2}
                  className="mt-1.5 w-full resize-none rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2 font-serif text-[0.92rem] leading-snug text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  aria-describedby="lab-text-hint"
                />
                <div
                  id="lab-text-hint"
                  className="mt-1 flex justify-between text-[0.68rem] text-[var(--muted)]"
                >
                  <span>Type your own line to test it.</span>
                  <span className="mono">{metrics.chars}/120</span>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {presets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setText(preset)}
                      className="rounded-full border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1 text-[0.68rem] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-strong)]"
                    >
                      {preset.split(" ").slice(0, 3).join(" ")}…
                    </button>
                  ))}
                </div>

                <div className="mt-3 grid gap-2.5">
                  <Range
                    id="lab-duration"
                    label="Time on screen"
                    value={duration}
                    display={`${duration.toFixed(2)} s`}
                    min={0.8}
                    max={8}
                    step={0.05}
                    onChange={setDuration}
                  />
                  <Range
                    id="lab-target"
                    label="Target reading speed"
                    value={target}
                    display={`${target.toFixed(1)} CPS`}
                    min={10}
                    max={20}
                    step={0.5}
                    onChange={setTarget}
                  />
                  <Range
                    id="lab-cpl"
                    label="Line length cap (CPL)"
                    value={cpl}
                    display={`${cpl} chars`}
                    min={32}
                    max={42}
                    step={1}
                    onChange={setCpl}
                  />
                </div>

                <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-2.5">
                  <p className="flex items-center gap-2 text-[0.74rem] font-medium text-[var(--heading)]">
                    <Ruler size={13} className="text-[var(--accent-strong)]" />
                    What fits in {duration.toFixed(2)} s
                  </p>
                  <p className="mt-0.5 text-[0.74rem] leading-snug text-[var(--muted)]">
                    At {target} CPS, you can keep about{" "}
                    <strong className="text-[var(--accent-strong)]">
                      {metrics.maxChars} characters
                    </strong>{" "}
, roughly{" "}
                    {Math.max(1, Math.floor(metrics.maxChars / Math.max(1, cpl)))} line
                    {Math.max(1, Math.floor(metrics.maxChars / Math.max(1, cpl))) === 1
                      ? ""
                      : "s"}{" "}
                    at {cpl} CPL.
                  </p>
                </div>
              </div>

              {/* Preview + results ----------------------------------- */}
              <div className="min-w-0 p-3">
                <div className="relative overflow-hidden rounded-xl bg-[linear-gradient(115deg,#2a1b4f,#4b2f92_55%,#22143f)] p-3">
                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-8 h-32 w-32 rounded-full bg-[#ffd9a8] opacity-30 blur-2xl"
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="mono rounded bg-black/30 px-1.5 py-0.5 text-[0.55rem] uppercase tracking-[0.12em] text-white/80">
                      preview
                    </span>
                    <span className="mono text-[0.6rem] text-white/75">
                      {duration.toFixed(2)}s
                    </span>
                  </div>
                  <p
                    className="relative mt-4 min-h-[2.6rem] break-words text-center text-[0.9rem] font-medium leading-snug text-white"
                    style={{ textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}
                  >
                    {text || "…"}
                  </p>
                  <div className="relative mt-3 flex items-center justify-between gap-2 border-t border-white/15 pt-2">
                    <span className="mono text-[0.58rem] text-white/70">
                      ST 12 · {metrics.lines} line{metrics.lines === 1 ? "" : "s"} · longest{" "}
                      {metrics.longest} CPL
                    </span>
                    <span
                      className={`mono rounded px-1.5 py-0.5 text-[0.58rem] font-semibold ${
                        metrics.status === "ok"
                          ? "bg-[#2f8f6b] text-white"
                          : metrics.status === "warn"
                            ? "bg-[#b98a2a] text-white"
                            : metrics.status === "high"
                              ? "bg-[#c06a22] text-white"
                              : "bg-[#a5284a] text-white"
                      }`}
                    >
                      {metrics.cps.toFixed(1)} CPS
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span className={`badge-status ${statusClass}`}>
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {metrics.label}
                  </span>
                  <span className="mono text-[0.68rem] text-[var(--muted)]">
                    {metrics.cps.toFixed(1)} / {target} CPS ·{" "}
                    {Math.round(metrics.ratio * 100)}%
                  </span>
                </div>

                <div className="speedbar mt-2" role="img" aria-label="Reading speed scale">
                  <span className="s-ok" style={{ width: "45%" }} />
                  <span className="s-warn" style={{ width: "15%" }} />
                  <span className="s-high" style={{ width: "15%" }} />
                  <span className="s-bad" style={{ width: "25%" }} />
                </div>
                <div className="mono mt-1 flex justify-between text-[0.55rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                  <span>0</span>
                  <span>{target} target</span>
                  <span>{Math.round(target * 1.5)}</span>
                  <span>fast</span>
                </div>

                {metrics.overflowLines || metrics.lineBreach ? (
                  <p className="mt-2.5 rounded-lg border border-[color-mix(in_srgb,var(--bad)_25%,transparent)] bg-[var(--bad-soft)] px-3 py-1.5 text-[0.74rem] leading-snug text-[var(--bad)]">
                    {metrics.overflowLines
                      ? "Too much text: more than two full lines. Condense before timing."
                      : "A line exceeds the CPL cap. Break it at a syntactic boundary, not mid-phrase."}
                  </p>
                ) : (
                  <p className="mt-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-3 py-1.5 text-[0.74rem] leading-snug text-[var(--muted)]">
                    {metrics.fits
                      ? "This line fits the time and the line-length rule. Meaning is still your job."
                      : "Readable, but tighter than the text needs. Condense it."}
                  </p>
                )}

                <div className="mt-2.5">
                  <div className="flex items-baseline justify-between">
                    <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                      Reading speed by duration
                    </p>
                    <span className="mono text-[0.58rem] text-[var(--muted)]">
                      {metrics.chars} chars
                    </span>
                  </div>
                  <div className="mt-1 h-[clamp(84px,11.5vh,132px)] w-full" aria-hidden="true">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={data} margin={{ top: 8, right: 6, left: -22, bottom: 0 }}>
                        <defs>
                          <linearGradient id="cpsFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#7c5cfc" stopOpacity={0.35} />
                            <stop offset="100%" stopColor="#7c5cfc" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" vertical={false} />
                        <XAxis
                          dataKey="duration"
                          type="number"
                          domain={[0.5, 8]}
                          ticks={[0.5, 2, 4, 6, 8]}
                          tick={{ fill: "var(--muted)", fontSize: 10 }}
                          tickLine={false}
                          axisLine={false}
                          tickFormatter={(value: number) => `${value}s`}
                        />
                        <YAxis
                          tick={{ fill: "var(--muted)", fontSize: 10 }}
                          tickLine={false}
                          axisLine={false}
                          width={44}
                          domain={[0, Math.max(30, target * 2)]}
                        />
                        <ChartTooltip
                          contentStyle={{
                            background: "var(--surface)",
                            border: "1px solid var(--line)",
                            borderRadius: 12,
                            fontSize: 12,
                            color: "var(--ink)",
                          }}
                          formatter={(value: number) => [`${value} CPS`, "reading speed"]}
                          labelFormatter={(value) => `${value}s on screen`}
                        />
                        <ReferenceLine
                          y={target}
                          stroke="var(--ok)"
                          strokeDasharray="4 4"
                          label={{
                            value: "target",
                            fill: "var(--ok)",
                            fontSize: 10,
                            position: "insideTopRight",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="cps"
                          stroke="#7c5cfc"
                          strokeWidth={2}
                          fill="url(#cpsFill)"
                          dot={false}
                          activeDot={{ r: 4, fill: "#7c5cfc" }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="mt-0.5 text-center text-[0.66rem] leading-snug text-[var(--muted)]">
                    More time on screen means a lower reading speed. Drag the time
                    slider and watch the curve cross the target.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {[
              {
                title: "Why 37-42 CPL?",
                body: (
                  <>
                    Lines over 42 characters are hard to scan in one eye movement
                    and can leave the safe area. It is a convention.
                  </>
                ),
              },
              {
                title: "Why 15-17 CPS?",
                body: (
                  <>
                    Characters per second (CPS) estimates how fast viewers read
                    while watching. Children’s content needs a lower target.
                  </>
                ),
              },
              {
                title: "What about the words?",
                body: (
                  <>
                    Meeting the numbers does not make a good subtitle.
                    Condensation must keep the meaning the scene needs.
                  </>
                ),
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1">
                <h3 className="font-serif text-[0.8rem] text-[var(--heading)]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[0.68rem] leading-tight text-[var(--muted)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Range({
  id,
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[0.78rem] font-medium text-[var(--heading)]">
          {label}
        </label>
        <span className="mono rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-1.5 py-0.5 text-[0.7rem] text-[var(--accent-strong)]">
          {display}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--surface-3)] accent-[var(--accent)]"
      />
    </div>
  );
}
