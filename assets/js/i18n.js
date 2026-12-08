(function () {
  "use strict";

  var AR = {
    /* ---------- Page Titles ---------- */
    "title.home": "عمّار حمّاد — مهندس باك إند .NET (ASP.NET Core, Clean Architecture, CQRS)",
    "title.pos": "AMMAR POS (هيما كباب) v0.3.5 — دراسة حالة | عمّار حمّاد",
    "title.tti": "TrackToImprove (ترقّي) — دراسة حالة | عمّار حمّاد",
    "title.cv": "السيرة الذاتية — عمّار حمّاد",

    /* ---------- Header & Nav ---------- */
    "brand.name": "عمّار حمّاد",
    "brand.role": "مهندس باك إند .NET",
    "nav.work": "الأعمال",
    "nav.experience": "الخبرة",
    "nav.skills": "المهارات",
    "nav.services": "الخدمات",
    "nav.about": "نبذة عني",
    "nav.contact": "تواصل",
    "nav.cv": "السيرة",
    "nav.hire": "وظّفني",
    "skip.main": "تخطّ إلى المحتوى",

    /* ---------- Hero ---------- */
    "hero.eyebrow": "متاح لوظائف الباك إند · العمل الحر · المصادر المفتوحة",
    "hero.title": 'أبني أنظمة باك إند بـ .NET تبقى <span class="mark">نظيفة</span> مع التوسّع.',
    "hero.lead": 'مهندس باك إند بخبرة <strong>أكثر من عام في بيئات الإنتاج</strong> لبناء <strong>واجهات RESTful API</strong>، منصات SaaS وأنظمة نقاط بيع متعددة المستأجرين، وربط بوابات الدفع باستخدام <strong>ASP.NET Core</strong> — مدعومة بـ <strong>Clean Architecture</strong> والاختبارات الآلية و CI/CD.',
    "hero.cta.work": 'استعرض الأعمال <span class="btn-arrow" aria-hidden="true">→</span>',
    "hero.cta.pdf": 'تحميل السيرة PDF <span aria-hidden="true">↓</span>',
    "hero.cta.cv": "عرض السيرة ATS",
    "hero.current.label": "حالياً",
    "hero.current.val": 'مهندس باك إند <span>@ Araib</span>',

    /* ---------- Metrics ---------- */
    "metric.1.label": "نقطة API مباشرة",
    "metric.2.label": "اختبار تلقائي ناجح",
    "metric.3.label": "سرعة استعلام POS",
    "metric.4.label": "مسألة برمجية محلولة",
    "metric.note": "أرقام مُقاسة فعلياً في TrackToImprove / ترقّي (107 نقطة API مباشرة، 93 حالة CQRS، 977 اختبار) و AMMAR POS v0.3.5 في الإنتاج (293 اختبار، تحميل لوحة التحكم في 0.45 مللي ثانية).",

    /* ---------- Work Section ---------- */
    "work.kicker": "01 — أبرز الأعمال",
    "work.title": "أنظمة مبنية لتصمد في الإنتاج.",
    "work.sub": "مشروعان رئيسيان في الإنتاج بالإضافة إلى مشاريع مفتوحة المصدر. كل رقم وميزة أدناه قابلة للشرح والمراجعة سطراً بسطر.",
    "proof.1.title": "معمارية .NET مُختبرة في الإنتاج",
    "proof.1.desc": "Clean Architecture و CQRS و EF Core و Dapper و SQL Server و PostgreSQL و SQLite WAL.",
    "proof.2.title": "دقّة مالية وأمنية عالية",
    "proof.2.desc": "ربط بوابة دفع Moyasar، حسابات مالية بالقروش الصحيحة (64-bit)، منع الدفع المزدوج، وسجل تدقيق مشفّر SHA-256.",
    "proof.3.title": "1,270 اختبار آلي + CI/CD",
    "proof.3.desc": "xUnit و Moq و FluentAssertions واختبارات أداء عتادية وبوابات جودة GitHub Actions.",

    /* TrackToImprove Card */
    "tti.chip.1": "مشروع رئيسي",
    "tti.chip.2": "SaaS · تقنية تعليم",
    "tti.chip.3": '<span class="dot" aria-hidden="true"></span> API مباشر · توثيق Scalar',
    "tti.desc": '<strong>ترقّي (TrackToImprove)</strong> — منصة SaaS ثنائية اللغة لمراكز الدروس الخصوصية في مصر. صممت وبنيت الباك إند بالكامل بمفردي على .NET 9 — 107 نقطة API مباشرة بمعيار RFC 9457 ProblemDetails، و93 حالة CQRS، و977 اختبار آلي مع نشر تلقائي عبر GitHub Actions.',
    "tti.m1": "نقطة API مباشرة",
    "tti.m2": "حالة CQRS",
    "tti.m3": "اختبار ناجح",
    "tti.btn.scalar": 'توثيق API المباشر (Scalar) <span aria-hidden="true">↗</span>',
    "tti.btn.case": 'دراسة الحالة <span class="btn-arrow" aria-hidden="true">→</span>',
    "tti.btn.ui": 'معاينة الواجهة <span aria-hidden="true">↗</span>',

    /* AMMAR POS Card */
    "pos.chip.1": "يعمل في الإنتاج · v0.3.5",
    "pos.chip.2": "سطح مكتب · ERP مطاعم",
    "pos.chip.3": '<span class="dot" aria-hidden="true"></span> يعمل لدى هيما كباب',
    "pos.desc": 'نظام كاشير و ERP متكامل للمطاعم يعمل يومياً في الإنتاج لدى <strong>«هيما كباب»</strong>. مبني بـ .NET 10 و C# 13 بمعمارية Clean Architecture و CQRS، قاعدة SQLite WAL بسرعة أقل من مللي ثانية، سجل تدقيق جنائي مشفّر بـ SHA-256، حماية ضد الدفع المزدوج على مستوى قاعدة البيانات، وطباعة حرارية مزدوجة 80mm.',
    "pos.m1": "اختبار ناجح",
    "pos.m2": "تحميل اللوحة",
    "pos.m3": "أخطاء طباعة",
    "pos.btn.case": 'استعرض 13 شاشة ونتائج الأداء <span class="btn-arrow" aria-hidden="true">→</span>',
    "pos.pill.1": "لوحة التحكم",
    "pos.pill.2": "الكاشير",
    "pos.pill.3": "تدقيق SHA-256",
    "pos.pill.4": "النسخ الاحتياطي",
    "pos.pill.5": "التقارير",

    /* Mini Cards */
    "mini.1.title": "محرك كشف الأجسام YOLO",
    "mini.1.desc": "تطبيق .NET من 4 طبقات Clean Architecture لتشغيل نماذج YOLO ONNX للكاميرا والصور والمعالجة الدفعية — مع OpenCV ومؤشر FPS مباشر.",
    "mini.1.link": 'عرض على GitHub <span aria-hidden="true">↗</span>',
    "mini.2.title": "API كشف سرطان الجلد",
    "mini.2.desc": "مشروع تخرج بتقدير امتياز: واجهة REST API محمية بـ JWT + RBAC تربط واجهة .NET بنموذج تعلم آلي بلغة Python لرفع الصور وتحليلها.",
    "mini.2.link": 'عرض المشروع <span aria-hidden="true">↗</span>',
    "mini.3.title": "المصادر المفتوحة والمستودعات",
    "mini.3.desc": "أبني علناً ومستعد للمساهمة — طلبات دمج نظيفة، اختبارات شاملة، وملاحظات معمارية.",
    "mini.3.r1": "نموذج قياس وبروتوكولات صناعية",
    "mini.3.r2": "واجهة API تعليمية بـ ASP.NET Core",
    "mini.3.r3": "بوت تليجرام للجدولة الآلية",
    "mini.3.r4": "ملخصات كتب هندسة البرمجيات والمعمارية",

    /* ---------- Experience ---------- */
    "exp.kicker": "02 — الخبرة العملية",
    "exp.title": "شحن أنظمة حقيقية في الإنتاج، لا مجرد شروحات.",
    "exp.1.meta": "يونيو 2026 — الآن · 6 أكتوبر، مصر · حضوري",
    "exp.1.role": "مطور باك إند .NET",
    "exp.1.b1": "تطوير واجهات RESTful API ووحدات أعمال عبر <strong>منصة نقاط بيع متعددة المستأجرين والفروع</strong> — المبيعات، المخزون، المحاسبة، العروض، وبرامج الولاء.",
    "exp.1.b2": "دمج <strong>بوابة دفع Moyasar</strong> بالكامل: طبقة المحوّلات، عقود الـ API، التحقق من الـ Webhooks، واختبار دورة الدفع الكاملة.",
    "exp.1.b3": "تطوير وإطلاق وحدات <strong>الاشتراكات وخطط الاشتراك والمدفوعات</strong>؛ وحل مشاكل الإنتاج وتحسين استعلامات <strong>PostgreSQL و Dapper و EF Core</strong>.",
    "exp.2.meta": "سبتمبر 2025 — مايو 2026 · 6 أكتوبر، مصر · حضوري",
    "exp.2.role": "مطور باك إند",
    "exp.2.company": "Automac للحلول الصناعية",
    "exp.2.b1": "تصميم وتنفيذ <strong>المعمارية الخلفية لتطبيقات سطح المكتب WinForms</strong> بـ C#/.NET — واجهات آمنة وطبقات منطق أعمال قابلة للصيانة.",
    "exp.2.b2": "تصميم وتحسين <strong>مخططات قواعد بيانات SQL Server والفهارس والاستعلامات عالية الأداء</strong> لضمان استقرار العمليات الحرجة.",
    "exp.3.meta": "2020 — 2024 · بني سويف، مصر",
    "exp.3.role": "بكالوريوس علوم الحاسب",
    "exp.3.company": "كلية الحاسبات والذكاء الاصطناعي — جامعة بني سويف",
    "exp.3.b1": "مشروع التخرج: API كشف سرطان الجلد — <strong>بتقدير امتياز</strong>.",

    /* ---------- Skills ---------- */
    "skills.kicker": "03 — الأدوات والتقنيات",
    "skills.title": "التقنيات التي أعتمد عليها.",
    "skills.sub": "تخصص عميق في منظومة .NET، وإتقان لطبقات قواعد البيانات والنشر — مع مرونة كاملة لاختيار الأداة الأنسب للمشكلة.",
    "skills.c1": "لغات البرمجة",
    "skills.c2": "الباك إند وواجهات API",
    "skills.c3": "المعمارية والتصميم",
    "skills.c4": "قواعد البيانات",
    "skills.c5": "الاختبارات والجودة",
    "skills.c6": "الأمان والتكاملات",
    "skills.c7": "سطح المكتب والأدوات",
    "skills.c8": "أساسيات علوم الحاسب",

    /* ---------- Services ---------- */
    "srv.kicker": "04 — التعاون والخدمات",
    "srv.title": "جاهز لفريقك، أو منتجك، أو مستودعك.",
    "srv.sub": "سواء كنت تبحث عن مهندس باك إند بدوام كامل، أو تنفيذ مشروع حر، أو مساهمات مفتوحة المصدر — هكذا أضيف قيمة من اليوم الأول.",
    "srv.1.k": "دوام كامل · عقد",
    "srv.1.t": "وظائف هندسة الباك إند",
    "srv.1.d": "مهندس .NET جاهز لتحمّل مسؤولية الـ APIs، وقواعد البيانات، والاستقرار الإنتاجي فوراً.",
    "srv.1.l1": "ASP.NET Core Web API و Clean Architecture و CQRS",
    "srv.1.l2": "تصميم SQL Server و PostgreSQL وتحسين الاستعلامات",
    "srv.1.l3": "اختبارات xUnit الآلية وخطوط CI/CD عبر GitHub Actions",
    "srv.1.cta": 'عرض السيرة الذاتية ATS <span aria-hidden="true">→</span>',
    "srv.2.k": "عمل حر · تسليم متكامل",
    "srv.2.t": "مشاريع العمل الحر والـ MVP",
    "srv.2.d": "تنفيذ بنطاق محدد أو مراحل واضحة مع كود نظيف، اختبارات، توثيق، وتسليم سلس.",
    "srv.2.l1": "أنظمة SaaS متعددة المستأجرين، JWT + RBAC، مهام Hangfire",
    "srv.2.l2": "ربط بوابات الدفع (Moyasar وواجهات API مخصصة)",
    "srv.2.l3": "أنظمة كاشير و ERP لسطح المكتب ومراجعة أداء قواعد البيانات",
    "srv.2.cta": 'ناقش مشروعك عبر واتساب <span aria-hidden="true">↗</span>',
    "srv.3.k": "المجتمع · المصادر المفتوحة",
    "srv.3.t": "مساهمات المصادر المفتوحة",
    "srv.3.d": "مطور نشط أرحّب بفتح المشكلات ومراجعة الكود وتطوير أدوات .NET المجتمعية.",
    "srv.3.l1": "طلبات دمج (PRs) نظيفة ومُختبرة وإصلاح أخطاء بدقة",
    "srv.3.l2": "معمارية الباك إند، EF Core / Dapper، وأدوات سطر الأوامر",
    "srv.3.l3": "توثيق تقني واضح وقياسات أداء قابلة لإعادة الإنتاج",
    "srv.3.cta": 'تعاون معي على GitHub <span aria-hidden="true">↗</span>',

    /* ---------- Problem Solving ---------- */
    "ps.kicker": "05 — حل المشكلات",
    "ps.title": "+2,000 مسألة، وعادة واحدة.",
    "ps.p1": "البرمجة التنافسية هي طريقتي لصقل الأساسيات — هياكل البيانات، تعقيد الخوارزميات، الحالات الحدية، والانضباط في إثبات صحة الحل بدلاً من التخمين.",
    "ps.p2": "ويظهر أثرها في الإنتاج على شكل <strong>استعلامات أسرع، مفاجآت أقل، وكود يتعامل بثبات مع المسارات الصعبة</strong> — تلك التي لا تظهر إلا عندما يكون العميل الحقيقي بانتظار الخدمة.",

    /* ---------- About ---------- */
    "about.kicker": "06 — نبذة عني",
    "about.title": "الباك إند حِرفة، وليس مجرد خانة تُعلّم.",
    "about.p1": "أنا عمّار — مهندس باك إند .NET مقيم في مدينة 6 أكتوبر، مصر. درست علوم الحاسب في جامعة بني سويف وقضيت أكثر من عام في قواعد كود إنتاجية حقيقية: منصة نقاط بيع متعددة المستأجرين في <strong>Araib</strong>، وأنظمة سطح مكتب في <strong>Automac</strong>، ومنصة SaaS الخاصة بي <strong>TrackToImprove (ترقّي)</strong>.",
    "about.p2": "أهتم بالتفاصيل غير البراقة التي تصنع الفرق: تصميم الجداول، حدود المعاملات (Transactions)، تغطية الاختبارات، وماذا يحدث عند انقطاع الإنترنت أو الكهرباء. أختار الأداة المناسبة للمشكلة، وأؤمن بأن الأنظمة الجيدة تبقى واضحة وسهلة الفهم بعد عامين من كتابتها.",
    "about.p3": 'خارج وقت العمل أقرأ الكتب التقنية وأدوّن ملخصاتي علناً في (<a href="https://github.com/ammarGamal123/book-driven-dev" target="_blank" rel="noopener" style="color:var(--gold);text-decoration:underline;text-underline-offset:3px;">book-driven-dev</a>)، وأحل مسائل الخوارزميات، وأبني الأنظمة من البداية للنهاية لاكتشاف تفاصيلها الدقيقة.',
    "about.f1.l": "الإقامة",
    "about.f1.v": "6 أكتوبر، مصر",
    "about.f2.l": "التعليم",
    "about.f2.v": "بكالوريوس علوم الحاسب، جامعة بني سويف",
    "about.f3.l": "اللغات",
    "about.f3.v": "العربية (اللغة الأم) · الإنجليزية (احترافية)",
    "prin.title": "مبادئ العمل",
    "prin.1.t": "الصحة قبل الذكاء الزائد",
    "prin.1.d": "كود واضح ومباشر يستطيع زميلك تشخيصه في الثانية صباحاً أفضل من تجريد معقد.",
    "prin.2.t": "الاختبارات هي العقد",
    "prin.2.d": "كل ما يهم في الإنتاج يستحق اختباراً. 1,270 اختباراً ناجحاً حتى الآن.",
    "prin.3.t": "الأداء ميزة أساسية",
    "prin.3.d": "في نظام نقاط البيع، أي تأخير للواجهة يتجاوز 200 مللي ثانية يُعامل كعيب خطير وليس مجرد إزعاج.",
    "prin.4.t": "المعمارية تُرخّص التغيير",
    "prin.4.d": "الحدود النظيفة تثبت قيمتها الحقيقية عندما يصل طلب الميزة الثالثة.",

    /* ---------- Contact & Footer ---------- */
    "contact.kicker": "07 — تواصل معي",
    "contact.title": "لنبني معاً نظاماً يصمد ويدوم.",
    "contact.desc": "متاح لفرص هندسة الباك إند، مشاريع العمل الحر، والتعاون في المصادر المفتوحة — خاصة واجهات .NET، الأنظمة متعددة المستأجرين، وربط بوابات الدفع. أسرع طريقة للتواصل هي واتساب أو البريد الإلكتروني.",
    "contact.email": 'راسلني بالبريد <span class="btn-arrow" aria-hidden="true">→</span>',
    "contact.wa": "واتساب",
    "contact.copy": "نسخ البريد",
    "contact.q1": "توظيف لمهندس .NET ↗",
    "contact.q2": "نطاق مشروع حر ↗",
    "contact.q3": "طلب شرح معماري للكود ↗",
    "contact.avail": '<span class="status-dot" aria-hidden="true"></span> متاح للوظائف والعمل الحر والمصادر المفتوحة',
    "contact.tz": "6 أكتوبر، مصر · UTC+2",
    "footer.copy": '© <span id="year">2026</span> عمّار حمّاد · مبني بـ HTML و CSS و JS بدون مكتبات خارجية.',
    "footer.top": "للأعلى ↑",

    /* ---------- Case Study Shared ---------- */
    "case.back": '<span aria-hidden="true">←</span> كل الأعمال',
    "case.role": "الدور",
    "case.stack": "التقنيات",
    "case.scope": "النطاق",
    "case.quality": "الجودة",
    "case.liveapi": "الـ API المباشر",
    "case.problem": "المشكلة والحل",
    "case.arch": "المعمارية",
    "case.decisions": "القرارات الهندسية الرئيسية",
    "case.rules": "القواعد الهندسية",
    "case.quality_delivery": "الجودة والتسليم",

    /* ---------- TrackToImprove Case Study ---------- */
    "tti.case.sub": "<strong>ترقّي (TrackToImprove)</strong> — منصة SaaS ثنائية اللغة لإدارة مراكز الدروس الخصوصية في مصر، وأكثر باك إند متكامل بنيته: صممته، ونفّذته، واختبرته، ونشرته بمفردي مع توثيق Scalar OpenAPI v1 مباشر.",
    "tti.case.cta1": 'استكشف توثيق API المباشر (107 نقاط) <span aria-hidden="true">↗</span>',
    "tti.case.cta2": 'فتح معاينة الواجهة الكاملة <span aria-hidden="true">↗</span>',
    "tti.case.preview": "معاينة المنتج التفاعلية",
    "tti.case.callout": "كود الخادم خاص، لكن واجهة الإنتاج المباشرة (107 نقطة API والمخططات) متاحة للفحص العلني عبر Scalar، ويسعدني شرح المعمارية ونموذج البيانات في مقابلة تقنية.",
    "tti.case.next": "دراسة الحالة التالية",

    /* ---------- AMMAR POS Case Study ---------- */
    "pos.case.sub": 'نظام كاشير و ERP متكامل لسطح المكتب يعمل يومياً في الإنتاج لدى <span lang="ar" dir="rtl" style="white-space:nowrap;">«هيما كباب»</span> — SQLite WAL أوفلاين، سجل تدقيق جنائي SHA-256، طباعة حرارية مزدوجة 80mm، وأداء بأجزاء من المللي ثانية.',
    "pos.case.screens": "شاشات الإنتاج المباشرة — جميع الـ 13 وحدة ERP",
    "pos.case.screens.p": "كل شاشة أدناه ملتقطة مباشرة من نسخة الإنتاج «هيما كباب» (v0.3.5). اضغط على أي تبويب أو استخدم الأسهم أو اضغط على الصورة للتكبير الكامل.",
    "pos.case.bench": "قياسات الأداء الفعلية في الإنتاج",
    "pos.case.callout": "الكود وملفات التدقيق الهندسي (+45 وثيقة) خاصة بالمطعم. يسعدني استعراض Clean Architecture وسلسلة تدقيق SHA-256 ونتائج قياسات SQLite والطباعة في مقابلة تقنية.",

    /* ---------- CV Page ---------- */
    "cv.back": '<span aria-hidden="true">←</span> العودة للمعرض',
    "cv.cases": "دراسات الحالة",
    "cv.pdf": "تحميل PDF ↓",
    "cv.print": "طباعة",
    "cv.badge": "متاح للوظائف والعمل الحر",
    "cv.h.summary": "الملخص المهني",
    "cv.h.exp": "الخبرة العملية",
    "cv.h.projects": "المشاريع",
    "cv.h.skills": "المهارات التقنية",
    "cv.h.edu": "التعليم",
    "cv.h.lang": "اللغات والبرمجة التنافسية",
    "cv.note": "ملاحظة: يمكنك استخدام زر تحميل PDF أعلاه أو Print ← Save as PDF لتصدير السيرة المتوافقة مع ATS."
  };

  var root = document.documentElement;
  var originals = new WeakMap();
  var origTitle = document.title;

  function captureOriginals() {
    document.querySelectorAll("[data-i18n], [data-i18n-html]").forEach(function (el) {
      if (!originals.has(el)) {
        originals.set(el, {
          text: el.textContent,
          html: el.innerHTML
        });
      }
    });
  }

  function applyLang(lang) {
    captureOriginals();
    var isAr = lang === "ar";
    root.setAttribute("lang", isAr ? "ar" : "en");
    root.setAttribute("dir", isAr ? "rtl" : "ltr");
    root.setAttribute("data-lang", isAr ? "ar" : "en");

    var pageKey = document.body.getAttribute("data-page-title-key");
    if (pageKey && AR[pageKey]) {
      document.title = isAr ? AR[pageKey] : origTitle;
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var orig = originals.get(el);
      if (isAr && AR[key] !== undefined) {
        el.textContent = AR[key];
      } else if (orig) {
        el.textContent = orig.text;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      var orig = originals.get(el);
      if (isAr && AR[key] !== undefined) {
        el.innerHTML = AR[key];
      } else if (orig) {
        el.innerHTML = orig.html;
      }
    });

    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.textContent = isAr ? "EN" : "عربي";
      btn.setAttribute("aria-label", isAr ? "Switch to English" : "التبديل إلى العربية");
      btn.setAttribute("title", isAr ? "Switch to English" : "التبديل إلى العربية");
    });

    var yr = document.getElementById("year");
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", function () {
    var saved = "en";
    try {
      saved = localStorage.getItem("lang") || "en";
    } catch (e) {}

    applyLang(saved);

    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-lang") === "ar" ? "en" : "ar";
        try {
          localStorage.setItem("lang", next);
        } catch (e) {}
        applyLang(next);
      });
    });
  });
})();
