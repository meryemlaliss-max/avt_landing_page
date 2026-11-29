"use client";

import { useLayoutEffect, useRef, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { AudioLines, Captions, Check, Ear, GraduationCap } from "lucide-react";
import { editors } from "@/content/chapter";
import { OoonaMock } from "@/components/visuals/ooona-mock";
import { ZooMock } from "@/components/visuals/zoo-mock";
import { StellarMock } from "@/components/visuals/stellar-mock";
import { TradilexMock } from "@/components/visuals/tradilex-mock";
import { Reveal, SectionHeading } from "@/components/ui-bits";

const icons = {
  ooona: Captions,
  zoodubs: AudioLines,
  stellar: Ear,
  tradilex: GraduationCap,
} as const;

const mocks = {
  ooona: OoonaMock,
  zoodubs: ZooMock,
  stellar: StellarMock,
  tradilex: TradilexMock,
} as const;

const figures: Record<string, string> = {
  ooona: "4.1",
  zoodubs: "4.2",
  stellar: "4.3",
  tradilex: "4.4",
};

/*
 * Scales a mockup down to the space available on a laptop screen instead of
 * clipping it. Below 1024px the mockup keeps its natural size and scrolls.
 */
function MockStage({ children }: { children: React.ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const measure = () => {
      const stage = stageRef.current;
      const inner = innerRef.current;
      if (!stage || !inner) return;
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      const available = stage.clientHeight;
      const natural = inner.offsetHeight;
      setScale(desktop && available && natural ? Math.min(1, available / natural) : 1);
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (stageRef.current) observer.observe(stageRef.current);
    if (innerRef.current) observer.observe(innerRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={stageRef} className="mock-stage">
      <div
        ref={innerRef}
        className="mock-inner"
        style={{ transform: `translateY(-50%) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

export function EditorsSection() {
  return (
    <section id="editors" className="section-fit scroll-mt-24">
      <div className="wrap flex min-h-0 flex-col justify-center">
        <Reveal>
          <div className="fit-head">
            <SectionHeading
              eyebrow="Section 4.4 · pp. 184-209"
              title="Inside the cloud editor, the timeline is the argument"
              lead="Four browser environments, four AVT modalities. Text on the left, the interface on the right."
            />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <Tabs.Root defaultValue="ooona" className="mt-5 flex min-h-0 flex-col">
            <Tabs.List
              aria-label="Cloud editors"
              className="grid shrink-0 grid-cols-2 gap-2 lg:grid-cols-4"
            >
              {editors.map((editor) => {
                const Icon = icons[editor.id as keyof typeof icons];
                return (
                  <Tabs.Trigger
                    key={editor.id}
                    value={editor.id}
                    className="group flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-left transition-colors hover:border-[var(--line-strong)] data-[state=active]:border-[var(--accent)] data-[state=active]:bg-[var(--accent-soft)]"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-[var(--muted)] group-data-[state=active]:border-transparent group-data-[state=active]:bg-[var(--accent)] group-data-[state=active]:text-white">
                      <Icon size={14} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-serif text-[0.92rem] font-medium text-[var(--heading)]">
                        {editor.name}
                      </span>
                      <span className="block truncate text-[0.62rem] uppercase tracking-[0.06em] text-[var(--muted)]">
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
                  className="mt-4 min-h-0 flex-1 focus-visible:outline-none"
                >
                  <div className="grid min-h-0 gap-5 lg:grid-cols-[38fr_62fr] lg:items-center">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
                          {editor.pages}
                        </span>
                        <span className="h-px flex-1 bg-[var(--line)]" />
                        <span className="chip">{editor.badge}</span>
                      </div>

                      <h3 className="mt-2 font-serif text-[clamp(1.25rem,2vw,1.65rem)] leading-tight text-[var(--heading)]">
                        {editor.tagline}
                      </h3>
                      <p className="mono mt-1 text-[0.64rem] uppercase tracking-[0.08em] text-[var(--muted)]">
                        {editor.maker}
                      </p>
                      <p className="mt-2 text-[0.86rem] leading-relaxed text-[var(--muted)]">
                        {editor.intro}
                      </p>

                      <ul className="mt-3 grid gap-1.5">
                        {editor.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex gap-2 text-[0.83rem] leading-relaxed text-[var(--ink)]"
                          >
                            <Check
                              size={13}
                              className="mt-1 shrink-0 text-[var(--accent-strong)]"
                              aria-hidden="true"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2 text-[0.8rem] leading-relaxed text-[var(--muted)]">
                        <span className="mono mr-1.5 text-[0.58rem] uppercase tracking-[0.1em] text-[var(--accent-strong)]">
                          Teaching
                        </span>
                        {editor.teaching}
                      </p>
                    </div>

                    <div className="mock-fit min-w-0">
                      <MockStage>
                        <Mock />
                      </MockStage>
                      <p className="mono shrink-0 pt-1 text-[0.55rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                        fig. {figures[editor.id]} · {editor.modality.toLowerCase()} workspace
                      </p>
                    </div>
                  </div>
                </Tabs.Content>
              );
            })}
          </Tabs.Root>
        </Reveal>
      </div>
    </section>
  );
}
