"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { navItems } from "@/content/chapter";
import { useTheme } from "@/components/providers";

const primaryNav = navItems.filter((item) => item.id !== "reference");

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("start");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navItems.map((item) => item.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.01, 0.15, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--page)_82%,transparent)] backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-[68px] items-center justify-between gap-4">
        <Link
          href="#top"
          className="group flex items-center gap-3"
          aria-label="Technology in Audiovisual Translation — back to top"
        >
          <span
            aria-hidden="true"
            className="relative grid h-9 w-9 place-items-center rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] shadow-[var(--shadow-soft)]"
          >
            <span className="flex flex-col gap-[3px]">
              <span className="block h-[3px] w-4 rounded-full bg-[var(--accent)]" />
              <span className="block h-[3px] w-5 rounded-full bg-[var(--accent-strong)]" />
              <span className="block h-[3px] w-3 rounded-full bg-[var(--lavender-300)]" />
            </span>
          </span>
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-serif text-[0.86rem] font-semibold text-[var(--heading)] sm:text-[0.98rem]">
              Technology in AVT
            </span>
            <span className="mono hidden text-[0.58rem] uppercase tracking-[0.16em] text-[var(--muted)] sm:block">
              Chapter 4 · study guide
            </span>
          </span>
        </Link>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-3 py-2 text-[0.82rem] font-medium transition-colors ${
                      isActive
                        ? "text-[var(--accent-strong)]"
                        : "text-[var(--muted)] hover:text-[var(--heading)]"
                    }`}
                  >
                    {item.label}
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent)]"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:text-[var(--accent-strong)]"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <div className="hidden sm:block">
            <a href="#quiz" className="btn btn-primary btn-sm">
              Take the quiz
              <ArrowUpRight size={14} />
            </a>
          </div>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu size={17} />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-[rgba(18,10,38,0.45)] backdrop-blur-sm" />
              <Dialog.Content className="fixed inset-x-3 top-3 z-[70] rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-lift)] sm:inset-x-auto sm:right-4 sm:w-[22rem]">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-serif text-lg text-[var(--heading)]">
                    Chapter map
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)]"
                      aria-label="Close navigation menu"
                    >
                      <X size={15} />
                    </button>
                  </Dialog.Close>
                </div>
                <Dialog.Description className="mt-1 text-[0.8rem] text-[var(--muted)]">
                  Eight stops, from first definitions to the 2026 update.
                </Dialog.Description>
                <nav aria-label="Mobile sections" className="mt-5">
                  <ul className="grid gap-1">
                    {navItems.map((item, index) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[0.92rem] text-[var(--ink)] hover:bg-[var(--surface-2)]"
                        >
                          <span>{item.label}</span>
                          <span className="mono text-[0.65rem] text-[var(--muted)]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <a
                  href="#quiz"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary mt-5 w-full"
                >
                  Check yourself
                </a>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="h-[2px] origin-left bg-[linear-gradient(90deg,var(--accent),var(--lavender-300))]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
