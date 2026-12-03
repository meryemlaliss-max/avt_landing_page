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
} from "lucide-react";
import { caseStudy, dubbingSteps, pipelineAgents, shifts } from "@/content/chapter";
import { InkReveal, SectionHead } from "@/components/ink/bits";

const icons = {
  eye: Eye,
  clock: Clock3,
  audio: AudioLines,
  cloud: Cloud,
  graduation: GraduationCap,
} as const;

export function UpdateSection() {
  return (
    <section id="update" className="ink-sec ink-pad">
      <InkReveal>
        <SectionHead
          tag="2026 update · after Chapter 4"
          title={
            <>
              <span>The chapter is a snapshot.</span>
              <span>
                The industry <span className="ink-serif">kept moving.</span>
              </span>
            </>
          }
          sub="Five constraints described in 2023 and 2024 have partial answers by 2026."
        />
      </InkReveal>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)]">
        <InkReveal>
          <div className="ink-card h-full !p-0">
            <div className="grid grid-cols-[0.72fr_1fr_1fr] gap-2 border-b border-[var(--nf-line)] bg-[var(--nf-card)] px-3.5 py-2.5">
              <span className="ink-label">Dimension</span>
              <span className="ink-label">2025 baseline</span>
              <span className="ink-label !text-[var(--nf-accent)]">2026 reality</span>
            </div>
            <ul className="divide-y divide-[var(--nf-line)]">
              {shifts.map((shift) => {
                const Icon = icons[shift.icon];
                return (
                  <li
                    key={shift.id}
                    className="grid grid-cols-[0.72fr_1fr_1fr] items-start gap-2 px-3.5 py-3 transition-colors hover:bg-[var(--nf-card)]"
                  >
                    <span className="flex items-start gap-1.5 text-[11.5px] font-semibold leading-snug text-[var(--nf-ink)]">
                      <Icon size={11} className="mt-0.5 shrink-0 text-[var(--nf-accent)]" aria-hidden="true" />
                      {shift.dimension}
                    </span>
                    <span className="text-[11px] leading-snug text-[var(--nf-muted)]">
                      {shift.baseline}
                    </span>
                    <span className="text-[11px] leading-snug text-[var(--nf-soft)]">
                      {shift.reality}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </InkReveal>

        <InkReveal delay={0.08}>
          <div className="flex h-full flex-col gap-3">
            <article className="ink-card">
              <div className="flex items-start gap-3">
                <Quote size={14} className="mt-1 shrink-0 text-[var(--nf-accent)]" aria-hidden="true" />
                <div>
                  <p className="ink-label">{caseStudy.eyebrow}</p>
                  <h3 className="ink-h3 mt-1">{caseStudy.title}</h3>
                  {caseStudy.lines.map((line) => (
                    <p key={line} className="mt-1.5 text-[11.5px] leading-snug text-[var(--nf-muted)]">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </article>

            <div className="ink-card flex-1">
              <div className="ink-card-head">
                <p className="ink-label">AI dubbing workflow</p>
                <AudioLines size={12} className="text-[var(--nf-accent)]" aria-hidden="true" />
              </div>
              <ol className="grid gap-1.5">
                {dubbingSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex items-center gap-2 border border-[var(--nf-line)] bg-[var(--nf-paper)] px-2.5 py-1.5"
                  >
                    <span className="ink-mono text-[9px] text-[var(--nf-faint)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[11.5px] leading-tight text-[var(--nf-ink)]">
                      {step.title}
                    </span>
                    <span
                      className={`ink-mono flex items-center gap-1 px-1.5 py-0.5 text-[8px] uppercase tracking-[0.08em] ${
                        step.human
                          ? "bg-[var(--nf-inv)] text-[var(--nf-inv-ink)]"
                          : "border border-[var(--nf-line)] text-[var(--nf-muted)]"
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
        </InkReveal>
      </div>

      <InkReveal delay={0.06}>
        <div className="ink-card mt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="ink-label">Multi-agent subtitling pipeline</p>
            <span className="ink-mono flex items-center gap-1 text-[9px] uppercase tracking-[0.1em] text-[var(--nf-good)]">
              <FileCheck2 size={10} aria-hidden="true" /> validated .srt / .vtt
            </span>
          </div>
          <ol className="mt-2.5 flex flex-col gap-1.5 sm:flex-row sm:items-stretch">
            {pipelineAgents.map((agent, index) => (
              <li key={agent.id} className="flex flex-1 items-center gap-1.5">
                <div className="flex-1 border border-[var(--nf-line)] bg-[var(--nf-paper)] px-2.5 py-2 transition-colors hover:bg-[var(--nf-card)]">
                  <p className="text-[12.5px] font-semibold leading-tight text-[var(--nf-ink)]">
                    {agent.name}
                  </p>
                  <p className="ink-mono mt-0.5 text-[8.5px] uppercase leading-snug tracking-[0.06em] text-[var(--nf-accent)]">
                    {agent.role}
                  </p>
                </div>
                {index < pipelineAgents.length - 1 ? (
                  <ArrowRight
                    size={11}
                    className="hidden shrink-0 text-[var(--nf-faint)] sm:block"
                    aria-hidden="true"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </InkReveal>
    </section>
  );
}
