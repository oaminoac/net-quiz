import { useState } from "react";
import questions from "../data/questions";
import type { AnswerRecord } from "../types";

interface Props {
  onFinish: (answers: AnswerRecord[]) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizPage({ onFinish }: Props) {
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  const [shuffledOptions] = useState(() =>
    questions.map((q) => shuffle(q.options))
  );

  const question = questions[qIndex];
  const options = shuffledOptions[qIndex];
  const isLast = qIndex === questions.length - 1;

  const handleSelect = (optionId: string) => {
    if (feedback !== null) return;
    setSelected(optionId);
    const isCorrect = optionId === question.answer;
    setFeedback(isCorrect ? "correct" : "wrong");
    setAnswers((prev) => [
      ...prev,
      { questionId: question.id, selectedOption: optionId, isCorrect },
    ]);
  };

  const handleNext = () => {
    if (isLast) {
      onFinish([...answers]);
    } else {
      setQIndex((i) => i + 1);
      setSelected(null);
      setFeedback(null);
    }
  };

  const section = question.section;
  const prevSection = qIndex > 0 ? questions[qIndex - 1].section : section;
  const sectionChanged = section !== prevSection;

  return (
    <section className="relative z-10 mx-auto w-full max-w-2xl px-4 pt-24 pb-16">
      {sectionChanged && (
        <div className="border-line border-b pb-2 mb-6">
          <div className="flex items-center gap-2">
            <span className="bg-acid inline-block size-2.5" />
            <span className="text-accent font-mono text-xs tracking-[0.2em] uppercase">
              {section}
            </span>
          </div>
        </div>
      )}

      <div className="text-dim font-mono text-xs mb-6">
        {qIndex + 1} / {questions.length}
        <div className="mt-1 h-1 w-full bg-line">
          <div
            className="h-full bg-acid transition-all duration-300"
            style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="text-paper text-lg font-medium leading-relaxed mb-6">
        {question.stem}
      </h2>

      <div className="space-y-3">
        {options.map((opt) => {
          let cls =
            "option-card border-line bg-ink-2/40 border p-4 cursor-pointer transition-all ";

          if (feedback !== null) {
            if (opt.id === question.answer) {
              cls += "border-acid bg-acid/12 answer-win ring-1 ring-acid ";
            } else if (opt.id === selected && !answers[answers.length - 1]?.isCorrect) {
              cls += "border-danger/70 picked-ring ";
            } else {
              cls += "opacity-40 ";
            }
          } else {
            cls += "hover:border-accent hover:bg-ink-2/70 ";
          }

          return (
            <div
              key={opt.id}
              className={cls}
              onClick={() => handleSelect(opt.id)}
            >
              <span className="text-dim font-mono text-xs mr-3">{opt.id}.</span>
              <span className="text-paper text-sm">{opt.text}</span>
            </div>
          );
        })}
      </div>

      {feedback !== null && (
        <div className="border-line bg-ink-2/40 mt-6 border p-4">
          <p className="text-accent font-mono text-xs tracking-wider mb-2">
            {feedback === "correct" ? "✓ 正确" : "✗ 错了"}
          </p>
          <p className="text-dim text-sm leading-relaxed">
            {question.explanation}
          </p>
        </div>
      )}
      {feedback !== null && (
        <button
          onClick={handleNext}
          className="bg-acid text-night mt-6 w-full py-3 font-mono text-sm font-bold tracking-[0.2em] uppercase transition-all hover:shadow-[0_0_0_1.5px_var(--color-accent),0_16px_48px_-16px_var(--color-accent)]"
        >
          {isLast ? "查看结果" : "下一题"}
        </button>
      )}
    </section>
  );
}
