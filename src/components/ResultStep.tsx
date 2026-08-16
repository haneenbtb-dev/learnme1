"use client";

import React, { useState } from "react";
import { AIAnalysisOutput } from "@/lib/ai-service";
import { ScoringResult } from "@/lib/scoring";

interface ResultStepProps {
  studentName: string;
  analysis: AIAnalysisOutput;
  scoring: ScoringResult;
  onRetake: () => void;
}

export default function ResultStep({
  studentName,
  analysis,
  scoring,
  onRetake,
}: ResultStepProps) {
  const [activeTab, setActiveTab] = useState<"recommendations" | "sessionPlan" | "strengths">("recommendations");

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-fade-in pb-12">
      {/* Top Hero Banner */}
      <div className="glass-card p-6 sm:p-10 rounded-3xl border border-cyan-500/30 shadow-2xl relative overflow-hidden space-y-6">
        {/* Background glow circle */}
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

        <div className="relative space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
              <span>✨</span> ملفك الدراسي الذكي
            </div>

            <div className="text-xs text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
              طالب: <span className="text-slate-100 font-semibold">{studentName}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              أسلوب المذاكرة الأقرب لك:{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                {analysis.primaryStyle}
              </span>
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
              بناءً على إجاباتك وتحليلك الدراسي، تم استنتاج تفضيلاتك الأقرب لمساعدتك على اختيار أفضل طرق المذاكرة الفعالة.
            </p>
          </div>

          {/* Non-rigid disclaimer */}
          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 text-[12px] text-slate-400 flex items-start gap-2.5">
            <span className="text-cyan-400 text-sm mt-0.5">💡</span>
            <p>
              <span className="font-semibold text-slate-300">تنبيه معرفي:</span> هذه النتيجة تمثل تفضيلك الدراسي الأقرب والأكثر راحة لك حالياً بناءً على إجاباتك، وليست قالباً ثابتاً، ويمكنك دائماً دمج أكثر من أسلوب بحسب طبيعة المادة.
            </p>
          </div>
        </div>
      </div>

      {/* Style Distribution Breakdown */}
      <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <span>📊</span> توزيع تفضيلات أساليب التعلم لديك
          </h2>
          <span className="text-xs text-slate-400 font-medium">نسب تقريبية بناءً على خياراتك</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {scoring.breakdown.map((item) => (
            <div
              key={item.style}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2.5"
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-slate-200">
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                <span className="text-cyan-400 font-bold font-mono text-sm">{item.percentage}%</span>
              </div>

              {/* Progress track */}
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Personalized Insight Card */}
      <div className="glass-card p-6 sm:p-8 rounded-2xl border border-cyan-500/20 bg-gradient-to-b from-slate-900/90 to-slate-950/90 space-y-4 relative shadow-lg">
        <div className="flex items-center gap-2.5 text-cyan-400 text-sm font-bold">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-base">
            🤖
          </span>
          <h3>تحليل ورؤية الذكاء الاصطناعي المخصصة لك</h3>
        </div>

        <div className="text-sm text-slate-200 leading-relaxed space-y-3 bg-slate-900/40 p-4 rounded-xl border border-slate-800/70">
          <p className="whitespace-pre-line font-medium">{analysis.explanation}</p>
        </div>
      </div>

      {/* Interactive Tabs: Recommendations / Plan / Strengths */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <button
            type="button"
            onClick={() => setActiveTab("recommendations")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === "recommendations"
                ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <span>🎯</span> التوصيات الدراسية المخصصة ({analysis.recommendedMethods?.length || 0})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("sessionPlan")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === "sessionPlan"
                ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <span>⏱️</span> خطة جلسة المذاكرة المثالية
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("strengths")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === "strengths"
                ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <span>💪</span> نقاط القوة والتحديات
          </button>
        </div>

        {/* Tab 1: Recommendations */}
        {activeTab === "recommendations" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
            {analysis.recommendedMethods?.map((rec, idx) => (
              <div
                key={idx}
                className="glass-card p-5 rounded-2xl border border-slate-800 glass-card-hover space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{rec.icon}</span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {rec.tag}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-100">{rec.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{rec.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Study Session Plan */}
        {activeTab === "sessionPlan" && analysis.studySessionPlan && (
          <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <span>⏱️</span> {analysis.studySessionPlan.duration || "خطة جلسة المذاكرة (50 دقيقة)"}
              </h3>
              <span className="text-xs text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800">
                مبنية وفق تفضيلاتك
              </span>
            </div>

            <div className="space-y-4">
              {analysis.studySessionPlan.phases?.map((phase) => (
                <div
                  key={phase.step}
                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 border border-blue-500/30 text-lg">
                    {phase.icon}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-100">
                        الخطوة {phase.step}: {phase.title}
                      </h4>
                      <span className="text-xs font-mono text-cyan-400 bg-slate-800 px-2 py-0.5 rounded">
                        {phase.time}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{phase.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Strengths & Pitfalls */}
        {activeTab === "strengths" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fade-in">
            {/* Strengths */}
            <div className="glass-card p-5 sm:p-6 rounded-2xl border border-emerald-500/20 bg-gradient-to-b from-slate-900 to-slate-950 space-y-4">
              <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                <span>✨</span> أبرز نقاط قوتك الإدراكية
              </h3>
              <ul className="space-y-2.5">
                {analysis.strengths?.map((st, i) => (
                  <li key={i} className="text-xs text-slate-200 flex items-start gap-2 leading-relaxed">
                    <span className="text-emerald-400 text-sm font-bold mt-0.5">✓</span>
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pitfalls to Avoid */}
            <div className="glass-card p-5 sm:p-6 rounded-2xl border border-rose-500/20 bg-gradient-to-b from-slate-900 to-slate-950 space-y-4">
              <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2">
                <span>⚠️</span> ممارسات دراسية يُنصح بتجنبها
              </h3>
              <div className="space-y-3">
                {analysis.methodsToAvoid?.map((pit, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
                    <h4 className="text-xs font-bold text-rose-300">{pit.title}</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{pit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action / Retake */}
      <div className="text-center pt-4">
        <button
          type="button"
          onClick={onRetake}
          className="px-6 py-3 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 border border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-slate-600 transition cursor-pointer"
        >
          🔄 إعادة التقييم من جديد
        </button>
      </div>
    </div>
  );
}
