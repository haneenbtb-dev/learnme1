import sqlite3
import json

questions = [
    {
        "id": "q1",
        "category": "فهم المفاهيم المعقدة",
        "question": "عندما تواجه مفهومًا دراسيًا جديدًا ومعقدًا لأول مرة، ما هي الطريقة الأسرع بالنسبة لك لفهمه؟",
        "options": [
            {"id": "q1_a", "text": "مشاهدة مخطط توضيحي، رسم بياني، أو فيديو يشرح الفكرة بصريًا.", "style": "visual", "icon": "👁️"},
            {"id": "q1_b", "text": "البدء فورًا بحل تمرين عملي أو تجربة المفهوم بنفسي على مسألة.", "style": "kinesthetic", "icon": "🧩"},
            {"id": "q1_c", "text": "قراءة الشرح المكتوب بتأنٍ في المرجع وإعادة صياغته على هيئة نقاط.", "style": "reading_writing", "icon": "✍️"},
            {"id": "q1_d", "text": "الاستماع لشرح المعلم بتركيز أو مناقشة الفكرة صوتيًا مع زميل.", "style": "auditory", "icon": "🗣️"}
        ],
        "scoringMetadata": {"dimension": "acquisition", "weight": 1.0}
    },
    {
        "id": "q2",
        "category": "الاستعداد للاختبارات والمراجعة",
        "question": "في الليلة السابقة للاختبار، كيف تقضي معظم وقت مراجعتك للمنهج؟",
        "options": [
            {"id": "q2_a", "text": "مراجعة الخرائط الذهنية والملخصات الملونة والرسومات التوضيحية.", "style": "visual", "icon": "🎨"},
            {"id": "q2_b", "text": "حل أكبر قدر ممكن من نماذج الأسئلة والتمارين العملية السابقة.", "style": "kinesthetic", "icon": "📝"},
            {"id": "q2_c", "text": "إعادة قراءة الملخصات المكتوبة والتعريفات والقوائم بدقة.", "style": "reading_writing", "icon": "📖"},
            {"id": "q2_d", "text": "شرح النقاط الصعبة لنفسي بصوت مسموع أو مراجعتها في مجموعة دراسية.", "style": "auditory", "icon": "🎙️"}
        ],
        "scoringMetadata": {"dimension": "revision", "weight": 1.0}
    },
    {
        "id": "q3",
        "category": "تدوين الملاحظات أثناء الحصة أو المحاضرة",
        "question": "أثناء شرح الدرس، كيف تفضل توثيق وتدوين الملاحظات في دفترك؟",
        "options": [
            {"id": "q3_a", "text": "أستخدم الأقلام الملونة، الأسهم، والتأطير لربط الأفكار ببعضها.", "style": "visual", "icon": "🖍️"},
            {"id": "q3_b", "text": "أركز على كتابة الخطوات الإجرائية والأمثلة التطبيقية المحلولة.", "style": "kinesthetic", "icon": "🛠️"},
            {"id": "q3_c", "text": "أكتب نص الكلام والشرح بأسلوب تفصيلي ومنظم في سطور متسلسلة.", "style": "reading_writing", "icon": "📋"},
            {"id": "q3_d", "text": "أكتفي بالاستماع والتركيز الكامل، وأدون فقط الكلمات المفتاحية الأساسية.", "style": "auditory", "icon": "🎧"}
        ],
        "scoringMetadata": {"dimension": "notetaking", "weight": 1.0}
    },
    {
        "id": "q4",
        "category": "استرجاع المعلومات في قاعة الاختبار",
        "question": "عندما تحاول تذكر معلومة هامة أثناء حل الاختبار، كيف تستحضرها في ذهنك؟",
        "options": [
            {"id": "q4_a", "text": "أتذكر شكل الصفحة في الدفتر، موقع المعلومة، أو الرسم التوضيحي بجانبها.", "style": "visual", "icon": "🖼️"},
            {"id": "q4_b", "text": "أتذكر المرة التي قمت فيها بحل تمرين عليها أو حركة يدي أثناء كتابتها.", "style": "kinesthetic", "icon": "✋"},
            {"id": "q4_c", "text": "أتذكر الكلمات المكتوبة والعبارات المحددة التي قرأتها في المرجع.", "style": "reading_writing", "icon": "📄"},
            {"id": "q4_d", "text": "أتذكر نبرة صوت الأستاذ وهو يشرحها أو الكلمات التي قلتها بصوت مسموع.", "style": "auditory", "icon": "🔊"}
        ],
        "scoringMetadata": {"dimension": "recall", "weight": 1.0}
    },
    {
        "id": "q5",
        "category": "اكتساب مهارة أو أداة جديدة",
        "question": "إذا كنت تريد تعلم استخدام برنامج أو أداة دراسية جديدة تمامًا، ما أول خطوة تتخذها؟",
        "options": [
            {"id": "q5_a", "text": "مشاهدة جولة سريعة ومقاطع فيديو توضح واجهة الأداة وطريقة عملها.", "style": "visual", "icon": "🎬"},
            {"id": "q5_b", "text": "فتح الأداة والبدء بتجربة أزرارها واستكشافها عمليًا خطوة بخطوة.", "style": "kinesthetic", "icon": "💡"},
            {"id": "q5_c", "text": "قراءة دليل الاستخدام والتعليمات المكتوبة للتعرف على خصائصها.", "style": "reading_writing", "icon": "📑"},
            {"id": "q5_d", "text": "سؤال شخص خبير والاستماع لشرحه وتوجيهاته حول كيفية البدء.", "style": "auditory", "icon": "💬"}
        ],
        "scoringMetadata": {"dimension": "skill_learning", "weight": 1.0}
    },
    {
        "id": "q6",
        "category": "بيئة المذاكرة والتركيز",
        "question": "ما هي البيئة التي تشعر فيها بأعلى درجات الاندماج والاستيعاب أثناء المذاكرة؟",
        "options": [
            {"id": "q6_a", "text": "مكان منظم ومرتب بصريًا مع إضاءة جيدة وشاشات/أوراق واضحة.", "style": "visual", "icon": "✨"},
            {"id": "q6_b", "text": "مساحة تسمح لي بالحركة أو استخدام أدوات يدوية وتدوين سريع.", "style": "kinesthetic", "icon": "🚶"},
            {"id": "q6_c", "text": "مكان هادئ تمامًا خالي من أي تشويش، مع طاولة مجهزة بالكتب والدفاتر.", "style": "reading_writing", "icon": "🤫"},
            {"id": "q6_d", "text": "بيئة تتيح لي التحدث بصوت خافت، أو الاستماع إلى صوت شرح أو نقاش خفيف.", "style": "auditory", "icon": "☕"}
        ],
        "scoringMetadata": {"dimension": "environment", "weight": 1.0}
    },
    {
        "id": "q7",
        "category": "التعامل مع الدروس الطويلة والمكثفة",
        "question": "عندما يكون لديك درس طويل يحتوي على كم هائل من المعلومات، كيف تبسطه؟",
        "options": [
            {"id": "q7_a", "text": "أحوله إلى رسم هيكلي شجري (Diagram) أو بطاقات إنفوجرافيك تلخص الفروع.", "style": "visual", "icon": "📊"},
            {"id": "q7_b", "text": "أقسم الدرس إلى مهام تطبيقية وتمارين أحلها واحدة تلو الأخرى.", "style": "kinesthetic", "icon": "🎯"},
            {"id": "q7_c", "text": "أقوم بتلخيصه كتابيًا بأسلوبي وإعداد قائمة بالنقاط الجوهرية والأسئلة.", "style": "reading_writing", "icon": "📝"},
            {"id": "q7_d", "text": "أقوم بشرح فقرات الدرس لنفسي أو تسجيل ملخص صوتي أستمع إليه لاحقًا.", "style": "auditory", "icon": "🎙️"}
        ],
        "scoringMetadata": {"dimension": "complex_topics", "weight": 1.0}
    },
    {
        "id": "q8",
        "category": "تجديد التركيز والتغلب على الملل",
        "question": "إذا شعرت بالملل أو فقدان التركيز أثناء المذاكرة، ما النشاط الذي يعيدك إلى مسارك؟",
        "options": [
            {"id": "q8_a", "text": "استخدام بطاقات استذكار بصرية (Flashcards) أو رسم المفهوم بشكل جديد.", "style": "visual", "icon": "🎴"},
            {"id": "q8_b", "text": "التحول من قراءة النظري إلى حل مسائل عملية وتطبيقية مباشرة.", "style": "kinesthetic", "icon": "⚡"},
            {"id": "q8_c", "text": "إعادة تنظيم الملاحظات وصياغة أسئلة مقالية واختبار نفسي كتابيًا.", "style": "reading_writing", "icon": "✍️"},
            {"id": "q8_d", "text": "الاستماع لبودكاست تعليمي حول الموضوع أو مناقشة فكرة مع صديق.", "style": "auditory", "icon": "📻"}
        ],
        "scoringMetadata": {"dimension": "engagement", "weight": 1.0}
    },
    {
        "id": "q9",
        "category": "العمل في المشروعات الدراسية الجماعية",
        "question": "عند تقسيم المهام في مشروع أو بحث دراسي جماعي، ما الدور الذي تميل لاختياره بحماس؟",
        "options": [
            {"id": "q9_a", "text": "تصميم العرض التقديمي (Slides) وترتيب الأفكار والمخططات البصرية.", "style": "visual", "icon": "💻"},
            {"id": "q9_b", "text": "تنفيذ الجزء العملي والتجريبي وإجراء الاختبارات والتطبيقات الواقعية.", "style": "kinesthetic", "icon": "🔬"},
            {"id": "q9_c", "text": "البحث في المراجع، كتابة التقرير النهائي، ومراجعة صياغة المحتوى.", "style": "reading_writing", "icon": "📚"},
            {"id": "q9_d", "text": "إلقاء العرض أمام الحضور وإدارة جلسة الأسئلة والنقاش الصوتي.", "style": "auditory", "icon": "🎤"}
        ],
        "scoringMetadata": {"dimension": "collaboration", "weight": 1.0}
    },
    {
        "id": "q10",
        "category": "تثبيت المعلومة على المدى الطويل",
        "question": "ما هي أكثر استراتيجية تجعل المعلومة تترسخ في ذاكرتك ولا تنساها أبدًا؟",
        "options": [
            {"id": "q10_a", "text": "ربط المعلومة بصورة ذهنية أو تصميم خريطة مفاهيمية شاملة لها.", "style": "visual", "icon": "🧠"},
            {"id": "q10_b", "text": "تطبيق المعلومة في حل موقف عملي أو تكرار خطواتها بيدي عدة مرات.", "style": "kinesthetic", "icon": "🔄"},
            {"id": "q10_c", "text": "كتابة شرح وافٍ للمعلومة بأسلوبي الخاص وإعادة مراجعتها مكتوبة بشكل دوري.", "style": "reading_writing", "icon": "📌"},
            {"id": "q10_d", "text": "شرح المعلومة وتبسيطها لشخص آخر بصوتي (تقنية فاينمان Feynman).", "style": "auditory", "icon": "🗣️"}
        ],
        "scoringMetadata": {"dimension": "retention", "weight": 1.0}
    }
]

for db_path in ["dev.db", "prisma/dev.db"]:
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        cursor.execute("DELETE FROM QuizQuestion")
        for q in questions:
            cursor.execute(
                "INSERT INTO QuizQuestion (id, question, options, category, scoringMetadata) VALUES (?, ?, ?, ?, ?)",
                (
                    q["id"],
                    q["question"],
                    json.dumps(q["options"], ensure_ascii=False),
                    q["category"],
                    json.dumps(q["scoringMetadata"], ensure_ascii=False)
                )
            )
        conn.commit()
        count = cursor.execute("SELECT count(*) FROM QuizQuestion").fetchone()[0]
        print(f"Successfully seeded {count} questions into {db_path}")
        conn.close()
    except Exception as e:
        print(f"Note for {db_path}: {e}")
