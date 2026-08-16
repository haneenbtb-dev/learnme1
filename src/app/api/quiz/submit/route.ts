import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { calculateQuizScores } from "@/lib/scoring";
import { generateAIAnalysis } from "@/lib/ai-service";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { studentName, answers } = body;

    if (!studentName || typeof studentName !== "string" || studentName.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "يرجى كتابة اسم الطالب أولاً" },
        { status: 400 }
      );
    }

    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return NextResponse.json(
        { success: false, error: "يرجى الإجابة على الأسئلة أولاً" },
        { status: 400 }
      );
    }

    const cleanName = studentName.trim();

    // 1. Calculate Scores and Build Structured Profile
    const scoring = calculateQuizScores(answers);

    // 2. Generate Real AI Analysis (or high-fidelity dynamic fallback)
    const analysis = await generateAIAnalysis(cleanName, scoring);

    // 3. Persist in Prisma / SQLite Database
    // Ensure all quiz questions exist in the database to satisfy foreign key constraints
    const existingQuestionsCount = await prisma.quizQuestion.count();
    if (existingQuestionsCount < 10) {
      const { QUIZ_QUESTIONS } = await import("@/lib/questions-data");
      for (const q of QUIZ_QUESTIONS) {
        await prisma.quizQuestion.upsert({
          where: { id: q.id },
          update: {},
          create: {
            id: q.id,
            question: q.question,
            category: q.category,
            options: JSON.stringify(q.options),
          },
        });
      }
    }

    let user = await prisma.user.findFirst({
      where: { name: cleanName },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name: cleanName,
          isGuest: true,
        },
      });
    }

    const attempt = await prisma.quizAttempt.create({
      data: {
        userId: user.id,
        completedAt: new Date(),
        answers: {
          create: answers.map((a: { questionId: string; selectedAnswer: string }) => ({
            questionId: a.questionId,
            selectedAnswer: a.selectedAnswer,
          })),
        },
      },
    });

    const savedAnalysis = await prisma.aIAnalysis.create({
      data: {
        userId: user.id,
        attemptId: attempt.id,
        primaryStyle: analysis.primaryStyle,
        confidenceScore: analysis.confidenceScore,
        secondaryStyles: JSON.stringify(analysis.secondaryStyles),
        strengths: JSON.stringify(analysis.strengths),
        weaknesses: JSON.stringify(analysis.weaknesses),
        recommendedMethods: JSON.stringify(analysis.recommendedMethods),
        methodsToAvoid: JSON.stringify(analysis.methodsToAvoid),
        studySessionPlan: JSON.stringify(analysis.studySessionPlan),
        explanation: analysis.explanation,
      },
    });

    return NextResponse.json({
      success: true,
      attemptId: attempt.id,
      analysisId: savedAnalysis.id,
      studentName: cleanName,
      scoring,
      analysis,
    });
  } catch (error: unknown) {
    console.error("Error processing quiz submission:", error);
    const errorMessage = error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء معالجة الاختبار";
    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}
