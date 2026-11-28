import { Bot, Check, Quote, Sparkles, User } from "lucide-react";
import { caseStudy, qualityFrameworks } from "@/content/chapter";
import { Reveal, SectionHeading, Term } from "@/components/ui-bits";

const skills = [
  "Write a context-rich prompt and say what the model may not change.",
  "Supervise a multi-agent pipeline and inspect its failed checks.",
  "Read licence and privacy terms before sending a script to a model.",
  "Apply FAR and SubMQM to defend a revision decision.",
];

export function QualitySection() {
  return (
    <section id="quality" className="section scroll-mt-24">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Quality & pedagogy"
            title={
              <>
                Automation changes the work.
                <br className="hidden sm:block" /> It does not remove the judgement.
              </>
            }
            lead={
              <>
                If a pipeline can draft, time and check, what is left for the
                translator? Chapter 4’s answer — and the 2026 update’s — is the part
                no metric captures: deciding what matters, and taking responsibility
                for it.
              </>
            }
          />
        </Reveal>

        {/* Case study ------------------------------------------------- */}
        <Reveal delay={0.08}>
          <article className="card mt-12 overflow-hidden">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] bg-[linear-gradient(135deg,var(--accent-soft),var(--surface)_70%)] px-5 py-6 sm:px-8">
              <div>
                <p className="eyebrow">{caseStudy.eyebrow}</p>
                <h3 className="mt-2 font-serif text-[clamp(1.4rem,2.6vw,1.95rem)] leading-tight">
                  {caseStudy.title}
                </h3>
                <p className="mt-2 max-w-2xl text-[0.9rem] leading-relaxed text-[var(--muted)]">
                  {caseStudy.lead}
                </p>
              </div>
              <span className="chip">
                <Sparkles size={11} />
                hybrid pipeline
              </span>
            </div>

            <div className="grid gap-px bg-[var(--line)] md:grid-cols-3">
              {caseStudy.stages.map((stage) => (
                <div
                  key={stage.step}
                  className={`p-5 sm:p-6 ${
                    stage.human
                      ? "bg-[var(--surface-2)]"
                      : "bg-[var(--surface)]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="mono text-[0.68rem] text-[var(--accent-strong)]">
                      {stage.step}
                    </span>
                    <span
                      className={`mono flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.55rem] uppercase tracking-[0.1em] ${
                        stage.human
                          ? "bg-[var(--accent)] text-white"
                          : "border border-[var(--line)] text-[var(--muted)]"
                      }`}
                    >
                      {stage.human ? <User size={9} /> : <Bot size={9} />}
                      {stage.human ? "human" : "automated"}
                    </span>
                  </div>
                  <h4 className="mt-3 font-serif text-[1.02rem] leading-snug text-[var(--heading)]">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-[var(--muted)]">
                    {stage.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex gap-3 border-t border-[var(--line)] px-5 py-5 sm:px-8">
              <Quote
                size={16}
                className="mt-1 shrink-0 text-[var(--accent-strong)]"
                aria-hidden="true"
              />
              <p className="max-w-3xl text-[0.92rem] leading-relaxed text-[var(--heading)]">
                {caseStudy.note}
              </p>
            </div>
          </article>
        </Reveal>

        {/* Evaluation frameworks -------------------------------------- */}
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {qualityFrameworks.map((framework, index) => (
            <Reveal key={framework.name} delay={index * 0.06}>
              <article className="card card--flat h-full p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-[1.12rem] text-[var(--heading)]">
                    {framework.name}
                  </h3>
                  <span className="mono text-[0.56rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                    evaluate
                  </span>
                </div>
                <p className="mono mt-1 text-[0.6rem] uppercase tracking-[0.1em] text-[var(--accent-strong)]">
                  {framework.full}
                </p>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-[var(--muted)]">
                  {framework.body}
                </p>
                <p className="mt-4 border-t border-[var(--line)] pt-3 text-[0.78rem] leading-relaxed text-[var(--ink)]">
                  {framework.use}
                </p>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.12}>
            <article className="flex h-full flex-col rounded-[var(--radius)] border border-[color-mix(in_srgb,var(--accent)_28%,transparent)] bg-[linear-gradient(160deg,var(--accent-soft),var(--surface))] p-5">
              <h3 className="font-serif text-[1.12rem] text-[var(--heading)]">
                What students now practise
              </h3>
              <ul className="mt-3 grid gap-2.5">
                {skills.map((skill) => (
                  <li key={skill} className="flex gap-2 text-[0.82rem] leading-relaxed text-[var(--muted)]">
                    <Check
                      size={13}
                      className="mt-1 shrink-0 text-[var(--accent-strong)]"
                      aria-hidden="true"
                    />
                    {skill}
                  </li>
                ))}
              </ul>
              <p className="mono mt-auto pt-4 text-[0.56rem] uppercase tracking-[0.12em] text-[var(--accent-strong)]">
                augmented translator training
              </p>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <p className="mt-6 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-4 py-3 text-[0.8rem] leading-relaxed text-[var(--muted)]">
            New terms in this section:{" "}
            <Term t="SubMQM">SubMQM</Term> tags errors by type and severity; the{" "}
            <Term t="FAR model">FAR model</Term> asks whether a subtitle works, says
            the right thing and can be read in time. Neither replaces watching the
            scene.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
