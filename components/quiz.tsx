"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, RotateCcw, Sparkles, X } from "lucide-react";
import { quiz } from "@/content/quiz";
import { Reveal, SectionHeading } from "@/components/ui-bits";

export function Quiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const answeredCount = Object.keys(answers).length;
  const score = useMemo(
    () =>
      quiz.reduce(
        (total, question) =>
          total + (answers[question.id] === question.answer ? 1 : 0),
        0,
      ),
    [answers],
  );

  useEffect(() => {
    if (!submitted) return;
    resultRef.current?.focus({ preventScroll: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (score === quiz.length && !reduce) {
      let cancelled = false;
      import("canvas-confetti").then(({ default: confetti }) => {
        if (cancelled) return;
        confetti({
          particleCount: 110,
          spread: 72,
          startVelocity: 34,
          origin: { y: 0.62 },
          colors: ["#7C5CFC", "#C9B8FF", "#4C2FB8", "#FFD9A8", "#E0578A"],
          disableForReducedMotion: true,
        });
      });
      return () => {
        cancelled = true;
      };
    }
  }, [submitted, score]);

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const verdict =
    score === quiz.length
      ? { title: "Chapter-level mastery.", body: "You can explain both the constraint and the fix." }
      : score >= 2
        ? { title: "A solid grasp.", body: "Revisit the one you missed, then review the behaviour patterns again." }
        : score >= 1
          ? { title: "The basics are there.", body: "The timing and 2026 pipeline ideas need one more pass." }
          : { title: "Worth another read.", body: "Start with the experiment in Section 4.3." };

  return (
    <section id="quiz" className="section-fit scroll-mt-24">
      <div className="wrap flex min-h-0 flex-col justify-center">
        <Reveal>
          <div className="fit-head">
            <SectionHeading
              eyebrow="Check yourself"
              title="Three questions, no grades"
              lead="Each answer comes with a short explanation. Nothing is sent anywhere."
              align="center"
            />
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mx-auto mt-3.5 flex max-w-5xl flex-col gap-2">
            <div className="flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--surface-3)]">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent),var(--lavender-300))] transition-[width] duration-300"
                  style={{ width: `${(answeredCount / quiz.length) * 100}%` }}
                />
              </div>
              <span className="mono shrink-0 text-[0.68rem] text-[var(--muted)]">
                {answeredCount}/{quiz.length}
              </span>
            </div>

            {submitted ? (
              <div
                ref={resultRef}
                tabIndex={-1}
                role="status"
                className="card flex flex-col gap-3 border-[color-mix(in_srgb,var(--accent)_35%,transparent)] bg-[linear-gradient(140deg,var(--accent-soft),var(--surface))] p-3.5 focus:outline-none sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-[var(--accent)] bg-[var(--surface)]">
                    <span className="font-serif text-[1.35rem] font-semibold text-[var(--heading)]">
                      {score}
                    </span>
                    <span className="mono absolute -bottom-1 rounded-full bg-[var(--accent)] px-1.5 text-[0.5rem] uppercase tracking-[0.1em] text-white">
                      / {quiz.length}
                    </span>
                  </span>
                  <div>
                    <p className="font-serif text-[1.15rem] text-[var(--heading)]">
                      {verdict.title}
                    </p>
                    <p className="mt-0.5 text-[0.84rem] text-[var(--muted)]">
                      {verdict.body}
                    </p>
                  </div>
                </div>
                <button type="button" onClick={reset} className="btn btn-outline btn-sm shrink-0">
                  <RotateCcw size={13} />
                  Try again
                </button>
              </div>
            ) : null}
          </div>
        </Reveal>

        <div className="mx-auto mt-3 grid max-w-5xl gap-3 lg:grid-cols-3">
          {quiz.map((question, questionIndex) => (
            <Reveal key={question.id} delay={Math.min(questionIndex * 0.03, 0.18)}>
              <fieldset className="card flex h-full flex-col p-3.5">
                <legend className="sr-only">
                  Question {questionIndex + 1}: {question.question}
                </legend>
                <div className="flex gap-3">
                  <span className="mono mt-0.5 shrink-0 text-[0.7rem] text-[var(--accent-strong)]">
                    {String(questionIndex + 1).padStart(2, "0")}
                  </span>
                  <p className="font-serif text-[0.88rem] leading-snug text-[var(--heading)]">
                    {question.question}
                  </p>
                </div>

                <div className="mt-2.5 grid gap-1.5">
                  {question.options.map((option, optionIndex) => {
                    const selected = answers[question.id] === optionIndex;
                    const correct = submitted && optionIndex === question.answer;
                    const wrong = submitted && selected && !correct;
                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-start gap-2 rounded-lg border px-2.5 py-1.5 text-[0.78rem] leading-snug transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--accent)] ${
                          correct
                            ? "border-[color-mix(in_srgb,var(--ok)_50%,transparent)] bg-[var(--ok-soft)] text-[var(--ink)]"
                            : wrong
                              ? "border-[color-mix(in_srgb,var(--bad)_50%,transparent)] bg-[var(--bad-soft)] text-[var(--ink)]"
                              : selected
                                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]"
                                : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={optionIndex}
                          checked={selected}
                          disabled={submitted}
                          onChange={() =>
                            setAnswers((current) => ({
                              ...current,
                              [question.id]: optionIndex,
                            }))
                          }
                          className="sr-only"
                        />
                        <span
                          className={`mono mt-[0.08rem] grid h-4 w-4 shrink-0 place-items-center rounded-full border text-[0.52rem] ${
                            correct
                              ? "border-[var(--ok)] bg-[var(--ok)] text-white"
                              : wrong
                                ? "border-[var(--bad)] bg-[var(--bad)] text-white"
                                : selected
                                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                                  : "border-[var(--line-strong)]"
                          }`}
                          aria-hidden="true"
                        >
                          {correct ? (
                            <Check size={11} />
                          ) : wrong ? (
                            <X size={11} />
                          ) : (
                            String.fromCharCode(65 + optionIndex)
                          )}
                        </span>
                        <span className="flex-1">{option}</span>
                      </label>
                    );
                  })}
                </div>

                {submitted ? (
                  <p
                    className={`mt-auto rounded-lg border px-2.5 py-1.5 text-[0.74rem] leading-snug ${
                      answers[question.id] === question.answer
                        ? "border-[var(--line)] bg-[var(--surface-2)] text-[var(--muted)]"
                        : "border-[color-mix(in_srgb,var(--warn)_28%,transparent)] bg-[var(--warn-soft)] text-[var(--warn)]"
                    }`}
                  >
                    <strong className="font-medium">
                      {answers[question.id] === question.answer ? "Correct. " : "Why: "}
                    </strong>
                    {question.explanation}
                  </p>
                ) : null}
              </fieldset>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.05}>
          <div className="mx-auto mt-3 flex max-w-5xl flex-wrap items-center justify-between gap-3">
            <p className="text-[0.8rem] text-[var(--muted)]">
              {submitted
                ? "Explanations stay visible under each question."
                : answeredCount === quiz.length
                  ? "All answered. Reveal the explanations."
                  : `Answer ${quiz.length - answeredCount} more to unlock the result.`}
            </p>
            {submitted ? (
              <span className="chip chip--accent">
                <Sparkles size={11} />
                                    {score === quiz.length ? "confetti earned" : "review and retry"}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                disabled={answeredCount < quiz.length}
                className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:transform-none"
              >
                Reveal answers
                <Check size={15} />
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
