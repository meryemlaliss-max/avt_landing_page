"use client";

import * as Tabs from "@radix-ui/react-tabs";
import * as Accordion from "@radix-ui/react-accordion";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  Minus,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import { experiment, llmLimits, patterns } from "@/content/chapter";
import { Reveal, SectionHeading, Term } from "@/components/ui-bits";

export function LlmSection() {
  return (
    <section id="genai" className="section scroll-mt-24">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Section 4.3 · generative AI"
            title={
              <>
                It can translate the words.
                <br className="hidden sm:block" /> The file is another matter.
              </>
            }
            lead={
              <>
                A <Term t="LLM">large language model</Term> generates text by
                predicting what comes next. That is remarkably useful for
                language — and not at all the same thing as respecting a
                subtitle template. The chapter tests the gap with one small file.
              </>
            }
          />
        </Reveal>

        {/* Experiment ------------------------------------------------- */}
        <Reveal delay={0.08}>
          <div className="card mt-12 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--surface-2)] px-5 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#f2a4b7]" />
                  <span className="h-2 w-2 rounded-full bg-[#f0cf8a]" />
                  <span className="h-2 w-2 rounded-full bg-[#a7dcc2]" />
                </span>
                <span className="mono text-[0.7rem] text-[var(--muted)]">
                  experiment_01 · en → es
                </span>
              </div>
              <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
                Table 4.3, summarised
              </span>
            </div>

            <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
              <div className="min-w-0 border-b border-[var(--line)] p-5 sm:p-7 lg:border-b-0 lg:border-r">
                <p className="mono text-[0.62rem] uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                  01 · the instruction
                </p>
                <p className="mt-3 rounded-xl border border-dashed border-[var(--line-strong)] bg-[var(--surface-2)] px-4 py-3 font-serif text-[0.98rem] italic leading-relaxed text-[var(--heading)]">
                  “{experiment.prompt}”
                </p>

                <p className="mono mt-7 text-[0.62rem] uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                  02 · the English template
                </p>
                <div className="codeblock mt-3">
                  {experiment.sourceFile.split("\n").map((line, index) => {
                    const isTime = line.includes("-->");
                    return (
                      <div key={index} className={isTime ? "time" : undefined}>
                        {line || "\u00A0"}
                      </div>
                    );
                  })}
                </div>
                <p className="mono mt-2 text-[0.64rem] text-[var(--muted)]">
                  {experiment.sourceLanguage}
                </p>

                <div className="mt-6 flex gap-3 rounded-xl border border-[color-mix(in_srgb,var(--warn)_25%,transparent)] bg-[var(--warn-soft)] p-3.5">
                  <AlertTriangle
                    size={17}
                    className="mt-0.5 shrink-0 text-[var(--warn)]"
                    aria-hidden="true"
                  />
                  <p className="text-[0.82rem] leading-relaxed text-[var(--warn)]">
                    The prompt is identical in all three cases. The difference is
                    how each system treats the file as a file.
                  </p>
                </div>
              </div>

              <div className="min-w-0 p-5 sm:p-7">
                <p className="mono text-[0.62rem] uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                  03 · what came back
                </p>

                <Tabs.Root defaultValue="gpt" className="mt-3">
                  <Tabs.List
                    aria-label="Model outputs"
                    className="flex flex-wrap gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface-2)] p-1"
                  >
                    {experiment.tools.map((tool) => (
                      <Tabs.Trigger
                        key={tool.id}
                        value={tool.id}
                        className="group flex-1 whitespace-nowrap rounded-full px-3 py-2 text-[0.8rem] font-medium text-[var(--muted)] transition-colors hover:text-[var(--heading)] data-[state=active]:bg-[var(--surface)] data-[state=active]:text-[var(--heading)] data-[state=active]:shadow-[var(--shadow-soft)]"
                      >
                        {tool.name}
                      </Tabs.Trigger>
                    ))}
                  </Tabs.List>

                  {experiment.tools.map((tool) => (
                    <Tabs.Content
                      key={tool.id}
                      value={tool.id}
                      className="mt-5 focus-visible:outline-none"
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
                            ? "Structure preserved"
                            : "Structure collapsed"}
                        </span>
                        <span className="mono text-[0.65rem] text-[var(--muted)]">
                          {tool.date}
                        </span>
                      </div>

                      <p className="mt-3 text-[0.92rem] leading-relaxed text-[var(--ink)]">
                        {tool.summary}
                      </p>

                      <ul className="mt-4 grid gap-2">
                        {tool.notes.map((note) => (
                          <li
                            key={note}
                            className="flex gap-2.5 text-[0.83rem] leading-relaxed text-[var(--muted)]"
                          >
                            <span
                              className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                              aria-hidden="true"
                            />
                            {note}
                          </li>
                        ))}
                      </ul>

                      <div className="relative mt-5">
                        <span className="mono absolute right-3 top-2.5 z-10 rounded bg-[var(--surface)] px-1.5 py-0.5 text-[0.58rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                          output
                        </span>
                        <pre className="codeblock whitespace-pre-wrap break-words">
                          {tool.output}
                        </pre>
                      </div>
                    </Tabs.Content>
                  ))}
                </Tabs.Root>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Four limits ------------------------------------------------ */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Why the draft fails</p>
              <h3 className="h3 mt-3">
                Four limitations a translator cannot prompt away
              </h3>
              <p className="mt-4 text-[0.92rem] leading-relaxed text-[var(--muted)]">
                The chapter separates technical limits (timing, format) from
                semiotic ones (meaning that depends on the image). Both end in the
                same place: a human <Term t="Post-editing (PE)">post-editor</Term>.
              </p>
              <p className="mono mt-6 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-4 py-3 text-[0.76rem] leading-relaxed text-[var(--muted)]">
                A translation you cannot import is not yet a subtitle.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {llmLimits.map((limit, index) => (
              <Reveal key={limit.n} delay={index * 0.05}>
                <article className="card card--flat h-full p-5">
                  <span className="mono text-[0.62rem] tracking-[0.12em] text-[var(--accent-strong)]">
                    {limit.n}
                  </span>
                  <h4 className="mt-2 font-serif text-[1.06rem] leading-snug text-[var(--heading)]">
                    {limit.title}
                  </h4>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-[var(--muted)]">
                    {limit.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Five patterns ---------------------------------------------- */}
        <Reveal delay={0.05}>
          <div className="mt-16 overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)]">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] px-5 py-6 sm:px-7">
              <div>
                <p className="eyebrow">Behaviour, not bugs</p>
                <h3 className="h3 mt-2">Five patterns you will keep seeing</h3>
              </div>
              <p className="max-w-sm text-[0.82rem] leading-relaxed text-[var(--muted)]">
                None of these is a malfunction. They follow from what a
                general-purpose chatbot is designed to do.
              </p>
            </div>

            <Accordion.Root
              type="single"
              collapsible
              defaultValue="01"
              className="divide-y divide-[var(--line)]"
            >
              {patterns.map((pattern) => (
                <Accordion.Item key={pattern.n} value={pattern.n} className="group">
                  <Accordion.Header>
                    <Accordion.Trigger className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--surface-2)] sm:px-7">
                      <span className="mono text-[0.7rem] text-[var(--accent-strong)]">
                        {pattern.n}
                      </span>
                      <span className="flex-1">
                        <span className="block font-serif text-[1.02rem] font-medium text-[var(--heading)]">
                          {pattern.title}
                        </span>
                      </span>
                      <span className="hidden sm:block">
                        <span className="chip">{pattern.tag}</span>
                      </span>
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] group-data-[state=open]:hidden">
                        <Plus size={13} />
                      </span>
                      <span className="hidden h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--accent)] text-[var(--accent-strong)] group-data-[state=open]:grid">
                        <Minus size={13} />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="acc-content">
                    <p className="max-w-3xl px-5 pb-5 pl-[3.1rem] text-[0.9rem] leading-relaxed text-[var(--muted)] sm:px-7 sm:pl-[3.6rem]">
                      {pattern.body}
                    </p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8 grid gap-4 rounded-[var(--radius)] border border-[color-mix(in_srgb,var(--accent)_26%,transparent)] bg-[linear-gradient(140deg,var(--accent-soft),var(--surface)_75%)] p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-6 sm:p-7">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--surface)] text-[var(--accent-strong)] shadow-[var(--shadow-soft)]">
              <Sparkles size={18} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-serif text-[1.14rem] text-[var(--heading)]">
                The useful unit is not “AI vs human”
              </h3>
              <p className="mt-1 max-w-2xl text-[0.88rem] leading-relaxed text-[var(--muted)]">
                It is the loop: machine draft → human{" "}
                <Term t="Post-editing (PE)">post-editing</Term> →{" "}
                <Term t="QC">quality control</Term> → import into professional
                software. Chapter 4 treats AI as a draft engine inside a
                workflow, never as the workflow itself.
              </p>
            </div>
            <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
              don’t skip QC
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
