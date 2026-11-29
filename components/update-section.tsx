import {
  ArrowRight,
  AudioLines,
  Bot,
  Cloud,
  Clock3,
  Eye,
  FileCheck2,
  GraduationCap,
  Quote,
  User,
  Waves,
} from "lucide-react";
import {
  caseStudy,
  dubbingSteps,
  pipelineAgents,
  shifts,
} from "@/content/chapter";
import { Reveal, SectionHeading } from "@/components/ui-bits";

const icons = {
  eye: Eye,
  clock: Clock3,
  audio: AudioLines,
  cloud: Cloud,
  graduation: GraduationCap,
} as const;

export function UpdateSection() {
  return (
    <section id="update" className="section-fit scroll-mt-24">
      <div className="wrap flex min-h-0 flex-col justify-center">
        <Reveal>
          <div className="fit-head">
            <SectionHeading
              eyebrow="2026 update · after Chapter 4"
              title="The chapter is a snapshot. The industry kept moving."
              lead="Five constraints described in 2023 and 2024 have partial answers by 2026."
            />
          </div>
        </Reveal>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1.02fr_0.98fr]">
          {/* Comparison ------------------------------------------------ */}
          <Reveal delay={0.04}>
            <div className="card overflow-hidden">
              <div className="grid grid-cols-[0.78fr_1fr_1fr] gap-px border-b border-[var(--line)] bg-[var(--surface-2)] px-3 py-2">
                <span className="mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                  Dimension
                </span>
                <span className="mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                  2025 baseline
                </span>
                <span className="mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--accent-strong)]">
                  2026 reality
                </span>
              </div>
              <ul className="divide-y divide-[var(--line)]">
                {shifts.map((shift) => {
                  const Icon = icons[shift.icon];
                  return (
                    <li
                      key={shift.id}
                      className="grid grid-cols-[0.78fr_1fr_1fr] items-start gap-2 px-3 py-[0.62rem]"
                    >
                      <span className="flex items-start gap-1.5 text-[0.76rem] font-medium leading-snug text-[var(--heading)]">
                        <Icon
                          size={12}
                          className="mt-0.5 shrink-0 text-[var(--accent-strong)]"
                          aria-hidden="true"
                        />
                        {shift.dimension}
                      </span>
                      <span className="text-[0.72rem] leading-snug text-[var(--muted)]">
                        {shift.baseline}
                      </span>
                      <span className="text-[0.72rem] leading-snug text-[var(--ink)]">
                        {shift.reality}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          {/* Case study ------------------------------------------------ */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col gap-3">
              <article className="card flex gap-3 p-4">
                <Quote
                  size={15}
                  className="mt-1 shrink-0 text-[var(--accent-strong)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="mono text-[0.55rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
                    {caseStudy.eyebrow}
                  </p>
                  <h3 className="mt-1 font-serif text-[1.02rem] text-[var(--heading)]">
                    {caseStudy.title}
                  </h3>
                  {caseStudy.lines.map((line) => (
                    <p
                      key={line}
                      className="mt-1 text-[0.78rem] leading-relaxed text-[var(--muted)]"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </article>

              {/* Dubbing diagram */}
              <div className="card flex-1 p-4">
                <div className="flex items-center justify-between">
                  <p className="mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                    AI dubbing workflow
                  </p>
                  <Waves size={12} className="text-[var(--accent-strong)]" aria-hidden="true" />
                </div>
                <ol className="mt-2 grid gap-1.5">
                  {dubbingSteps.map((step, index) => (
                    <li
                      key={step.title}
                      className="flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1.5"
                    >
                      <span className="mono text-[0.5rem] text-[var(--muted)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-[0.72rem] leading-tight text-[var(--heading)]">
                        {step.title}
                      </span>
                      <span
                        className={`mono flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[0.46rem] uppercase tracking-[0.08em] ${
                          step.human
                            ? "bg-[var(--accent)] text-white"
                            : "border border-[var(--line)] text-[var(--muted)]"
                        }`}
                      >
                        {step.human ? <User size={8} /> : <Bot size={8} />}
                        {step.human ? "human" : "auto"}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Multi-agent pipeline -------------------------------------- */}
        <Reveal delay={0.06}>
          <div className="card mt-4 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                Multi-agent subtitling pipeline
              </p>
              <span className="mono flex items-center gap-1 text-[0.52rem] uppercase tracking-[0.1em] text-[var(--ok)]">
                <FileCheck2 size={10} /> validated .srt / .vtt
              </span>
            </div>
            <ol className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:items-stretch">
              {pipelineAgents.map((agent, index) => (
                <li key={agent.id} className="flex flex-1 items-center gap-1.5">
                  <div className="flex-1 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-2">
                    <p className="font-serif text-[0.82rem] leading-tight text-[var(--heading)]">
                      {agent.name}
                    </p>
                    <p className="mono mt-0.5 text-[0.5rem] uppercase leading-snug tracking-[0.06em] text-[var(--accent-strong)]">
                      {agent.role}
                    </p>
                  </div>
                  {index < pipelineAgents.length - 1 ? (
                    <ArrowRight
                      size={12}
                      className="hidden shrink-0 text-[var(--line-strong)] sm:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
