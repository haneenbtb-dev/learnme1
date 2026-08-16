import { QUIZ_QUESTIONS, QuestionItem, QuestionOption } from "./questions-data";

export interface StyleScore {
  style: "visual" | "kinesthetic" | "reading_writing" | "auditory";
  label: string;
  count: number;
  percentage: number;
  icon: string;
  color: string;
  badge: string;
}

export interface ScoringResult {
  primaryStyleKey: "visual" | "kinesthetic" | "reading_writing" | "auditory";
  primaryStyleLabel: string;
  confidenceScore: number;
  breakdown: StyleScore[];
  secondaryStyles: StyleScore[];
  answersSummary: Array<{
    questionId: string;
    category: string;
    question: string;
    selectedOption: QuestionOption;
  }>;
}

export const STYLE_CONFIG: Record<
  "visual" | "kinesthetic" | "reading_writing" | "auditory",
  { label: string; icon: string; color: string; badge: string }
> = {
  visual: {
    label: "الأسلوب البصري (Visual)",
    icon: "👁️",
    color: "#0284C7", // Sky blue
    badge: "تعلّم بصري ومخططات",
  },
  kinesthetic: {
    label: "الأسلوب التطبيقي والحركي (Kinesthetic)",
    icon: "🧩",
    color: "#0D9488", // Teal
    badge: "ممارسة وتجربة عملية",
  },
  reading_writing: {
    label: "الأسلوب القرائي والكتابي (Reading/Writing)",
    icon: "✍️",
    color: "#6366F1", // Indigo
    badge: "تلخيص وتدوين نصوص",
  },
  auditory: {
    label: "الأسلوب السمعي والنقاشي (Auditory)",
    icon: "🗣️",
    color: "#D97706", // Amber
    badge: "استماع وشرح صوتي",
  },
};

export function calculateQuizScores(
  answers: Array<{ questionId: string; selectedAnswer: string }>
): ScoringResult {
  const counts: Record<"visual" | "kinesthetic" | "reading_writing" | "auditory", number> = {
    visual: 0,
    kinesthetic: 0,
    reading_writing: 0,
    auditory: 0,
  };

  const answersSummary: ScoringResult["answersSummary"] = [];

  answers.forEach((ans) => {
    const question = QUIZ_QUESTIONS.find((q) => q.id === ans.questionId);
    if (!question) return;

    const opt = question.options.find((o) => o.id === ans.selectedAnswer);
    if (!opt) return;

    counts[opt.style] += 1;
    answersSummary.push({
      questionId: question.id,
      category: question.category,
      question: question.question,
      selectedOption: opt,
    });
  });

  const total = answers.length || 1;

  const breakdown: StyleScore[] = (
    Object.keys(counts) as Array<"visual" | "kinesthetic" | "reading_writing" | "auditory">
  ).map((key) => {
    const count = counts[key];
    const percentage = Math.round((count / total) * 100);
    const cfg = STYLE_CONFIG[key];
    return {
      style: key,
      label: cfg.label,
      count,
      percentage,
      icon: cfg.icon,
      color: cfg.color,
      badge: cfg.badge,
    };
  });

  // Sort descending by score
  breakdown.sort((a, b) => b.percentage - a.percentage);

  const primary = breakdown[0];
  const secondary = breakdown.slice(1);

  // Confidence score is between 0.70 and 0.98 based on margin
  const margin = (primary.percentage - (secondary[0]?.percentage || 0)) / 100;
  const confidenceScore = Math.min(0.98, Math.max(0.72, 0.75 + margin * 0.4));

  return {
    primaryStyleKey: primary.style,
    primaryStyleLabel: primary.label,
    confidenceScore: Math.round(confidenceScore * 100) / 100,
    breakdown,
    secondaryStyles: secondary,
    answersSummary,
  };
}
