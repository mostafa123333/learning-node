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
    title: 'Errors & Essential Modern JS',
    hours: 6,
    task: 'كتابة سكربت Node CLI نظيف بصيغة ES-Module يستخدم destructuring وoptional chaining وarray methods ومعالجة الأخطاء بـ try/catch، ثم رفعه على GitHub. (ملاحظة: الدروس 10–13 و16–17 و21 اختيارية للمراجعة السريعة).',
    topics: [
      makeTopic(
        1,
        1,
        'Errors, Debugging & Best Practices',
        'درس 9',
        'Ultimate NodeJS — Lesson 9',
        [
          'التمييز بين أنواع الأخطاء في JS واستخدام try/catch/finally بشكل صحيح',
          'استخدام أدوات Debugging لفحص المتغيرات وتتبّع Stack Trace',
        ],
        [
          'إضافة try/catch مع رسائل خطأ واضحة في السكربت',
          'اختبار مسار الخطأ والتأكد من عدم انهيار البرنامج فجأة',
        ],
        { durationLabel: '56m' }
      ),
      makeTopic(
        1,
        2,
        'Destructuring',
        'درس 14',
        'Ultimate NodeJS — Lesson 14',
        [
          'استخراج القيم من الكائنات والمصفوفات مع القيم الافتراضية وإعادة التسمية',
        ],
        ['استخدام Object & Array Destructuring في قراءة مدخلات السكربت'],
        { durationLabel: '41m' }
      ),
      makeTopic(
        1,
        3,
        'Spread & Rest Operators',
        'درس 15',
        'Ultimate NodeJS — Lesson 15',
        [
          'استخدام Spread لنسخ ودمج الكائنات والمصفوفات بدون تعديل الأصل',
          'استخدام Rest Parameters لاستقبال عدد مرن من المعاملات',
        ],
        ['تطبيق Spread/Rest في دوال السكربت'],
        { durationLabel: '40m' }
      ),
      makeTopic(
        1,
        4,
        'Modules in Modern JS',
        'درس 18',
        'Ultimate NodeJS — Lesson 18',
        [
          'الفرق بين ES Modules (import/export) وCommonJS (require)',
          'تفعيل "type": "module" في package.json وتنظيم الملفات',
        ],
        ['تقسيم السكربت إلى وحدات ES Modules نظيفة ورفع المشروع على GitHub'],
        { durationLabel: '47m' }
      ),
      makeTopic(
        1,
        5,
        'Optional Chaining & Nullish Coalescing',
        'درس 19',
        'Ultimate NodeJS — Lesson 19',
        [
          'الوصول الآمن للخصائص المتداخلة باستخدام ?. وتجنب TypeError',
          'استخدام ?? لتعيين قيم افتراضية عند null/undefined فقط',
        ],
        ['استبدال الشروط الطويلة بـ ?. و?? في السكربت'],
        { durationLabel: '36m' }
      ),
      makeTopic(
        1,
        6,
        'Modern Array Methods',
        'درس 20',
        'Ultimate NodeJS — Lesson 20',
        [
          'استخدام map وfilter وreduce وfind وsome/every لتحويل البيانات بنمط نظيف',
        ],
        ['معالجة وتلخيص بيانات CLI باستخدام filter وmap وreduce'],
        { durationLabel: '41m' }
      ),
    ],
  },
  {
    number: 2,
    title: 'Asynchronous JavaScript (Core)',
    hours: 6,
    task: 'بناء أداة جلب بيانات غير متزامنة (Async Data Fetcher) باستخدام Promise.all وasync/await مع معالجة أخطاء سليمة ومنطق إعادة المحاولة (Retry Logic).',
    topics: [
      makeTopic(
        2,
        1,
        'Intro to Async JS, Runtime & Event Loop, Event Loop Phases, Microtasks vs Macrotasks, Callbacks, Promises, Async/Await',
        'دروس 33–39',
        'Ultimate NodeJS — Lessons 33–39',
        [
          'فهم مراحل Event Loop والفرق بين Microtasks (Promises) وMacrotasks (Timers)',
          'التحول من Callbacks إلى Promises ثم async/await بسلاسة',
        ],
        [
          'تتبع ترتيب تنفيذ أكواد Promise وsetTimeout عملياً',
          'بناء دوال async/await نظيفة لجلب البيانات',
        ]
      ),
      makeTopic(
        2,
        2,
        'Concurrency Patterns, Timers, Async Error Handling, Real-World Async',
        'دروس 40–43',
        'Ultimate NodeJS — Lessons 40–43',
        [
          'تشغيل الطلبات المتوازية بـ Promise.all وPromise.allSettled',
          'بناء آلية Retry ومعالجة أخطاء الشبكة في العمليات غير المتزامنة',
        ],
        [
          'تنفيذ Promise.all لجلب أكثر من مصدر بالتوازي',
          'إضافة دالة Retry مع try/catch للتعامل مع فشل الطلبات',
        ]
      ),
    ],
  },
  {
    number: 3,
    title: 'TypeScript Foundation',
    hours: 6,
    task: 'تهيئة مشروع Node.js + TypeScript مع إعداد tsconfig.json صارم (Strict) وتعريف نماذج بيانات المجال (Domain Models) بالأنواع.',
    topics: [
      makeTopic(
        3,
        1,
        'Intro to TS for Backend, Setup TS with Node, Basic Types, Functions, Objects/Interfaces/Types, Union/Intersection/Literal, Enums',
        'دروس 44–50',
        'Ultimate NodeJS — Lessons 44–50',
        [
          'إعداد TypeScript مع Node.js وضبط strict mode في tsconfig.json',
          'تعريف Interfaces وType Aliases وUnion/Intersection/Literal Types وEnums',
        ],
        [
          'إنشاء مشروع Node + TS وتفعيل strict: true في tsconfig.json',
          'كتابة Domain Models ووظائف محددة الأنواع بدون any',
        ]
      ),
    ],
  },
  {
    number: 4,
    title: 'Advanced TypeScript for Backend',
    hours: 6,
    task: 'بناء مغلف استجابة عام Generic ApiResponse<T> وفئات أخطاء مخصصة محددة الأنواع (Custom Typed Error Classes) في TypeScript.',
    topics: [
      makeTopic(
        4,
        1,
        'Type Assertions & Guards, Classes & OOP TS, Generics, Error Handling with TS, TS with Node Modules, Third-Party Libraries Safely',
        'دروس 51–56',
        'Ultimate NodeJS — Lessons 51–56',
        [
          'استخدام Type Guards وGenerics لكتابة كود مرن وآمن الأنواع',
          'بناء Custom Error Classes وإدارة المكتبات الخارجية في TS بأمان',
        ],
        [
          'بناء interface/type ApiResponse<T> يدعم النجاح والخطأ',
          'إنشاء Custom Error Classes مع كود HTTP والتحقق بـ Type Guards',
        ]
      ),
    ],
  },
  {
    number: 5,
    title: 'Node.js Internals Part 1',
    hours: 6,
    task: 'بناء معالج ملفات CSV/Logs موفر للذاكرة باستخدام Node.js Streams بدلاً من fs.readFile.',
    topics: [
      makeTopic(
        5,
        1,
        'Node Internals Intro, Process & Environment, File System fs, Path & OS, Buffers & Binary Data, Streams',
        'دروس 57–62',
        'Ultimate NodeJS — Lessons 57–62',
        [
          'التعامل مع process.env وfs وpath وos وBuffers في Node.js',
          'استخدام Readable/Writable/Transform Streams لمعالجة الملفات الكبيرة بدون استهلاك الذاكرة',
        ],
        [
          'إنشاء Readable وTransform Stream لمعالجة سطور CSV/Log',
          'ربط الـ Streams باستخدام pipeline ومعالجة الأخطاء',
        ]
      ),
    ],
  },
  {
    number: 6,
    title: 'Node.js Internals Part 2',
    hours: 6,
    task: 'تفريغ مهمة ثقيلة على المعالج (CPU-heavy) إلى Worker Thread وإطلاق أحداث التقدم عبر EventEmitter.',
    topics: [
      makeTopic(
        6,
        1,
        'EventEmitter, Timers & Scheduling, Child Processes & Workers, Networking Basics, Crypto & Security Basics, Node Error Handling, Config & Best Practices',
        'دروس 63–69',
        'Ultimate NodeJS — Lessons 63–69',
        [
          'بناء أنظمة مبنية على الأحداث باستخدام EventEmitter',
          'استخدام Worker Threads وChild Processes لتفادي حجب الـ Event Loop',
          'فهم أساسيات Crypto والشبكات ومعالجة أخطاء Node وإدارة الإعدادات',
        ],
        [
          'تشغيل مهمة حسابية ثقيلة داخل Worker Thread',
          'استخدام EventEmitter لإرسال تحديثات التقدم عند انتهاء كل مرحلة',
        ]
      ),
    ],
  },
  {
    number: 7,
    title: 'Backend & HTTP Deep Dive',
    hours: 6,
    task: 'تصميم مواصفات REST API كاملة (Endpoints, Methods, Status Codes, JSON Payloads) على ورق أو ملف Markdown.',
    topics: [
      makeTopic(
        7,
        1,
        'Intro to Backend, HTTP Deep Dive, HTTP Methods, Status Codes, Designing Clean APIs, Beyond REST, API Data Formats, Infrastructure Perspective, Choosing a Framework',
        'دروس 70–78',
        'Ultimate NodeJS — Lessons 70–78',
        [
          'فهم دورة HTTP الكاملة واختيار Methods وStatus Codes المناسبة',
          'تصميم REST APIs نظيفة ومعرفة الفروق بين REST والبدائل الأخرى',
        ],
        [
          'كتابة ملف Markdown يوثق Endpoints والـ Payloads والـ Status Codes',
          'مراجعة اتساق تسمية المسارات وحالات الخطأ',
        ]
      ),
    ],
  },
  {
    number: 8,
    title: 'Express.js Mastery Part 1',
    hours: 6,
    task: 'بناء Express API منظم بموجهات مقسمة (Modular Routers)، وMiddleware مخصص لتسجيل الطلبات، وفصل نظيف للـ Controllers.',
    topics: [
      makeTopic(
        8,
        1,
        'Express Fundamentals, Routing Mastery, Middleware, Request & Response Deep Dive, Structuring Real Projects',
        'دروس 79–83',
        'Ultimate NodeJS — Lessons 79–83',
        [
          'إتقان Routing وMiddleware chain والتعامل المتقدم مع Request/Response',
          'تنظيم هيكلية مشروع Express حقيقي بفصل Routes عن Controllers',
        ],
        [
          'إنشاء Modular Routers وربطها في التطبيق الرئيسي',
          'كتابة Custom Logging Middleware وفصل منطق Controllers',
        ]
      ),
    ],
  },
  {
    number: 9,
    title: 'Express.js Mastery Part 2 (Production Patterns)',
    hours: 6,
    task: 'إضافة Middleware مركزي للأخطاء، التحقق من المدخلات، Pagination، ورفع الملفات إلى Express API الخاص بك.',
    topics: [
      makeTopic(
        9,
        1,
        'Input Validation, Error Handling Like a Pro, Logging & Debugging, Security Essentials, Pagination & Filtering, File Handling & Static Content',
        'دروس 84–89',
        'Ultimate NodeJS — Lessons 84–89',
        [
          'تطبيق Input Validation وCentralized Error Handling احترافي',
          'إضافة أساسيات الأمان وPagination/Filtering والتعامل مع رفع الملفات',
        ],
        [
          'إضافة Centralized Error Middleware وInput Validation',
          'تفعيل Pagination/Filtering وميزة رفع الملفات في الـ API',
        ]
      ),
    ],
  },
  {
    number: 10,
    title: 'Fastify Framework',
    hours: 6,
    task: 'إعادة بناء CRUD API صغير باستخدام Fastify مع التحقق عبر JSON Schema والـ Encapsulated Plugins.',
    topics: [
      makeTopic(
        10,
        1,
        'Why Fastify, Core Concepts, Schema-First Development, Hooks & Lifecycle, Plugins & Encapsulation, Fastify Production Patterns',
        'دروس 90–95',
        'Ultimate NodeJS — Lessons 90–95',
        [
          'فهم مميزات Fastify وتطوير Schema-First وLifecycle Hooks',
          'بناء Encapsulated Plugins وأنماط الإنتاج في Fastify',
        ],
        [
          'بناء مسارات CRUD في Fastify مع JSON Schema Validation',
          'تنظيم المسارات داخل Encapsulated Plugins',
        ]
      ),
    ],
  },
  {
    number: 11,
    title: 'NestJS Part 1 (Architecture & DI)',
    hours: 6,
    task: 'إنشاء مشروع NestJS مع Feature Modules وServices تعتمد على Dependency Injection وDTOs باستخدام class-validator.',
    topics: [
      makeTopic(
        11,
        1,
        'Why NestJS, Core Architecture, Controllers & Routing, Dependency Injection, DTOs & Validation',
        'دروس 96–100',
        'Ultimate NodeJS — Lessons 96–100',
        [
          'فهم معمارية NestJS القائمة على Modules وControllers وProviders',
          'تطبيق Dependency Injection والتحقق عبر DTOs وclass-validator',
        ],
        [
          'تهيئة مشروع NestJS وإنشاء Feature Module مع Service وController',
          'إضافة DTOs مع class-validator وتفعيل ValidationPipe',
        ]
      ),
    ],
  },
  {
    number: 12,
    title: 'NestJS Part 2 (Production Capabilities)',
    hours: 6,
    task: 'تنفيذ Auth Guards مخصصة، وException Filters، وResponse Interceptors داخل NestJS.',
    topics: [
      makeTopic(
        12,
        1,
        'Pipes/Guards/Interceptors/Filters, Modular Architecture, Middleware & Lifecycle, Logging & Config, Error Handling, Advanced NestJS',
        'دروس 101–106',
        'Ultimate NodeJS — Lessons 101–106',
        [
          'استخدام Pipes وGuards وInterceptors وException Filters في دورة الطلب',
          'إدارة Config وLogging والمعمارية المعيارية المتقدمة في NestJS',
        ],
        [
          'بناء Custom Auth Guard وException Filter مخصص',
          'إضافة Response Interceptor لتوحيد شكل استجابة الـ API',
        ]
      ),
    ],
  },
  {
    number: 13,
    title: 'Database Architecture & PostgreSQL Part 1',
    hours: 6,
    task: 'تصميم Schema مُطبّع (3NF) في PostgreSQL لتطبيق متعدد الجداول مع Foreign Keys وConstraints.',
    topics: [
      makeTopic(
        13,
        1,
        'Database Fundamentals, SQL vs NoSQL, Data Modeling, Transactions, Indexing, Pagination, Caching, Security',
        'دروس 117–127',
        'Ultimate NodeJS — Lessons 117–127',
        [
          'المقارنة بين SQL وNoSQL وفهم أساسيات النمذجة وTransactions وIndexing',
          'فهم استراتيجيات Pagination وCaching وأمان قواعد البيانات',
        ],
        [
          'تحديد الكيانات والعلاقات المطلوبة لتطبيق متعدد الجداول',
          'توثيق الفهارس (Indexes) والقيود المطلوبة للأداء والأمان',
        ]
      ),
      makeTopic(
        13,
        2,
        'PostgreSQL Foundations, Data Types, Keys & Constraints, Relationships & Normalization',
        'دروس 128–131',
        'Ultimate NodeJS — Lessons 128–131',
        [
          'إتقان أنواع البيانات في PostgreSQL والمفاتيح الأساسية والأجنبية والقيود',
          'تطبيق Normalization حتى 3NF وبناء العلاقات 1:N وM:N',
        ],
        [
          'كتابة ملف SQL لتعريف الجداول والعلاقات والـ Constraints بـ 3NF',
          'التحقق من سلامة الروابط المرجعية (Foreign Keys)',
        ]
      ),
    ],
  },
  {
    number: 14,
    title: 'PostgreSQL Mastery & Node Integration',
    hours: 6,
    task: 'كتابة استعلامات SQL معلماتية (Parameterized)، ومعاملات (BEGIN/COMMIT/ROLLBACK)، وفحوصات EXPLAIN ANALYZE في Node.js.',
    topics: [
      makeTopic(
        14,
        1,
        'Professional SQL Queries, Indexing & Performance, Transactions & Concurrency, PostgreSQL with Node.js, Advanced Postgres, Scaling Postgres',
        'دروس 132–138',
        'Ultimate NodeJS — Lessons 132–138',
        [
          'كتابة استعلامات SQL احترافية وتحليل الأداء عبر EXPLAIN ANALYZE',
          'تنفيذ المعاملات (BEGIN/COMMIT/ROLLBACK) وربط PostgreSQL مع Node.js بأمان',
        ],
        [
          'كتابة Parameterized Queries في Node.js لمنع SQL Injection',
          'تنفيذ Transaction كاملة مع ROLLBACK عند الخطأ وفحص استعلام بـ EXPLAIN ANALYZE',
        ]
      ),
    ],
  },
  {
    number: 15,
    title: 'MongoDB & Prisma ORM',
    hours: 6,
    task: 'تهيئة Prisma مع PostgreSQL، وتشغيل Migrations، وتنفيذ استعلامات CRUD علائقية.',
    topics: [
      makeTopic(
        15,
        1,
        'MongoDB Foundations, Document Modeling, Schema Design, CRUD Like a Pro',
        'دروس 139–142',
        'Ultimate NodeJS — Lessons 139–142',
        [
          'فهم نمذجة المستندات (Embedding vs Referencing) في MongoDB',
          'تنفيذ عمليات CRUD المتقدمة وتصميم Schemas فعالة',
        ],
        ['نمذجة مستندات علائقية وتجربة عمليات CRUD الأساسية']
      ),
      makeTopic(
        15,
        2,
        'Why ORMs, ORM Concepts, Prisma Intro, Prisma Explained, Prisma with PostgreSQL',
        'دروس 143–147',
        'Ultimate NodeJS — Lessons 143–147',
        [
          'فهم دور ORMs وكيفية نمذجة العلاقات في schema.prisma',
          'إدارة Database Migrations واستخدام Prisma Client مع PostgreSQL',
        ],
        [
          'تهيئة Prisma مع PostgreSQL وتشغيل أول Migration',
          'تنفيذ CRUD علائقي كامل عبر Prisma Client',
        ]
      ),
    ],
  },
  {
    number: 16,
    title: 'Backend Caching & Redis',
    hours: 6,
    task: 'إضافة طبقة Cache-Aside باستخدام Redis مع TTL وإبطال الكاش (Cache Invalidation) إلى API متصل بقاعدة بيانات.',
    topics: [
      makeTopic(
        16,
        1,
        'Why Caching Matters, Core Caching Concepts, Production Caching Patterns, Redis Fundamentals, Redis with Node.js',
        'دروس 148–152',
        'Ultimate NodeJS — Lessons 148–152',
        [
          'فهم أنماط التخزين المؤقت (Cache-Aside, TTL, Cache Invalidation)',
          'ربط Redis بـ Node.js لتخزين البيانات متكررة الطلب وتسريع الاستجابة',
        ],
        [
          'تطبيق نمط Cache-Aside مع TTL للاستعلامات الثقيلة',
          'إضافة Cache Invalidation تلقائي عند التعديل أو الحذف',
        ]
      ),
    ],
  },
  {
    number: 17,
    title: 'Milestone Project 1: Booky (Medical Booking Platform)',
    hours: 6,
    task: 'المشروع الرئيسي 1 (Booky): منصة حجز طبي متكاملة تدعم JWT + RBAC، ومواعيد خالية من التعارض، ومهام تذكير تلقائية في الخلفية، وتوثيق API.',
    topics: [
      makeTopic(
        17,
        1,
        'Booky Setup & DB, JWT & RBAC, Doctors & Smart Slots, Booking Workflow, Reminders, Background Jobs & API Docs',
        'دروس 153–157',
        'Ultimate NodeJS — Lessons 153–157',
        [
          'بناء مصادقة JWT مع صلاحيات RBAC للأطباء والمرضى',
          'تصميم منطق Smart Slots لمنع تعارض المواعيد وإدارة دورة الحجز',
          'تشغيل مهام التذكير في الخلفية وتوثيق مسارات Booky API',
        ],
        [
          'إعداد قاعدة البيانات والمصادقة (JWT + RBAC)',
          'تنفيذ منطق حجز المواعيد بدون تعارض + مهام التذكير + API Docs',
        ]
      ),
    ],
    project: {
      title: 'Booky — Medical Booking Platform',
      requirements: [
        'JWT + RBAC (أطباء، مرضى، إدارة) مع حماية المسارات.',
        'إدارة مواعيد ذكية خالية من التعارض (Conflict-free appointment slots).',
        'مهام تذكير تلقائية في الخلفية (Automated reminder jobs) وتوثيق API كامل.',
      ],
    },
  },
  {
    number: 18,
    title: 'Milestone Project 2: WorkTrack Part 1 (HR & Workforce Platform)',
    hours: 6,
    task: 'الجزء الأول من مشروع WorkTrack: إعداد Docker وJWT والصلاحيات وبناء نظام الموظفين والأقسام وجدولة الورديات.',
    topics: [
      makeTopic(
        18,
        1,
        'WorkTrack Setup & Docker, JWT & Roles, Employee & Department System, Shift Scheduling',
        'دروس 158–161',
        'Ultimate NodeJS — Lessons 158–161',
        [
          'تجهيز بيئة WorkTrack باستخدام Docker وإعداد JWT والأدوار الوظيفية',
          'بناء وحدات الموظفين والأقسام وجدولة الورديات (Shift Scheduling)',
        ],
        [
          'تشغيل حاويات المشروع بـ Docker وإعداد JWT & Roles',
          'بناء مسارات الموظفين والأقسام وجدولة الورديات',
        ]
      ),
    ],
  },
  {
    number: 19,
    title: 'Milestone Project 2: WorkTrack Part 2 (HR & Workforce Platform)',
    hours: 6,
    task: 'الجزء الثاني من مشروع WorkTrack: استيراد الموظفين عبر CSV Streams، وتتبع الحضور والانصراف، ومهام حساب الـ KPIs في الخلفية.',
    topics: [
      makeTopic(
        19,
        1,
        'Bulk CSV Employee Import, Check-in/Check-out Attendance, Background Job Calculations, HR Dashboards & KPI APIs',
        'دروس 162–165',
        'Ultimate NodeJS — Lessons 162–165',
        [
          'استيراد بيانات الموظفين بكميات كبيرة عبر CSV Streams',
          'تتبع الحضور والانصراف وحساب مؤشرات الأداء KPIs عبر مهام الخلفية',
        ],
        [
          'تنفيذ مسار استيراد CSV عبر Streams وتسجيل الحضور/الانصراف',
          'إضافة Background Jobs لحساب KPIs وتوفير APIs لوحة التحكم',
        ]
      ),
    ],
    project: {
      title: 'WorkTrack — HR & Workforce Platform',
      requirements: [
        'إعداد Dockerized متكامل مع JWT والصلاحيات ونظام الموظفين والأقسام.',
        'استيراد جماعي للموظفين عبر CSV Streams.',
        'تتبع الورديات والحضور/الانصراف (Shift & Attendance tracking) ومهام حساب KPIs في الخلفية.',
      ],
    },
  },
  {
    number: 20,
    title: 'Milestone Project 3: HelpDesk Live Part 1 (Real-Time Support System)',
    hours: 6,
    task: 'الجزء الأول من مشروع HelpDesk Live: إعداد Docker وPrisma وSeed Data وبناء المصادقة والأدوار وتصنيفات التذاكر.',
    topics: [
      makeTopic(
        20,
        1,
        'HelpDesk Setup & Docker, Prisma & Seed Data, Auth, Roles & Ticket Categories',
        'دروس 166–168',
        'Ultimate NodeJS — Lessons 166–168',
        [
          'تجهيز بيئة HelpDesk Live بـ Docker وPrisma مع بيانات أولية (Seed Data)',
          'تنفيذ المصادقة والأدوار وإدارة تصنيفات تذاكر الدعم',
        ],
        [
          'إعداد Docker وPrisma وتشغيل Seed Data',
          'بناء نظام Auth وRoles وتصنيفات التذاكر',
        ]
      ),
    ],
  },
  {
    number: 21,
    title: 'Milestone Project 3: HelpDesk Live Part 2 (Real-Time Support System)',
    hours: 6,
    task: 'الجزء الثاني من مشروع HelpDesk Live: إسناد التذاكر، المحادثة الفورية عبر Socket.IO، ومراقبة SLA في الخلفية.',
    topics: [
      makeTopic(
        21,
        1,
        'Ticket Assignment & Workflows, Real-Time Chat with Socket.IO, SLA Monitoring & Background Jobs',
        'دروس 169–171',
        'Ultimate NodeJS — Lessons 169–171',
        [
          'إدارة إسناد التذاكر وحالاتها وتدفق العمل',
          'دمج المحادثة الفورية والإشعارات اللحظية بـ Socket.IO ومراقبة SLA في الخلفية',
        ],
        [
          'تفعيل إسناد التذاكر والمحادثة الفورية بـ Socket.IO',
          'إضافة SLA Monitoring عبر Background Jobs',
        ]
      ),
    ],
    project: {
      title: 'HelpDesk Live — Real-Time Support System',
      requirements: [
        'مبني بـ Docker + Prisma مع بيانات Seed وأدوار ومصادقة وتصنيفات تذاكر.',
        'محادثة فورية للتذاكر وإشعارات لحظية عبر Socket.IO.',
        'مراقبة اتفاقيات مستوى الخدمة (SLA) عبر مهام الخلفية.',
      ],
    },
  },
  {
    number: 22,
    title: 'Career Gaps Closure (Testing & CI/CD Deployment)',
    hours: 6,
    task: 'إضافة اختبارات Jest + Supertest وملف .github/workflows/ci.yml لأحد مشاريع التخرج الثلاثة ونشره على خادم فعلي (Railway / Render / VPS).',
    topics: [
      makeTopic(
        22,
        1,
        'Unit & Integration Testing with Jest & Supertest',
        'وحدة خارجية 1',
        'External Module 1 — Jest & Supertest',
        [
          'كتابة Unit Tests للمنطق الأساسي وIntegration Tests لمسارات API بـ Supertest',
          'التحقق من تغطية الحالات الحدية والأخطاء في المشروع',
        ],
        [
          'إعداد Jest + Supertest في أحد المشاريع الثلاثة',
          'كتابة اختبارات تعمل بنجاح لكل المسارات الرئيسية',
        ]
      ),
      makeTopic(
        22,
        2,
        'GitHub Actions CI/CD & Live Cloud Deployment on Railway/Render/VPS',
        'وحدة خارجية 2',
        'External Module 2 — CI/CD & Cloud Deployment',
        [
          'إعداد Pipeline في GitHub Actions لتشغيل الاختبارات والبناء تلقائياً',
          'نشر المشروع فعلياً على Railway أو Render أو VPS وتجربة الرابط المباشر',
        ],
        [
          'إنشاء ملف .github/workflows/ci.yml لتشغيل الاختبارات عند كل Push',
          'رفع المشروع ونشره للحصول على Live Deployed URL شغال',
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
