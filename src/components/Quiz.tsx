import { useState } from 'react';
import { markQuizCorrect } from '../lib/progress';

interface QuizProps {
  subjectId: string;
  topicId: string;
  items: { q: string; options: string[]; answer: number; explain: string }[];
}

export function Quiz({ subjectId, topicId, items }: QuizProps) {
  const [picked, setPicked] = useState<Record<number, number | null>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  return (
    <section className="quiz-block">
      <h2>Проверь себя</h2>
      {items.map((item, index) => {
        const choice = picked[index] ?? null;
        const show = revealed[index];
        return (
          <div className="quiz-card" key={item.q}>
            <p className="quiz-q">
              {index + 1}. {item.q}
            </p>
            <div className="quiz-options">
              {item.options.map((opt, oi) => {
                let cls = 'quiz-opt';
                if (show) {
                  if (oi === item.answer) cls += ' correct';
                  else if (oi === choice) cls += ' wrong';
                } else if (oi === choice) cls += ' chosen';
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    disabled={show}
                    onClick={() => setPicked((p) => ({ ...p, [index]: oi }))}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {!show ? (
              <button
                type="button"
                className="btn ghost"
                disabled={choice === null}
                onClick={() => {
                  setRevealed((r) => ({ ...r, [index]: true }));
                  if (choice === item.answer) markQuizCorrect(subjectId, topicId, index);
                }}
              >
                Проверить
              </button>
            ) : (
              <p className="quiz-explain">{item.explain}</p>
            )}
          </div>
        );
      })}
    </section>
  );
}
