"use client";

import * as Tabs from "@radix-ui/react-tabs";
import {
  Captions,
  Check,
  Ear,
  GraduationCap,
  Layers,
  Mic,
  MonitorPlay,
} from "lucide-react";
import { editors } from "@/content/chapter";
import { OoonaMock } from "@/components/visuals/ooona-mock";
import { ZooMock } from "@/components/visuals/zoo-mock";
import { StellarMock } from "@/components/visuals/stellar-mock";
import { TradilexMock } from "@/components/visuals/tradilex-mock";
import { Reveal, SectionHeading, Term } from "@/components/ui-bits";

const icons = {
  ooona: Captions,
  zoodubs: Mic,
  stellar: Ear,
  tradilex: GraduationCap,
} as const;

const mocks = {
  ooona: OoonaMock,
  zoodubs: ZooMock,
  stellar: StellarMock,
  tradilex: TradilexMock,
} as const;

export function EditorsSection() {
  return (
    <section id="editors" className="section scroll-mt-24">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Section 4.4 · pp. 184–209"
            title={
              <>
                Inside the cloud editor,
                <br className="hidden sm:block" /> the timeline is the argument
              </>
            }
            lead={
              <>
                If AI produces the draft, professional software decides whether it
                becomes a subtitle. Chapter 4 tours four browser-based
                environments — each built around a different{" "}
                <Term t="AVT">audiovisual translation</Term> modality.
              </>
            }
          />
        </Reveal>

        <Reveal delay={0.06}>
          <Tabs.Root defaultValue="ooona" className="mt-12">
            <Tabs.List
              aria-label="Cloud editors"
              className="grid grid-cols-2 gap-2 lg:grid-cols-4"
            >
              {editors.map((editor) => {
                const Icon = icons[editor.id as keyof typeof icons];
                return (
                  <Tabs.Trigger
                    key={editor.id}
                    value={editor.id}
                    className="group flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-3 text-left transition-colors hover:border-[var(--line-strong)] data-[state=active]:border-[var(--accent)] data-[state=active]:bg-[var(--accent-soft)]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface-2)] text-[var(--muted)] group-data-[state=active]:border-transparent group-data-[state=active]:bg-[var(--accent)] group-data-[state=active]:text-white">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-serif text-[0.98rem] font-medium text-[var(--heading)]">
                        {editor.name}
                      </span>
                      <span className="block truncate text-[0.68rem] uppercase tracking-[0.06em] text-[var(--muted)]">
                        {editor.modality}
                      </span>
                    </span>
                  </Tabs.Trigger>
                );
              })}
            </Tabs.List>

            {editors.map((editor) => {
              const Mock = mocks[editor.id as keyof typeof mocks];
              return (
                <Tabs.Content
                  key={editor.id}
                  value={editor.id}
                  className="mt-5 focus-visible:outline-none"
                >
                  <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
                    <div>
                      <div className="card p-2.5 sm:p-3">
                        <Mock />
                      </div>
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
                        <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                          fig. {editor.id === "ooona" ? "4.1" : editor.id === "zoodubs" ? "4.2" : editor.id === "stellar" ? "4.3" : "4.4"} ·{" "}
                          {editor.modality.toLowerCase()} workspace
                        </p>
                        <span className="chip">{editor.badge}</span>
                      </div>

                      <div className="mt-4 grid gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] p-4 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-4">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--surface)] text-[var(--accent-strong)]">
                          <MonitorPlay size={15} aria-hidden="true" />
                        </span>
                        <p className="text-[0.8rem] leading-relaxed text-[var(--muted)]">
                          <strong className="font-medium text-[var(--heading)]">
                            Classroom version:
                          </strong>{" "}
                          {editor.id === "ooona"
                            ? "OOONA Edu uses the same workspace, with two-column template translation and lockable timecodes for teaching."
                            : editor.id === "zoodubs"
                              ? "ZOO Academy gives universities the same dubbing platform, with lecturers as project managers and students as translators."
                              : editor.id === "stellar"
                                ? "The accessibility workflow is the lesson: find the gap, write to it, record it, then check the mix."
                                : "The editor is deliberately simplified: timing and text, not advanced layout, so the language task stays central."}
                        </p>
                      </div>

                      {editor.formats ? (
                        <div className="mt-4">
                          <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                            interoperable formats
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {editor.formats.map((format) => (
                              <span key={format} className="mono rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-1.5 py-0.5 text-[0.66rem] text-[var(--muted)]">
                                {format}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
                          {editor.pages}
                        </span>
                        <span className="h-px flex-1 bg-[var(--line)]" />
                      </div>
                      <h3 className="mt-3 font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-tight text-[var(--heading)]">
                        {editor.tagline}
                      </h3>
                      <p className="mt-2 text-[0.72rem] uppercase tracking-[0.08em] text-[var(--muted)]">
                        {editor.maker}
                      </p>
                      <p className="mt-4 text-[0.93rem] leading-relaxed text-[var(--muted)]">
                        {editor.intro}
                      </p>

                      <ul className="mt-6 grid gap-4">
                        {editor.features.map((feature, index) => (
                          <li key={feature.title} className="flex gap-3.5">
                            <span className="mono mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[0.6rem] text-[var(--accent-strong)]">
                              {index + 1}
                            </span>
                            <div>
                              <h4 className="font-serif text-[1.02rem] leading-snug text-[var(--heading)]">
                                {feature.title}
                              </h4>
                              <p className="mt-1 text-[0.86rem] leading-relaxed text-[var(--muted)]">
                                {feature.body}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {["browser-native", "role permissions", "automated QC"].map(
                          (tag) => (
                            <span key={tag} className="chip">
                              <Check size={10} />
                              {tag}
                            </span>
                          ),
                        )}
                        <span className="chip chip--accent">
                          <Layers size={10} />
                          {editor.modality.split(" ")[0]}
                        </span>
                      </div>
                    </div>
                  </div>
                </Tabs.Content>
              );
            })}
          </Tabs.Root>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 rounded-2xl border border-dashed border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--surface)_55%,transparent)] p-5 text-[0.85rem] leading-relaxed text-[var(--muted)] sm:flex sm:items-center sm:justify-between sm:gap-6">
            <p className="max-w-2xl">
              <strong className="font-medium text-[var(--heading)]">
                Same cloud, different pedagogy.
              </strong>{" "}
              Professional editors expose every parameter because professionals
              need control. Teaching platforms hide parameters on purpose, so
              students practise the linguistic decision before the software
              shortcut.
            </p>
            <span className="mono mt-2 block shrink-0 text-[0.6rem] uppercase tracking-[0.14em] text-[var(--accent-strong)] sm:mt-0">
              control vs. cognitive load
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
