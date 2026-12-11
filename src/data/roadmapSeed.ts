import type { PortfolioChecklistItem, Topic, TopicStatus, Week } from '../types/roadmap';

function makeTopic(
  weekNumber: number,
  index: number,
  name: string,
  lessonRef: string,
  resourceLabel: string,
  outcomes: string[],
  taskChecklist: string[],
  options?: {
    durationLabel?: string;
    status?: TopicStatus;
    resourceUrl?: string | null;
  }
): Topic {
  const prefix = weekNumber === 0 ? 'f' : weekNumber === -1 ? 'iv' : `w${weekNumber}`;
  const id = `${prefix}-t${index}`;
  return {
    id,
    weekNumber,
    name,
    lessonRef,
    durationLabel: options?.durationLabel,
    resourceLabel,
    resourceUrl: options?.resourceUrl ?? null,
    status: options?.status ?? 'not_started',
    outcomes: outcomes.map((label, i) => ({
      id: `${id}-o${i + 1}`,
      label,
      checked: options?.status === 'done',
    })),
    taskChecklist: taskChecklist.map((label, i) => ({
      id: `${id}-c${i + 1}`,
      label,
      checked: options?.status === 'done',
    })),
    notes: '',
    reviewCount: 0,
    lastReviewedAt: null,
    nextReviewAt: null,
  };
}

export const INITIAL_FOUNDATION_TOPICS: Topic[] = [
  makeTopic(
    0,
    1,
    'Welcome & Setup, JS Execution, Variables, Operators, Functions, Working with Input & Output (Node Focus)',
    'دروس 1–8',
    'Ultimate NodeJS Backend Developer Mastery — Lessons 1–8',
    [
      'إعداد بيئة Node.js وفهم طريقة تنفيذ JavaScript في الطرفية',
      'إتقان المتغيرات والمعاملات والدوال وقراءة المدخلات والمخرجات في Node',
    ],
    [
      'تثبيت Node.js وتشغيل أول سكربت من الطرفية',
      'التمرن على قراءة Input/Output في Node.js',
    ],
    { status: 'done' }
  ),
];

export const INITIAL_INTERVIEW_TOPICS: Topic[] = [
  makeTopic(
    -1,
    1,
    'JS Engine',
    'درس 22',
    'Ultimate NodeJS — Lesson 22',
    ['فهم آلية عمل محرك V8 والتحويل من AST إلى Bytecode وJIT'],
    ['تلخيص دورة حياة تنفيذ الكود داخل V8']
  ),
  makeTopic(
    -1,
    2,
    'Execution Context',
    'درس 23',
    'Ultimate NodeJS — Lesson 23',
    ['التمييز بين Global وFunction Execution Context ومراحل Creation وExecution'],
    ['تتبع Call Stack لدوال متداخلة']
  ),
  makeTopic(
    -1,
    3,
    'Memory / Garbage Collection',
    'درس 24',
    'Ultimate NodeJS — Lesson 24',
    ['فهم Stack مقابل Heap وآلية Mark-and-Sweep وتجنب Memory Leaks'],
    ['مراجعة أسباب تسريب الذاكرة الشائعة في Node.js']
  ),
  makeTopic(
    -1,
    4,
    'Closures',
    'درس 25',
    'Ultimate NodeJS — Lesson 25',
    ['شرح كيف تحتفظ الدوال ببيئتها المعجمية بعد انتهاء الدالة الأم'],
    ['كتابة مثال عملي لـ Closure لحفظ حالة خاصة']
  ),
  makeTopic(
    -1,
    5,
    'Scope',
    'درس 26',
    'Ultimate NodeJS — Lesson 26',
    ['التمييز بين Global وFunction وBlock Scope وScope Chain'],
    ['مراجعة الفروق بين var وlet وconst']
  ),
  makeTopic(
    -1,
    6,
    'Hoisting',
    'درس 27',
    'Ultimate NodeJS — Lesson 27',
    ['فهم سلوك رفع المتغيرات والدوال وTemporal Dead Zone (TDZ)'],
    ['توقع مخرجات أمثلة Hoisting في المقابلات']
  ),
  makeTopic(
    -1,
    7,
    'this Keyword',
    'درس 28',
    'Ultimate NodeJS — Lesson 28',
    ['تحديد قيمة this في الاستدعاء العادي، الكائنات، Arrow Functions، وcall/apply/bind'],
    ['تطبيق bind وcall لحل فقدان السياق']
  ),
  makeTopic(
    -1,
    8,
    'Prototypes',
    'درس 29',
    'Ultimate NodeJS — Lesson 29',
    ['فهم Prototype Chain والوراثة في JavaScript وعلاقتها بـ class'],
    ['تتبع البحث عن الخصائص عبر __proto__ وprototype']
  ),
  makeTopic(
    -1,
    9,
    'Advanced Functions',
    'درس 30',
    'Ultimate NodeJS — Lesson 30',
    ['استخدام Higher-Order Functions وCurrying وMemoization'],
    ['بناء دالة Memoize بسيطة']
  ),
  makeTopic(
    -1,
    10,
    'Performance',
    'درس 31',
    'Ultimate NodeJS — Lesson 31',
    ['تحديد اختناقات الأداء في JS وتحسين الحلقات والذاكرة'],
    ['قياس زمن التنفيذ باستخدام performance.now()']
  ),
  makeTopic(
    -1,
    11,
    'JS Traps',
    'درس 32',
    'Ultimate NodeJS — Lesson 32',
    ['تجنب الفخاخ الشائعة مثل Type Coercion و== مقابل === والنسخ السطحي'],
    ['توثيق أشهر 5 أسئلة فخاخ للإنترفيو']
  ),
];

export const INITIAL_WEEKS: Week[] = [
  {
    number: 1,
    title: 'Errors & Modern JS Part 1',
    hours: 6,
    videoSummary: '~2h17m فيديو + تطبيق عملي',
    task: 'إعادة هيكلة سكربت JS صغير باستخدام destructuring وspread/rest ومعالجة أخطاء نظيفة بـ try/catch، ثم رفعه على GitHub. (ملاحظة: الدروس 10–13 اختيارية للمراجعة السريعة).',
    topics: [
      makeTopic(
        1,
        1,
        'Errors, Debugging & Best Practices',
        'درس 9',
        'Ultimate NodeJS — Lesson 9',
        [
          'التمييز بين أنواع الأخطاء في JS واستخدام try/catch/finally بشكل سليم',
          'تتبع Stack Trace واكتشاف الأخطاء بسرعة باستخدام Debugger',
        ],
        [
          'تغليف أجزاء الإدخال والمعالجة بـ try/catch وإظهار رسائل خطأ واضحة',
          'اختبار حالة خطأ للتأكد من عدم توقف السكربت فجأة',
        ],
        { durationLabel: '56 دقيقة' }
      ),
      makeTopic(
        1,
        2,
        'Destructuring',
        'درس 14',
        'Ultimate NodeJS — Lesson 14',
        [
          'استخراج الخصائص والعناصر من الكائنات والمصفوفات مع القيم الافتراضية',
        ],
        [
          'تطبيق Object & Array Destructuring عند إعادة هيكلة السكربت',
          'تسمية المتغيرات المستخرجة بشكل نظيف وقابل للقراءة',
        ],
        { durationLabel: '41 دقيقة' }
      ),
      makeTopic(
        1,
        3,
        'Spread & Rest Operators',
        'درس 15',
        'Ultimate NodeJS — Lesson 15',
        [
          'استخدام Spread لنسخ ودمج الكائنات والمصفوفات بدون تعديل الأصل',
          'استخدام Rest Parameters لتجميع المعاملات في الدوال',
        ],
        [
          'دمج إعدادات أو مصفوفات باستخدام ...spread داخل السكربت',
          'رفع السكربت النهائي على GitHub',
        ],
        { durationLabel: '40 دقيقة' }
      ),
    ],
  },
  {
    number: 2,
    title: 'Modern JS Part 2',
    hours: 6,
    videoSummary: '~2h04m فيديو + تطبيق عملي',
    task: 'بناء سكربت Node CLI متعدد الملفات بصيغة ES-Module يعالج ملف بيانات JSON باستخدام map/filter/reduce وoptional chaining. (ملاحظة: الدروس 16–17 و21 اختيارية للمراجعة السريعة).',
    topics: [
      makeTopic(
        2,
        1,
        'Modules in Modern JS',
        'درس 18',
        'Ultimate NodeJS — Lesson 18',
        [
          'التمييز بين ES Modules (import/export) وCommonJS (require)',
          'تنظيم الكود عبر ملفات متعددة وتفعيل "type": "module"',
        ],
        [
          'تقسيم أداة الـ CLI إلى ملفات قراءة البيانات والمعالجة والعرض',
          'ربط الوحدات عبر Named وDefault Exports',
        ],
        { durationLabel: '47 دقيقة' }
      ),
      makeTopic(
        2,
        2,
        'Optional Chaining & Nullish Coalescing',
        'درس 19',
        'Ultimate NodeJS — Lesson 19',
        [
          'استخدام ?. لقراءة الحقول المتداخلة في JSON بأمان بدون TypeError',
          'استخدام ?? لتعيين قيم افتراضية عند null أو undefined فقط',
        ],
        [
          'حماية قراءة الحقول الاختيارية في بيانات JSON بـ ?. و??',
          'التأكد من عدم تأثر القيم الصفرية أو الفارغة مثل 0 وfalse',
        ],
        { durationLabel: '36 دقيقة' }
      ),
      makeTopic(
        2,
        3,
        'Modern Array Methods',
        'درس 20',
        'Ultimate NodeJS — Lesson 20',
        [
          'تحويل وتصفية وتلخيص البيانات بـ map وfilter وreduce وfind',
        ],
        [
          'تصفية السجلات بـ filter وحساب الملخصات بـ reduce في أداة الـ CLI',
          'اختبار السكربت على ملف JSON يحتوي على حالات ناقصة',
        ],
        { durationLabel: '41 دقيقة' }
      ),
    ],
  },
  {
    number: 3,
    title: 'Asynchronous JavaScript Part 1',
    hours: 6,
    videoSummary: '~2h39m فيديو + تطبيق عملي',
    task: 'توقع ترتيب تنفيذ أمثلة تجمع بين setTimeout وPromise وprocess.nextTick والتحقق من النتيجة عملياً داخل Node.',
    topics: [
      makeTopic(
        3,
        1,
        'Intro to Async JS',
        'درس 33',
        'Ultimate NodeJS — Lesson 33',
        ['فهم لماذا يحتاج Node.js للبرمجة غير المتزامنة وعدم حجب الخيط الوحيد'],
        ['مقارنة مثال متزامن وآخر غير متزامن عملياً'],
        { durationLabel: '29 دقيقة' }
      ),
      makeTopic(
        3,
        2,
        'Runtime & Event Loop',
        'درس 34',
        'Ultimate NodeJS — Lesson 34',
        ['فهم العلاقة بين Call Stack وlibuv وCallback Queues وEvent Loop'],
        ['رسم مسار تنفيذ دالة غير متزامنة من النداء حتى الإرجاع'],
        { durationLabel: '25 دقيقة' }
      ),
      makeTopic(
        3,
        3,
        'Event Loop Phases',
        'درس 35',
        'Ultimate NodeJS — Lesson 35',
        ['التعرف على مراحل Event Loop في Node.js مثل Timers وPoll وCheck'],
        ['تجربة setTimeout مقابل setImmediate داخل I/O وخارجه'],
        { durationLabel: '27 دقيقة' }
      ),
      makeTopic(
        3,
        4,
        'Microtasks vs Macrotasks',
        'درس 36',
        'Ultimate NodeJS — Lesson 36',
        ['فهم أولوية process.nextTick وPromise Microtasks مقارنة بـ Timers'],
        ['حل 5 تحديات توقع مخرجات mixed timers + promises والتحقق في Node'],
        { durationLabel: '27 دقيقة' }
      ),
      makeTopic(
        3,
        5,
        'Callbacks',
        'درس 37',
        'Ultimate NodeJS — Lesson 37',
        ['فهم نمط Error-First Callback ومشكلة Callback Hell'],
        ['كتابة دالة تقبل Error-First Callback وتمرير الخطأ بشكل سليم'],
        { durationLabel: '20 دقيقة' }
      ),
      makeTopic(
        3,
        6,
        'Promises',
        'درس 38',
        'Ultimate NodeJS — Lesson 38',
        ['إنشاء Promises وربطها بـ then/catch/finally وفهم حالاتها الثلاث'],
        ['تحويل دالة Callback إلى Promise باستخدام new Promise'],
        { durationLabel: '31 دقيقة' }
      ),
    ],
  },
  {
    number: 4,
    title: 'Asynchronous JavaScript Part 2',
    hours: 6,
    videoSummary: '~1h39m فيديو + تطبيق عملي مكثف',
    task: 'بناء أداة جلب بيانات غير متزامنة (Async Data Fetcher) باستخدام Promise.all / Promise.allSettled مع Retry Logic ومعالجة Timeout.',
    topics: [
      makeTopic(
        4,
        1,
        'Async / Await',
        'درس 39',
        'Ultimate NodeJS — Lesson 39',
        ['كتابة دوال async/await واضحة وتجنب الانتظار التسلسلي غير الضروري'],
        ['تحويل سلسلة .then() إلى async/await نظيف'],
        { durationLabel: '28 دقيقة' }
      ),
      makeTopic(
        4,
        2,
        'Concurrency Patterns',
        'درس 40',
        'Ultimate NodeJS — Lesson 40',
        ['الاختيار الصحيح بين Promise.all وPromise.allSettled وPromise.race'],
        ['جلب عدة موارد بالتوازي في أداة الـ Fetcher ومقارنة النتائج'],
        { durationLabel: '19 دقيقة' }
      ),
      makeTopic(
        4,
        3,
        'Timers & Scheduling',
        'درس 41',
        'Ultimate NodeJS — Lesson 41',
        ['إدارة المهلات الزمنية (Timeouts) وإلغاء المؤقتات عبر clearTimeout وAbortController'],
        ['إضافة Timeout لطلبات الشبكة لمنع الانتظار اللانهائي'],
        { durationLabel: '17 دقيقة' }
      ),
      makeTopic(
        4,
        4,
        'Async Error Handling',
        'درس 42',
        'Ultimate NodeJS — Lesson 42',
        ['التعامل الصحيح مع رفض الـ Promises ومنع UnhandledRejection'],
        ['تغليف العمليات المتوازية بمعالجة أخطاء دقيقة'],
        { durationLabel: '15 دقيقة' }
      ),
      makeTopic(
        4,
        5,
        'Real-World Async Scenarios',
        'درس 43',
        'Ultimate NodeJS — Lesson 43',
        ['تصميم منطق إعادة المحاولة (Retry Logic) مع تأخير مناسب بين المحاولات'],
        ['تطبيق دالة fetchWithRetry واختبارها مع طلبات تفشل مؤقتاً'],
        { durationLabel: '20 دقيقة' }
      ),
    ],
  },
  {
    number: 5,
    title: 'TypeScript Foundation',
    hours: 6,
    videoSummary: '~3h15m فيديو + تطبيق عملي',
    task: 'تهيئة مشروع Node.js + TypeScript مع إعداد tsconfig.json صارم (Strict) وتعريف نماذج بيانات المجال (Domain Models) بالأنواع.',
    topics: [
      makeTopic(
        5,
        1,
        'Intro to TS for Backend',
        'درس 44',
        'Ultimate NodeJS — Lesson 44',
        ['فهم أهمية TypeScript في اكتشاف أخطاء العقود والبيانات قبل التشغيل'],
        ['تلخيص فوائد TS في مشاريع الـ Backend'],
        { durationLabel: '26 دقيقة' }
      ),
      makeTopic(
        5,
        2,
        'Setup TS with Node',
        'درس 45',
        'Ultimate NodeJS — Lesson 45',
        ['إعداد مشروع Node + TypeScript وضبط tsconfig.json مع strict: true'],
        ['تهيئة package.json وtsconfig.json وتجربة الترجمة والتشغيل'],
        { durationLabel: '47 دقيقة' }
      ),
      makeTopic(
        5,
        3,
        'Basic Types',
        'درس 46',
        'Ultimate NodeJS — Lesson 46',
        ['استخدام string وnumber وboolean وunknown وnever وتجنب any'],
        ['تعريف متغيرات وهياكل أساسية بدون استخدام any'],
        { durationLabel: '52 دقيقة' }
      ),
      makeTopic(
        5,
        4,
        'Functions & Typing Logic',
        'درس 47',
        'Ultimate NodeJS — Lesson 47',
        ['تحديد أنواع معاملات الدوال وقيم الإرجاع والمعاملات الاختيارية'],
        ['كتابة دوال خدمة (Service Functions) محددة الأنواع بالكامل'],
        { durationLabel: '37 دقيقة' }
      ),
      makeTopic(
        5,
        5,
        'Objects, Interfaces & Type Aliases',
        'درس 48',
        'Ultimate NodeJS — Lesson 48',
        ['التمييز بين interface وtype واستخدام readonly وOptional Properties'],
        ['إنشاء ملف Domain Models لتمثيل User وOrder بوضوح'],
        { durationLabel: '33 دقيقة' }
      ),
    ],
  },
  {
    number: 6,
    title: 'Advanced TypeScript for Backend',
    hours: 6,
    videoSummary: '~3h04m فيديو + تطبيق عملي',
    task: 'بناء مغلف استجابة عام Generic ApiResponse<T> وفئات أخطاء مخصصة محددة الأنواع (Custom Typed Error Classes) في TypeScript.',
    topics: [
      makeTopic(
        6,
        1,
        'Union, Intersection & Literal Types',
        'درس 49',
        'Ultimate NodeJS — Lesson 49',
        ['دمج الأنواع عبر Union/Intersection وتقييد القيم بـ Literal Types'],
        ['تعريف حالات الاستجابة أو الصلاحيات باستخدام Literal Unions'],
        { durationLabel: '22 دقيقة' }
      ),
      makeTopic(
        6,
        2,
        'Enums & Constants',
        'درس 50',
        'Ultimate NodeJS — Lesson 50',
        ['استخدام Enums وas const لتمثيل الثوابت وأكواد الحالة بأمان'],
        ['تعريف ثوابت حالات الطلب أو أكواد HTTP باستخدام as const / Enum'],
        { durationLabel: '20 دقيقة' }
      ),
      makeTopic(
        6,
        3,
        'Type Assertions & Guards',
        'درس 51',
        'Ultimate NodeJS — Lesson 51',
        ['تضييق الأنواع بـ Type Guards (typeof, instanceof, is) بأمان'],
        ['كتابة Type Guard للتحقق من شكل الأخطاء والبيانات القادمة من الخارج'],
        { durationLabel: '16 دقيقة' }
      ),
      makeTopic(
        6,
        4,
        'Classes & OOP TS',
        'درس 52',
        'Ultimate NodeJS — Lesson 52',
        ['استخدام public/private/protected وabstract classes في TS'],
        ['بناء كلاس أساسي BaseError يرث منه أخطاء التطبيق'],
        { durationLabel: '23 دقيقة' }
      ),
      makeTopic(
        6,
        5,
        'Generics',
        'درس 53',
        'Ultimate NodeJS — Lesson 53',
        ['كتابة Interfaces وFunctions عامة باستخدام Generics (<T>)'],
        ['بناء type/interface ApiResponse<T> يدعم حالات النجاح والفشل'],
        { durationLabel: '27 دقيقة' }
      ),
      makeTopic(
        6,
        6,
        'Error Handling with TS',
        'درس 54',
        'Ultimate NodeJS — Lesson 54',
        ['التعامل مع catch (err: unknown) وإنشاء Custom Typed Error Classes'],
        ['إنشاء ValidationError وNotFoundError والتحقق منهما عبر instanceof'],
        { durationLabel: '12 دقيقة' }
      ),
      makeTopic(
        6,
        7,
        'TS with Node Modules',
        'درس 55',
        'Ultimate NodeJS — Lesson 55',
        ['استيراد وحدات Node المدمجة مع @types/node وضبط دقة المسارات'],
        ['استخدام وحدات Node في مشروع TS والتحقق من tsc --noEmit'],
        { durationLabel: '40 دقيقة' }
      ),
      makeTopic(
        6,
        8,
        'Third-Party Libraries Safely',
        'درس 56',
        'Ultimate NodeJS — Lesson 56',
        ['تغليف مكتبات الطرف الثالث وإضافة تعريفات الأنواع عند الحاجة'],
        ['تجربة استيراد مكتبة خارجية مع @types أو ملف .d.ts مخصص'],
        { durationLabel: '24 دقيقة' }
      ),
    ],
  },
  {
    number: 7,
    title: 'Node.js Internals Part 1',
    hours: 6,
    videoSummary: '~2h49m فيديو + تطبيق عملي',
    task: 'بناء أداة CLI لفحص النظام والملفات (System-Info & File-Inspector) باستخدام fs/promises وpath وos.',
    topics: [
      makeTopic(
        7,
        1,
        'Intro to Node Internals',
        'درس 57',
        'Ultimate NodeJS — Lesson 57',
        ['فهم البنية الداخلية لـ Node.js: محرك V8 وlibuv وC++ Bindings'],
        ['تلخيص كيف يمر استدعاء I/O من JS إلى نظام التشغيل'],
        { durationLabel: '31 دقيقة' }
      ),
      makeTopic(
        7,
        2,
        'Process & Environment',
        'درس 58',
        'Ultimate NodeJS — Lesson 58',
        ['قراءة process.env وprocess.argv ومعرفة دورة حياة العملية وإشاراتها'],
        ['إضافة قراءة مسار المجلد من process.argv في أداة الـ CLI'],
        { durationLabel: '43 دقيقة' }
      ),
      makeTopic(
        7,
        3,
        'File System fs',
        'درس 59',
        'Ultimate NodeJS — Lesson 59',
        ['استخدام fs/promises لقراءة المجلدات وفحص أحجام الملفات وتواريخها'],
        ['بناء وحدة تفحص محتويات المجلد وتعيد تقرير أحجام الملفات'],
        { durationLabel: '47 دقيقة' }
      ),
      makeTopic(
        7,
        4,
        'Path & OS Utilities',
        'درس 60',
        'Ultimate NodeJS — Lesson 60',
        ['توحيد مسارات الملفات بـ path وقراءة معلومات المعالج والذاكرة بـ os'],
        ['طباعة معلومات النظام (CPU, RAM, Platform) في أداة الـ CLI'],
        { durationLabel: '24 دقيقة' }
      ),
      makeTopic(
        7,
        5,
        'Buffers & Binary Data',
        'درس 61',
        'Ultimate NodeJS — Lesson 61',
        ['فهم تمثيل البيانات الثنائية في Buffer والتحويل بين UTF-8 وBase64/Hex'],
        ['فحص أول بايتات الملفات في الأداة لتحديد نوعها أو ترميزها'],
        { durationLabel: '24 دقيقة' }
      ),
    ],
  },
  {
    number: 8,
    title: 'Node.js Internals Part 2 (Streams & Workers)',
    hours: 6,
    videoSummary: '~2h16m فيديو + تطبيق عملي',
    task: 'بناء معالج ملفات كبيرة موفر للذاكرة باستخدام Node Streams، وتفريغ مهمة ثقيلة على المعالج إلى Worker Thread.',
    topics: [
      makeTopic(
        8,
        1,
        'Streams',
        'درس 62',
        'Ultimate NodeJS — Lesson 62',
        ['التمييز بين Readable وWritable وTransform وDuplex وBackpressure'],
        ['بناء معالج ملفات كبيرة يقرأ ويعالج السطور بـ Streams وpipeline'],
        { durationLabel: '36 دقيقة' }
      ),
      makeTopic(
        8,
        2,
        'Events & EventEmitter',
        'درس 63',
        'Ultimate NodeJS — Lesson 63',
        ['إنشاء أحداث مخصصة عبر EventEmitter وإدارة المستمعين ومنع التسرب'],
        ['إطلاق أحداث تقدم (progress / done) أثناء معالجة الملفات'],
        { durationLabel: '38 دقيقة' }
      ),
      makeTopic(
        8,
        3,
        'Timers & Scheduling',
        'درس 64',
        'Ultimate NodeJS — Lesson 64',
        ['استخدام timers وجدولة المهام الدورية والتحكم في unref/ref'],
        ['إضافة مؤشر دوري لقياس التقدم أثناء تشغيل المهام'],
        { durationLabel: '22 دقيقة' }
      ),
      makeTopic(
        8,
        4,
        'Child Processes & Workers',
        'درس 65',
        'Ultimate NodeJS — Lesson 65',
        ['الفرق بين child_process وworker_threads ومتى نستخدم كل منهما'],
        ['نقل مهمة حسابية ثقيلة إلى Worker Thread وإرجاع النتيجة عبر الرسائل'],
        { durationLabel: '40 دقيقة' }
      ),
    ],
  },
  {
    number: 9,
    title: 'Node.js Internals Part 3 (Networking & Stability)',
    hours: 6,
    videoSummary: '~2h15m فيديو + تطبيق عملي',
    task: 'بناء أداة لتجزئة كلمات المرور وتوليد التوكنات باستخدام وحدة crypto المدمجة في Node مع التحقق من متغيرات البيئة.',
    topics: [
      makeTopic(
        9,
        1,
        'Networking Basics',
        'درس 66',
        'Ultimate NodeJS — Lesson 66',
        ['فهم TCP وUDP وSockets وطبقات الشبكة الأساسية في Node.js'],
        ['تجربة إنشاء اتصال أو خادم بسيط ومراقبة الطلبات'],
        { durationLabel: '28 دقيقة' }
      ),
      makeTopic(
        9,
        2,
        'Crypto & Security Basics',
        'درس 67',
        'Ultimate NodeJS — Lesson 67',
        ['استخدام crypto في التجزئة (scrypt/sha256) وتوليد randomBytes وtimingSafeEqual'],
        ['بناء دوال hashPassword وverifyPassword وgenerateToken بوحدة crypto'],
        { durationLabel: '26 دقيقة' }
      ),
      makeTopic(
        9,
        3,
        'Node Error Handling & Stability',
        'درس 68',
        'Ultimate NodeJS — Lesson 68',
        ['التعامل مع uncaughtException وunhandledRejection والإغلاق الآمن (Graceful Shutdown)'],
        ['إضافة معالجات الأخطاء العامة وإشارات SIGINT/SIGTERM'],
        { durationLabel: '26 دقيقة' }
      ),
      makeTopic(
        9,
        4,
        'Configuration & Best Practices',
        'درس 69',
        'Ultimate NodeJS — Lesson 69',
        ['تنظيم إعدادات التطبيق والتحقق من متغيرات البيئة عند الإقلاع'],
        ['بناء وحدة config تتحقق من وجود المتغيرات المطلوبة قبل تشغيل التطبيق'],
        { durationLabel: '55 دقيقة' }
      ),
    ],
  },
  {
    number: 10,
    title: 'Backend & HTTP Deep Dive',
    hours: 6,
    videoSummary: '~2h37m فيديو + تطبيق عملي',
    task: 'تصميم مواصفات REST API كاملة (Endpoints, Methods, Status Codes, JSON Payloads) في ملف Markdown.',
    topics: [
      makeTopic(
        10,
        1,
        'Intro to Backend & Servers',
        'درس 70',
        'Ultimate NodeJS — Lesson 70',
        ['فهم دور الخادم الخلفي، العميل، قواعد البيانات، وتدفق الطلب الكامل'],
        ['تحديد المكونات الأساسية في وثيقة تصميم النظام'],
        { durationLabel: '40 دقيقة' }
      ),
      makeTopic(
        10,
        2,
        'HTTP Deep Dive',
        'درس 71',
        'Ultimate NodeJS — Lesson 71',
        ['تشريح طلب واستجابة HTTP (Headers, Body, Query, Cookies, Keep-Alive)'],
        ['توثيق الترويسات الأساسية للطلبات والاستجابات في المواصفات'],
        { durationLabel: '45 دقيقة' }
      ),
      makeTopic(
        10,
        3,
        'HTTP Methods',
        'درس 72',
        'Ultimate NodeJS — Lesson 72',
        ['استخدام GET/POST/PUT/PATCH/DELETE مع فهم Idempotency وSafety'],
        ['تعيين الـ Method الصحيح لكل عملية في مواصفات الـ API'],
        { durationLabel: '33 دقيقة' }
      ),
      makeTopic(
        10,
        4,
        'HTTP Status Codes',
        'درس 73',
        'Ultimate NodeJS — Lesson 73',
        ['اختيار الأكواد الدقيقة (200, 201, 204, 400, 401, 403, 404, 409, 422, 500)'],
        ['إرفاق جدول Status Codes المتوقعة لكل Endpoint'],
        { durationLabel: '19 دقيقة' }
      ),
      makeTopic(
        10,
        5,
        'Designing Clean APIs',
        'درس 74',
        'Ultimate NodeJS — Lesson 74',
        ['تسمية الموارد بالجمع، توحيد شكل الاستجابة، وإدارة Versioning'],
        ['إتمام ملف API Specification الكامل بصيغة Markdown'],
        { durationLabel: '20 دقيقة' }
      ),
    ],
  },
  {
    number: 11,
    title: 'API Styles & Express Fundamentals',
    hours: 6,
    videoSummary: '~2h33m فيديو + تطبيق عملي',
    task: 'بناء موجه Express متعدد الموارد (Multi-Resource Router) بمسارات RESTful نظيفة ومعاملات Query وRoute Parameters.',
    topics: [
      makeTopic(
        11,
        1,
        'Beyond REST',
        'درس 75',
        'Ultimate NodeJS — Lesson 75',
        ['التعرف على GraphQL وgRPC وWebSockets ومتى يتفوق كل أسلوب على REST'],
        ['كتابة مقارنة سريعة بين REST والبدائل في ملاحظاتك'],
        { durationLabel: '24 دقيقة' }
      ),
      makeTopic(
        11,
        2,
        'API Data Formats',
        'درس 76',
        'Ultimate NodeJS — Lesson 76',
        ['فهم صيغ البيانات الشائعة (JSON, FormData, Multipart, XML) ومتى نستخدمها'],
        ['اختبار استقبال JSON وQuery Params في التطبيق'],
        { durationLabel: '13 دقيقة' }
      ),
      makeTopic(
        11,
        3,
        'Infrastructure Perspective',
        'درس 77',
        'Ultimate NodeJS — Lesson 77',
        ['فهم دور Reverse Proxy وLoad Balancer وCORS في بيئة الإنتاج'],
        ['مراجعة رحلة الطلب قبل وصوله إلى Express'],
        { durationLabel: '13 دقيقة' }
      ),
      makeTopic(
        11,
        4,
        'Choosing a Framework',
        'درس 78',
        'Ultimate NodeJS — Lesson 78',
        ['المقارنة الموضوعية بين Express وFastify وNestJS حسب حجم المشروع'],
        ['توثيق سبب اختيار كل إطار عمل للمشاريع القادمة'],
        { durationLabel: '16 دقيقة' }
      ),
      makeTopic(
        11,
        5,
        'Express Fundamentals',
        'درس 79',
        'Ultimate NodeJS — Lesson 79',
        ['تشغيل خادم Express وتفعيل express.json() وتنظيم نقطة الدخول'],
        ['إنشاء تطبيق Express أساسي وتشغيله محلياً'],
        { durationLabel: '30 دقيقة' }
      ),
      makeTopic(
        11,
        6,
        'Routing Mastery',
        'درس 80',
        'Ultimate NodeJS — Lesson 80',
        ['استخدام express.Router() ومعالجة req.params وreq.query وتنظيم المسارات'],
        ['بناء Multi-Resource Routers (مثل /users و/products) واختبارها'],
        { durationLabel: '57 دقيقة' }
      ),
    ],
  },
  {
    number: 12,
    title: 'Express Core & Project Structure',
    hours: 6,
    videoSummary: '~2h38m فيديو + تطبيق عملي',
    task: 'هيكلة تطبيق Express إلى routes وcontrollers وservices مع Custom Middleware والتحقق من المدخلات.',
    topics: [
      makeTopic(
        12,
        1,
        'Middleware',
        'درس 81',
        'Ultimate NodeJS — Lesson 81',
        ['فهم ترتيب تنفيذ Middleware واستخدام next() والـ Built-in vs Custom Middleware'],
        ['كتابة Custom Request Logger Middleware وTiming Middleware'],
        { durationLabel: '50 دقيقة' }
      ),
      makeTopic(
        12,
        2,
        'Request & Response Deep Dive',
        'درس 82',
        'Ultimate NodeJS — Lesson 82',
        ['التعامل المتقدم مع req.headers وreq.body وإرسال الاستجابات الموحدة'],
        ['توحيد شكل JSON Responses في الـ Controllers'],
        { durationLabel: '44 دقيقة' }
      ),
      makeTopic(
        12,
        3,
        'Structuring Real Projects',
        'درس 83',
        'Ultimate NodeJS — Lesson 83',
        ['فصل المسؤوليات بين Routes وControllers وServices بعيداً عن التكديس'],
        ['إعادة تنظيم المشروع إلى مجلدات routes/controllers/services'],
        { durationLabel: '45 دقيقة' }
      ),
      makeTopic(
        12,
        4,
        'Input Validation & Data Safety',
        'درس 84',
        'Ultimate NodeJS — Lesson 84',
        ['التحقق الصارم من المدخلات وتنقيتها قبل تمريرها للـ Service Layer'],
        ['إضافة Validation Middleware يرفض المدخلات غير الصالحة بكود 400'],
        { durationLabel: '19 دقيقة' }
      ),
    ],
  },
  {
    number: 13,
    title: 'Express Production Patterns',
    hours: 6,
    videoSummary: '~1h30m فيديو + مشروع مصغر متكامل',
    task: 'إضافة معالجة أخطاء مركزية، وPagination/Filtering، وترويسات الأمان، ورفع الملفات إلى Express API الخاص بك.',
    topics: [
      makeTopic(
        13,
        1,
        'Error Handling Like a Pro',
        'درس 85',
        'Ultimate NodeJS — Lesson 85',
        ['إنشاء Error-Handling Middleware مركزي والتمييز بين Operational وProgrammer Errors'],
        ['إضافة Error Middleware مركزي وإرسال استجابات خطأ موحدة'],
        { durationLabel: '13 دقيقة' }
      ),
      makeTopic(
        13,
        2,
        'Logging & Debugging',
        'درس 86',
        'Ultimate NodeJS — Lesson 86',
        ['تسجيل الطلبات والأخطاء بشكل منظم (Structured Logging) لتسهيل التتبع'],
        ['تفعيل Logging منظم للطلبات والأخطاء في التطبيق'],
        { durationLabel: '19 دقيقة' }
      ),
      makeTopic(
        13,
        3,
        'Security Essentials',
        'درس 87',
        'Ultimate NodeJS — Lesson 87',
        ['تأمين ترويسات HTTP وضبط CORS وRate Limiting لحماية الـ API'],
        ['إضافة Helmet وCORS وRate Limiter لمسارات الـ Express API'],
        { durationLabel: '20 دقيقة' }
      ),
      makeTopic(
        13,
        4,
        'Pagination & Filtering',
        'درس 88',
        'Ultimate NodeJS — Lesson 88',
        ['تصميم معاملات page وlimit والفرز والفلاتر مع إرجاع Metadata للترقيم'],
        ['دعم Pagination & Filtering في مسار جلب القائمة'],
        { durationLabel: '11 دقيقة' }
      ),
      makeTopic(
        13,
        5,
        'File Handling & Static Content',
        'درس 89',
        'Ultimate NodeJS — Lesson 89',
        ['استقبال الملفات المرفوعة والتحقق من نوعها وحجمها وتقديم الملفات الثابتة بأمان'],
        ['إضافة مسار رفع ملفات مع حدود الحجم والنوع المسموح'],
        { durationLabel: '27 دقيقة' }
      ),
    ],
  },
  {
    number: 14,
    title: 'Fastify Framework',
    hours: 6,
    videoSummary: '~3h04m فيديو + تطبيق عملي',
    task: 'إعادة بناء CRUD API صغير باستخدام Fastify مع JSON Schema Validation والـ Encapsulated Plugins.',
    topics: [
      makeTopic(
        14,
        1,
        'Why Fastify',
        'درس 90',
        'Ultimate NodeJS — Lesson 90',
        ['فهم أسباب سرعة Fastify وميزاته مقارنة بـ Express'],
        ['تهيئة مشروع Fastify جديد وتشغيل أول مسار'],
        { durationLabel: '44 دقيقة' }
      ),
      makeTopic(
        14,
        2,
        'Core Concepts',
        'درس 91',
        'Ultimate NodeJS — Lesson 91',
        ['إتقان مسارات Fastify والتسجيل التلقائي (Pino) والتعامل مع async handlers'],
        ['بناء مسارات CRUD الأساسية في Fastify'],
        { durationLabel: '39 دقيقة' }
      ),
      makeTopic(
        14,
        3,
        'Schema-First Development',
        'درس 92',
        'Ultimate NodeJS — Lesson 92',
        ['استخدام JSON Schema للتحقق من المدخلات وتسريع Serialization للردود'],
        ['تعريف Request & Response JSON Schemas لمسارات الـ CRUD'],
        { durationLabel: '29 دقيقة' }
      ),
      makeTopic(
        14,
        4,
        'Hooks & Lifecycle',
        'درس 93',
        'Ultimate NodeJS — Lesson 93',
        ['فهم دورة حياة الطلب في Fastify (onRequest, preHandler, onSend, onError)'],
        ['إضافة preHandler Hook للتحقق أو التسجيل'],
        { durationLabel: '30 دقيقة' }
      ),
      makeTopic(
        14,
        5,
        'Plugins & Encapsulation',
        'درس 94',
        'Ultimate NodeJS — Lesson 94',
        ['عزل الاعتماديات والمسارات عبر نظام Encapsulation في Fastify Plugins'],
        ['نقل كل مورد إلى Plugin معزول ومسجل عبر fastify.register'],
        { durationLabel: '21 دقيقة' }
      ),
      makeTopic(
        14,
        6,
        'Fastify Production Patterns',
        'درس 95',
        'Ultimate NodeJS — Lesson 95',
        ['تطبيق أفضل ممارسات الإنتاج وإعدادات الأمان والأخطاء في Fastify'],
        ['مراجعة المشروع والتأكد من سلامة الإعدادات والاختبار'],
        { durationLabel: '21 دقيقة' }
      ),
    ],
  },
  {
    number: 15,
    title: 'NestJS Part 1 (Architecture & DI)',
    hours: 6,
    videoSummary: '~2h07m فيديو + تطبيق عملي',
    task: 'إنشاء مشروع NestJS مع Feature Modules وServices تعتمد على Dependency Injection وDTOs مع class-validator.',
    topics: [
      makeTopic(
        15,
        1,
        'Why NestJS',
        'درس 96',
        'Ultimate NodeJS — Lesson 96',
        ['فهم فلسفة NestJS في بناء مشاريع قابلة للتوسع ومنظمة معمارياً'],
        ['إنشاء مشروع NestJS جديد باستخدام Nest CLI'],
        { durationLabel: '23 دقيقة' }
      ),
      makeTopic(
        15,
        2,
        'Core Architecture',
        'درس 97',
        'Ultimate NodeJS — Lesson 97',
        ['فهم دور Modules وProviders وControllers في ربط أجزاء التطبيق'],
        ['إنشاء Feature Module مخصص وتصدير خدماته'],
        { durationLabel: '24 دقيقة' }
      ),
      makeTopic(
        15,
        3,
        'Controllers & Routing',
        'درس 98',
        'Ultimate NodeJS — Lesson 98',
        ['استخدام Decorators مثل @Controller و@Get/@Post و@Param و@Body'],
        ['بناء Controller بمسارات CRUD كاملة'],
        { durationLabel: '31 دقيقة' }
      ),
      makeTopic(
        15,
        4,
        'Dependency Injection Mastery',
        'درس 99',
        'Ultimate NodeJS — Lesson 99',
        ['فهم IoC Container وحقن الخدمات عبر Constructor Injection وCustom Providers'],
        ['ربط Service داخل Controller عبر DI واختبار التبادل بين المزودات'],
        { durationLabel: '20 دقيقة' }
      ),
      makeTopic(
        15,
        5,
        'DTOs & Validation',
        'درس 100',
        'Ultimate NodeJS — Lesson 100',
        ['تعريف DTOs والتحقق التلقائي عبر class-validator وclass-transformer'],
        ['تفعيل ValidationPipe العام مع whitelist وforbidNonWhitelisted'],
        { durationLabel: '29 دقيقة' }
      ),
    ],
  },
  {
    number: 16,
    title: 'NestJS Part 2 (Production Capabilities)',
    hours: 6,
    videoSummary: '~2h20m فيديو + تطبيق عملي',
    task: 'تنفيذ Custom Auth Guards وException Filters وResponse Interceptors داخل NestJS.',
    topics: [
      makeTopic(
        16,
        1,
        'Pipes, Guards, Interceptors, Filters',
        'درس 101',
        'Ultimate NodeJS — Lesson 101',
        ['معرفة الترتيب الدقيق لتنفيذ Middleware وGuards وInterceptors وPipes وFilters'],
        ['بناء Custom AuthGuard وResponse Interceptor وException Filter'],
        { durationLabel: '53 دقيقة' }
      ),
      makeTopic(
        16,
        2,
        'Modular Architecture',
        'درس 102',
        'Ultimate NodeJS — Lesson 102',
        ['تصميم Shared Modules وGlobal Modules بدون تداخل دائري (Circular Dependencies)'],
        ['تقسيم الخدمات المشتركة في وحدة مستقلة'],
        { durationLabel: '13 دقيقة' }
      ),
      makeTopic(
        16,
        3,
        'Middleware & Lifecycle',
        'درس 103',
        'Ultimate NodeJS — Lesson 103',
        ['استخدام NestMiddleware وLifecycle Hooks مثل OnModuleInit وOnApplicationShutdown'],
        ['إضافة Middleware مخصص وLifecycle Hook للإغلاق الآمن'],
        { durationLabel: '14 دقيقة' }
      ),
      makeTopic(
        16,
        4,
        'Logging & Config',
        'درس 104',
        'Ultimate NodeJS — Lesson 104',
        ['إعداد ConfigModule والتحقق من متغيرات البيئة وتفعيل Logger مخصص'],
        ['تهيئة @nestjs/config مع Validation Schema'],
        { durationLabel: '20 دقيقة' }
      ),
      makeTopic(
        16,
        5,
        'Error Handling',
        'درس 105',
        'Ultimate NodeJS — Lesson 105',
        ['تخصيص HttpException وCatch-All Exception Filters لإرجاع أخطاء متسقة'],
        ['اختبار Exception Filter مع أخطاء متوقعة وغير متوقعة'],
        { durationLabel: '13 دقيقة' }
      ),
      makeTopic(
        16,
        6,
        'Advanced NestJS',
        'درس 106',
        'Ultimate NodeJS — Lesson 106',
        ['إنشاء Custom Decorators وتطبيق أنماط متقدمة لجاهزية الإنتاج'],
        ['إنشاء Custom Decorator (مثل @CurrentUser) وربطه بالـ Guard'],
        { durationLabel: '27 دقيقة' }
      ),
    ],
  },
  {
    number: 17,
    title: 'Database Architecture Fundamentals',
    hours: 6,
    videoSummary: '~2h54m فيديو + تدريب تصميم',
    task: 'رسم ERD وتحديد اختيار SQL مقابل NoSQL مع استراتيجية الـ Indexing لنظام تجارة إلكترونية نموذجي.',
    topics: [
      makeTopic(
        17,
        1,
        'Why Databases Exist',
        'درس 117',
        'Ultimate NodeJS — Lesson 117',
        ['فهم مشكلات تخزين الملفات وأهمية محركات قواعد البيانات في الثبات والتزامن'],
        ['تحديد متطلبات تخزين نظام التجارة الإلكترونية'],
        { durationLabel: '18 دقيقة' }
      ),
      makeTopic(
        17,
        2,
        'SQL vs NoSQL',
        'درس 118',
        'Ultimate NodeJS — Lesson 118',
        ['المقارنة المعمارية بين قواعد البيانات العلائقية والمستندات حسب طبيعة البيانات'],
        ['كتابة مبررات اختيار SQL أو NoSQL لكل جزء من النظام'],
        { durationLabel: '25 دقيقة' }
      ),
      makeTopic(
        17,
        3,
        'Data Modeling',
        'درس 119',
        'Ultimate NodeJS — Lesson 119',
        ['نمذجة الكيانات والسمات والعلاقات ورسم ERD واضح'],
        ['رسم ERD كامل لنظام التجارة الإلكترونية (Users, Products, Orders, OrderItems)'],
        { durationLabel: '20 دقيقة' }
      ),
      makeTopic(
        17,
        4,
        'How Node Talks to DBs',
        'درس 120',
        'Ultimate NodeJS — Lesson 120',
        ['فهم بروتوكولات الاتصال وConnection Pooling وإدارة الجلسات'],
        ['حساب وتوثيق إعدادات Connection Pool المناسبة'],
        { durationLabel: '17 دقيقة' }
      ),
      makeTopic(
        17,
        5,
        'ORMs / ODMs',
        'درس 121',
        'Ultimate NodeJS — Lesson 121',
        ['فهم مقايضات استخدام Raw SQL / Query Builders مقابل ORMs وODMs'],
        ['تحديد متى نعتمد ORM ومتى نحتاج استعلام SQL مباشر'],
        { durationLabel: '18 دقيقة' }
      ),
      makeTopic(
        17,
        6,
        'Transactions',
        'درس 122',
        'Ultimate NodeJS — Lesson 122',
        ['فهم خصائص ACID وضمان عدم تنفيذ العمليات المالية بشكل جزئي'],
        ['تحديد العمليات التي تتطلب Transaction في نظام المتجر (مثل إنشاء الطلب وخصم المخزون)'],
        { durationLabel: '16 دقيقة' }
      ),
      makeTopic(
        17,
        7,
        'Indexing',
        'درس 123',
        'Ultimate NodeJS — Lesson 123',
        ['فهم آلية B-Tree Indexes وتأثيرها على تسريع القراءة مقابل تكلفة الكتابة'],
        ['وضع استراتيجية Indexing لأكثر الاستعلامات استخداماً في المتجر'],
        { durationLabel: '15 دقيقة' }
      ),
      makeTopic(
        17,
        8,
        'Pagination',
        'درس 124',
        'Ultimate NodeJS — Lesson 124',
        ['المقارنة بين Offset-Based وCursor-Based Pagination في الجداول الكبيرة'],
        ['اختيار نمط Pagination المناسب لقوائم المنتجات والطلبات'],
        { durationLabel: '11 دقيقة' }
      ),
      makeTopic(
        17,
        9,
        'Caching',
        'درس 125',
        'Ultimate NodeJS — Lesson 125',
        ['تحديد نقاط الاختناق المناسبة للتخزين المؤقت وتخفيف الحمل عن القاعدة'],
        ['تحديد البيانات القابلة للكاش في المتجر'],
        { durationLabel: '12 دقيقة' }
      ),
      makeTopic(
        17,
        10,
        'Data Security',
        'درس 126',
        'Ultimate NodeJS — Lesson 126',
        ['حماية البيانات الحساسة ومنع SQL/NoSQL Injection وتطبيق مبدأ أقل صلاحية'],
        ['مراجعة نقاط الأمان في تصميم القاعدة'],
        { durationLabel: '11 دقيقة' }
      ),
      makeTopic(
        17,
        11,
        'DB Architecture Thinking',
        'درس 127',
        'Ultimate NodeJS — Lesson 127',
        ['تجميع كل قرارات التصميم في معمارية بيانات متماسكة وقابلة للتوسع'],
        ['مراجعة وثيقة التصميم النهائية مع الـ ERD واستراتيجية الـ Indexes'],
        { durationLabel: '11 دقيقة' }
      ),
    ],
  },
  {
    number: 18,
    title: 'PostgreSQL Part 1 (Schema & Queries)',
    hours: 6,
    videoSummary: '~2h22m فيديو + تطبيق SQL',
    task: 'إنشاء قاعدة بيانات PostgreSQL مطبّعة (3NF) من 4 جداول وكتابة استعلامات JOIN واستعلامات تجميعية (Aggregate Queries).',
    topics: [
      makeTopic(
        18,
        1,
        'PostgreSQL Foundations',
        'درس 128',
        'Ultimate NodeJS — Lesson 128',
        ['تشغيل PostgreSQL والتعامل مع psql / أدوات الإدارة وإنشاء القواعد'],
        ['إنشاء قاعدة بيانات جديدة وتجربة الاتصال بها'],
        { durationLabel: '35 دقيقة' }
      ),
      makeTopic(
        18,
        2,
        'Data Types & Table Design',
        'درس 129',
        'Ultimate NodeJS — Lesson 129',
        ['اختيار الأنواع الدقيقة في Postgres مثل UUID وTIMESTAMPTZ وNUMERIC وJSONB'],
        ['تصميم الجداول الأربعة بأنواع بيانات دقيقة'],
        { durationLabel: '41 دقيقة' }
      ),
      makeTopic(
        18,
        3,
        'Keys & Constraints',
        'درس 130',
        'Ultimate NodeJS — Lesson 130',
        ['تطبيق PRIMARY KEY وFOREIGN KEY وUNIQUE وCHECK وNOT NULL وON DELETE'],
        ['إضافة القيود المرجعية وقيود التحقق لحماية سلامة البيانات'],
        { durationLabel: '20 دقيقة' }
      ),
      makeTopic(
        18,
        4,
        'Relationships & Normalization',
        'درس 131',
        'Ultimate NodeJS — Lesson 131',
        ['تطبيق التطبيع حتى 3NF وبناء علاقات 1:N وM:N عبر جداول الربط'],
        ['مراجعة الجداول الأربعة للتأكد من مطابقتها لـ 3NF بدون تكرار'],
        { durationLabel: '19 دقيقة' }
      ),
      makeTopic(
        18,
        5,
        'Professional SQL Queries',
        'درس 132',
        'Ultimate NodeJS — Lesson 132',
        ['كتابة INNER/LEFT JOIN وGROUP BY وHAVING وAggregate Functions وCTEs'],
        ['كتابة 5 استعلامات JOIN وتجميع (COUNT/SUM/AVG) على الجداول الأربعة'],
        { durationLabel: '27 دقيقة' }
      ),
    ],
  },
  {
    number: 19,
    title: 'PostgreSQL Part 2 (Performance & Node)',
    hours: 6,
    videoSummary: '~1h22m فيديو + تطبيق SQL وNode مكثف',
    task: 'ربط Node.js (pg) مع PostgreSQL، وتنفيذ معاملات معلماتية (BEGIN/COMMIT/ROLLBACK)، وقياس الأداء عبر EXPLAIN ANALYZE.',
    topics: [
      makeTopic(
        19,
        1,
        'Indexing & Performance',
        'درس 133',
        'Ultimate NodeJS — Lesson 133',
        ['استخدام EXPLAIN ANALYZE لاكتشاف Seq Scan وبناء Composite وPartial Indexes'],
        ['تشغيل EXPLAIN ANALYZE قبل وبعد إضافة Index ومقارنة الزمن'],
        { durationLabel: '21 دقيقة' }
      ),
      makeTopic(
        19,
        2,
        'Transactions & Concurrency',
        'درس 134',
        'Ultimate NodeJS — Lesson 134',
        ['فهم مستويات العزل (Isolation Levels) والأقفال (Locks) وDeadlocks'],
        ['تجربة BEGIN وCOMMIT وROLLBACK عند حدوث خطأ في منتصف العملية'],
        { durationLabel: '16 دقيقة' }
      ),
      makeTopic(
        19,
        3,
        'PostgreSQL with Node.js',
        'درس 135',
        'Ultimate NodeJS — Lesson 135',
        ['استخدام مكتبة pg وPool وتمرير Parameterized Queries ($1, $2) لمنع SQL Injection'],
        ['كتابة دالة Node تنفذ Transaction كاملة بـ BEGIN/COMMIT/ROLLBACK عبر pg'],
        { durationLabel: '22 دقيقة' }
      ),
      makeTopic(
        19,
        4,
        'Advanced Postgres',
        'درس 136',
        'Ultimate NodeJS — Lesson 136',
        ['التعرف على Window Functions وJSONB Queries والـ Views'],
        ['تجربة استعلام متقدم باستخدام Window Function أو JSONB'],
        { durationLabel: '15 دقيقة' }
      ),
      makeTopic(
        19,
        5,
        'Scaling Postgres',
        'درس 137',
        'Ultimate NodeJS — Lesson 137',
        ['فهم مفاهيم Read Replicas وPartitioning وConnection Pooling (PgBouncer)'],
        ['تلخيص خيارات توسع PostgreSQL عند زيادة الحمل'],
        { durationLabel: '7 دقائق' }
      ),
      makeTopic(
        19,
        6,
        'Section Summary',
        'درس 138',
        'Ultimate NodeJS — Lesson 138',
        ['مراجعة شاملة لأفضل ممارسات PostgreSQL في بيئة الإنتاج'],
        ['توثيق نتائج اختبارات EXPLAIN ANALYZE في المشروع'],
        { durationLabel: '1 دقيقة' }
      ),
    ],
  },
  {
    number: 20,
    title: 'MongoDB Mastery',
    hours: 6,
    videoSummary: '~1h56m فيديو + تطبيق عملي',
    task: 'نمذجة المستندات المدمجة مقابل المرجعية (Embedded vs Referenced) في MongoDB وبناء خدمة CRUD متكاملة.',
    topics: [
      makeTopic(
        20,
        1,
        'MongoDB Foundations',
        'درس 139',
        'Ultimate NodeJS — Lesson 139',
        ['فهم Collections وDocuments وBSON وكيفية تخزين البيانات في MongoDB'],
        ['تشغيل MongoDB محلياً أو عبر Atlas والاتصال به من Node.js'],
        { durationLabel: '23 دقيقة' }
      ),
      makeTopic(
        20,
        2,
        'Document Modeling Mastery',
        'درس 140',
        'Ultimate NodeJS — Lesson 140',
        ['اتخاذ القرار الصحيح بين Embedding وReferencing حسب أنماط القراءة والتحديث'],
        ['تصميم نموذج يجمع بين Embedding (مثل العناصر الفرعية) وReferencing'],
        { durationLabel: '41 دقيقة' }
      ),
      makeTopic(
        20,
        3,
        'Data Types & Schema Design',
        'درس 141',
        'Ultimate NodeJS — Lesson 141',
        ['ضبط ObjectId وSchema Validation والفهارس المناسبة للمستندات'],
        ['تعريف Schema بقيود واضحة وفهارس على حقول البحث'],
        { durationLabel: '21 دقيقة' }
      ),
      makeTopic(
        20,
        4,
        'CRUD Like a Pro',
        'درس 142',
        'Ultimate NodeJS — Lesson 142',
        ['استخدام Projection وUpdate Operators ($set, $inc, $push) وAggregation الأساسي'],
        ['بناء خدمة CRUD كاملة في Node.js مع عمليات تحديث ذرية'],
        { durationLabel: '31 دقيقة' }
      ),
    ],
  },
  {
    number: 21,
    title: 'Prisma ORM',
    hours: 6,
    videoSummary: '~1h37m فيديو + تطبيق عملي',
    task: 'تهيئة Prisma مع PostgreSQL، وتشغيل Migrations، وتنفيذ استعلامات CRUD علائقية.',
    topics: [
      makeTopic(
        21,
        1,
        'Why ORMs Exist',
        'درس 143',
        'Ultimate NodeJS — Lesson 143',
        ['فهم كيف يربط ORM بين كائنات TypeScript والجداول العلائقية'],
        ['مراجعة احتياجات المشروع لتبني Prisma'],
        { durationLabel: '13 دقيقة' }
      ),
      makeTopic(
        21,
        2,
        'ORM Concepts',
        'درس 144',
        'Ultimate NodeJS — Lesson 144',
        ['فهم N+1 Query Problem وEager vs Lazy Loading وMigrations'],
        ['التأكد من تجنب N+1 عند جلب العلاقات'],
        { durationLabel: '13 دقيقة' }
      ),
      makeTopic(
        21,
        3,
        'Introducing Prisma',
        'درس 145',
        'Ultimate NodeJS — Lesson 145',
        ['التعرف على مكونات Prisma: Schema وClient وMigrate وStudio'],
        ['تثبيت Prisma وتهيئة ملف schema.prisma'],
        { durationLabel: '16 دقيقة' }
      ),
      makeTopic(
        21,
        4,
        'Prisma Explained',
        'درس 146',
        'Ultimate NodeJS — Lesson 146',
        ['كتابة Models وعلاقات 1:N وM:N وتوليد Prisma Client بـ Type Safety كامل'],
        ['نمذجة الجداول والعلاقات داخل schema.prisma'],
        { durationLabel: '23 دقيقة' }
      ),
      makeTopic(
        21,
        5,
        'Prisma with PostgreSQL',
        'درس 147',
        'Ultimate NodeJS — Lesson 147',
        ['تشغيل prisma migrate dev واستخدام include/select وprisma.$transaction'],
        ['تنفيذ Migration وبناء خدمة CRUD علائقية كاملة مع PostgreSQL'],
        { durationLabel: '32 دقيقة' }
      ),
    ],
  },
  {
    number: 22,
    title: 'Backend Caching & Redis',
    hours: 6,
    videoSummary: '~2h40m فيديو + تطبيق عملي',
    task: 'إضافة طبقة Cache-Aside باستخدام Redis مع TTL وإبطال الكاش (Cache Invalidation) إلى API متصل بقاعدة بيانات.',
    topics: [
      makeTopic(
        22,
        1,
        'Why Caching Matters',
        'درس 148',
        'Ultimate NodeJS — Lesson 148',
        ['فهم أثر الكاش على زمن الاستجابة (Latency) وتقليل ضغط قاعدة البيانات'],
        ['قياس زمن استجابة استعلام قاعدة بيانات قبل إضافة الكاش'],
        { durationLabel: '25 دقيقة' }
      ),
      makeTopic(
        22,
        2,
        'Core Caching Concepts',
        'درس 149',
        'Ultimate NodeJS — Lesson 149',
        ['فهم Cache Hit/Miss وTTL وEviction Policies (LRU)'],
        ['تحديد استراتيجية TTL المناسبة لبيانات الـ API'],
        { durationLabel: '27 دقيقة' }
      ),
      makeTopic(
        22,
        3,
        'Production Caching Patterns',
        'درس 150',
        'Ultimate NodeJS — Lesson 150',
        ['تطبيق Cache-Aside وWrite-Through وحل Cache Stampede وInvalidation'],
        ['تصميم مفاتيح الكاش وإبطالها عند التعديل أو الحذف'],
        { durationLabel: '37 دقيقة' }
      ),
      makeTopic(
        22,
        4,
        'Redis Fundamentals',
        'درس 151',
        'Ultimate NodeJS — Lesson 151',
        ['استخدام هياكل بيانات Redis: Strings وHashes وLists وSets وSorted Sets'],
        ['تشغيل Redis محلياً وتجربة الأوامر الأساسية عبر redis-cli'],
        { durationLabel: '45 دقيقة' }
      ),
      makeTopic(
        22,
        5,
        'Redis with Node.js',
        'درس 152',
        'Ultimate NodeJS — Lesson 152',
        ['ربط Redis مع Node.js وبناء Middleware/Service لـ Cache-Aside مع TTL'],
        ['دمج Redis Cache-Aside + Invalidation في الـ API ومقارنة السرعة'],
        { durationLabel: '26 دقيقة' }
      ),
    ],
  },
  {
    number: 23,
    title: 'Milestone Project 1: Booky (Part 1)',
    hours: 6,
    videoSummary: '~2h01m فيديو + تطبيق عملي',
    task: 'بناء أساس مشروع Booky، ومخطط قاعدة البيانات، ونظام المصادقة JWT القائم على الأدوار (RBAC).',
    topics: [
      makeTopic(
        23,
        1,
        'Booky Setup & DB Architecture',
        'درس 153',
        'Ultimate NodeJS — Lesson 153',
        ['إعداد هيكل مشروع Booky وتصميم قاعدة البيانات للأطباء والمرضى والمواعيد'],
        ['تهيئة المشروع وقاعدة البيانات وتشغيل أول Migration'],
        { durationLabel: '1h06m' }
      ),
      makeTopic(
        23,
        2,
        'JWT Auth & RBAC',
        'درس 154',
        'Ultimate NodeJS — Lesson 154',
        ['تنفيذ تسجيل الدخول وإصدار JWT وحماية المسارات بصلاحيات RBAC للأطباء والمرضى'],
        ['تطبيق Auth Endpoints وRole Guards واختبار الصلاحيات'],
        { durationLabel: '55 دقيقة' }
      ),
    ],
  },
  {
    number: 24,
    title: 'Milestone Project 1: Booky (Part 2)',
    hours: 6,
    videoSummary: '~2h16m فيديو + تطبيق عملي',
    task: 'إتمام مشروع Booky بحجز مواعيد خالٍ من التعارض، ومهام تذكير تلقائية في الخلفية، وتوثيق API، ثم رفعه على GitHub.',
    topics: [
      makeTopic(
        24,
        1,
        'Doctors, Services & Smart Slots',
        'درس 155',
        'Ultimate NodeJS — Lesson 155',
        ['إدارة ملفات الأطباء والخدمات وتوليد المواعيد المتاحة (Smart Slots) بدون تعارض'],
        ['بناء مسارات الأطباء وحساب الفترات الزمنية المتاحة'],
        { durationLabel: '1h13m' }
      ),
      makeTopic(
        24,
        2,
        'Appointment Booking Workflow',
        'درس 156',
        'Ultimate NodeJS — Lesson 156',
        ['منع الحجز المزدوج (Race Conditions) وإدارة حالات الحجز والإلغاء'],
        ['تنفيذ مسارات حجز وتعديل وإلغاء المواعيد بأمان Transaction'],
        { durationLabel: '35 دقيقة' }
      ),
      makeTopic(
        24,
        3,
        'Reminders, Background Jobs & API Docs',
        'درس 157',
        'Ultimate NodeJS — Lesson 157',
        ['جدولة مهام التذكير التلقائية في الخلفية وتوثيق كامل لمسارات Booky API'],
        ['تشغيل مهام التذكير وإضافة API Docs ورفع Booky على GitHub'],
        { durationLabel: '28 دقيقة' }
      ),
    ],
    project: {
      title: 'Booky — Medical Booking Platform',
      requirements: [
        'نظام JWT Auth + RBAC (أطباء، مرضى، إدارة).',
        'إدارة الأطباء والخدمات ومواعيد Smart Slots خالية من التعارض.',
        'مهام تذكير تلقائية في الخلفية وتوثيق API كامل على GitHub.',
      ],
    },
  },
  {
    number: 25,
    title: 'Milestone Project 2: WorkTrack (Part 1)',
    hours: 6,
    videoSummary: '~2h48m فيديو + تطبيق عملي',
    task: 'إعداد بيئة WorkTrack المعتمدة على Docker مع RBAC وعمليات CRUD للموظفين والأقسام.',
    topics: [
      makeTopic(
        25,
        1,
        'WorkTrack Setup, Docker & DB',
        'درس 158',
        'Ultimate NodeJS — Lesson 158',
        ['إعداد Dockerfile وdocker-compose وتجهيز قاعدة بيانات WorkTrack'],
        ['تشغيل حاويات المشروع وقاعدة البيانات عبر Docker'],
        { durationLabel: '1h24m' }
      ),
      makeTopic(
        25,
        2,
        'JWT & Role Management',
        'درس 159',
        'Ultimate NodeJS — Lesson 159',
        ['تنفيذ المصادقة وإدارة أدوار الموارد البشرية والمديرين والموظفين'],
        ['تفعيل JWT Auth وحماية مسارات الإدارة بـ RBAC'],
        { durationLabel: '30 دقيقة' }
      ),
      makeTopic(
        25,
        3,
        'Employee & Department System',
        'درس 160',
        'Ultimate NodeJS — Lesson 160',
        ['بناء نظام إدارة الأقسام والموظفين وربط العلاقات بينهما'],
        ['تنفيذ CRUD كامل للموظفين والأقسام'],
        { durationLabel: '54 دقيقة' }
      ),
    ],
  },
  {
    number: 26,
    title: 'Milestone Project 2: WorkTrack (Part 2)',
    hours: 6,
    videoSummary: '~2h09m فيديو + تطبيق عملي',
    task: 'تنفيذ جدولة الورديات، والاستيراد الجماعي للموظفين عبر CSV Streams، وتتبع الحضور والانصراف.',
    topics: [
      makeTopic(
        26,
        1,
        'Smart Shift Scheduling',
        'درس 161',
        'Ultimate NodeJS — Lesson 161',
        ['إدارة الورديات ومنع تعارض مواعيد الموظفين'],
        ['بناء مسارات إنشاء وتعيين الورديات'],
        { durationLabel: '47 دقيقة' }
      ),
      makeTopic(
        26,
        2,
        'Bulk CSV Employee Import',
        'درس 162',
        'Ultimate NodeJS — Lesson 162',
        ['استيراد ملفات CSV الكبيرة للموظفين باستخدام Node Streams والتحقق من الصفوف'],
        ['تنفيذ مسار رفع CSV ومعالجته على دفعات بدون استهلاك الذاكرة'],
        { durationLabel: '35 دقيقة' }
      ),
      makeTopic(
        26,
        3,
        'Check-In/Check-Out Attendance',
        'درس 163',
        'Ultimate NodeJS — Lesson 163',
        ['تسجيل حضور وانصراف الموظفين وحساب ساعات العمل والتأخير'],
        ['بناء مسارات Check-In وCheck-Out والتحقق من الوردية النشطة'],
        { durationLabel: '47 دقيقة' }
      ),
    ],
  },
  {
    number: 27,
    title: 'Milestone Project 2: WorkTrack (Part 3)',
    hours: 6,
    videoSummary: '~1h16m فيديو + إنهاء واختبار',
    task: 'إتمام مهام الخلفية في WorkTrack، ونقاط نهاية KPIs للوحة التحكم، وملف README نظيف، ثم رفعه على GitHub.',
    topics: [
      makeTopic(
        27,
        1,
        'Automate Attendance with Background Jobs',
        'درس 164',
        'Ultimate NodeJS — Lesson 164',
        ['أتمتة معالجة الغياب وتلخيص الحضور اليومي عبر مهام الخلفية'],
        ['تشغيل Background Jobs لحسابات الحضور التلقائية'],
        { durationLabel: '29 دقيقة' }
      ),
      makeTopic(
        27,
        2,
        'HR Dashboards & KPI APIs',
        'درس 165',
        'Ultimate NodeJS — Lesson 165',
        ['بناء استعلامات وتجميعات مؤشرات الأداء (KPIs) لإدارة الموارد البشرية'],
        ['إضافة HR Dashboard APIs وكتابة README نظيف ورفع WorkTrack على GitHub'],
        { durationLabel: '47 دقيقة' }
      ),
    ],
    project: {
      title: 'WorkTrack — HR & Workforce Platform',
      requirements: [
        'بيئة Dockerized متكاملة مع JWT والصلاحيات ونظام الموظفين والأقسام.',
        'جدولة الورديات، واستيراد CSV جماعي عبر Streams، وتتبع الحضور والانصراف.',
        'مهام خلفية لحسابات الحضور، وAPIs مؤشرات الأداء KPIs، وملف README نظيف على GitHub.',
      ],
    },
  },
  {
    number: 28,
    title: 'Milestone Project 3: HelpDesk Live (Part 1)',
    hours: 6,
    videoSummary: '~2h37m فيديو + تطبيق عملي',
    task: 'إعداد HelpDesk Live بـ Docker مع بيانات Prisma Seed ونظام مصادقة وأدوار التذاكر.',
    topics: [
      makeTopic(
        28,
        1,
        'HelpDesk Setup, Docker & Real-Time Architecture',
        'درس 166',
        'Ultimate NodeJS — Lesson 166',
        ['تصميم معمارية نظام الدعم الفوري وإعداد بيئة Docker المتكاملة'],
        ['تهيئة المشروع وتشغيل حاويات Docker'],
        { durationLabel: '1h27m' }
      ),
      makeTopic(
        28,
        2,
        'Configure Prisma & Seed Data',
        'درس 167',
        'Ultimate NodeJS — Lesson 167',
        ['ضبط نماذج Prisma وإنشاء سكربت Seed Data لبيانات البداية'],
        ['تشغيل Migrations وتنفيذ Seed Script لإنشاء بيانات تجريبية'],
        { durationLabel: '18 دقيقة' }
      ),
      makeTopic(
        28,
        3,
        'Auth, Roles & Ticket Categories',
        'درس 168',
        'Ultimate NodeJS — Lesson 168',
        ['تفعيل المصادقة والأدوار (عميل، موظف دعم، مدير) وتصنيفات التذاكر'],
        ['بناء Auth & Role Guards ومسارات تصنيفات التذاكر'],
        { durationLabel: '52 دقيقة' }
      ),
    ],
  },
  {
    number: 29,
    title: 'Milestone Project 3: HelpDesk Live (Part 2)',
    hours: 6,
    videoSummary: '~1h34m فيديو + إنهاء المشروع',
    task: 'إتمام المحادثة الفورية عبر Socket.IO، والإشعارات اللحظية، ومهام مراقبة SLA في الخلفية، ثم رفعه على GitHub.',
    topics: [
      makeTopic(
        29,
        1,
        'Tickets & Support Workflows',
        'درس 169',
        'Ultimate NodeJS — Lesson 169',
        ['إدارة دورة حياة التذكرة وإسنادها لموظفي الدعم وتغيير حالاتها'],
        ['بناء مسارات إنشاء وإسناد وتحديث حالة التذاكر'],
        { durationLabel: '24 دقيقة' }
      ),
      makeTopic(
        29,
        2,
        'Real-Time Ticket Chat with Socket.IO',
        'درس 170',
        'Ultimate NodeJS — Lesson 170',
        ['تفعيل غرف المحادثة لكل تذكرة وإرسال الإشعارات اللحظية عبر Socket.IO'],
        ['دمج Socket.IO للمحادثة الفورية والإشعارات عند الرد أو التحديث'],
        { durationLabel: '52 دقيقة' }
      ),
      makeTopic(
        29,
        3,
        'SLA Monitoring & Background Jobs',
        'درس 171',
        'Ultimate NodeJS — Lesson 171',
        ['مراقبة اتفاقيات مستوى الخدمة (SLA) وإطلاق تنبيهات التأخير في الخلفية'],
        ['تفعيل SLA Background Jobs ورفع HelpDesk Live على GitHub'],
        { durationLabel: '18 دقيقة' }
      ),
    ],
    project: {
      title: 'HelpDesk Live — Real-Time Support System',
      requirements: [
        'بيئة Docker + Prisma + Seed Data مع Auth والأدوار وتصنيفات التذاكر.',
        'تدفق عمل كامل للتذاكر ومحادثة فورية وإشعارات لحظية عبر Socket.IO.',
        'مراقبة SLA عبر مهام الخلفية ورفع المشروع على GitHub.',
      ],
    },
  },
  {
    number: 30,
    title: 'Career Gaps Closure (Testing & CI/CD Deployment)',
    hours: 6,
    videoSummary: 'وحدتان خارجيتان + تطبيق ونشر فعلي',
    task: 'إضافة اختبارات Jest + Supertest وملف .github/workflows/ci.yml لأحد مشاريع التخرج الثلاثة ونشره فعلياً على خادم مباشر.',
    topics: [
      makeTopic(
        30,
        1,
        'Unit & Integration Testing with Jest & Supertest',
        'وحدة خارجية 1',
        'External Module 1 — Jest & Supertest',
        [
          'كتابة Unit Tests للمنطق الأساسي وIntegration Tests لمسارات API بـ Supertest',
          'التحقق من تغطية الحالات الحدية والأخطاء بدون كسر البيانات',
        ],
        [
          'إعداد Jest + Supertest في أحد مشاريع التخرج الثلاثة',
          'تشغيل الاختبارات والتأكد من نجاح كل الحالات الأساسية',
        ]
      ),
      makeTopic(
        30,
        2,
        'GitHub Actions CI/CD & Live Cloud Deployment on Railway/Render/VPS',
        'وحدة خارجية 2',
        'External Module 2 — CI/CD & Cloud Deployment',
        [
          'بناء Pipeline في GitHub Actions لتشغيل الاختبارات والبناء تلقائياً عند كل Push',
          'نشر المشروع فعلياً على Railway أو Render أو VPS وتجربة الرابط المباشر',
        ],
        [
          'إنشاء ملف .github/workflows/ci.yml لتشغيل الاختبارات تلقائياً',
          'نشر المشروع والحصول على Live Deployed URL شغال للمقابلات',
        ]
      ),
    ],
  },
];

export const INITIAL_PORTFOLIO_CHECKLIST: PortfolioChecklistItem[] = [
  {
    id: 'pf-1',
    title: 'اختبارات آلية شاملة (Jest & Supertest)',
    description: 'تغطية المسارات والمنطق الأساسي باختبارات Unit وIntegration تعمل بنجاح.',
    checked: false,
  },
  {
    id: 'pf-2',
    title: 'توثيق API تفاعلي (Swagger / OpenAPI Docs)',
    description: 'واجهة Swagger واضحة توضح كل المسارات والمدخلات والمخرجات.',
    checked: false,
  },
  {
    id: 'pf-3',
    title: 'حاويات جاهزة للتشغيل (Docker & docker-compose)',
    description: 'Dockerfile وdocker-compose.yml لتشغيل التطبيق وقواعد البيانات بأمر واحد.',
    checked: false,
  },
  {
    id: 'pf-4',
    title: 'رابط نشر مباشر شغال (Live Deployed URL + CI/CD)',
    description: 'مشروع مرفوع فعلياً على Railway/Render/VPS مع GitHub Actions CI/CD.',
    checked: false,
  },
  {
    id: 'pf-5',
    title: 'ملف README.md احترافي وواضح',
    description: 'يشرح فكرة المشروع، المعمارية، متغيرات البيئة (.env.example)، وطريقة التشغيل.',
    checked: false,
  },
];
