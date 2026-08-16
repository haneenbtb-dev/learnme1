import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const attempt = await prisma.quizAttempt.findUnique({
      where: { id },
      include: {
        user: true,
        answers: {
          include: {
            question: true,
          },
        },
        analyses: {
          orderBy: { createdAt: "desc" },
          take: 1,
        },
      },
    });

    if (!attempt) {
      return NextResponse.json(
        { success: false, error: "المحاولة غير موجودة" },
        { status: 404 }
      );
    }

    const latestAnalysis = attempt.analyses[0];
    let analysisData = null;

    if (latestAnalysis) {
      analysisData = {
        primaryStyle: latestAnalysis.primaryStyle,
        confidenceScore: latestAnalysis.confidenceScore,
        secondaryStyles: JSON.parse(latestAnalysis.secondaryStyles || "[]"),
        strengths: JSON.parse(latestAnalysis.strengths || "[]"),
        weaknesses: JSON.parse(latestAnalysis.weaknesses || "[]"),
        recommendedMethods: JSON.parse(latestAnalysis.recommendedMethods || "[]"),
        methodsToAvoid: JSON.parse(latestAnalysis.methodsToAvoid || "[]"),
        studySessionPlan: JSON.parse(latestAnalysis.studySessionPlan || "{}"),
        explanation: latestAnalysis.explanation,
      };
    }

    return NextResponse.json({
      success: true,
      studentName: attempt.user.name,
      attemptId: attempt.id,
      completedAt: attempt.completedAt,
      analysis: analysisData,
    });
  } catch (error: unknown) {
    console.error("Error fetching attempt result:", error);
    const errorMessage = error instanceof Error ? error.message : "خطأ أثناء استرجاع النتيجة";
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
