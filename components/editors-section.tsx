"use client";

import { useLayoutEffect, useRef, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { AudioLines, Captions, Check, Ear, GraduationCap } from "lucide-react";
import { editors } from "@/content/chapter";
import { OoonaMock } from "@/components/visuals/ooona-mock";
import { ZooMock } from "@/components/visuals/zoo-mock";
import { StellarMock } from "@/components/visuals/stellar-mock";
import { TradilexMock } from "@/components/visuals/tradilex-mock";
import { InkReveal, SectionHead } from "@/components/ink/bits";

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

/* Scales a mockup down to the space available instead of clipping it. */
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
    <div ref={stageRef} className="ink-mock-stage">
      <div
        ref={innerRef}
        className="ink-mock-inner"
        style={{ transform: `translateY(-50%) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

export function EditorsSection() {
  return (
    <section id="editors" className="ink-sec ink-pad">
      <InkReveal>
        <SectionHead
          tag="Section 4.4 · pp. 184-209"
          title={
            <>
              <span>Inside the cloud editor,</span>
              <span>
                the <span className="ink-serif">timeline</span> is the argument
              </span>
            </>
          }
          sub="Four browser environments, four AVT modalities. Text on the left, the interface on the right."
        />
      </InkReveal>

      <InkReveal delay={0.05}>
        <Tabs.Root defaultValue="ooona">
          <Tabs.List aria-label="Cloud editors" className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {editors.map((editor) => {
              const Icon = icons[editor.id as keyof typeof icons];
              return (
                <Tabs.Trigger
                  key={editor.id}
                  value={editor.id}
                  className="group flex items-center gap-2.5 border border-[var(--nf-line)] bg-[var(--nf-paper)] px-3 py-2.5 text-left transition-colors hover:border-[var(--nf-line-strong)] data-[state=active]:border-[var(--nf-ink)] data-[state=active]:bg-[var(--nf-card)]"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center border border-[var(--nf-line)] bg-[var(--nf-card)] text-[var(--nf-muted)] group-data-[state=active]:border-[var(--nf-inv)] group-data-[state=active]:bg-[var(--nf-inv)] group-data-[state=active]:text-[var(--nf-inv-ink)]">
                    <Icon size={13} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold text-[var(--nf-ink)]">
                      {editor.name}
                    </span>
                    <span className="ink-mono block truncate text-[8.5px] uppercase tracking-[0.1em] text-[var(--nf-muted)]">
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
                className="mt-4 focus-visible:outline-none"
              >
                <div className="grid gap-5 lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)] lg:items-center">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="ink-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--nf-muted)]">
                        {editor.pages}
                      </span>
                      <span className="h-px flex-1 bg-[var(--nf-line)]" />
                      <span className="ink-chip">{editor.badge}</span>
                    </div>

                    <h3 className="ink-h2 mt-3 !text-[clamp(20px,2.2vw,28px)]">
                      {editor.tagline}
                    </h3>
                    <p className="ink-mono mt-1.5 text-[9.5px] uppercase tracking-[0.08em] text-[var(--nf-faint)]">
                      {editor.maker}
                    </p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--nf-muted)]">
                      {editor.intro}
                    </p>

                    <ul className="mt-3 grid gap-1.5 border-t border-[var(--nf-line)] pt-3">
                      {editor.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex gap-2 text-[12px] leading-snug text-[var(--nf-soft)]"
                        >
                          <Check
                            size={12}
                            className="mt-0.5 shrink-0 text-[var(--nf-accent)]"
                            aria-hidden="true"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-3 border border-[var(--nf-line)] bg-[var(--nf-card)] px-3 py-2 text-[11.5px] leading-snug text-[var(--nf-muted)]">
                      <span className="ink-mono mr-1.5 text-[8.5px] uppercase tracking-[0.1em] text-[var(--nf-accent)]">
                        Teaching
                      </span>
                      {editor.teaching}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <div className="ink-mock ink-card !p-3">
                      <MockStage>
                        <Mock />
                      </MockStage>
                    </div>
                    <p className="ink-mono pt-1.5 text-[9px] uppercase tracking-[0.12em] text-[var(--nf-faint)]">
                      fig. {figures[editor.id]} · {editor.modality.toLowerCase()} workspace
                    </p>
                  </div>
                </div>
              </Tabs.Content>
            );
          })}
        </Tabs.Root>
      </InkReveal>
    </section>
  );
}
