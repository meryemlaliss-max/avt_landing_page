import { BookMarked, ExternalLink, GraduationCap } from "lucide-react";
import { glossary } from "@/content/glossary";
import { Reveal, SectionHeading } from "@/components/ui-bits";

const references = [
  {
    text: "Bolaños García-Escribano, A. (2025). Practices, Education and Technology in Audiovisual Translation. Routledge.",
    focus: true,
  },
  {
    text: "Buil-Beltrán, P., & Bobadilla-Pérez, M. (2024). Factors Influencing Language Learning in Didactic Audiovisual Translation Within the TRADILEX Project. Profile: Issues in Teachers’ Professional Development, 26(1), 45–60.",
  },
  {
    text: "Burchardt, A., Lommel, A., Bywood, L., Harris, K., & Popović, M. (2016). Machine Translation Quality in an Audiovisual Context. Target, 28(2), 206–221.",
  },
  {
    text: "Bywood, L. (2020). Technology and Audiovisual Translation. In Ł. Bogucki & M. Deckert (Eds.), The Palgrave Handbook of Audiovisual Translation and Media Accessibility (pp. 503–518). Palgrave Macmillan.",
  },
  {
    text: "Bywood, L., Georgakopoulou, P., & Etchegoyhen, T. (2017). Embracing the Threat: Machine Translation as a Solution for Subtitling. Perspectives, 25(3), 492–508.",
  },
  {
    text: "Chaume, F., & de los Reyes Lozano, J. (2021). El doblaje en la nube: la última revolución en la localización de contenidos audiovisuales. In B. Reverter Oliver et al. (Eds.), Modalidades de Traducción Audiovisual: Completando el Espectro (pp. 1–16). Comares.",
  },
  {
    text: "Díaz-Cintas, J., & Massidda, S. (2019). Technological Advances in Audiovisual Translation. In M. O’Hagan (Ed.), The Routledge Handbook of Translation and Technology (pp. 255–270). Routledge.",
  },
  {
    text: "Gonzalez-Vera, P., Couto-Cantero, P., & Fraga-Castrillón, N. (2025). Didactic Audiovisual Translation in Online and Face-to-Face Class Environments: A Comparative Study. Íkala, 30(2), 1–18.",
  },
  {
    text: "Pym, A., & Yu, H. (2024). How to Augment Language Skills: Generative AI and Machine Translation in Language Learning and Translator Training. Routledge.",
  },
  {
    text: "Szarkowska, A., & Jankowska, A. (2025). Introducing Audiovisual Translation. Routledge.",
  },
];

const categoryStyle: Record<string, string> = {
  AVT: "text-[var(--tone-violet)] border-[color-mix(in_srgb,var(--tone-violet)_28%,transparent)]",
  Technology: "text-[var(--tone-blue)] border-[color-mix(in_srgb,var(--tone-blue)_28%,transparent)]",
  Quality: "text-[var(--tone-teal)] border-[color-mix(in_srgb,var(--tone-teal)_28%,transparent)]",
  Accessibility: "text-[var(--tone-rose)] border-[color-mix(in_srgb,var(--tone-rose)_28%,transparent)]",
};

export function Reference() {
  return (
    <section id="reference" className="section scroll-mt-24">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Reference"
            title="The glossary, and where this comes from"
            lead="Twenty terms you can come back to, followed by the chapter’s bibliography and a note on the 2026 update."
          />
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {glossary.map((item, index) => (
            <Reveal key={item.term} delay={Math.min(index * 0.015, 0.12)}>
              <dl className="card card--flat h-full p-4">
                <div className="flex items-start justify-between gap-2">
                  <dt className="font-serif text-[0.98rem] font-medium text-[var(--heading)]">
                    {item.term}
                  </dt>
                  <span
                    className={`mono shrink-0 rounded-full border px-1.5 py-0.5 text-[0.5rem] uppercase tracking-[0.08em] ${categoryStyle[item.category]}`}
                  >
                    {item.category}
                  </span>
                </div>
                <dd className="mt-2 text-[0.8rem] leading-relaxed text-[var(--muted)]">
                  {item.definition}
                </dd>
              </dl>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal>
            <div className="card overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4">
                <div className="flex items-center gap-2">
                  <BookMarked size={15} className="text-[var(--accent-strong)]" />
                  <h3 className="font-serif text-[1.08rem] text-[var(--heading)]">
                    Bibliography
                  </h3>
                </div>
                <span className="mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                  10 sources
                </span>
              </div>
              <ol className="divide-y divide-[var(--line)]">
                {references.map((reference) => (
                  <li
                    key={reference.text}
                    className={`flex gap-3 px-5 py-3.5 text-[0.8rem] leading-relaxed ${
                      reference.focus
                        ? "bg-[var(--accent-soft)] text-[var(--ink)]"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    <span className="mono mt-0.5 shrink-0 text-[0.6rem] text-[var(--accent-strong)]">
                      {reference.focus ? "★" : "·"}
                    </span>
                    <span>
                      {reference.text}
                      {reference.focus ? (
                        <span className="mono mt-1 block text-[0.58rem] uppercase tracking-[0.1em] text-[var(--accent-strong)]">
                          Chapter 4 · Technology · pp. 181–212
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={0.05}>
              <div className="card p-5">
                <div className="flex items-center gap-2">
                  <GraduationCap size={15} className="text-[var(--accent-strong)]" />
                  <h3 className="font-serif text-[1.02rem] text-[var(--heading)]">
                    Cite this chapter
                  </h3>
                </div>
                <p className="mt-3 font-serif text-[0.86rem] italic leading-relaxed text-[var(--ink)]">
                  Bolaños García-Escribano, A. (2025). Technology. In{" "}
                  <span className="not-italic">
                    Practices, Education and Technology in Audiovisual Translation
                  </span>{" "}
                  (pp. 181–212). Routledge.
                </p>
                <p className="mono mt-3 border-t border-[var(--line)] pt-3 text-[0.6rem] leading-relaxed text-[var(--muted)]">
                  Always check the publisher’s required citation style.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-[var(--radius)] border border-[color-mix(in_srgb,var(--warn)_30%,transparent)] bg-[var(--warn-soft)] p-5">
                <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--warn)]">
                  About the 2026 update
                </p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-[var(--warn)]">
                  The “2026 reality” comparisons and the RTÉ × Yella Umbrella case
                  study come from the accompanying industry briefing, which draws on
                  vendor documentation and product releases. They are an update to
                  the chapter, not a peer-reviewed finding — verify before citing.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex items-start gap-2 rounded-xl border border-[var(--line)] p-4 text-[0.78rem] leading-relaxed text-[var(--muted)]">
                <ExternalLink
                  size={13}
                  className="mt-0.5 shrink-0 text-[var(--accent-strong)]"
                  aria-hidden="true"
                />
                Product names belong to their owners and appear here for teaching
                purposes only. No affiliation is implied.
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
