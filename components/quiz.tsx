"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, RotateCcw, Sparkles, X } from "lucide-react";
import { quiz } from "@/content/quiz";
import { InkReveal, SectionHead } from "@/components/ink/bits";

export function Quiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const answeredCount = Object.keys(answers).length;
  const score = useMemo(
    () =>
      quiz.reduce(
        (total, question) => total + (answers[question.id] === question.answer ? 1 : 0),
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
          colors: ["#6a45c8", "#c9b8ff", "#17151c", "#ffd9a8", "#e0578a"],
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
    <section id="quiz" className="ink-sec ink-pad">
      <InkReveal>
        <SectionHead
          align="center"
          tag="Check yourself"
          title={
            <>
              <span>Three questions,</span>
              <span>
                <span className="ink-serif">no grades</span>
              </span>
            </>
          }
          sub="Each answer comes with a short explanation. Nothing is sent anywhere."
        />
      </InkReveal>

      <InkReveal delay={0.05}>
        <div className="mx-auto mb-3 flex max-w-5xl items-center gap-3">
          <div className="ink-progress flex-1">
            <i style={{ width: `${(answeredCount / quiz.length) * 100}%` }} />
          </div>
          <span className="ink-mono shrink-0 text-[10px] text-[var(--nf-muted)]">
            {answeredCount}/{quiz.length}
          </span>
        </div>
      </InkReveal>

      {submitted ? (
        <InkReveal>
          <div
            ref={resultRef}
            tabIndex={-1}
            role="status"
            className="ink-card mx-auto mb-3 max-w-5xl flex-col items-start gap-3 !border-[var(--nf-ink)] focus:outline-none sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="ink-mono grid h-12 w-12 shrink-0 place-items-center border border-[var(--nf-ink)] text-[18px] font-semibold text-[var(--nf-ink)]">
                {score}
                <span className="text-[9px] text-[var(--nf-faint)]">/ {quiz.length}</span>
              </span>
              <div>
                <p className="font-serif text-[17px] text-[var(--nf-ink)]">{verdict.title}</p>
                <p className="mt-0.5 text-[12px] text-[var(--nf-muted)]">{verdict.body}</p>
              </div>
            </div>
            <button type="button" onClick={reset} className="ink-btn ink-btn-ghost shrink-0">
              <RotateCcw size={12} />
              Try again
            </button>
          </div>
        </InkReveal>
      ) : null}

      <div className="mx-auto grid max-w-5xl gap-3 lg:grid-cols-3">
        {quiz.map((question, questionIndex) => {
          const answered = answers[question.id];
          return (
            <InkReveal key={question.id} delay={Math.min(questionIndex * 0.03, 0.15)}>
              <fieldset className="ink-card h-full">
                <legend className="sr-only">
                  Question {questionIndex + 1}: {question.question}
                </legend>
                <div className="flex gap-3">
                  <span className="ink-mono mt-0.5 shrink-0 text-[10px] text-[var(--nf-faint)]">
                    {String(questionIndex + 1).padStart(2, "0")}
                  </span>
                  <p className="font-serif text-[14px] leading-snug text-[var(--nf-ink)]">
                    {question.question}
                  </p>
                </div>

                <div className="mt-3 grid gap-1.5">
                  {question.options.map((option, optionIndex) => {
                    const selected = answered === optionIndex;
                    const correct = submitted && optionIndex === question.answer;
                    const wrong = submitted && selected && !correct;
                    return (
                      <label
                        key={option}
                        className="ink-opt"
                        data-state={
                          correct ? "right" : wrong ? "wrong" : selected ? "on" : "off"
                        }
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
                        <span className="ink-opt-key" aria-hidden="true">
                          {correct ? (
                            <Check size={10} />
                          ) : wrong ? (
                            <X size={10} />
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
                  <p className="mt-auto border border-[var(--nf-line)] bg-[var(--nf-card)] px-2.5 py-2 text-[11px] leading-snug text-[var(--nf-muted)]">
                    <strong className="font-semibold text-[var(--nf-ink)]">
                      {answered === question.answer ? "Correct. " : "Why: "}
                    </strong>
                    {question.explanation}
                  </p>
                ) : null}
              </fieldset>
            </InkReveal>
          );
        })}
      </div>

      <InkReveal delay={0.05}>
        <div className="mx-auto mt-3 flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <p className="text-[12px] text-[var(--nf-muted)]">
            {submitted
              ? "Explanations stay visible under each question."
              : answeredCount === quiz.length
                ? "All answered. Reveal the explanations."
                : `Answer ${quiz.length - answeredCount} more to unlock the result.`}
          </p>
          {submitted ? (
            <span className="ink-chip ink-chip--accent">
              <Sparkles size={10} aria-hidden="true" />
              {score === quiz.length ? "confetti earned" : "review and retry"}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              disabled={answeredCount < quiz.length}
              className="ink-btn ink-btn-dark"
            >
              Reveal answers
              <Check size={13} />
            </button>
          )}
        </div>
      </InkReveal>
    </section>
  );
}
