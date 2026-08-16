import OpenAI from "openai";
import { ScoringResult } from "./scoring";

export interface AIAnalysisOutput {
  primaryStyle: string;
  confidenceScore: number;
  secondaryStyles: Array<{
    style: string;
    label: string;
    percentage: number;
    icon: string;
    color: string;
  }>;
  explanation: string;
  strengths: string[];
  weaknesses: string[];
  recommendedMethods: Array<{
    title: string;
    description: string;
    icon: string;
    tag: string;
  }>;
  methodsToAvoid: Array<{
    title: string;
    description: string;
  }>;
  studySessionPlan: {
    duration: string;
    phases: Array<{
      step: number;
      time: string;
      title: string;
      action: string;
      icon: string;
    }>;
  };
  isAIGenerated: boolean;
}

export async function generateAIAnalysis(
  studentName: string,
  scoring: ScoringResult
): Promise<AIAnalysisOutput> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (apiKey) {
    try {
      const openai = new OpenAI({ apiKey });
      const prompt = `
أنت خبير تربوي واستشاري تعلم ذكي لمنصة «نَمَط AI». 
المهمة: تحليل إجابات الطالب «${studentName}» على أسئلة تفضيلات وطرق المذاكرة واستنتاج «الأسلوب الأقرب للتعلم والمذاكرة» بناءً على إجاباته الواقعية، مع تقديم تفسير دقيق وتوصيات عملية مخصصة له بالاسم.

ملاحظة هامة جدًا: لا تقدم النتيجة كنمط تعلم جامد أو ثابت، بل كـ «الأسلوب الأقرب والأكثر راحة لك حاليًا بناءً على تفضيلاتك وإجاباتك».

بيانات الطالب وإجاباته:
- اسم الطالب: ${studentName}
- النمط الأعلى تقديرًا: ${scoring.primaryStyleLabel}
- توزيع النسب التقديرية: ${JSON.stringify(scoring.breakdown.map((b) => `${b.label}: ${b.percentage}%`))}
- تفاصيل إجابات الطالب على المواقف الدراسية:
${scoring.answersSummary
  .map(
    (a, i) =>
      `${i + 1}. في موقف [${a.category}]: السؤال "${a.question}" ➔ اختار الطالب: "${a.selectedOption.text}" (ينتمي للأسلوب: ${a.selectedOption.style})`
  )
  .join("\n")}

المطلوب: توليد رد بصيغة JSON حصراً باللغة العربية الفصحى السلسة والمحفزة بالبنية التالية:
{
  "primaryStyle": "${scoring.primaryStyleLabel}",
  "explanation": "فقرة مخصصة تخاطب ${studentName} مباشرة باسمه/اسمها، تشرح لماذا هذا الأسلوب هو الأقرب بناءً على خياراته المحددة التي اختارها في المواقف (دون تكرار آلي)، وكيف يستفيد من دمجه مع أسلوبه الثانوي.",
  "strengths": [
    "نقطة قوة إدراكية حقيقية مستخلصة من خياراته",
    "نقطة قوة ثانية",
    "نقطة قوة ثالثة"
  ],
  "weaknesses": [
    "تحدٍ محتمل قد يواجهه في طرق المذاكرة التقليدية بناءً على تفضيلاته",
    "تحدٍ ثانٍ وكيفية تجاوزه"
  ],
  "recommendedMethods": [
    {
      "title": "اسم الاستراتيجية أو الطريقة",
      "description": "شرح عملي خطوة بخطوة لكيفية تطبيقها في المذاكرة اليومية",
      "icon": "أيقونة إيموجي مناسبة",
      "tag": "تصنيف مثل: حفظ / فهم / تركيز / تلخيص"
    },
    {
      "title": "استراتيجية ثانية",
      "description": "شرح عملي",
      "icon": "إيموجي",
      "tag": "تصنيف"
    },
    {
      "title": "استراتيجية ثالثة",
      "description": "شرح عملي",
      "icon": "إيموجي",
      "tag": "تصنيف"
    },
    {
      "title": "استراتيجية رابعة",
      "description": "شرح عملي",
      "icon": "إيموجي",
      "tag": "تصنيف"
    }
  ],
  "methodsToAvoid": [
    {
      "title": "ممارسة دراسية غير مجدية لأسلوبك",
      "description": "لماذا تستهلك طاقتك وتسبب لك تشتت وكيف تبدلها"
    },
    {
      "title": "ممارسة ثانية",
      "description": "شرح التجنب والبديل"
    }
  ],
  "studySessionPlan": {
    "duration": "جلسة مذاكرة مثالية (50 دقيقة)",
    "phases": [
      {
        "step": 1,
        "time": "0 - 10 د",
        "title": "التهيئة والتحضير البصري/المعرفي",
        "action": "ماذا يفعل الطالب في هذه المرحلة وفق أسلوبه",
        "icon": "🚀"
      },
      {
        "step": 2,
        "time": "10 - 35 د",
        "title": "الاندماج العميق والمعالجة النشطة",
        "action": "كيف يدرس المحتوى الفعلي وفق أسلوبه",
        "icon": "🧠"
      },
      {
        "step": 3,
        "time": "35 - 45 د",
        "title": "التطبيق والتثبيت السريع",
        "action": "كيف يختبر نفسه ويثبت المعلومة",
        "icon": "🎯"
      },
      {
        "step": 4,
        "time": "45 - 50 د",
        "title": "المراجعة الختامية والراحة",
        "action": "خطوة الاسترجاع السريع والمكافأة",
        "icon": "☕"
      }
    ]
  }
}
`;

      const response = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "أنت مرشد أكاديمي وخبير في علم النفس المعرفي واستراتيجيات التعلم الفعال. أجب بتنسيق JSON صالح فقط دون أي شروح إضافية.",
          },
          { role: "user", content: prompt },
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
      });

      const content = response.choices[0]?.message?.content;
      if (content) {
        const parsed = JSON.parse(content);
        return {
          primaryStyle: parsed.primaryStyle || scoring.primaryStyleLabel,
          confidenceScore: scoring.confidenceScore,
          secondaryStyles: scoring.breakdown.map((b) => ({
            style: b.style,
            label: b.label,
            percentage: b.percentage,
            icon: b.icon,
            color: b.color,
          })),
          explanation: parsed.explanation,
          strengths: parsed.strengths || [],
          weaknesses: parsed.weaknesses || [],
          recommendedMethods: parsed.recommendedMethods || [],
          methodsToAvoid: parsed.methodsToAvoid || [],
          studySessionPlan: parsed.studySessionPlan || generateFallbackSessionPlan(scoring.primaryStyleKey),
          isAIGenerated: true,
        };
      }
    } catch (err) {
      console.warn("AI generation failed, falling back to dynamic synthesized profile:", err);
    }
  }

  // Fallback dynamic generator
  return generateDynamicFallback(studentName, scoring);
}

function generateDynamicFallback(studentName: string, scoring: ScoringResult): AIAnalysisOutput {
  const style = scoring.primaryStyleKey;
  const secondary = scoring.secondaryStyles[0];

  const profiles: Record<
    "visual" | "kinesthetic" | "reading_writing" | "auditory",
    {
      explanation: string;
      strengths: string[];
      weaknesses: string[];
      recommendations: Array<{ title: string; description: string; icon: string; tag: string }>;
      pitfalls: Array<{ title: string; description: string }>;
    }
  > = {
    visual: {
      explanation: `أهلاً بك يا ${studentName}! بناءً على إجاباتك وتحليلك الدراسي، أظهرت نتائجك أن أسلوبك الأقرب والأكثر فاعلية في استيعاب المعلومات هو «الأسلوب البصري» بنسبة (${scoring.breakdown.find((b) => b.style === "visual")?.percentage}%)، مع تفضيل مساند لـ (${secondary?.label || "التطبيق العملي"}). يتضح من خياراتك أنك تستحضر المفاهيم بسرعة عند ربطها بالصور والألوان والمخططات الهيكلية، وتشعر بالراحة عند تنظيم بيئة مذاكرتك بصرياً.`,
      strengths: [
        "قدرة عالية على تذكر مواقع المعلومات والرسوم التوضيحية داخل الصفحات والكتب.",
        "استيعاب سريع للعلاقات بين المفاهيم عند تحويلها إلى خرائط ذهنية ورسوم بيانية.",
        "دقة تنظيمية ملحوظة في تدوين الملاحظات باستخدام الألوان والأطر الجذابة.",
        "سرعة التقاط الأفكار العامة من خلال مقاطع الفيديو التعليمية والتجارب المصورة.",
      ],
      weaknesses: [
        "الشعور السريع بالتشتت والإرهاق عند مواجهة كتل نصية طويلة متراصة بدون فواصل أو عناصر بصرية.",
        "صعوبة الاحتفاظ بالمعلومات المنقولة عبر المحاضرات الصوتية الطويلة دون وجود عروض تقديمية مساعدة.",
      ],
      recommendations: [
        {
          title: "تقنية الخرائط الذهنية الملونة (Mind Mapping)",
          description: "حوّل كل فصل دراسي إلى خريطة مفاهيمية شجرية باستخدام 3 ألوان مختلفة لربط الفروع الرئيسية بالتفاصيل.",
          icon: "🧠",
          tag: "تنظيم المفاهيم",
        },
        {
          title: "بطاقات الاستذكار المصورة (Visual Flashcards)",
          description: "صمم بطاقات تحتوي على المصطلح في الأمام، مع رسم رمزي مبسط وتعريف ملون في الخلف لاختبار ذاكرتك البصرية.",
          icon: "🎴",
          tag: "الحفظ السريع",
        },
        {
          title: "نظام التدوين الكورنيلي المعزز بالأشكال (Visual Cornell Notes)",
          description: "قسّم صفحة الملاحظات إلى عمودين، وخصص العمود الجانبي للرموز والأشكال التوضيحية والكلمات المفتاحية الملونة.",
          icon: "✍️",
          tag: "تدوين الملاحظات",
        },
        {
          title: "المحاكاة البصرية واستخدام مقاطع الإنفوجرافيك",
          description: "قبل قراءة درس معقد، ابحث عن فيديو رسومي مدته 3-5 دقائق يعطيك النموذج البصري الكامل للفكرة.",
          icon: "🎬",
          tag: "فهم المواد الصعبة",
        },
      ],
      pitfalls: [
        {
          title: "القراءة المتصلة للكتب دون رسم أو تخطيط",
          description: "قراءة صفحات متتالية بأسلوب تقليدي تفقدك التركيز بسرعة، واظب دائمًا على وضع خطوط وأسهم وتلخيص بصري.",
        },
        {
          title: "الاعتماد الكامل على التسجيلات الصوتية في المراجعة",
          description: "الاستماع فقط دون وجود نص أو مخطط أمامك يقلل من نسبة استرجاعك للمعلومة أثناء الاختبار.",
        },
      ],
    },
    kinesthetic: {
      explanation: `مرحباً يا ${studentName}! تُشير إجاباتك إلى أن أسلوبك الدراسي الأقرب والأكثر إنتاجية هو «الأسلوب التطبيقي والحركي» بنسبة (${scoring.breakdown.find((b) => b.style === "kinesthetic")?.percentage}%)، مدعوماً بـ (${secondary?.label || "التعلم البصري"}). أنت تتعلم بأقصى درجات التركيز عندما تكون عنصراً فاعلاً في المذاكرة: بحل المسائل، خوض التجارب، والتفاعل العملي المباشر بدلاً من القراءة الساكنة.`,
      strengths: [
        "قدرة استثنائية على ترسيخ المعلومات عبر الممارسة الفعلية وحل التدريبات العملية.",
        "فهم عميق لكيفية عمل الأشياء والتطبيقات الواقعية للمفاهيم النظرية.",
        "حماس ومبادرة عالية في المشاريع التطبيقية والتجارب اليدوية ومحاكاة النماذج.",
        "تذكر قوي للخطوات الإجرائية والتسلسل المنطقي عند تجربة المسألة ذاتياً.",
      ],
      weaknesses: [
        "صعوبة الجلوس لفترات طويلة في جلسات قراءة نظرية بحتة دون نشاط عملي.",
        "فقدان الحماس عند غياب الأمثلة التطبيقية الملموسة في المنهج الدراسي.",
      ],
      recommendations: [
        {
          title: "جلسات المذاكرة النشطة بتقنية بومودورو الحركية",
          description: "ادرس لمدة 25 دقيقة مع تدوين نشط وحل مسائل، ثم تحرك لمدة 5 دقائق لتنشيط دورتك الدموية وتثبيت التركيز.",
          icon: "⏱️",
          tag: "إدارة الوقت",
        },
        {
          title: "التعلم القائم على حل المشكلات (Problem-Based Learning)",
          description: "ابدأ الدرس بالاطلاع على الأسئلة والتمارين أولاً، ثم ابحث في الشرح النظري عن حلول لتلك المشكلات.",
          icon: "🧩",
          tag: "فهم المفاهيم",
        },
        {
          title: "السبورة البيضاء والتدوين التفاعلي الكبير",
          description: "استخدم سبورة حائطية أو أوراق كبيرة أثناء المذاكرة واقفاً لكتابة المعادلات وحل الخطوات بحركة يد واسعة.",
          icon: "📋",
          tag: "الاندماج البدني",
        },
        {
          title: "بناء النماذج والمحاكاة التفاعلية",
          description: "استخدم أدوات وتطبيقات المحاكاة الرقمية التفاعلية لرؤية المتغيرات تتغير عند الضغط والتجربة.",
          icon: "🔬",
          tag: "التطبيق العملي",
        },
      ],
      pitfalls: [
        {
          title: "المذاكرة السلبية بالقراءة فقط دون كتابة وحل",
          description: "الاكتفاء بتصفح الكتاب بدون ورقة وقلم وحل مسائل يجعلك تعتقد أنك فهمت الدرس لكنك قد تواجه صعوبة في الاستدعاء.",
        },
        {
          title: "الجلسات الدراسية الطويلة دون فترات راحة حركية",
          description: "إجبار نفسك على الجلوس لساعات متصلة يقلل من كفاءتك بنسبة 50% مقارنة بالجلسات المقسمة المتبوعة بحركة.",
        },
      ],
    },
    reading_writing: {
      explanation: `أهلاً بك يا ${studentName}! أظهر تحليلك الدراسي أن أسلوبك الأكثر ملاءمة وقوة هو «الأسلوب القرائي والكتابي» بنسبة (${scoring.breakdown.find((b) => b.style === "reading_writing")?.percentage}%)، مع تكامل رائع مع (${secondary?.label || "الأسلوب البصري"}). تمتلك مهارة مميزة في التعامل مع النصوص المكتوبة، إعادة صياغة الأفكار بكلماتك الخاصة، وبناء ملخصات محكمة تساعدك على السيطرة التامة على المواد.`,
      strengths: [
        "قدرة عالية على استخلاص الأفكار الجوهرية والتعاريف الدقيقة من المراجع والكتب.",
        "مهارة متقدمة في الصياغة اللغوية والتعبير الكتابي وإعداد الملخصات الشاملة.",
        "دقة في تتبع التفاصيل والقوائم والتسلسل المنطقي للنصوص.",
        "استقلالية وانضباط عالي في بيئات المذاكرة الهادئة والذاتية.",
      ],
      weaknesses: [
        "استهلاك وقت طويل أحياناً في إعادة كتابة كل تفصيلة بدلاً من التركيز على المراجعة النشطة.",
        "الحاجة لبيئة هادئة جداً لأن الضوضاء تقطع تسلسل القراءة والاستيعاب.",
      ],
      recommendations: [
        {
          title: "طريقة SQ3R المتقدمة للقراءة الدراسية",
          description: "استطلع (Survey)، اسأل (Question)، اقرأ (Read)، استذكر كتابة (Recite)، وراجع (Review) لتثبيت الفهم العميق.",
          icon: "📖",
          tag: "استيعاب النصوص",
        },
        {
          title: "إعادة الصياغة والتأليف الذاتي للملخصات",
          description: "بعد قراءة كل درس، اغلق الكتاب واكتب صفحة واحدة تلخص الفكرة تماماً بلغتك وصياغتك الشخصية.",
          icon: "✍️",
          tag: "تثبيت المعلومة",
        },
        {
          title: "قوائم الكلمات المفتاحية وجداول المقارنة",
          description: "نظم المصطلحات المتشابهة في جداول ثنائية الأعمدة مع كتابة الفروق الجوهرية ونقاط الاتفاق.",
          icon: "📊",
          tag: "المراجعة للاختبار",
        },
        {
          title: "صياغة بنك أسئلة كتابية للاختبار الذاتي",
          description: "حول عناوين الفصول إلى أسئلة مقالية وأجب عليها كتابة في وقت محدد لمحاكاة ورقة الامتحان.",
          icon: "📝",
          tag: "الاستعداد للامتحان",
        },
      ],
      pitfalls: [
        {
          title: "النسخ الحرفي لنصوص الكتاب دون معالجة",
          description: "نقل الكلام كلمة بكلمة هو مجهود يدوي قليل الفائدة الذهنية، استبدله دائماً بإعادة التعبير بأسلوبك.",
        },
        {
          title: "إهمال التدريب على المسائل العملية وسرعة الإجابة",
          description: "التأكد من التوازن بين الفهم الكتابي والسرعة في تطبيق التمارين الرياضية أو التطبيقية.",
        },
      ],
    },
    auditory: {
      explanation: `أهلاً بك يا ${studentName}! تكشف نتائجك أن أسلوبك الأقرب والأكثر حيوية في التعلم هو «الأسلوب السمعي والنقاشي» بنسبة (${scoring.breakdown.find((b) => b.style === "auditory")?.percentage}%)، إلى جانب دعم من (${secondary?.label || "التطبيق العملي"}). أنت تستوعب الأفكار بأعلى كفاءة عندما تسمعها بصوت واضح أو تناقشها مع الآخرين، ولديك قدرة لافتة على حفظ المعلومات عبر ترديدها وتفسيرها صوتياً.`,
      strengths: [
        "القدرة على استرجاع الكلمات الدقيقة ونبرة الصوت وشروحات المعلمين من الذاكرة السمعية.",
        "فهم استثنائي للمفاهيم الصعبة عندما يتم شرحها ومناقشتها في جلسات تفاعلية.",
        "مهارة عالية في الإلقاء والشرح للآخرين وتبسيط المصطلحات المعقدة صوتياً.",
        "الاستفادة القصوى من البودكاست والمحاضرات الصوتية والتسجيلات التعليمية.",
      ],
      weaknesses: [
        "صعوبة الحفاظ على التركيز في الصمت المطبق لفترات طويلة دون التحدث أو الاستماع.",
        "الحساسية العالية تجاه الضوضاء غير المنظمة أو الأصوات المشتتة أثناء القراءة.",
      ],
      recommendations: [
        {
          title: "تقنية فاينمان للشرح الصوتي (The Feynman Technique)",
          description: "اشرح الدرس لنفسك بصوت مسموع كأنك تعلم شخصاً مبتدئاً، وحدد فوراً الثغرات التي تعثرت في شرحها صوتياً.",
          icon: "🎙️",
          tag: "الفهم والتمكين",
        },
        {
          title: "التسجيلات الصوتية الذاتية للمراجعة السريعة",
          description: "سجل ملخصاً صوتياً لنقاط الدرس الأساسية على هاتفك لمدة 3-5 دقائق واستمع إليه أثناء المشي أو التنقل.",
          icon: "🎧",
          tag: "المراجعة اليومية",
        },
        {
          title: "مجموعات المذاكرة الثنائية والنقاش التفاعلي",
          description: "اتفق مع زميل دراسي على تبادل طرح الأسئلة ومناقشة الإجابات شفهياً لاختبار عمق الاستيعاب.",
          icon: "👥",
          tag: "التعلم التشاركي",
        },
        {
          title: "الترديد الإيقاعي والقراءة بصوت نغمي خافت",
          description: "عند حفظ القوانين والمعادلات أو النصوص، اقرأها بنبرة صوتية متناغمة لربطها بذاكرتك السمعية.",
          icon: "🎵",
          tag: "الحفظ الصوتي",
        },
      ],
      pitfalls: [
        {
          title: "المذاكرة الصامتة تماماً دون قراءة مسموعة",
          description: "القراءة بالعينين فقط تحرمك من أقوى حواس الاستيعاب لديك، اقرأ دائماً بصوت خافت أو تمتم بالنقاط الهامة.",
        },
        {
          title: "المجموعات الدراسية غير المنضبطة",
          description: "النقاش مفيد لك جداً، لكن انتبه من تحول جلسات المذاكرة الصوتية إلى أحاديث جانبية تضيع وقتك.",
        },
      ],
    },
  };

  const selectedProfile = profiles[style] || profiles.visual;

  return {
    primaryStyle: scoring.primaryStyleLabel,
    confidenceScore: scoring.confidenceScore,
    secondaryStyles: scoring.breakdown.map((b) => ({
      style: b.style,
      label: b.label,
      percentage: b.percentage,
      icon: b.icon,
      color: b.color,
    })),
    explanation: selectedProfile.explanation,
    strengths: selectedProfile.strengths,
    weaknesses: selectedProfile.weaknesses,
    recommendedMethods: selectedProfile.recommendations,
    methodsToAvoid: selectedProfile.pitfalls,
    studySessionPlan: generateFallbackSessionPlan(style),
    isAIGenerated: false,
  };
}

function generateFallbackSessionPlan(style: "visual" | "kinesthetic" | "reading_writing" | "auditory") {
  const plans = {
    visual: {
      duration: "جلسة مذاكرة بصرية موجهة (50 دقيقة)",
      phases: [
        { step: 1, time: "00 - 08 د", title: "الاستطلاع البصري", action: "تصفح العناوين والرسوم البيانية وتكوين خارطة ذهنية سريعة للموضوع.", icon: "👁️" },
        { step: 2, time: "08 - 30 د", title: "الترميز والتلوين", action: "قراءة المحتوى واستخدام أقلام التمييز ورسم الأشكال التوضيحية للفروع.", icon: "🎨" },
        { step: 3, time: "30 - 45 د", title: "اختبار الذاكرة الصورية", action: "إغلاق الكتاب ورسم المخطط الشامل من الذاكرة لمقارنته بالأصل.", icon: "🧠" },
        { step: 4, time: "45 - 50 د", title: "راحة بصرية ومراجعة خاطفة", action: "إراحة العينين ثم إلقاء نظرة أخيرة على ملخص الخريطة الذهنية.", icon: "☕" },
      ],
    },
    kinesthetic: {
      duration: "جلسة مذاكرة تطبيقية نشطة (50 دقيقة)",
      phases: [
        { step: 1, time: "00 - 05 د", title: "تحديد المهمة العملية", action: "تحديد المسائل ونماذج التمارين المستهدفة وتجهيز الأوراق والأقلام.", icon: "🎯" },
        { step: 2, time: "05 - 30 د", title: "التطبيق والحل المباشر", action: "الانخراط فوراً في حل المسائل والتنقل بين المفاهيم بالتجربة الذاتية.", icon: "🧩" },
        { step: 3, time: "30 - 45 د", title: "محاكاة بيئة الاختبار", action: "حل مسألة شاملة في وقت محدد دون الاستعانة بالملاحظات.", icon: "⏱️" },
        { step: 4, time: "45 - 50 د", title: "استراحة حركية سريعة", action: "النهوض والمشي وشرب الماء وتثبيت النتيجة المحققة.", icon: "🚶" },
      ],
    },
    reading_writing: {
      duration: "جلسة مذاكرة كتابية منظمة (50 دقيقة)",
      phases: [
        { step: 1, time: "00 - 08 د", title: "القراءة الاستطلاعية", action: "قراءة النص بعناية وتحديد الكلمات المفتاحية والتعاريف الدقيقة.", icon: "📖" },
        { step: 2, time: "08 - 32 د", title: "التلخيص وإعادة الصياغة", action: "كتابة ملخص تفصيلي بأسلوبك الشخصي وتقسيمه لنقاط وجداول.", icon: "✍️" },
        { step: 3, time: "32 - 45 د", title: "الاختبار الذاتي الكتابي", action: "الإجابة على أسئلة مقالية واختبارات قصيرة كتابياً من الذاكرة.", icon: "📝" },
        { step: 4, time: "45 - 50 د", title: "المراجعة والتدقيق", action: "مقارنة ما كتبته مع المرجع واستكمال أي تفصيل ناقص.", icon: "📌" },
      ],
    },
    auditory: {
      duration: "جلسة مذاكرة صوتية ونقاشية (50 دقيقة)",
      phases: [
        { step: 1, time: "00 - 07 د", title: "الاستماع والتهيئة", action: "الاستماع لمقطع شرح صوتي أو قراءة ملخص الدرس بصوت مسموع.", icon: "🎧" },
        { step: 2, time: "07 - 30 د", title: "الشرح الذاتي المسموع", action: "شرح كل فقرة بصوتك كأنك تلقي محاضرة أمام طلابك.", icon: "🎙️" },
        { step: 3, time: "30 - 45 د", title: "الأسئلة والأجوبة الشفهية", action: "طرح أسئلة شفهية والإجابة عليها بصوت واضح وتسجيلها هاتفياً.", icon: "🗣️" },
        { step: 4, time: "45 - 50 د", title: "الاستماع للتسجيل والراحة", action: "الاستماع السريع للملخص الصوتي المسجل وأخذ استراحة ممتعة.", icon: "☕" },
      ],
    },
  };

  return plans[style] || plans.visual;
}
