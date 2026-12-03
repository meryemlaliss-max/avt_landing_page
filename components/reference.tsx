"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Quote } from "lucide-react";
import { InkReveal, NameMarquee, SectionHead, SourceGlyph } from "@/components/ink/bits";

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

const names = [
  "Bolaños",
  "Buil-Beltrán",
  "Burchardt",
  "Bywood",
  "Chaume",
  "Díaz-Cintas",
  "Gonzalez-Vera",
  "Pym",
  "Szarkowska",
];

export function Reference() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [page, setPage] = useState({ i: 0, n: 1 });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const read = () => {
      const card = el.firstElementChild as HTMLElement | null;
      const step = card ? card.offsetWidth : el.clientWidth;
      const per = Math.max(1, Math.round(el.clientWidth / Math.max(1, step)));
      const n = Math.max(1, Math.ceil(references.length / per));
      setPage({
        i: Math.min(n - 1, Math.round(el.scrollLeft / Math.max(1, el.clientWidth - 1))),
        n,
      });
    };
    read();
    el.addEventListener("scroll", read, { passive: true });
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(read) : null;
    ro?.observe(el);
    return () => {
      el.removeEventListener("scroll", read);
      ro?.disconnect();
    };
  }, []);

  const turn = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const atEnd = el.scrollLeft >= max - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0 });
    else if (dir < 0 && atStart) el.scrollTo({ left: max });
    else el.scrollBy({ left: dir * el.clientWidth });
  };

  const toPage = (i: number) =>
    trackRef.current?.scrollTo({ left: i * (trackRef.current?.clientWidth ?? 0) });

  return (
    <section id="reference" className="ink-sec ink-pad">
      <InkReveal>
        <SectionHead
          tag="References"
          title={
            <>
              <span>Where this</span>
              <span>
                <span className="ink-serif">comes from</span>
              </span>
            </>
          }
          sub="The chapter, its sources, and a note on the 2026 update."
        />
      </InkReveal>

      <InkReveal delay={0.04}>
        <div className="ink-frame">
          <div className="border border-[var(--nf-line)] p-2 sm:p-3">
            <div
              className="ink-track"
              ref={trackRef}
              tabIndex={0}
              aria-label="Bibliography"
            >
              {references.map((reference, index) => (
                <figure key={reference.text} className="ink-quote-card">
                  <div className="flex items-center justify-between">
                    <span className="ink-mono text-[9px] uppercase tracking-[0.1em] text-[var(--nf-faint)]">
                      source {String(index + 1).padStart(2, "0")}
                    </span>
                    <Quote size={13} className="text-[var(--nf-faint)]" aria-hidden="true" />
                  </div>
                  <blockquote>{reference.text}</blockquote>
                  <figcaption className="ink-quote-who">
                    <SourceGlyph index={index} />
                    <span>
                      {reference.focus ? "Chapter 4 · pp. 181-212" : "Bibliography"}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            {page.n > 1 ? (
              <div className="ink-tnav">
                <button
                  type="button"
                  className="ink-icon-btn"
                  onClick={() => turn(-1)}
                  aria-label="Previous references"
                >
                  <ArrowLeft size={14} />
                </button>
                <div className="ink-dots">
                  {Array.from({ length: page.n }, (_, index) => (
                    <button
                      key={index}
                      type="button"
                      className="ink-dot"
                      aria-label={`Page ${index + 1}`}
                      aria-current={page.i === index ? "true" : undefined}
                      onClick={() => toPage(index)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="ink-icon-btn"
                  onClick={() => turn(1)}
                  aria-label="Next references"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <NameMarquee names={names} label="Authors cited" />
      </InkReveal>

      <div className="mt-4 grid gap-3 lg:grid-cols-3">
        <InkReveal delay={0.04}>
          <div className="ink-card h-full">
            <p className="ink-label">Cite this chapter</p>
            <p className="mt-2 font-serif text-[13px] italic leading-relaxed text-[var(--nf-soft)]">
              Bolaños García-Escribano, A. (2025). Technology. In{" "}
              <span className="not-italic">
                Practices, Education and Technology in Audiovisual Translation
              </span>{" "}
              (pp. 181-212). Routledge.
            </p>
          </div>
        </InkReveal>

        <InkReveal delay={0.08}>
          <div
            className="h-full border p-4"
            style={{
              borderColor: "color-mix(in srgb, #b15408 35%, transparent)",
              background: "color-mix(in srgb, #b15408 6%, var(--nf-paper))",
            }}
          >
            <p className="ink-label" style={{ color: "#b15408" }}>
              About the 2026 update
            </p>
            <p className="mt-2 text-[11.5px] leading-snug" style={{ color: "#b15408" }}>
              The comparisons and the RTÉ case study draw on vendor releases. They update
              the chapter and are not peer-reviewed. Verify before citing.
            </p>
          </div>
        </InkReveal>

        <InkReveal delay={0.12}>
          <div className="ink-card h-full">
            <p className="ink-label">Note</p>
            <p className="mt-2 flex items-start gap-2 text-[11.5px] leading-snug text-[var(--nf-muted)]">
              <ExternalLink
                size={11}
                className="mt-0.5 shrink-0 text-[var(--nf-faint)]"
                aria-hidden="true"
              />
              Product names belong to their owners and appear for teaching only. No
              affiliation is implied.
            </p>
            <p className="mt-2 text-[11.5px] leading-snug text-[var(--nf-muted)]">
              Screens are illustrative recreations of the interfaces described in the
              chapter, not official product screenshots.
            </p>
          </div>
        </InkReveal>
      </div>
    </section>
  );
}
