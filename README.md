# Ultimate NodeJS Backend Mastery — 30-Week Learning Tracker

تطبيق ويب تفاعلي (Mobile-First, RTL Arabic) لمتابعة منهج كورس **Ultimate NodeJS Backend Developer Mastery** في خطة مريحة على مدار **30 أسبوعاً أساسياً** (6 ساعات أسبوعياً: ~2–3 ساعات فيديو + ~3–4 ساعات تطبيق عملي) + مسار **تحضير الإنترفيو (دروس 22–32)** الاختياري، مبني بـ **React + Vite + TypeScript** ويعمل بالكامل على المتصفح بدون خادم خلفي عبر `localStorage` (`v3_course_30w`).

## المميزات الرئيسية

- **لوحة الرئيسية (Dashboard):** نسبة التقدم في الكورس الأساسي (أسابيع 1–30)، الأسبوع الحالي، تاريخ الانتهاء المتوقع ديناميكياً، سلسلة أيام المذاكرة (Streak)، بطاقة الأساسيات المكتملة (`Lessons 1–8`)، رابط مسار تحضير الإنترفيو الاختياري (`دروس 22–32`)، وبطاقة **«الخطوة الجاية»** الذكية.
- **عرض الأسبوع (Week View):** تصفح الأسابيع الـ 30 مع إظهار أرقام الدروس ومدتها (`dir="ltr"`)، ملخص الفيديو والتطبيق العملي، تصفية الموضوعات، المهمة العملية، ومواصفات المشاريع الكبرى.
- **تحضير الإنترفيو (مؤجل حالياً):** قسم منفصل لدروس `JS Internals` (دروس 22–32) لا يعطل «الخطوة الجاية» ولا يؤثر على نسبة تقدم الكورس الأساسي.
- **تفاصيل الموضوع (Topic Detail):** أهداف الفهم (`outcomes`)، خطوات التطبيق (`taskChecklist`)، حفظ الملاحظات تلقائياً، إشعار الإكمال الذكي، وزر **«ذاكر تاني»** للمراجعة المتباعدة (`[1, 3, 7, 21, 45]` يوماً).
- **المشاريع والبورتفوليو (Projects & Portfolio):** متابعة المشاريع الثلاثة الكبرى (`Booky`، `WorkTrack`، `HelpDesk Live`) وقائمة جاهزية `Junior Backend`.
- **الإعدادات (Settings):** تعديل ساعات المذاكرة الأسبوعية (1–40)، تصدير واستيراد نسخة احتياطية بصيغة JSON، وإعادة تعيين التقدم.

## التشغيل محلياً

```bash
npm install
npm run dev
```

لإنشاء نسخة الإنتاج:

```bash
npm run build
```

## النشر على GitHub Pages

تم تجهيز المشروع بـ `base: './'` في `vite.config.ts` وملف GitHub Actions في `.github/workflows/deploy.yml`.

1. أنشئ مستودعاً (Repository) جديداً على GitHub وارفع الملفات على فرع `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Node.js Roadmap Tracker"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```
2. من صفحة المستودع على GitHub، افتح **Settings** ثم **Pages**.
3. تحت **Build and deployment** اختر **Source: GitHub Actions**.
4. سيعمل الـ Workflow تلقائياً ويظهر رابط الموقع المباشر خلال دقيقة.
