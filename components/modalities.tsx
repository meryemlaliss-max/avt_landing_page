import {
  Accessibility,
  Captions,
  Ear,
  Megaphone,
  Mic,
  Quote,
} from "lucide-react";
import type { IconKey } from "@/content/chapter";
import { modalities } from "@/content/chapter";
import { Reveal, SectionHeading, Term } from "@/components/ui-bits";

const icons: Record<IconKey, typeof Captions> = {
  captions: Captions,
  mic: Mic,
  megaphone: Megaphone,
  ear: Ear,
  accessibility: Accessibility,
};

const toneByAccent: Record<string, string> = {
  violet: "var(--tone-violet)",
  rose: "var(--tone-rose)",
  amber: "var(--tone-amber)",
  teal: "var(--tone-teal)",
  blue: "var(--tone-blue)",
};

export function Modalities() {
  return (
    <section id="start" className="section scroll-mt-24">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Start here · the vocabulary"
            title={
              <>
                One film, five ways to
                <br className="hidden sm:block" /> translate it
              </>
            }
            lead={
              <>
                <Term t="AVT">Audiovisual translation</Term> is the translation
                of media where sound and image carry meaning together. It is not
                one job but a family of them — each with its own technology,
                constraints and audience.
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {modalities.map((modality, index) => {
            const Icon = icons[modality.icon];
            const tone = toneByAccent[modality.accent] ?? "var(--accent)";
            const isWide = index < 2;
            return (
              <Reveal
                key={modality.id}
                delay={index * 0.05}
                className={isWide ? "lg:col-span-1" : ""}
              >
                <article className="card group flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="grid h-11 w-11 place-items-center rounded-2xl border"
                      style={{
                        color: tone,
                        background: "color-mix(in srgb, currentColor 9%, transparent)",
                        borderColor: "color-mix(in srgb, currentColor 20%, transparent)",
                      }}
                    >
                      <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="mono text-[0.62rem] tracking-[0.14em] text-[var(--muted)]">
                      {modality.abbr}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[1.22rem] leading-snug">
                    {modality.name}
                  </h3>
                  <p className="mt-1.5 text-[0.86rem] font-medium" style={{ color: tone }}>
                    {modality.oneLine}
                  </p>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-[var(--muted)]">
                    {modality.detail}
                  </p>
                  <div className="mt-auto pt-5">
                    <p className="mono rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2 text-[0.7rem] leading-relaxed text-[var(--muted)]">
                      {modality.example}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={0.25}>
            <aside className="relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius)] border border-[color-mix(in_srgb,var(--accent)_30%,transparent)] bg-[linear-gradient(150deg,var(--accent-soft),var(--surface)_70%)] p-6">
              <div>
                <Quote size={20} className="text-[var(--accent-strong)]" aria-hidden="true" />
                <p className="mt-4 font-serif text-[1.28rem] leading-snug text-[var(--heading)]">
                  “The image is not a backdrop to the words. It is part of what
                  the words have to mean.”
                </p>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-[var(--muted)]">
                  That single idea explains why a good translator needs the
                  timeline as much as the dictionary — and why a text-only model
                  struggles.
                </p>
              </div>
              <p className="mono mt-6 text-[0.6rem] uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                The common thread
              </p>
            </aside>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-3 rounded-2xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_60%,transparent)] p-5 text-[0.86rem] leading-relaxed text-[var(--muted)] sm:grid-cols-3 sm:gap-6">
            <p>
              <span className="mono mr-2 text-[0.64rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
                New term?
              </span>
              Dotted words are tooltips. Hover, focus or tap for a definition.
            </p>
            <p>
              <span className="mono mr-2 text-[0.64rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
                Missing one?
              </span>
              The full glossary waits at the end, with all 20 terms.
            </p>
            <p>
              <span className="mono mr-2 text-[0.64rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
                Section 4.3
              </span>
              Next: what an LLM does — and does not do — with a subtitle file.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
