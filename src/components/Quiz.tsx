'use client';

import { useState } from 'react';
import type { QuizQuestion } from '@/content';
import { markQuizAnswered } from '@/lib/progress';

interface Props {
  questions: QuizQuestion[];
  /** Pathway slug for progress tracking (optional). */
  pathwaySlug?: string;
}

/**
 * Optional knowledge check. Educational by design: every answer gets a
 * friendly explanation, nothing is scored punitively, and there is no timer.
 */
export function Quiz({ questions, pathwaySlug }: Props) {
  const [answered, setAnswered] = useState<Record<string, number>>({});

  if (questions.length === 0) return null;

  const answeredCount = Object.keys(answered).length;
  const correctCount = questions.filter((q) => answered[q.id] === q.correct).length;

  return (
    <section className="quiz" aria-labelledby="quiz-heading">
      <h2 id="quiz-heading" style={{ fontSize: '1.2rem' }}>
        Optional: a quick knowledge check
      </h2>
      <p className="muted small">
        Just for your own understanding – nothing is recorded anywhere except on this device, and
        there is no wrong way to take your time with it.
      </p>

      {questions.map((q, idx) => {
        const given = answered[q.id];
        const hasAnswered = given !== undefined;
        return (
          <div key={q.id} style={{ marginTop: idx === 0 ? 0 : '1.4rem' }}>
            <p className="quiz__question">
              {idx + 1}. {q.question}
            </p>
            <div className="quiz__options">
              {q.options.map((opt, i) => {
                let cls = 'quiz__option';
                if (hasAnswered) {
                  if (i === q.correct) cls += ' correct';
                  else if (i === given) cls += ' incorrect';
                }
                return (
                  <button
                    key={i}
                    type="button"
                    className={cls}
                    disabled={hasAnswered}
                    onClick={() => {
                      setAnswered((a) => ({ ...a, [q.id]: i }));
                      if (pathwaySlug) markQuizAnswered(pathwaySlug, q.id);
                    }}
                  >
                    {opt}
                    {hasAnswered && i === q.correct ? ' ✓' : ''}
                    {hasAnswered && i === given && i !== q.correct ? ' ✗' : ''}
                  </button>
                );
              })}
            </div>
            {hasAnswered && (
              <div className="quiz__feedback" role="status">
                {given === q.correct ? 'Yes, that’s right. ' : 'Not quite – and that is completely fine. '}
                {q.explain}
              </div>
            )}
          </div>
        );
      })}

      {answeredCount === questions.length && (
        <p className="quiz__score">
          You answered {correctCount} of {questions.length} correctly. Understanding builds
          gradually – revisit any step above whenever you want.
        </p>
      )}
    </section>
  );
}
