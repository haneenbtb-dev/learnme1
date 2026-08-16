"use client";

import React, { useState } from "react";

interface WelcomeStepProps {
  onStart: (name: string) => void;
}

export default function WelcomeStep({ onStart }: WelcomeStepProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("يرجى كتابة اسمك للمتابعة وبناء ملفك الدراسي");
      return;
    }
    setError("");
    onStart(name.trim());
  };

  const learningStylesOverview = [
    {
      title: "الأسلوب البصري",
      desc: "تفضيل الخرائط الذهنية، المخططات، والترميز اللوني لتثبيت الأفكار.",
      icon: "👁️",
      accent: "from-blue-500/20 to-cyan-500/10 border-blue-500/30 text-blue-400",
    },
    {
      title: "الأسلوب التطبيقي",
      desc: "الاستيعاب الأسرع عبر التجربة الفعلية وحل المسائل والممارسة المباشرة.",
      icon: "🧩",
      accent: "from-teal-500/20 to-emerald-500/10 border-teal-500/30 text-teal-400",
    },
    {
      title: "الأسلوب القرائي والكتابي",
      desc: "التركيز على تلخيص النصوص، القوائم، وإعادة صياغة المفاهيم كتابياً.",
      icon: "✍️",
      accent: "from-indigo-500/20 to-purple-500/10 border-indigo-500/30 text-indigo-400",
    },
    {
      title: "الأسلوب السمعي والنقاشي",
      desc: "ترسيخ المفاهيم بالشرح الصوتي، المناقشات، وتقنية فاينمان السمعية.",
      icon: "🗣️",
      accent: "from-amber-500/20 to-yellow-500/10 border-amber-500/30 text-amber-400",
    },
  ];

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Hero Intro */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
          <span className="text-sm">✨</span> تحليل ذكي لتفضيلات الاستذكار
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
          كيف تدرس وتتعلم <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">بأعلى كفاءة؟</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          أجب عن <span className="text-cyan-400 font-semibold">10 أسئلة سريعة</span> حول مواقفك الدراسية الواقعية، ودع الذكاء الاصطناعي يحلل ملفك ويقدم لك الأسلوب الأقرب وتوصيات مخصصة لجلسات مذاكرة أكثر فاعلية.
        </p>
      </div>

      {/* Name Input Box */}
      <div className="max-w-md mx-auto">
        <form
          onSubmit={handleSubmit}
          className="glass-card p-6 sm:p-8 rounded-2xl shadow-xl shadow-slate-950/50 space-y-5 border border-slate-700/60"
        >
          <div className="space-y-2 text-right">
            <label htmlFor="studentName" className="block text-sm font-semibold text-slate-200">
              ما هو اسمك؟ <span className="text-cyan-400">*</span>
            </label>
            <p className="text-xs text-slate-400">سنستخدم اسمك لتخصيص تقرير الذكاء الاصطناعي وخطة المذاكرة لك.</p>
            <input
              id="studentName"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder="مثال: منال، أحمد، سارة..."
              className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition text-sm"
              autoFocus
            />
            {error && <p className="text-xs text-rose-400 mt-1 font-medium">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-lg shadow-cyan-600/25 transition duration-200 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>ابدأ استكشاف أسلوبك الدراسي</span>
            <span className="transition-transform group-hover:-translate-x-1">←</span>
          </button>

          <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400 pt-1">
            <span>⏱️ يستغرق 3 دقائق</span>
            <span>•</span>
            <span>🎯 10 مواقف دراسية</span>
            <span>•</span>
            <span>🤖 تحليل AI فوري</span>
          </div>
        </form>
      </div>

      {/* Learning Styles Grid Preview */}
      <div className="space-y-4 max-w-4xl mx-auto pt-6">
        <h2 className="text-center text-xs font-bold uppercase tracking-wider text-slate-400">
          الأنماط والتفضيلات التي يستكشفها النظام
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {learningStylesOverview.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border bg-gradient-to-b ${item.accent} backdrop-blur-sm space-y-2`}
            >
              <div className="text-2xl">{item.icon}</div>
              <h3 className="text-sm font-bold text-slate-100">{item.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
