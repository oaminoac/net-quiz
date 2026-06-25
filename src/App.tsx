import { useState } from "react";
import CursorGlow from "./components/CursorGlow";
import Header from "./components/Header";
import LandingPage from "./components/LandingPage";
import QuizPage from "./components/QuizPage";
import ResultPage from "./components/ResultPage";
import type { AnswerRecord, Phase } from "./types";

export default function App() {
  const [phase, setPhase] = useState<Phase>("landing");
  const [selfRating, setSelfRating] = useState(5);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);

  const handleStart = (rating: number) => {
    setSelfRating(rating);
    setPhase("quiz");
  };

  const handleFinish = (records: AnswerRecord[]) => {
    setAnswers(records);
    setPhase("result");
  };

  const handleRestart = () => {
    setPhase("landing");
    setAnswers([]);
  };

  return (
    <div className="bg-blueprint relative min-h-[100dvh]">
      <CursorGlow />
      <Header />
      <main>
        {phase === "landing" && <LandingPage onStart={handleStart} />}
        {phase === "quiz" && <QuizPage onFinish={handleFinish} />}
        {phase === "result" && (
          <ResultPage
            answers={answers}
            selfRating={selfRating}
            onRestart={handleRestart}
          />
        )}
      </main>
    </div>
  );
}
