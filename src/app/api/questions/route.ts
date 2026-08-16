import { NextResponse } from "next/server";
import { QUIZ_QUESTIONS } from "@/lib/questions-data";

export async function GET() {
  return NextResponse.json({
    success: true,
    count: QUIZ_QUESTIONS.length,
    questions: QUIZ_QUESTIONS,
  });
}
