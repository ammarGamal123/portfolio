(function () {
  "use strict";

  /* Professional Arabic copy (MSA, tech-industry tone).
     Latin terms (.NET, API, CQRS…) are auto-isolated with <bdi dir="ltr"> at runtime
     so punctuation never flips in RTL (e.g. ".NET" never renders as "NET."). */
  var AR = {
    "title.home": "عمّار حمّاد — مهندس أنظمة خلفية (.NET)",
    "title.pos": "AMMAR POS · هيما كباب — دراسة حالة | عمّار حمّاد",
    "title.tti": "Taraqqi · ترقّي — دراسة حالة | عمّار حمّاد",
    "title.cv": "السيرة الذاتية — عمّار حمّاد",

    "brand.name": "عمّار حمّاد",
    "brand.role": "مهندس أنظمة خلفية · .NET",
    "nav.work": "الأعمال",
    "nav.experience": "الخبرات",
    "nav.skills": "المهارات",
    "nav.services": "الخدمات",
    "nav.about": "من أنا",
    "nav.contact": "تواصل",
    "nav.cv": "السيرة الذاتية",
    "nav.hire": "لنعمل معاً",
    "skip.main": "انتقل إلى المحتوى",

    "hero.eyebrow": "متاح للوظائف · المشاريع المستقلة · المساهمات المفتوحة",
    "hero.title": 'أبني أنظمة خلفية تبقى <span class="mark">متينة</span> مهما كبرت.',
    "hero.lead": 'مهندس أنظمة خلفية متخصص في <strong>ASP.NET Core</strong>، بخبرة إنتاجية تتجاوز عاماً في بناء <strong>واجهات REST</strong>، ومنصات SaaS ونقاط بيع متعددة الفروع، وربط بوابات الدفع — وفق <strong>Clean Architecture</strong>، مع اختبارات آلية ونشر مستمر.',
    "hero.cta.work": 'استعرض أعمالي <span class="btn-arrow" aria-hidden="true">←</span>',
    "hero.cta.pdf": 'السيرة الذاتية PDF <span aria-hidden="true">↓</span>',
    "hero.cta.cv": "النسخة النصية",
    "hero.current.label": "أعمل حالياً",
    "hero.current.val": 'مهندس أنظمة خلفية في <span>Araib</span>',

    "metric.1.label": "نقطة API في الإنتاج",
    "metric.2.label": "اختباراً آلياً ناجحاً",
    "metric.3.label": "زمن تحميل لوحة POS",
    "metric.4.label": "مسألة خوارزمية محلولة",
    "metric.note": "أرقام مُقاسة من أنظمة تعمل فعلياً: ترقّي (134 نقطة API إنتاجية، و120 معالج CQRS، و1,162 اختباراً: 930 Fact + 232 InlineData) ونظام AMMAR POS الإصدار 1.0.0 في الإنتاج اليومي (326 اختباراً: 242 Fact + 84 InlineData، وتحميل اللوحة في 0.45 مللي ثانية).",

    "work.kicker": "01 — أبرز الأعمال",
    "work.title": "أنظمة صُمّمت لتصمد.",
    "work.sub": "مشروعان رئيسيان يعملان في بيئة الإنتاج، إلى جانب مشاريع مفتوحة المصدر. كل رقم هنا قابل للمراجعة والشرح سطراً بسطر.",
    "proof.1.title": "معمارية .NET مُثبتة في الإنتاج",
    "proof.1.desc": "Clean Architecture و CQRS، مع EF Core و Dapper على SQL Server و PostgreSQL و SQLite.",
    "proof.2.title": "دقة مالية وأمان صارم",
    "proof.2.desc": "تكامل مع Moyasar، ومبالغ مخزّنة كأعداد صحيحة، وحماية من الدفع المزدوج، وسجل تدقيق مُسلسل بـ SHA-256.",
    "proof.3.title": "1,488 اختباراً ونشر مستمر",
    "proof.3.desc": "xUnit و Moq و FluentAssertions، واختبارات أداء على العتاد الفعلي، وبوابات جودة آلية.",

    "tti.chip.1": "مشروع رئيسي",
    "tti.chip.2": "SaaS · تقنيات التعليم",
    "tti.chip.3": '<span class="dot" aria-hidden="true"></span> نشر مستمر · ما قبل الإطلاق',
    "tti.desc": '<strong>ترقّي</strong> منصة SaaS ثنائية اللغة لإدارة مراكز الدروس الخصوصية في مصر. صمّمت وبنيت النظام الخلفي كاملاً بمفردي على .NET 9: ‏134 نقطة API إنتاجية عبر 10 وحدات تحكّم بعقود موحّدة و RFC 9457، و120 معالج CQRS، وإزالة استعلامات N+1 وفهارس تغطية لـ 10 آلاف سجل، ولوحات تحليلات وإيرادات، و1,162 اختباراً آلياً.',
    "tti.m1": "نقطة API إنتاجية",
    "tti.m2": "معالج CQRS",
    "tti.m3": "اختباراً",
    "tti.btn.case": 'دراسة الحالة <span class="btn-arrow" aria-hidden="true">←</span>',
    "tti.btn.ui": 'معاينة الواجهة <span aria-hidden="true">↗</span>',

    "pos.chip.1": "في الإنتاج · الإصدار 1.0.0",
    "pos.chip.2": "تطبيق مكتبي · ERP للمطاعم",
    "pos.chip.3": '<span class="dot" aria-hidden="true"></span> يعمل يومياً في هيما كباب',
    "pos.desc": 'نظام نقاط بيع وتخطيط موارد متكامل يعمل يومياً في مطعم <strong>«هيما كباب»</strong>. مبني على .NET 10 بمعمارية Clean Architecture و CQRS، بقاعدة SQLite تستجيب في أجزاء من المللي ثانية، وتنبيهات Telegram للمالك بنمط Transactional Outbox، وتشفير أسرار عبر Windows DPAPI، وسجل تدقيق غير قابل للتلاعب، وحماية من الدفع المزدوج، وطباعة حرارية مزدوجة.',
    "pos.m1": "اختباراً ناجحاً",
    "pos.m2": "تحميل اللوحة",
    "pos.m3": "أخطاء طباعة",
    "pos.btn.case": 'استعرض الشاشات الـ13 ونتائج الأداء <span class="btn-arrow" aria-hidden="true">←</span>',
    "pos.pill.1": "لوحة التحكم",
    "pos.pill.2": "الكاشير",
    "pos.pill.3": "سجل التدقيق",
    "pos.pill.4": "النسخ الاحتياطي",
    "pos.pill.5": "التقارير",

    "mini.1.title": "محرّك رصد الأجسام YOLO",
    "mini.1.desc": "تطبيق .NET بأربع طبقات يشغّل نماذج YOLO بصيغة ONNX على الكاميرا والصور والدفعات، مع معالجة OpenCV وقياس مباشر للإطارات.",
    "mini.1.link": 'عرض على GitHub <span aria-hidden="true">↗</span>',
    "mini.2.title": "نظام الحسابات المالية (نموذج أوّلي MVP)",
    "mini.2.desc": "تطبيق .NET 10 بمعمارية Clean Architecture لإدخال البيانات المالية اليومية بعملتين (EGP/USD)، مع فصل صلاحيات المحاسب والمدير وإعداد أوّل تشغيل دون بيانات افتراضية.",
    "mini.2.link": 'اطلب شرحاً معمارياً <span aria-hidden="true">←</span>',
    "mini.3.title": "المصادر المفتوحة",
    "mini.3.desc": "أعمل علناً ومستعد للمساهمة: طلبات دمج نظيفة، واختبارات، وتوثيق معماري واضح.",
    "mini.3.r1": "نموذج أوّلي لبروتوكولات القياس الصناعي",
    "mini.3.r2": "واجهة تعليمية على ASP.NET Core",
    "mini.3.r3": "بوت جدولة على تيليجرام",
    "mini.3.r4": "ملاحظات من كتب هندسة البرمجيات",

    "exp.kicker": "02 — الخبرات",
    "exp.title": "خبرة في الإنتاج، لا في الدروس التعليمية.",
    "exp.1.meta": "يونيو 2026 — حتى الآن · السادس من أكتوبر · حضوري",
    "exp.1.role": "مطوّر أنظمة خلفية (.NET)",
    "exp.1.b1": "تطوير واجهات ووحدات أعمال عبر <strong>5 نطاقات رئيسية لنقاط البيع</strong> (المبيعات، المخزون، المحاسبة، العروض، الولاء) في <strong>منصة متعددة المستأجرين والفروع</strong> مع عزل كامل للبيانات والتوافق مع <strong>الفوترة الإلكترونية السعودية (ZATCA)</strong>.",
    "exp.1.b2": "تكامل كامل مع <strong>بوابة الدفع Moyasar</strong> (طبقة المحوّلات وعقود الواجهات والتحقق من الإشعارات)، وبناء <strong>خدمة Windows Service للطباعة الحرارية المحلية</strong> وربطها بنقاط البيع.",
    "exp.1.b3": "بناء وحدات <strong>الاشتراكات والخطط والمدفوعات</strong> والقيود المحاسبية التلقائية وسجلات التدقيق، ومعالجة أعطال الإنتاج وتحسين الاستعلامات على <strong>PostgreSQL و Dapper و EF Core</strong>.",
    "exp.2.meta": "سبتمبر 2025 — مايو 2026 · السادس من أكتوبر · حضوري",
    "exp.2.role": "مطوّر أنظمة خلفية",
    "exp.2.company": "أوتوماك للحلول الصناعية",
    "exp.2.b1": "بناء <strong>الأنظمة الخلفية لتطبيقات HMI والأكشاك المكتبية</strong> بـ C#/.NET (WinForms و WPF)، متضمنة <strong>أدوات اتصال Siemens S7 PLC</strong> وبيئات محاكاة عتادية مُختبرة آلياً.",
    "exp.2.b2": "تصميم <strong>مخططات SQL Server وفهارس التغطية</strong> وضبط الاستعلامات لضمان استقرار العمليات الصناعية والمكتبية الحرجة.",
    "exp.3.meta": "2020 — 2024 · بني سويف",
    "exp.3.role": "بكالوريوس علوم الحاسب",
    "exp.3.company": "كلية الحاسبات والذكاء الاصطناعي — جامعة بني سويف",
    "exp.3.b1": "مشروع التخرج: واجهة رصد سرطان الجلد — <strong>بتقدير امتياز</strong>.",

    "skills.kicker": "03 — الأدوات",
    "skills.title": "التقنيات التي أعتمد عليها.",
    "skills.sub": "تعمّق في منظومة .NET، وإلمام واسع بطبقات البيانات والنشر، مع اختيار الأداة الأنسب لكل مشكلة لا الأكثر رواجاً.",
    "skills.c1": "لغات البرمجة",
    "skills.c2": "الأنظمة الخلفية",
    "skills.c3": "المعمارية",
    "skills.c4": "قواعد البيانات",
    "skills.c5": "الاختبارات",
    "skills.c6": "الأمان والتكاملات",
    "skills.c7": "التطبيقات المكتبية والأدوات",
    "skills.c8": "أساسيات علوم الحاسب",

    "srv.kicker": "04 — التعاون",
    "srv.title": "جاهز لفريقك أو منتجك أو مستودعك.",
    "srv.sub": "سواء كنت توظّف مهندساً، أو تخطط لمشروع مستقل، أو تدير مشروعاً مفتوح المصدر — هكذا أضيف قيمة من اليوم الأول.",
    "srv.1.k": "دوام كامل · تعاقد",
    "srv.1.t": "وظائف هندسة الأنظمة الخلفية",
    "srv.1.d": "مهندس .NET جاهز لتولّي الواجهات ونماذج البيانات واستقرار الإنتاج منذ اليوم الأول.",
    "srv.1.l1": "ASP.NET Core و Clean Architecture و CQRS",
    "srv.1.l2": "تصميم SQL Server و PostgreSQL وضبط الأداء",
    "srv.1.l3": "اختبارات xUnit آلية ونشر مستمر",
    "srv.1.cta": 'عرض السيرة الذاتية <span aria-hidden="true">←</span>',
    "srv.2.k": "عمل مستقل · تسليم متكامل",
    "srv.2.t": "المشاريع المستقلة والنماذج الأولية",
    "srv.2.d": "تسليم بنطاق محدد أو على مراحل، بمعمارية نظيفة وتوثيق وتسليم منظّم.",
    "srv.2.l1": "أنظمة SaaS متعددة المستأجرين، و JWT، ومهام خلفية",
    "srv.2.l2": "ربط بوابات الدفع والواجهات الخارجية",
    "srv.2.l3": "أنظمة نقاط بيع و ERP، ومراجعة أداء قواعد البيانات",
    "srv.2.cta": 'ناقش مشروعك عبر واتساب <span aria-hidden="true">↗</span>',
    "srv.3.k": "المجتمع · المصادر المفتوحة",
    "srv.3.t": "المساهمات المفتوحة",
    "srv.3.d": "أرحّب بالمشكلات ومراجعات الكود وبناء أدوات .NET مشتركة.",
    "srv.3.l1": "طلبات دمج نظيفة ومُختبرة",
    "srv.3.l2": "معمارية خلفية و EF Core و Dapper",
    "srv.3.l3": "كتابة تقنية واضحة وقياسات قابلة للتكرار",
    "srv.3.cta": 'تعاون معي على GitHub <span aria-hidden="true">↗</span>',

    "ps.kicker": "05 — حل المشكلات",
    "ps.title": "أكثر من 2,000 مسألة، وعادة واحدة.",
    "ps.p1": "البرمجة التنافسية وسيلتي لصقل الأساسيات: هياكل البيانات، وتحليل التعقيد، والحالات الحدّية، والانضباط في إثبات صحة الحل بدلاً من الاكتفاء بالتجربة.",
    "ps.p2": "وأثرها في الإنتاج واضح: <strong>استعلامات أسرع، ومفاجآت أقل، وكود يصمد في المسارات الصعبة</strong> — تلك التي لا تظهر إلا والعميل الحقيقي ينتظر.",

    "about.kicker": "06 — من أنا",
    "about.title": "الأنظمة الخلفية حِرفة، لا مهمة عابرة.",
    "about.p1": "أنا عمّار، مهندس أنظمة خلفية متخصص في .NET، مقيم في السادس من أكتوبر. درست علوم الحاسب في جامعة بني سويف، وأعمل منذ أكثر من عام على أنظمة إنتاجية: منصة نقاط بيع متعددة المستأجرين في <strong>Araib</strong>، وأنظمة مكتبية في <strong>أوتوماك</strong>، ومنصتي الخاصة <strong>ترقّي</strong>.",
    "about.p2": "أهتم بالتفاصيل التي لا تُرى لكنها تصنع الفرق: تصميم الجداول، وحدود المعاملات، وتغطية الاختبارات، وسلوك النظام عند انقطاع الشبكة أو الكهرباء. أختار الأداة الأنسب لا الأحدث، وأبني أنظمة تبقى مفهومة بعد عامين من كتابتها.",
    "about.p3": 'خارج العمل أقرأ الكتب التقنية وأنشر ملاحظاتي علناً في (<a href="https://github.com/ammarGamal123/book-driven-dev" target="_blank" rel="noopener" style="color:var(--gold);text-decoration:underline;text-underline-offset:3px;">book-driven-dev</a>)، وأحل المسائل الخوارزمية، وأبني الأنظمة من الصفر لأفهم حدودها الحقيقية.',
    "about.f1.l": "الإقامة",
    "about.f1.v": "السادس من أكتوبر، مصر",
    "about.f2.l": "التعليم",
    "about.f2.v": "بكالوريوس علوم الحاسب — جامعة بني سويف",
    "about.f3.l": "اللغات",
    "about.f3.v": "العربية (الأم) · الإنجليزية (مهنية)",
    "prin.title": "مبادئ العمل",
    "prin.1.t": "الصحة قبل البراعة",
    "prin.1.d": "كود صريح يستطيع زميلك تتبّعه في الثانية فجراً أفضل من تجريد ذكي.",
    "prin.2.t": "الاختبارات هي العقد",
    "prin.2.d": "كل ما يهم في الإنتاج يستحق اختباراً — 1,488 اختباراً حتى الآن.",
    "prin.3.t": "الأداء ميزة لا رفاهية",
    "prin.3.d": "في نظام نقاط البيع، أي تجمّد للواجهة يتجاوز 200 مللي ثانية يُعدّ عيباً لا إزعاجاً.",
    "prin.4.t": "المعمارية تجعل التغيير رخيصاً",
    "prin.4.d": "الحدود النظيفة تثبت قيمتها حين يصل طلب الميزة الثالثة.",

    "contact.kicker": "07 — تواصل",
    "contact.title": "لنبنِ معاً نظاماً يصمد.",
    "contact.desc": "متاح لوظائف هندسة الأنظمة الخلفية، والمشاريع المستقلة، والمساهمات المفتوحة — خصوصاً واجهات .NET والأنظمة متعددة المستأجرين وتكاملات الدفع. أسرع وسيلة للتواصل: واتساب أو البريد الإلكتروني.",
    "contact.email": 'راسلني <span class="btn-arrow" aria-hidden="true">←</span>',
    "contact.wa": "واتساب",
    "contact.copy": "نسخ البريد",
    "contact.q1": "لديّ وظيفة .NET ↗",
    "contact.q2": "لديّ مشروع مستقل ↗",
    "contact.q3": "أطلب جولة في الكود ↗",
    "contact.avail": '<span class="status-dot" aria-hidden="true"></span> متاح للوظائف والمشاريع المستقلة',
    "contact.tz": "السادس من أكتوبر، مصر · توقيت القاهرة",
    "footer.copy": '© <span id="year">2026</span> عمّار حمّاد · مبني بـ HTML وCSS وJavaScript دون أي مكتبات.',
    "footer.top": "العودة للأعلى ↑",

    "case.back": '<span aria-hidden="true">→</span> كل الأعمال',
    "case.role": "الدور",
    "case.stack": "التقنيات",
    "case.scope": "النطاق",
    "case.quality": "الجودة",
    "case.liveapi": "الواجهة الحيّة",

    "tti.case.sub": "<strong>ترقّي</strong> منصة SaaS ثنائية اللغة لإدارة مراكز الدروس الخصوصية في مصر، وأكمل نظام خلفي بنيته: صمّمته ونفّذته واختبرته ونشرته بمفردي، مع عقود OpenAPI v1 ونشر مستمر.",
    "tti.case.cta2": 'المعاينة الكاملة للواجهة <span aria-hidden="true">↗</span>',
    "tti.case.preview": "معاينة تفاعلية للمنتج",

    "pos.case.sub": 'نظام نقاط بيع وتخطيط موارد مكتبي يعمل يومياً في مطعم «هيما كباب» — يعمل دون إنترنت، بسجل تدقيق غير قابل للتلاعب، وطباعة حرارية مزدوجة، وأداء بأجزاء من المللي ثانية.',
    "pos.case.screens": "شاشات الإنتاج — الوحدات الـ13 كاملة",
    "pos.case.screens.p": "كل شاشة هنا ملتقطة من النسخة العاملة فعلياً في المطعم. اختر تبويباً أو استخدم الأسهم، أو اضغط على الصورة لتكبيرها.",

    "cv.back": '<span aria-hidden="true">→</span> العودة للموقع',
    "cv.cases": "دراسات الحالة",
    "cv.pdf": "تحميل PDF ↓",
    "cv.print": "طباعة",
    "cv.badge": "متاح للعمل",
    "cv.h.summary": "الملخص المهني",
    "cv.h.exp": "الخبرات",
    "cv.h.projects": "المشاريع",
    "cv.h.skills": "المهارات التقنية",
    "cv.h.edu": "التعليم",
    "cv.h.lang": "اللغات والبرمجة التنافسية",
    "cv.note": "السيرة الذاتية بالإنجليزية لضمان توافقها مع أنظمة فرز المتقدمين (ATS)."
  };

  var LATIN_RUN = /[.#@+]?[A-Za-z][A-Za-z0-9.#+\/_\-]*(?:[ ][.#@+]?[A-Za-z0-9][A-Za-z0-9.#+\/_\-]*)*/g;

  function isolateLatin(el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (node.parentNode && node.parentNode.nodeName === "BDI") return;
      var text = node.nodeValue;
      if (!/[A-Za-z]/.test(text) || !/[\u0600-\u06FF]/.test(el.textContent)) return;
      LATIN_RUN.lastIndex = 0;
      if (!LATIN_RUN.test(text)) return;
      LATIN_RUN.lastIndex = 0;
      var frag = document.createDocumentFragment();
      var last = 0, m;
      while ((m = LATIN_RUN.exec(text))) {
        var run = m[0].replace(/[.\-]+$/, "");
        if (!run) continue;
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        var b = document.createElement("bdi");
        b.setAttribute("dir", "ltr");
        b.textContent = run;
        frag.appendChild(b);
        last = m.index + run.length;
        LATIN_RUN.lastIndex = last;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  }

  var root = document.documentElement;
  var originals = new WeakMap();
  var origTitle = document.title;

  function capture() {
    document.querySelectorAll("[data-i18n], [data-i18n-html]").forEach(function (el) {
      if (!originals.has(el)) originals.set(el, el.innerHTML);
    });
  }

  function applyLang(lang) {
    capture();
    var isAr = lang === "ar";
    root.setAttribute("lang", isAr ? "ar" : "en");
    root.setAttribute("dir", isAr ? "rtl" : "ltr");
    root.setAttribute("data-lang", isAr ? "ar" : "en");

    var pageKey = document.body.getAttribute("data-page-title-key");
    document.title = isAr && AR[pageKey] ? AR[pageKey] : origTitle;

    document.querySelectorAll("[data-i18n], [data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n") || el.getAttribute("data-i18n-html");
      if (isAr && AR[key] !== undefined) {
        el.innerHTML = AR[key];
        isolateLatin(el);
      } else if (originals.has(el)) {
        el.innerHTML = originals.get(el);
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
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "ar" || q === "en") localStorage.setItem("lang", q);
      saved = localStorage.getItem("lang") || "en";
    } catch (e) {}
    applyLang(saved);

    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-lang") === "ar" ? "en" : "ar";
        try { localStorage.setItem("lang", next); } catch (e) {}
        applyLang(next);
      });
    });
  });
})();
