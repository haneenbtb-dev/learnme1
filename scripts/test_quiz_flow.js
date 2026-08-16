// Test database persistence and relations
const { PrismaClient } = require("@prisma/client");

async function runTest() {
  console.log("=== بدء اختبار التحقق من المنطق وقاعدة البيانات ===");

  const prisma = new PrismaClient();

  try {
    // 1. Verify QuizQuestion count
    const questionsCount = await prisma.quizQuestion.count();
    console.log(`✓ عدد الأسئلة في بنك الأسئلة: ${questionsCount}`);
    if (questionsCount !== 10) {
      throw new Error(`Expected 10 questions, found ${questionsCount}`);
    }

    // 2. Test User creation
    const testStudentName = "منال التجريبية";
    let user = await prisma.user.findFirst({ where: { name: testStudentName } });
    if (!user) {
      user = await prisma.user.create({
        data: { name: testStudentName, isGuest: true },
      });
    }
    console.log(`✓ تم إنشاء/التحقق من المستخدم: ${user.name} (${user.id})`);

    // 3. Test Quiz Attempt & Answer insertion
    const mockAnswers = [
      { questionId: "q1", selectedAnswer: "q1_a" }, // visual
      { questionId: "q2", selectedAnswer: "q2_a" }, // visual
      { questionId: "q3", selectedAnswer: "q3_a" }, // visual
      { questionId: "q4", selectedAnswer: "q4_a" }, // visual
      { questionId: "q5", selectedAnswer: "q5_b" }, // kinesthetic
      { questionId: "q6", selectedAnswer: "q6_b" }, // kinesthetic
      { questionId: "q7", selectedAnswer: "q7_a" }, // visual
      { questionId: "q8", selectedAnswer: "q8_c" }, // reading
      { questionId: "q9", selectedAnswer: "q9_d" }, // auditory
      { questionId: "q10", selectedAnswer: "q10_a" }, // visual
    ];

    const attempt = await prisma.quizAttempt.create({
      data: {
        userId: user.id,
        completedAt: new Date(),
        answers: {
          create: mockAnswers,
        },
      },
      include: { answers: true },
    });
    console.log(`✓ تم إنشاء محاولة الاختبار بنجاح: ${attempt.id} بعدد إجابات: ${attempt.answers.length}`);

    // 4. Test AIAnalysis insertion
    const mockAnalysis = {
      primaryStyle: "الأسلوب البصري (Visual)",
      confidenceScore: 0.88,
      secondaryStyles: JSON.stringify([
        { style: "kinesthetic", label: "الأسلوب التطبيقي", percentage: 20 },
      ]),
      strengths: JSON.stringify(["سرعة استحضار المخططات", "مهارة الترميز اللوني"]),
      weaknesses: JSON.stringify(["التشتت عند قراءة نصوص طويلة"]),
      recommendedMethods: JSON.stringify([
        { title: "الخرائط الذهنية الملونة", description: "رسم المخططات الشجرية", icon: "🧠", tag: "حفظ" }
      ]),
      methodsToAvoid: JSON.stringify([
        { title: "القراءة المتصلة دون رسم", description: "تفقدك التركيز بسرعة" }
      ]),
      studySessionPlan: JSON.stringify({ duration: "50 دقيقة", phases: [] }),
      explanation: "أهلاً يا منال التجريبية، أظهر تحليلك أنك تميلين للأسلوب البصري.",
    };

    const savedAnalysis = await prisma.aIAnalysis.create({
      data: {
        userId: user.id,
        attemptId: attempt.id,
        ...mockAnalysis,
      },
    });

    console.log(`✓ تم حفظ تحليل الـ AI بنجاح: ${savedAnalysis.id}`);

    // 5. Query full attempt with relations
    const fullAttempt = await prisma.quizAttempt.findUnique({
      where: { id: attempt.id },
      include: { user: true, answers: true, analyses: true },
    });

    console.log(`✓ تم استرجاع التقرير الكامل للطالب: ${fullAttempt.user.name}`);
    console.log(`✓ النمط المسجل: ${fullAttempt.analyses[0].primaryStyle}`);
    console.log(`✓ التفسير: ${fullAttempt.analyses[0].explanation}`);

    console.log("\n🎉 جميع اختبارات المنطق والبيانات تمت بنجاح وبأعلى دقة!");
  } finally {
    await prisma.$disconnect();
  }
}

runTest().catch((e) => {
  console.error("Test failed:", e);
  process.exit(1);
});
