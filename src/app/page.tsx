"use client";

import React, { useState, useEffect } from "react";
import WelcomeStep from "@/components/WelcomeStep";
import QuizStep from "@/components/QuizStep";
import ProcessingStep from "@/components/ProcessingStep";
import ResultStep from "@/components/ResultStep";
import { QUIZ_QUESTIONS, QuestionItem } from "@/lib/questions-data";
import { AIAnalysisOutput } from "@/lib/ai-service";
import { ScoringResult } from "@/lib/scoring";

type AppStep = "welcome" | "quiz" | "processing" | "result";

export default function HomePage() {
  const [step, setStep] = useState<AppStep>("welcome");
  const [studentName, setStudentName] = useState("");
  const [questions, setQuestions] = useState<QuestionItem[]>(QUIZ_QUESTIONS);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisOutput | null>(null);
  const [scoringResult, setScoringResult] = useState<ScoringResult | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch latest questions from API if available
  useEffect(() => {
    async function loadQuestions() {
      try {
        const res = await fetch("/api/questions");
        const data = await res.json();
        if (data.success && data.questions?.length) {
          setQuestions(data.questions);
        }
      } catch {
        // Fallback to local QUIZ_QUESTIONS
      }
    }
    loadQuestions();
  }, []);

  const handleStart = (name: string) => {
    setStudentName(name);
    setErrorMessage("");
    setStep("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (answers: Array<{ questionId: string; selectedAnswer: string }>) => {
    setStep("processing");
    setErrorMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });

    try {
      const res = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName,
          answers,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "تعذر إكمال التحليل، يرجى المحاولة مرة أخرى.");
      }

      setAnalysisResult(data.analysis);
      setScoringResult(data.scoring);
      setStep("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: unknown) {
      console.error(err);
      const msg = err instanceof Error ? err.message : "حدث خطأ غير متوقع أثناء معالجة الاختبار";
      setErrorMessage(msg);
      setStep("quiz");
    }
  };

  const handleRetake = () => {
    setAnalysisResult(null);
    setScoringResult(null);
    setErrorMessage("");
    setStep("welcome");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      {errorMessage && (
        <div className="mb-6 p-4 rounded-xl bg-rose-950/70 border border-rose-800/80 text-rose-200 text-xs sm:text-sm text-center">
          ⚠️ {errorMessage}
        </div>
      )}

      {step === "welcome" && <WelcomeStep onStart={handleStart} />}

      {step === "quiz" && (
        <QuizStep
          studentName={studentName}
          questions={questions}
          onSubmit={handleSubmit}
          onBackToWelcome={() => setStep("welcome")}
        />
      )}

      {step === "processing" && <ProcessingStep studentName={studentName} />}

      {step === "result" && analysisResult && scoringResult && (
        <ResultStep
          studentName={studentName}
          analysis={analysisResult}
          scoring={scoringResult}
          onRetake={handleRetake}
        />
      )}
    </div>
  );
}
