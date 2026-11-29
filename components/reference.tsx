import { BookMarked, ExternalLink } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui-bits";

const references = [
  {
    text: "Bolaños García-Escribano, A. (2025). Practices, Education and Technology in Audiovisual Translation. Routledge.",
    focus: true,
  },
  {
    text: "Buil-Beltrán, P., & Bobadilla-Pérez, M. (2024). Factors Influencing Language Learning in Didactic Audiovisual Translation Within the TRADILEX Project. Profile: Issues in Teachers’ Professional Development, 26(1), 45-60.",
  },
  {
    text: "Burchardt, A., Lommel, A., Bywood, L., Harris, K., & Popović, M. (2016). Machine Translation Quality in an Audiovisual Context. Target, 28(2), 206-221.",
  },
  {
    text: "Bywood, L. (2020). Technology and Audiovisual Translation. In Ł. Bogucki & M. Deckert (Eds.), The Palgrave Handbook of Audiovisual Translation and Media Accessibility (pp. 503-518). Palgrave Macmillan.",
  },
  {
    text: "Bywood, L., Georgakopoulou, P., & Etchegoyhen, T. (2017). Embracing the Threat: Machine Translation as a Solution for Subtitling. Perspectives, 25(3), 492-508.",
  },
  {
    text: "Chaume, F., & de los Reyes Lozano, J. (2021). El doblaje en la nube: la última revolución en la localización de contenidos audiovisuales. In B. Reverter Oliver et al. (Eds.), Modalidades de Traducción Audiovisual (pp. 1-16). Comares.",
  },
  {
    text: "Díaz-Cintas, J., & Massidda, S. (2019). Technological Advances in Audiovisual Translation. In M. O’Hagan (Ed.), The Routledge Handbook of Translation and Technology (pp. 255-270). Routledge.",
  },
  {
    text: "Gonzalez-Vera, P., Couto-Cantero, P., & Fraga-Castrillón, N. (2025). Didactic Audiovisual Translation in Online and Face-to-Face Class Environments. Íkala, 30(2), 1-18.",
  },
  {
    text: "Pym, A., & Yu, H. (2024). How to Augment Language Skills: Generative AI and Machine Translation in Language Learning and Translator Training. Routledge.",
  },
  {
    text: "Szarkowska, A., & Jankowska, A. (2025). Introducing Audiovisual Translation. Routledge.",
  },
];

export function Reference() {
  return (
    <section id="reference" className="section-fit scroll-mt-24">
      <div className="wrap flex min-h-0 flex-col justify-center">
        <Reveal>
          <div className="fit-head">
            <SectionHeading
              eyebrow="References"
              title="Where this comes from"
              lead="The chapter, its sources, and a note on the 2026 update."
            />
          </div>
        </Reveal>

        <div className="mt-4 grid min-h-0 gap-3 lg:grid-cols-[62fr_38fr]">
          <Reveal delay={0.04} className="min-w-0">
            <div className="card h-full overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-3.5 py-2">
                <div className="flex items-center gap-2">
                  <BookMarked size={13} className="text-[var(--accent-strong)]" />
                  <h3 className="font-serif text-[0.94rem] text-[var(--heading)]">
                    Bibliography
                  </h3>
                </div>
                <span className="mono text-[0.54rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                  10 sources
                </span>
              </div>
              <ol className="grid gap-x-5 gap-y-1.5 px-3.5 py-2.5 sm:grid-cols-2">
                {references.map((reference) => (
                  <li
                    key={reference.text}
                    className={`flex gap-1.5 text-[0.66rem] leading-snug ${
                      reference.focus ? "text-[var(--ink)]" : "text-[var(--muted)]"
                    }`}
                  >
                    <span className="mono mt-0.5 shrink-0 text-[0.52rem] text-[var(--accent-strong)]">
                      {reference.focus ? "★" : "·"}
                    </span>
                    <span>
                      {reference.text}
                      {reference.focus ? (
                        <span className="mono mt-0.5 block text-[0.5rem] uppercase tracking-[0.1em] text-[var(--accent-strong)]">
                          Chapter 4 · pp. 181-212
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <div className="grid min-w-0 content-start gap-3">
            <Reveal delay={0.06}>
              <div className="card p-3">
                <h3 className="font-serif text-[0.9rem] text-[var(--heading)]">
                  Cite this chapter
                </h3>
                <p className="mt-1.5 font-serif text-[0.76rem] italic leading-snug text-[var(--ink)]">
                  Bolaños García-Escribano, A. (2025). Technology. In{" "}
                  <span className="not-italic">
                    Practices, Education and Technology in Audiovisual Translation
                  </span>{" "}
                  (pp. 181-212). Routledge.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-[var(--radius)] border border-[color-mix(in_srgb,var(--warn)_30%,transparent)] bg-[var(--warn-soft)] p-3">
                <p className="mono text-[0.52rem] uppercase tracking-[0.14em] text-[var(--warn)]">
                  About the 2026 update
                </p>
                <p className="mt-1 text-[0.72rem] leading-snug text-[var(--warn)]">
                  The comparisons and the RTÉ case study draw on vendor releases.
                  They update the chapter and are not peer-reviewed. Verify before
                  citing.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="flex items-start gap-2 text-[0.68rem] leading-snug text-[var(--muted)]">
                <ExternalLink
                  size={11}
                  className="mt-0.5 shrink-0 text-[var(--accent-strong)]"
                  aria-hidden="true"
                />
                Product names belong to their owners and appear for teaching only.
                No affiliation is implied.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
