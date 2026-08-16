"use client";

import React from "react";

interface ProcessingStepProps {
  studentName: string;
}

export default function ProcessingStep({ studentName }: ProcessingStepProps) {
  return (
    <div className="max-w-xl mx-auto py-16 text-center space-y-8 animate-fade-in">
      {/* Animated AI Core Icon */}
      <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-cyan-500/20 animate-ping opacity-60"></div>
        <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-xl shadow-cyan-500/30 text-3xl border border-cyan-300/40">
          🤖
        </div>
      </div>

      {/* Main Status Text */}
      <div className="space-y-3">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          جاري معالجة تفضيلاتك الدراسية...
        </h2>
        <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
          يقوم الذكاء الاصطناعي الآن بقراءة إجاباتك يا <span className="text-cyan-400 font-semibold">{studentName}</span>، لتحديد الأسلوب الأقرب وتوليد توصيات وخطة مذاكرة مخصصة لك.
        </p>
      </div>

      {/* Realistic Loader Bar */}
      <div className="max-w-xs mx-auto space-y-2">
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 w-full animate-pulse rounded-full"></div>
        </div>
        <p className="text-[11px] text-slate-400">لحظات قليلة وسيكون تقريرك جاهزاً</p>
      </div>
    </div>
  );
}
