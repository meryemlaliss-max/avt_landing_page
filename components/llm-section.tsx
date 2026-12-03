"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { Check, Sparkles, X } from "lucide-react";
import { experiment } from "@/content/chapter";
import { InkReveal, SectionHead } from "@/components/ink/bits";

export function LlmSection() {
  return (
    <section id="genai" className="ink-sec ink-pad">
      <InkReveal>
        <SectionHead
          tag="Section 4.3 · generative AI"
          title={
            <>
              <span>It can translate the words.</span>
              <span>
                The file is <span className="ink-serif">another matter.</span>
              </span>
            </>
          }
          sub="A language model predicts text. A subtitle file also carries timecodes and line breaks."
        />
      </InkReveal>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <InkReveal>
          <div className="ink-card h-full">
            <div className="ink-card-head">
              <span className="ink-label">01 · the instruction</span>
              <span className="ink-mono text-[10px] text-[var(--nf-faint)]">en → es</span>
            </div>

            <p className="ink-quote font-serif text-[13px] italic text-[var(--nf-soft)]">
              “{experiment.prompt}”
            </p>

            <div>
              <p className="ink-label mb-2">02 · the English template</p>
              <div className="codeblock codeblock--dense">
                {experiment.sourceFile.split("\n").map((line, index) => {
                  const isTime = line.includes("-->");
                  return (
                    <div key={index} className={isTime ? "time" : undefined}>
                      {line || "\u00A0"}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--nf-line)] pt-3">
              <span className="ink-mono text-[10px] text-[var(--nf-muted)]">
                {experiment.sourceLanguage}
              </span>
              <span className="text-[11px] leading-snug text-[var(--nf-muted)]">
                Same prompt every time. Only the file treatment changed.
              </span>
            </div>
          </div>
        </InkReveal>

        <InkReveal delay={0.08}>
          <div className="ink-card h-full">
            <div className="ink-card-head">
              <span className="ink-label">03 · what came back</span>
              <span className="ink-mono text-[10px] uppercase tracking-[0.12em] text-[var(--nf-faint)]">
                Table 4.3, summarised
              </span>
            </div>

            <Tabs.Root defaultValue="gpt">
              <Tabs.List
                aria-label="Model outputs"
                className="ink-seg mb-4"
              >
                {experiment.tools.map((tool) => (
                  <Tabs.Trigger key={tool.id} value={tool.id} className="ink-seg-btn">
                    {tool.name}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>

              {experiment.tools.map((tool) => {
                const preserved = tool.verdict === "Preserved";
                return (
                  <Tabs.Content
                    key={tool.id}
                    value={tool.id}
                    className="mt-0 focus-visible:outline-none"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="ink-mono inline-flex items-center gap-1.5 border px-2 py-1 text-[9.5px] uppercase tracking-[0.08em]"
                        style={{
                          color: preserved ? "var(--nf-good)" : "#b3264a",
                          borderColor: preserved
                            ? "color-mix(in srgb, var(--nf-good) 40%, transparent)"
                            : "color-mix(in srgb, #b3264a 40%, transparent)",
                          background: preserved
                            ? "color-mix(in srgb, var(--nf-good) 7%, transparent)"
                            : "color-mix(in srgb, #b3264a 6%, transparent)",
                        }}
                      >
                        {preserved ? <Check size={11} /> : <X size={11} />}
                        {preserved ? "Timecodes kept" : "Timecodes lost"}
                      </span>
                      <span className="ink-mono text-[10px] text-[var(--nf-faint)]">
                        {tool.date}
                      </span>
                    </div>

                    <p className="mt-3 text-[13px] leading-snug text-[var(--nf-ink)]">
                      {tool.summary}
                    </p>

                    <ul className="mt-2 grid gap-1.5">
                      {tool.notes.map((note) => (
                        <li
                          key={note}
                          className="flex gap-2 text-[11.5px] leading-snug text-[var(--nf-muted)]"
                        >
                          <span
                            className="mt-[0.4rem] h-1 w-1 shrink-0 rounded-full bg-[var(--nf-accent)]"
                            aria-hidden="true"
                          />
                          {note}
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-3">
                      <span className="ink-mono absolute right-2 top-1.5 z-10 bg-[var(--nf-card)] px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.12em] text-[var(--nf-faint)]">
                        output
                      </span>
                      <pre className="codeblock codeblock--dense whitespace-pre-wrap break-words">
                        {tool.output}
                      </pre>
                    </div>
                  </Tabs.Content>
                );
              })}
            </Tabs.Root>

            <p className="mt-auto flex items-start gap-2 border-t border-[var(--nf-line)] pt-3 text-[12.5px] leading-snug text-[var(--nf-ink)]">
              <Sparkles
                size={13}
                className="mt-0.5 shrink-0 text-[var(--nf-accent)]"
                aria-hidden="true"
              />
              {experiment.callout}
            </p>
          </div>
        </InkReveal>
      </div>
    </section>
  );
}
