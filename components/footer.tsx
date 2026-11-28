import { ArrowUp } from "lucide-react";
import { chapter, navItems } from "@/content/chapter";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[color-mix(in_srgb,var(--page-deep)_70%,transparent)]">
      <div className="wrap py-12">
        <div className="grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex flex-col gap-[3px]" aria-hidden="true">
                <span className="block h-[3px] w-5 rounded-full bg-[var(--accent)]" />
                <span className="block h-[3px] w-6 rounded-full bg-[var(--accent-strong)]" />
                <span className="block h-[3px] w-4 rounded-full bg-[var(--lavender-300)]" />
              </span>
              <p className="font-serif text-[1.05rem] text-[var(--heading)]">
                {chapter.title}
              </p>
            </div>
            <p className="mt-3 max-w-sm text-[0.8rem] leading-relaxed text-[var(--muted)]">
              {chapter.subtitle}. A study aid for translation and linguistics
              students, based on {chapter.shortSource}.
            </p>
            <p className="mono mt-4 text-[0.58rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              pp. 181–212 · Routledge, 2025
            </p>
          </div>

          <div>
            <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
              Chapter map
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[0.8rem] text-[var(--muted)] transition-colors hover:text-[var(--heading)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
              Note
            </p>
            <p className="mt-3 text-[0.8rem] leading-relaxed text-[var(--muted)]">
              Definitions here are simplified for newcomers. Screens are
              illustrative recreations of the interfaces described in the chapter,
              not official product screenshots.
            </p>
            <a href="#top" className="btn btn-outline btn-sm mt-4">
              Back to top
              <ArrowUp size={13} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
          <p className="mono text-[0.58rem] uppercase tracking-[0.1em] text-[var(--muted)]">
            Educational summary · not a substitute for the chapter
          </p>
          <p className="text-[0.7rem] text-[var(--muted)]">
            Built with Next.js · React · Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
