"use client";

import React, { useState } from "react";
import { QuestionItem } from "@/lib/questions-data";

interface QuizStepProps {
  studentName: string;
  questions: QuestionItem[];
  onSubmit: (answers: Array<{ questionId: string; selectedAnswer: string }>) => void;
  onBackToWelcome: () => void;
}

export default function QuizStep({
  studentName,
  questions,
  onSubmit,
  onBackToWelcome,
}: QuizStepProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answersMap, setAnswersMap] = useState<Record<string, string>>({});

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const selectedOptionId = currentQuestion ? answersMap[currentQuestion.id] : undefined;

  const handleSelectOption = (optionId: string) => {
    setAnswersMap((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Completed all questions
      const formattedAnswers = Object.entries(answersMap).map(([questionId, selectedAnswer]) => ({
        questionId,
        selectedAnswer,
      }));
      onSubmit(formattedAnswers);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      onBackToWelcome();
    }
  };

  if (!currentQuestion) {
    return <div className="text-center py-12 text-slate-400">جاري تحميل بنك الأسئلة...</div>;
  }

  const isOptionSelected = Boolean(selectedOptionId);
  const isLastQuestion = currentIndex === totalQuestions - 1;

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      {/* Top Header & Progress */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
          <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
            <span>الطالب:</span>
            <span className="text-white">{studentName}</span>
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-200 border border-slate-700">
            السؤال {currentIndex + 1} من {totalQuestions}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-800/80 rounded-full h-2.5 overflow-hidden border border-slate-700/50">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-700/70 shadow-2xl space-y-6">
        {/* Category Pill */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold px-3 py-1 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
            {currentQuestion.category}
          </span>
        </div>

        {/* Question Title */}
        <h2 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
          {currentQuestion.question}
        </h2>

        {/* Options List */}
        <div className="space-y-3 pt-2">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelectOption(option.id)}
                className={`w-full text-right p-4 sm:p-5 rounded-xl border transition-all duration-200 flex items-start gap-3.5 cursor-pointer ${
                  isSelected
                    ? "bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-500/10 ring-1 ring-cyan-500 text-white"
                    : "bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/70 hover:border-slate-700 hover:text-slate-100"
                }`}
              >
                <div
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm ${
                    isSelected
                      ? "bg-cyan-500 text-slate-950 font-bold"
                      : "bg-slate-800 text-slate-300 border border-slate-700"
                  }`}
                >
                  {option.icon || (isSelected ? "✓" : "○")}
                </div>

                <div className="flex-1">
                  <p className="text-sm sm:text-base leading-relaxed font-medium">
                    {option.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={handlePrev}
          className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-400 bg-slate-900/80 border border-slate-800 hover:bg-slate-800 hover:text-slate-200 transition cursor-pointer"
        >
          {currentIndex === 0 ? "← العودة للرئيسية" : "السابق"}
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={!isOptionSelected}
          className={`px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition duration-200 flex items-center gap-2 cursor-pointer ${
            isOptionSelected
              ? "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-lg shadow-cyan-600/20"
              : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50"
          }`}
        >
          <span>{isLastQuestion ? "إرسال وتحليل النتائج بالذكاء الاصطناعي 🤖" : "السؤال التالي ←"}</span>
        </button>
      </div>
    </div>
  );
}
