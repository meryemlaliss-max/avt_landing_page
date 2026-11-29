"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { Check, Sparkles, X } from "lucide-react";
import { experiment, llmLimits } from "@/content/chapter";
import { Reveal, SectionHeading } from "@/components/ui-bits";

export function LlmSection() {
  return (
    <section id="genai" className="section-fit scroll-mt-24">
      <div className="wrap flex min-h-0 flex-col justify-center">
        <Reveal>
          <div className="fit-head">
            <SectionHeading
              eyebrow="Section 4.3 · generative AI"
              title={
                <>
                  It can translate the words.
                  <br className="hidden sm:block" /> The file is another matter.
                </>
              }
              lead="A language model predicts text. A subtitle file also carries timecodes and line breaks."
            />
          </div>
        </Reveal>

        <div className="mt-4 grid min-h-0 gap-4 lg:grid-cols-[40fr_60fr]">
          {/* Left: the instruction, the file, the limits ------------- */}
          <div className="flex min-h-0 min-w-0 flex-col gap-2">
            <div className="card min-w-0 p-3">
              <p className="mono text-[0.58rem] uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                01 · the instruction
              </p>
              <p className="mt-1 rounded-lg border border-dashed border-[var(--line-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 font-serif text-[0.78rem] italic leading-snug text-[var(--heading)]">
                “{experiment.prompt}”
              </p>

              <p className="mono mt-2.5 text-[0.58rem] uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                02 · the English template
              </p>
              <div className="codeblock codeblock--dense mt-1">
                {experiment.sourceFile.split("\n").map((line, index) => {
                  const isTime = line.includes("-->");
                  return (
                    <div key={index} className={isTime ? "time" : undefined}>
                      {line || "\u00A0"}
                    </div>
                  );
                })}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="mono text-[0.58rem] text-[var(--muted)]">
                  {experiment.sourceLanguage}
                </span>
                <span className="text-[0.68rem] leading-snug text-[var(--warn)]">
                  Same prompt every time. Only the file treatment changed.
                </span>
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <p className="eyebrow">Why the draft fails</p>
                <span className="mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                  four limits
                </span>
              </div>
              <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
                {llmLimits.map((limit, index) => (
                  <Reveal key={limit.n} delay={index * 0.04}>
                    <article className="card card--flat h-full px-2.5 py-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="mono text-[0.55rem] tracking-[0.12em] text-[var(--accent-strong)]">
                          {limit.n}
                        </span>
                        <h4 className="font-serif text-[0.82rem] leading-snug text-[var(--heading)]">
                          {limit.title}
                        </h4>
                      </div>
                      <p className="mt-0.5 text-[0.68rem] leading-tight text-[var(--muted)]">
                        {limit.body}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

          </div>

          {/* Right: what came back ---------------------------------- */}
          <div className="card flex min-h-0 min-w-0 flex-col overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface-2)] px-3.5 py-2">
              <span className="mono text-[0.62rem] text-[var(--muted)]">
                experiment_01 · en → es
              </span>
              <span className="mono text-[0.55rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
                Table 4.3, summarised
              </span>
            </div>

            <div className="min-w-0 p-3.5">
              <p className="mono text-[0.58rem] uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                03 · what came back
              </p>

              <Tabs.Root defaultValue="gpt" className="mt-1.5">
                <Tabs.List
                  aria-label="Model outputs"
                  className="flex flex-wrap gap-1 rounded-full border border-[var(--line)] bg-[var(--surface-2)] p-1"
                >
                  {experiment.tools.map((tool) => (
                    <Tabs.Trigger
                      key={tool.id}
                      value={tool.id}
                      className="flex-1 whitespace-nowrap rounded-full px-3 py-1 text-[0.72rem] font-medium text-[var(--muted)] transition-colors hover:text-[var(--heading)] data-[state=active]:bg-[var(--surface)] data-[state=active]:text-[var(--heading)] data-[state=active]:shadow-[var(--shadow-soft)]"
                    >
                      {tool.name}
                    </Tabs.Trigger>
                  ))}
                </Tabs.List>

                {experiment.tools.map((tool) => (
                  <Tabs.Content
                    key={tool.id}
                    value={tool.id}
                    className="mt-2.5 focus-visible:outline-none"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`badge-status ${
                          tool.verdict === "Preserved" ? "status-ok" : "status-bad"
                        }`}
                      >
                        {tool.verdict === "Preserved" ? (
                          <Check size={12} />
                        ) : (
                          <X size={12} />
                        )}
                        {tool.verdict === "Preserved"
                          ? "Timecodes kept"
                          : "Timecodes lost"}
                      </span>
                      <span className="mono text-[0.6rem] text-[var(--muted)]">
                        {tool.date}
                      </span>
                    </div>

                    <p className="mt-1.5 text-[0.8rem] leading-snug text-[var(--ink)]">
                      {tool.summary}
                    </p>

                    <ul className="mt-1.5 grid gap-1">
                      {tool.notes.map((note) => (
                        <li
                          key={note}
                          className="flex gap-2 text-[0.72rem] leading-snug text-[var(--muted)]"
                        >
                          <span
                            className="mt-[0.4rem] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                            aria-hidden="true"
                          />
                          {note}
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-2.5">
                      <span className="mono absolute right-2 top-1 z-10 rounded bg-[var(--surface)] px-1.5 py-0.5 text-[0.52rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                        output
                      </span>
                      <pre className="codeblock codeblock--dense whitespace-pre-wrap break-words">
                        {tool.output}
                      </pre>
                    </div>
                  </Tabs.Content>
                ))}
              </Tabs.Root>
            </div>

            <p className="mt-auto flex items-start gap-2 border-t border-[var(--line)] bg-[linear-gradient(120deg,var(--accent-soft),var(--surface)_85%)] px-3.5 py-2 text-[0.78rem] leading-snug text-[var(--heading)]">
              <Sparkles
                size={13}
                className="mt-0.5 shrink-0 text-[var(--accent-strong)]"
                aria-hidden="true"
              />
              {experiment.callout}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
