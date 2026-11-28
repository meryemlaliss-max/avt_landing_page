import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  Bot,
  Check,
  FileCheck2,
  User,
} from "lucide-react";
import { dubbingSteps, pipelineAgents } from "@/content/chapter";
import { Reveal, SectionHeading, Term } from "@/components/ui-bits";

export function PipelineSection() {
  return (
    <section id="workflow" className="section scroll-mt-24">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="2026 · the new workflow"
            title={
              <>
                One prompt became a pipeline
                <br className="hidden sm:block" /> of specialists
              </>
            }
            lead={
              <>
                The fix for lost timecodes was not a better sentence. It was a
                better division of labour: agents that preserve structure, translate
                with context, check the rules, and rewrite what fails — then hand the
                file to a person.
              </>
            }
          />
        </Reveal>

        <div className="mt-11 grid gap-3 md:grid-cols-2 lg:flex lg:items-stretch">
          {pipelineAgents.map((agent, index) => (
            <div key={agent.id} className="flex flex-1 items-center gap-3">
              <Reveal delay={index * 0.06} className="w-full">
                <article className="card h-full p-5">
                  <div className="flex items-center justify-between">
                    <span className="mono text-[0.62rem] tracking-[0.14em] text-[var(--accent-strong)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                      {index === 0 ? (
                        <FileCheck2 size={13} aria-hidden="true" />
                      ) : index === 1 ? (
                        <Bot size={13} aria-hidden="true" />
                      ) : index === 2 ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <AudioLines size={13} aria-hidden="true" />
                      )}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-[1.05rem] leading-snug text-[var(--heading)]">
                    {agent.name}
                  </h3>
                  <p className="mono mt-1 text-[0.58rem] uppercase tracking-[0.1em] text-[var(--accent-strong)]">
                    {agent.role}
                  </p>
                  <p className="mt-2.5 text-[0.82rem] leading-relaxed text-[var(--muted)]">
                    {agent.detail}
                  </p>
                </article>
              </Reveal>
              {index < pipelineAgents.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="hidden shrink-0 text-[var(--line-strong)] lg:block"
                >
                  <ArrowRight size={16} />
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[color-mix(in_srgb,var(--accent)_30%,transparent)] bg-[var(--accent-soft)] px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent)] text-white">
                <ArrowDown size={14} aria-hidden="true" />
              </span>
              <div>
                <p className="font-serif text-[1rem] text-[var(--heading)]">
                  Validated .srt / .vtt ready for human post-editing
                </p>
                <p className="text-[0.78rem] text-[var(--muted)]">
                  Structure preserved · CPL and CPS checked · series glossary
                  retained
                </p>
              </div>
            </div>
            <span className="badge-status status-ok">
              <User size={11} />
              human in the loop
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-14 grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="eyebrow">Also in 2026 · dubbing</p>
              <h3 className="h3 mt-3">The synthetic voice moved inside the timeline</h3>
              <p className="mt-4 text-[0.9rem] leading-relaxed text-[var(--muted)]">
                Early automatic dubbing produced a finished audio file you could
                not edit. Cloud studios now keep the script editable and the
                performance adjustable — the gap Chapter 4 identified has largely
                closed.
              </p>
              <p className="mt-4 text-[0.82rem] leading-relaxed text-[var(--muted)]">
                YouTube’s multi-language audio tracks, expanded in early 2026,
                brought automated multilingual audio to a mass platform. Broadcast
                and theatrical work still chooses studio-grade environments for
                editorial and artistic control.
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {dubbingSteps.map((step, index) => (
                <article
                  key={step.title}
                  className={`relative rounded-2xl border p-4 ${
                    step.kind === "human"
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--line)] bg-[var(--surface)]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="mono text-[0.6rem] text-[var(--muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`mono flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[0.52rem] uppercase tracking-[0.1em] ${
                        step.kind === "human"
                          ? "bg-[var(--surface)] text-[var(--accent-strong)]"
                          : "border border-[var(--line)] text-[var(--muted)]"
                      }`}
                    >
                      {step.kind === "human" ? <User size={9} /> : <Bot size={9} />}
                      {step.kind === "human" ? "human" : "auto"}
                    </span>
                  </div>
                  <h4 className="mt-2 font-serif text-[0.98rem] leading-snug text-[var(--heading)]">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-[0.8rem] leading-relaxed text-[var(--muted)]">
                    {step.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-8 flex flex-wrap items-center gap-2 text-[0.78rem] leading-relaxed text-[var(--muted)]">
            <span className="chip chip--accent">Watch the vocabulary</span>
            A “dubbing studio” is not a room anymore. It is a browser timeline
            where script, voice model and <Term t="Isochrony">isochrony</Term> meet.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
