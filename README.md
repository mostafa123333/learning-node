# Node.js & Backend 24-Week Learning Tracker

تطبيق ويب تفاعلي (Mobile-First, RTL Arabic) لمتابعة خطة تعلم **Node.js و Backend حتى مستوى Junior** على مدار 24 أسبوعاً، مبني بـ **React + Vite + TypeScript** ويعمل بالكامل على المتصفح بدون خادم خلفي عبر `localStorage`.

## المميزات الرئيسية

- **لوحة الرئيسية (Dashboard):** نسبة التقدم الإجمالية، الأسبوع الحالي، تاريخ الانتهاء المتوقع ديناميكياً، سلسلة أيام المذاكرة المتتالية (Streak)، وبطاقة **«الخطوة الجاية»** الذكية.
- **عرض الأسبوع (Week View):** تصفح الأسابيع الـ 24، تصفية الموضوعات حسب الحالة، تغيير الحالة السريع، المهمة العملية الأسبوعية، ومواصفات المشاريع الحقيقية.
- **تفاصيل الموضوع (Topic Detail):** قائمة أهداف الفهم (`outcomes`) وخطوات التطبيق (`taskChecklist`)، حفظ الملاحظات تلقائياً، إشعار الإكمال الذكي، وزر **«ذاكر تاني»** للمراجعة المتباعدة (`[1, 3, 7, 21, 45]` يوماً).
- **قائمة المراجعة (Review Queue):** عرض الموضوعات المستحقة للمراجعة اليوم أو المتأخرة والمراجعات القادمة.
- **المشاريع والبورتفوليو (Projects & Portfolio):** متابعة المشاريع الحقيقية الثمانية (كل 3 أسابيع) وقائمة مراجعة البورتفوليو لمطور Junior Backend.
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
