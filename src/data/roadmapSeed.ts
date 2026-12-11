import type { PortfolioChecklistItem, Topic, Week } from '../types/roadmap';

function makeTopic(
  weekNumber: number,
  index: number,
  name: string,
  resourceLabel: string,
  outcomes: string[],
  taskChecklist: string[],
  resourceUrl: string | null = null
): Topic {
  const id = `w${weekNumber}-t${index}`;
  return {
    id,
    weekNumber,
    name,
    resourceLabel,
    resourceUrl,
    status: 'not_started',
    outcomes: outcomes.map((label, i) => ({
      id: `${id}-o${i + 1}`,
      label,
      checked: false,
    })),
    taskChecklist: taskChecklist.map((label, i) => ({
      id: `${id}-c${i + 1}`,
      label,
      checked: false,
    })),
    notes: '',
    reviewCount: 0,
    lastReviewedAt: null,
    nextReviewAt: null,
  };
}

export const INITIAL_WEEKS: Week[] = [
  {
    number: 1,
    hours: 6,
    task: 'إنشاء Repository على GitHub وبناء سكربت يقرأ مدخلات المستخدم ويحفظها في JSON مع معالجة الأخطاء بـ try/catch',
    topics: [
      makeTopic(
        1,
        1,
        'Git & GitHub • Networking & DNS',
        'دليل Git & Networking (المصدر 1)',
        [
          'فهم آلية عمل DNS وHTTP Requests بين العميل والخادم',
          'إدارة الـ Commits والـ Branches والرفع على GitHub بثقة',
        ],
        [
          'إنشاء Repository جديد على GitHub وربطه محلياً',
          'رفع الكود بـ git add وcommit وpush على الفرع الرئيسي',
        ]
      ),
      makeTopic(
        1,
        2,
        'Async JS: Event Loop',
        'Node.js Event Loop',
        [
          'شرح دور Call Stack وCallback Queue وMicrotask Queue في Event Loop',
          'التمييز بين العمليات المتزامنة والعمليات غير المتزامنة (Non-blocking I/O)',
        ],
        [
          'تتبع ترتيب تنفيذ أكواد setTimeout وPromise عملياً',
          'تجنب حجب الـ Event Loop بالعمليات الثقيلة في السكربت',
        ]
      ),
      makeTopic(
        1,
        3,
        'Promises, Error Handling & Async/Await',
        'Elzero Async JS',
        [
          'كتابة دوال غير متزامنة باستخدام async/await بدلاً من التداخل المعقد',
          'التعامل السليم مع الأخطاء باستخدام try/catch ورفض الـ Promise',
        ],
        [
          'بناء سكربت يقرأ مدخلات المستخدم ويحفظها في ملف JSON',
          'تغليف عمليات القراءة والكتابة بـ try/catch لطباعة رسالة خطأ واضحة',
        ]
      ),
    ],
  },
  {
    number: 2,
    hours: 6,
    task: 'بناء أداة CLI Expense Tracker لحفظ المصروفات في ملف محلي وحساب الإجمالي عبر process.argv',
    topics: [
      makeTopic(
        2,
        1,
        'Node.js Environment (fs, path, http Module)',
        'Codezone Node.js',
        [
          'استخدام وحدة fs لقراءة وكتابة الملفات بشكل متزامن وغير متزامن',
          'بناء مسارات ملفات متوافقة مع أنظمة التشغيل عبر وحدة path',
          'إنشاء خادم HTTP أساسي باستخدام وحدة http المدمجة',
        ],
        [
          'تهيئة ملف JSON محلي لتخزين المصروفات عبر fs وpath',
          'اختبار قراءة البيانات المحفوظة والتعامل مع حالة عدم وجود الملف',
        ]
      ),
      makeTopic(
        2,
        2,
        'CLI Apps & I/O',
        'Node.js CLI & Files',
        [
          'تصميم أوامر سطر أوامر واضحة لإضافة وعرض وحذف البيانات',
          'تنسيق المخرجات في الطرفية لقراءة سهلة وواضحة',
        ],
        [
          'إضافة أمر لإدخال مصروف جديد (الوصف والمبلغ) وحفظه',
          'إضافة أمر لعرض قائمة المصروفات وحساب الإجمالي',
        ]
      ),
      makeTopic(
        2,
        3,
        'process.argv',
        'KMR Script • Node.js',
        [
          'قراءة وتحليل المعاملات الممررة للسكربت من خلال process.argv',
          'التحقق من صحة المدخلات الرقمية قبل الحساب أو التخزين',
        ],
        [
          'استخراج الأمر والقيم من process.argv.slice(2)',
          'التحقق من وجود المبلغ كرقم صحيح قبل إضافته للإجمالي',
        ]
      ),
    ],
  },
  {
    number: 3,
    hours: 6,
    task: 'المشروع الحقيقي 1: URL Shortener API (راجع تفاصيل المشاريع بالأسفل)',
    topics: [
      makeTopic(
        3,
        1,
        'Express.js Basics',
        'Codezone Express',
        [
          'إعداد تطبيق Express وتفعيل middleware مثل express.json()',
          'تعريف المسارات (GET, POST) وإرسال استجابات JSON وأكواد HTTP المناسبة',
          'تنفيذ إعادة التوجيه التلقائي (302 Redirect) عبر res.redirect()',
        ],
        [
          'إنشاء نقطة نهاية POST لتوليد Short Code فريد للرابط الطويل',
          'إنشاء نقطة نهاية GET لإعادة التوجيه 302 ومعالجة الروابط غير الصالحة بـ 400/404',
        ]
      ),
      makeTopic(
        3,
        2,
        'MongoDB & Mongoose',
        'Emam Academy Express & Mongo',
        [
          'ربط التطبيق بقاعدة بيانات MongoDB باستخدام Mongoose',
          'تصميم Schema يحتوي على الرابط الأصلي والـ Short Code وعدّاد الزيارات',
        ],
        [
          'حفظ الروابط في MongoDB وتحديث عداد clicks عند كل زيارة',
          'اختبار جميع المسارات والتأكد من حفظ البيانات واسترجاعها',
        ]
      ),
    ],
    project: {
      title: 'URL Shortener API',
      requirements: [
        'استقبال رابط طويل وتوليد Short Code فريد، وإعادة التوجيه التلقائي (302 Redirect) عند زيارة الرابط المختصر.',
        'تخزين الروابط في MongoDB عبر Mongoose، وعدّاد لعدد الزيارات (clicks)، ومعالجة الروابط غير الصالحة بأكواد HTTP 400/404.',
      ],
    },
  },
  {
    number: 4,
    hours: 6,
    task: 'تحويل مشروع صغير إلى TypeScript مع إعداد tsconfig.json وتعريف Request/Response Types',
    topics: [
      makeTopic(
        4,
        1,
        'TypeScript Basics & Compiling',
        'Elzero TypeScript',
        [
          'استخدام الأنواع الأساسية وInterfaces وTypes في TypeScript',
          'فهم خيارات tsconfig.json الأساسية وعملية التحويل إلى JavaScript',
        ],
        [
          'تهيئة TypeScript وإعداد ملف tsconfig.json بالمشروع',
          'تجهيز سكربت البناء والتشغيل في package.json بدون أخطاء أنواع',
        ]
      ),
      makeTopic(
        4,
        2,
        'TypeScript inside Express',
        'Youssef Abbas TS + Express',
        [
          'تحديد أنواع Request وResponse وNextFunction في مسارات Express',
          'تخصيص أنواع params وbody وquery لمنع أخطاء وقت التشغيل',
        ],
        [
          'تحويل مسارات مشروع صغير سابق إلى ملفات .ts مع Typed Request/Response',
          'التحقق من نجاح tsc --noEmit بدون تحذيرات أو أخطاء',
        ]
      ),
    ],
  },
  {
    number: 5,
    hours: 6,
    task: 'إعادة هيكلة API سابق بنمط MVC مع التحقق من المدخلات وفصل المتغيرات في .env',
    topics: [
      makeTopic(
        5,
        1,
        'MVC Architecture',
        'MVC & Validation (المصدر 1)',
        [
          'فصل المسؤوليات بين Routes وControllers وModels/Services',
          'تنظيم هيكل المجلدات لتسهيل الصيانة والتوسع',
        ],
        [
          'تقسيم ملفات API السابق إلى controllers وmodels وroutes',
          'نقل منطق المعالجة من المسارات إلى دوال Controllers واضحة',
        ]
      ),
      makeTopic(
        5,
        2,
        'Server-Side Validation (express-validator/zod)',
        'Youssef Abbas Node API',
        [
          'التحقق من صحة البيانات الواردة في body وparams قبل تنفيذ المنطق',
          'إرجاع رسائل خطأ موحدة وواضحة بكود 400 عند فشل التحقق',
        ],
        [
          'إضافة قواعد validation باستخدام express-validator أو zod',
          'اختبار إرسال مدخلات ناقصة أو خاطئة والتأكد من رفضها',
        ]
      ),
      makeTopic(
        5,
        3,
        'Environment Variables (dotenv)',
        'MVC & Validation (المصدر 1)',
        [
          'فصل المفاتيح السرية وروابط قواعد البيانات عن الكود المصدري',
          'إنشاء ملف .env.example لتوثيق المتغيرات المطلوبة للتشغيل',
        ],
        [
          'نقل PORT وDB_URI إلى ملف .env وتحميلها عبر dotenv',
          'التأكد من إضافة .env إلى .gitignore',
        ]
      ),
    ],
  },
  {
    number: 6,
    hours: 6,
    task: 'المشروع الحقيقي 2: Online Shop / Events CRUD API (راجع تفاصيل المشاريع بالأسفل)',
    topics: [
      makeTopic(
        6,
        1,
        'CRUD Application (Part I: MongoDB)',
        'KMR Script CRUD App',
        [
          'تنفيذ عمليات الإنشاء والقراءة والتعديل والحذف الكاملة عبر Mongoose',
          'هيكلة المشروع بنمط MVC نظيف مكتوب بـ TypeScript',
        ],
        [
          'بناء نماذج ومسارات CRUD للمنتجات أو الفعاليات بـ TypeScript',
          'ربط التحقق من المدخلات عبر express-validator أو zod',
        ]
      ),
      makeTopic(
        6,
        2,
        'CRUD Application (Part II: Auth Basics)',
        'Emam Academy App',
        [
          'فهم أساسيات المصادقة وحماية مسارات التعديل والحذف',
          'فصل إعدادات التطبيق والبيئة بشكل آمن داخل .env',
        ],
        [
          'إضافة مسارات تسجيل المستخدم وتسجيل الدخول الأساسية',
          'اختبار دورة CRUD كاملة مع التحقق من المدخلات وإعدادات .env',
        ]
      ),
    ],
    project: {
      title: 'Online Shop / Events CRUD API',
      requirements: [
        'إدارة المنتجات أو الفعاليات (إنشاء، قراءة، تعديل، حذف) مع هيكلية MVC نظيفة.',
        'كتابة الكود بـ TypeScript، والتحقق من المدخلات عبر express-validator أو zod، وفصل الإعدادات في .env.',
      ],
    },
  },
  {
    number: 7,
    hours: 6,
    task: 'بناء تطبيق معرض صور محلي مع تشفير كلمات المرور بـ bcrypt وتسجيل الدخول عبر Sessions',
    topics: [
      makeTopic(
        7,
        1,
        'File Uploads (multer)',
        'File Uploads & Sessions (المصدر 1)',
        [
          'إعداد multer لاستقبال الصور وتحديد مجلد الحفظ وأسماء الملفات',
          'فلترة أنواع الملفات المسموحة وتحديد الحد الأقصى لحجم الصورة',
        ],
        [
          'إنشاء مسار لرفع الصور محلياً باستخدام multer',
          'تقديم الصور المرفوعة بشكل آمن لعرضها في معرض الصور',
        ]
      ),
      makeTopic(
        7,
        2,
        'Sessions & Cookies',
        'File Uploads & Sessions (المصدر 1)',
        [
          'فهم دور Cookies في تتبع الجلسة بين المتصفح والخادم',
          'تهيئة express-session وإعداد خصائص الأمان الأساسية للـ Cookie',
        ],
        [
          'تفعيل جلسات المستخدمين وتخزين معرف المستخدم بعد تسجيل الدخول',
          'إنشاء middleware للتحقق من وجود جلسة نشطة قبل السماح بالرفع',
        ]
      ),
      makeTopic(
        7,
        3,
        'Hashing (bcrypt, SHA-256) & Session-Based Auth',
        'Youssef Abbas Node API',
        [
          'التمييز بين التشفير أحادي الاتجاه (Hashing) والتشفير ثنائي الاتجاه',
          'تجزئة كلمات المرور باستخدام bcrypt مع Salt والتحقق منها عند الدخول',
        ],
        [
          'تشفير كلمة المرور بـ bcrypt عند إنشاء الحساب',
          'مقارنة كلمة المرور المدخلة عند تسجيل الدخول وإنشاء الجلسة',
        ]
      ),
    ],
  },
  {
    number: 8,
    hours: 6,
    task: 'رفع صور المنتجات والمستخدمين إلى Cloudinary وحذفها مع حماية المسارات عبر JWT',
    topics: [
      makeTopic(
        8,
        1,
        'Object Storage (AWS S3 / Cloudinary)',
        'Youssef Abbas Cloudinary',
        [
          'رفع الملفات والصور سحابياً بدلاً من التخزين المحلي على الخادم',
          'حذف الصور القديمة من التخزين السحابي عند التحديث أو الحذف',
        ],
        [
          'ربط حساب Cloudinary وتخزين المفاتيح في .env',
          'رفع صور المنتجات والمستخدمين وحفظ الرابط والـ public_id في القاعدة',
          'تفعيل حذف الصورة من Cloudinary عند حذف السجل',
        ]
      ),
      makeTopic(
        8,
        2,
        'CSR vs SSR',
        'Codezone REST & JWT',
        [
          'المقارنة بين Client-Side Rendering وServer-Side Rendering في تطبيقات الويب',
          'فهم دور الـ REST API في خدمة تطبيقات CSR والموبايل',
        ],
        [
          'توثيق الفروق الرئيسية ومتى نعتمد واجهة REST JSON',
          'مراجعة تصميم استجابات API لتكون مستقلة عن واجهة العرض',
        ]
      ),
      makeTopic(
        8,
        3,
        'REST APIs & JWT Authentication',
        'Codezone REST & JWT',
        [
          'توليد والتحقق من JSON Web Tokens (JWT) للمصادقة عديمة الحالة',
          'إنشاء Auth Middleware لحماية المسارات الخاصة واستخراج بيانات المستخدم',
        ],
        [
          'إصدار JWT عند تسجيل الدخول وتمريره في Authorization Bearer Header',
          'حماية مسارات رفع وحذف الصور باستخدام JWT Middleware',
        ]
      ),
    ],
  },
  {
    number: 9,
    hours: 6,
    task: 'المشروع الحقيقي 3: Blogging / E-Commerce REST API (راجع تفاصيل المشاريع بالأسفل)',
    topics: [
      makeTopic(
        9,
        1,
        'Advanced MongoDB Queries (Pagination, Filtering, Population)',
        'MongoDB Queries (المصدر 1)',
        [
          'تنفيذ Pagination باستخدام skip وlimit وحساب عدد الصفحات',
          'بناء فلاتر بحث ديناميكية وترتيب النتائج وربط العلاقات عبر populate()',
        ],
        [
          'إضافة Pagination وFiltering لمسار عرض المقالات أو المنتجات',
          'استخدام populate() لجلب بيانات الكاتب أو التصنيف مع كل عنصر',
        ]
      ),
      makeTopic(
        9,
        2,
        'REST API Project Patterns',
        'Node.js API Projects',
        [
          'إدارة صلاحيات الأدوار (user/admin) وتنفيذ Access & Refresh Tokens',
          'هيكلة مشروع متكامل يجمع المصادقة ورفع الصور سحابياً',
        ],
        [
          'تطبيق نظام صلاحيات user/admin لحماية مسارات الإدارة',
          'إعداد Access & Refresh Tokens وربط رفع الصور بـ Cloudinary أو S3',
        ]
      ),
    ],
    project: {
      title: 'Blogging / E-Commerce REST API',
      requirements: [
        'نظام مستخدمين متكامل (تسجيل، دخول، صلاحيات user/admin) مع إدارة مقالات أو منتجات مرفوعة صورها سحابياً.',
        'مصادقة بـ JWT (Access & Refresh Tokens)، ورفع الصور على Cloudinary أو AWS S3، ودعم Pagination وFiltering.',
      ],
    },
  },
  {
    number: 10,
    hours: 6,
    task: 'إضافة تسجيل الدخول عبر Google/GitHub باستخدام passport.js وتفعيل express-rate-limit وhelmet',
    topics: [
      makeTopic(
        10,
        1,
        'OAuth 2.0 & passport.js',
        'OAuth & Security (المصدر 1)',
        [
          'فهم تدفق OAuth 2.0 ومفاهيم Client ID وClient Secret وCallback URL',
          'تهيئة passport.js مع استراتيجيات Google أو GitHub لتسجيل الدخول',
        ],
        [
          'إنشاء تطبيق OAuth في Google أو GitHub وإعداد Callback Route',
          'ربط حساب المستخدم العائد من المزود بقاعدة البيانات وإصدار الجلسة/التوكن',
        ]
      ),
      makeTopic(
        10,
        2,
        'API Security (OWASP, CORS, Helmet, Rate Limiting)',
        'Backend Web Security',
        [
          'التعرف على أبرز ثغرات OWASP وكيفية تأمين ترويسات HTTP بـ helmet',
          'ضبط سياسات CORS وتقييد معدل الطلبات بـ express-rate-limit لمنع الهجمات',
        ],
        [
          'تفعيل helmet وضبط CORS للنطاقات المسموح بها فقط',
          'تطبيق express-rate-limit على مسارات تسجيل الدخول والـ API',
        ]
      ),
    ],
  },
  {
    number: 11,
    hours: 6,
    task: 'نظام تسجيل مستخدمين يرسل بريد تأكيد عبر SMTP مع تسجيل الأخطاء والطلبات في ملفات عبر winston',
    topics: [
      makeTopic(
        11,
        1,
        'SMTP & Sending Emails (nodemailer)',
        'SMTP & Emails (المصدر 1)',
        [
          'فهم بروتوكول SMTP وإعداد Transporter باستخدام nodemailer',
          'إرسال رسائل تأكيد الحساب بصيغة HTML مع التعامل مع أخطاء الإرسال',
        ],
        [
          'تهيئة nodemailer مع مزود SMTP اختباري أو فعلي عبر .env',
          'إرسال بريد تأكيد تلقائي عند تسجيل مستخدم جديد',
        ]
      ),
      makeTopic(
        11,
        2,
        'Logging & Monitoring (winston, morgan, Health Checks)',
        'Node.js Logging Best Practices',
        [
          'التمييز بين مستويات السجلات (info, warn, error) وتخزينها في ملفات',
          'ربط morgan مع winston وإنشاء نقطة فحص /health لمراقبة الخدمة',
        ],
        [
          'إعداد winston لحفظ الأخطاء والطلبات في ملفات logs منفصلة',
          'إضافة نقطة نهاية GET /health تتحقق من جاهزية التطبيق والقاعدة',
        ]
      ),
    ],
  },
  {
    number: 12,
    hours: 6,
    task: 'المشروع الحقيقي 4: Task Grading Hub API (راجع تفاصيل المشاريع بالأسفل)',
    topics: [
      makeTopic(
        12,
        1,
        'Unit & Integration Testing (jest, supertest)',
        'Tresmerge Unit Testing',
        [
          'كتابة اختبارات وحدة (Unit Tests) للمنطق المساعد باستخدام Jest',
          'كتابة اختبارات تكامل (Integration Tests) لنقاط النهاية باستخدام Supertest',
        ],
        [
          'إعداد Jest وSupertest واختبار مسارات تسليم وتقييم المهام',
          'التحقق من نجاح جميع الاختبارات في بيئة الاختبار',
        ]
      ),
      makeTopic(
        12,
        2,
        'API Documentation (Swagger/OpenAPI)',
        'Swagger Docs (المصدر 1)',
        [
          'توثيق المسارات والمدخلات والمخرجات وفق معيار OpenAPI/Swagger',
          'توفير واجهة Swagger UI تفاعلية لتجربة الـ API بسهولة',
        ],
        [
          'إضافة توثيق Swagger لمسارات Task Grading Hub API',
          'ربط التنبيهات البريدية عبر SMTP وحماية الـ API والتسجيل بـ winston',
        ]
      ),
    ],
    project: {
      title: 'Task Grading Hub API',
      requirements: [
        'منصة لتسليم المهام وتقييمها من المدربين مع إرسال تنبيهات بريدية عند التقييم.',
        'OAuth 2.0، حماية API (Helmet, CORS, Rate Limiting)، SMTP، توثيق Swagger، تسجيل بـ winston، واختبارات Jest + Supertest.',
      ],
    },
  },
  {
    number: 13,
    hours: 6,
    task: 'تصميم Schema لنظام حجوزات بـ 4 جداول مترابطة (1:N وM:N) وتنفيذ استعلامات JOIN وINDEX',
    topics: [
      makeTopic(
        13,
        1,
        'SQL Syntax (PostgreSQL)',
        'Mohamed Gbreel PostgreSQL',
        [
          'كتابة أوامر SQL الأساسية (CREATE, SELECT, INSERT, UPDATE, DELETE)',
          'استخدام JOIN بمختلف أنواعه لربط الجداول واستخراج البيانات',
        ],
        [
          'إنشاء 4 جداول مترابطة لنظام الحجوزات في PostgreSQL',
          'كتابة استعلامات JOIN لعرض تفاصيل الحجوزات والمستخدمين والخدمات',
        ]
      ),
      makeTopic(
        13,
        2,
        'Relational Database Design & Normalization (ACID, Indexes)',
        'Backend Databases',
        [
          'تصميم علاقات 1:N وM:N باستخدام المفاتيح الأجنبية وجداول الربط',
          'تطبيق التطبيع (Normalization) وفهم خصائص ACID ودور الـ Indexes في الأداء',
        ],
        [
          'مراجعة الجداول لضمان تطبيق التطبيع ومنع تكرار البيانات',
          'إضافة INDEX على الأعمدة كثيرة البحث وقياس أثره في الاستعلام',
        ]
      ),
    ],
  },
  {
    number: 14,
    hours: 6,
    task: 'تهيئة Prisma مع PostgreSQL وتنفيذ Migrations وبناء CRUD كامل بعلاقات الجداول',
    topics: [
      makeTopic(
        14,
        1,
        'SQL inside Node.js (pg)',
        'ORM & Migrations (المصدر 1)',
        [
          'الاتصال بـ PostgreSQL مباشرة من Node.js عبر مكتبة pg وConnection Pool',
          'كتابة استعلامات آمنة باستخدام Parameterized Queries لمنع SQL Injection',
        ],
        [
          'تجربة الاتصال بقاعدة PostgreSQL عبر pg وتنفيذ استعلام تجريبي',
          'التحقق من تمرير المعاملات بشكل آمن في الاستعلامات',
        ]
      ),
      makeTopic(
        14,
        2,
        'ORMs (Prisma / Sequelize) & Database Migrations',
        'Node.js Databases',
        [
          'نمذجة الجداول والعلاقات داخل ملف schema.prisma',
          'إنشاء وتطبيق Database Migrations لتتبع تغييرات البنية بأمان',
        ],
        [
          'تهيئة Prisma مع PostgreSQL وتنفيذ أول Migration بنجاح',
          'بناء CRUD كامل يدعم العلاقات بين الجداول عبر Prisma Client',
        ]
      ),
    ],
  },
  {
    number: 15,
    hours: 6,
    task: 'المشروع الحقيقي 5: Egyptian League Dashboard API (راجع تفاصيل المشاريع بالأسفل)',
    topics: [
      makeTopic(
        15,
        1,
        'Node.js Internals: Streams',
        'Node.js Streams (عربي)',
        [
          'فهم أنواع Streams (Readable, Writable, Transform) وتقليل استهلاك الذاكرة',
          'استخدام pipe وpipeline لتصدير بيانات كبيرة على دفعات',
        ],
        [
          'بناء نقطة نهاية لتصدير تقارير الدوري بصيغة CSV عبر Node.js Streams',
          'التحقق من عدم تحميل كامل البيانات في الذاكرة دفعة واحدة',
        ]
      ),
      makeTopic(
        15,
        2,
        'Worker Threads, Clustering, PM2',
        'Node.js Threads & Streams',
        [
          'تفريغ المهام الحسابية الثقيلة إلى Worker Threads دون تجميد الخادم',
          'استغلال تعدد الأنوية عبر Clustering وإدارة العمليات بـ PM2',
        ],
        [
          'تجهيز قاعدة PostgreSQL مع Prisma وMigrations للفرق واللاعبين والمباريات',
          'استخدام Worker Threads أو Clustering لمعالجة تقارير أو حسابات الترتيب',
        ]
      ),
    ],
    project: {
      title: 'Egyptian League Dashboard API',
      requirements: [
        'لوحة بيانات للفرق واللاعبين والمباريات والترتيب مع تصدير تقارير كبيرة دون استهلاك الذاكرة.',
        'قاعدة بيانات PostgreSQL مع Prisma ORM وMigrations، واستخدام Node.js Streams لتصدير CSV وWorker Threads / Clustering.',
      ],
    },
  },
  {
    number: 16,
    hours: 6,
    task: 'بناء خادم محادثة فورية يدعم الغرف (Rooms) وحالة الاتصال اللحظية',
    topics: [
      makeTopic(
        16,
        1,
        'Real-Time Communication: WebSockets & Socket.io',
        'Socket.io (المصدر 1)',
        [
          'الفرق بين HTTP التقليدي واتصال WebSockets ثنائي الاتجاه',
          'إعداد خادم Socket.io وإرسال واستقبال الأحداث (emit / on)',
        ],
        [
          'ربط Socket.io مع خادم Express/HTTP',
          'تفعيل أحداث الانضمام للغرف (join room) وإرسال الرسائل الفورية',
        ]
      ),
      makeTopic(
        16,
        2,
        'Real-Time Chat Architecture',
        'Backend Real-Time',
        [
          'إدارة غرف المحادثة وتتبع حالة اتصال المستخدمين (Online/Offline)',
          'تأمين اتصالات Socket وبث الإشعارات داخل الغرفة المستهدفة فقط',
        ],
        [
          'تتبع المستخدمين المتصلين وإشعار الغرفة عند الدخول أو الخروج',
          'اختبار المحادثة الفورية بين أكثر من عميل في غرف مختلفة',
        ]
      ),
    ],
  },
  {
    number: 17,
    hours: 6,
    task: 'ربط بوابة دفع اختبارية (Sandbox) والتحقق من Webhook، وبناء Schema بسيط في GraphQL',
    topics: [
      makeTopic(
        17,
        1,
        'Payment Gateways Integration (PayPal / Stripe & Webhooks)',
        'Payments & GraphQL (المصدر 1)',
        [
          'إنشاء جلسة دفع في بيئة Sandbox عبر Stripe أو PayPal',
          'استقبال أحداث Webhook والتحقق من توقيعها الأمني قبل تأكيد الطلب',
        ],
        [
          'إنشاء مسار لبدء عملية الدفع الاختبارية وإرجاع رابط الدفع',
          'بناء Webhook endpoint والتحقق من صحة التوقيع وتحديث حالة الدفع',
        ]
      ),
      makeTopic(
        17,
        2,
        'GraphQL Basics (Apollo Server)',
        'Backend APIs',
        [
          'فهم الفروق بين REST وGraphQL ومفاهيم TypeDefs وQueries وMutations',
          'تشغيل Apollo Server وكتابة Resolvers لجلب البيانات',
        ],
        [
          'تعريف Schema بسيط في GraphQL مع Query وMutation',
          'اختبار الاستعلامات عبر واجهة Apollo Sandbox',
        ]
      ),
    ],
  },
  {
    number: 18,
    hours: 6,
    task: 'المشروع الحقيقي 6: Real-Time Online Marketplace (راجع تفاصيل المشاريع بالأسفل)',
    topics: [
      makeTopic(
        18,
        1,
        'Caching with Redis',
        'Redis Caching (المصدر 1)',
        [
          'تخزين البيانات متكررة الطلب في Redis وتعيين مدة انتهاء (TTL)',
          'تحديث أو إبطال الكاش (Cache Invalidation) عند تعديل البيانات',
        ],
        [
          'ربط Redis بالتطبيق وتخزين استجابات الاستعلامات المتكررة مؤقتاً',
          'إبطال الكاش تلقائياً عند إضافة أو تعديل المنتجات',
        ]
      ),
      makeTopic(
        18,
        2,
        'Task Scheduling',
        'Backend Caching',
        [
          'جدولة المهام الدورية (Cron Jobs) لتنظيف البيانات أو إرسال التقارير',
          'دمج GraphQL وSocket.io وبوابة الدفع في سوق إلكتروني متكامل',
        ],
        [
          'دمج GraphQL API مع المحادثة الفورية بـ Socket.io في المشروع',
          'ربط الدفع الإلكتروني مع Webhooks والتخزين المؤقت عبر Redis',
        ]
      ),
    ],
    project: {
      title: 'Real-Time Online Marketplace',
      requirements: [
        'سوق إلكتروني يتيح للمشترين والبائعين التراسل لحظياً وإتمام عمليات الدفع الإلكتروني.',
        'GraphQL API (Apollo Server)، محادثة فورية بـ Socket.io، بوابة دفع PayPal/Stripe مع Webhooks، وتخزين مؤقت عبر Redis.',
      ],
    },
  },
  {
    number: 19,
    hours: 6,
    task: 'بناء Producer/Consumer باستخدام RabbitMQ أو BullMQ لإرسال الإيميلات ومعالجة المهام في الخلفية',
    topics: [
      makeTopic(
        19,
        1,
        'Background Jobs & Message Queues (BullMQ, RabbitMQ)',
        'RabbitMQ Crash Course بالعربي (عربي)',
        [
          'فهم نمط Producer/Consumer وفصل المهام البطيئة عن دورة الطلب والاستجابة',
          'إدارة الطوابير وإعادة المحاولة (Retries) عند فشل المعالجة',
        ],
        [
          'إنشاء Producer يضيف مهام إرسال الإيميلات إلى الطابور',
          'إنشاء Consumer/Worker يعالج المهام في الخلفية مع دعم Retries',
        ]
      ),
      makeTopic(
        19,
        2,
        'Event Streaming (Kafka)',
        'Kafka',
        [
          'التعرف على مفاهيم Topics وPartitions وProducers/Consumers في Kafka',
          'التمييز بين حالات استخدام Message Queues وEvent Streaming',
        ],
        [
          'مقارنة معمارية RabbitMQ/BullMQ مع Kafka وتحديد الأنسب لكل سيناريو',
          'توثيق تدفق المهام في الخلفية ضمن المشروع',
        ]
      ),
    ],
  },
  {
    number: 20,
    hours: 6,
    task: 'بناء API سريع بـ Fastify مع Schema Validation، ثم إنشاء أول خدمة بـ NestJS مع DI',
    topics: [
      makeTopic(
        20,
        1,
        'Fastify Framework',
        'Fastify Course',
        [
          'إنشاء مسارات عالية الأداء في Fastify وتفعيل JSON Schema Validation',
          'استخدام Plugins في Fastify لتنظيم المسارات والخدمات',
        ],
        [
          'بناء API بسيط بـ Fastify مع التحقق من المدخلات عبر Schema Validation',
          'اختبار سرعة واستجابة المسارات مع المدخلات الصحيحة والخاطئة',
        ]
      ),
      makeTopic(
        20,
        2,
        'NestJS Part 1 (Modules, Controllers, Services, DI)',
        'Mahmoud Anani NestJS',
        [
          'فهم معمارية NestJS القائمة على Modules وControllers وProviders',
          'تطبيق حقن الاعتماديات (Dependency Injection) لربط Services بالـ Controllers',
        ],
        [
          'إنشاء مشروع NestJS جديد وبناء أول Module وController وService',
          'حقن الخدمة داخل الـ Controller عبر Constructor Injection',
        ]
      ),
    ],
  },
  {
    number: 21,
    hours: 6,
    task: 'المشروع الحقيقي 7: Async Order & Media Processor (NestJS + Queues) (راجع تفاصيل المشاريع بالأسفل)',
    topics: [
      makeTopic(
        21,
        1,
        'NestJS Part 2 (Guards, Pipes)',
        'Youssef Abbas NestJS DI',
        [
          'استخدام Pipes للتحقق من البيانات وتحويلها تلقائياً قبل الوصول للـ Controller',
          'تطبيق Guards لحماية المسارات والتحقق من الصلاحيات والمصادقة',
        ],
        [
          'إضافة ValidationPipe عام وحماية مسارات الطلبات بـ Guards',
          'ربط نظام الطوابير (BullMQ أو RabbitMQ) لمعالجة الصور والفواتير في الخلفية',
        ]
      ),
      makeTopic(
        21,
        2,
        'Prisma/TypeORM & Swagger in NestJS',
        'NestJS Socket.io',
        [
          'دمج PostgreSQL وPrisma أو TypeORM داخل وحدات NestJS',
          'توليد توثيق Swagger تلقائياً لـ NestJS APIs',
        ],
        [
          'تخزين الطلبات وحالة المعالجة في PostgreSQL عبر Prisma',
          'تفعيل Swagger وتوثيق نقاط نهاية إنشاء ومتابعة الطلبات',
        ]
      ),
    ],
    project: {
      title: 'Async Order & Media Processor',
      requirements: [
        'نظام طلبات يعالج المهام الثقيلة (ضغط الصور، توليد الفواتير، الإشعارات) في الخلفية دون تأخير المستخدم.',
        'مبني بـ NestJS (Modules, Guards, Pipes, DI) مع PostgreSQL + Prisma ونظام طوابير BullMQ أو RabbitMQ مع Retries.',
      ],
    },
  },
  {
    number: 22,
    hours: 6,
    task: 'تطبيق Factory وSingleton وProxy في طبقة Services داخل مشروع TypeScript',
    topics: [
      makeTopic(
        22,
        1,
        'Design Patterns in TS: Creational (Singleton, Factory, Builder)',
        'DevGeeks Design Patterns',
        [
          'فهم متى نستخدم Singleton لضمان نسخة واحدة ومتى نستخدم Factory وBuilder',
          'كتابة أنماط الإنشاء بـ TypeScript مع الحفاظ على صرامة الأنواع',
        ],
        [
          'تطبيق Singleton لإدارة عميل مشترك داخل طبقة Services',
          'تطبيق Factory لإنشاء مزودات أو معالجات مختلفة حسب النوع',
        ]
      ),
      makeTopic(
        22,
        2,
        'Design Patterns in TS: Structural (Adapter, Facade, Proxy)',
        'Passionate Coders Patterns',
        [
          'تغليف المكتبات الخارجية بـ Adapter وتبسيط الواجهات المعقدة بـ Facade',
          'استخدام Proxy للتحكم في الوصول أو التخزين المؤقت أو التسجيل قبل التنفيذ',
        ],
        [
          'تطبيق Proxy في طبقة Services لإضافة Caching أو Logging حول الخدمة',
          'التأكد من نظافة الكود وقابلية اختباره بعد تطبيق الأنماط',
        ]
      ),
    ],
  },
  {
    number: 23,
    hours: 6,
    task: 'كتابة Dockerfile متعدد المراحل (Multi-Stage) وdocker-compose.yml يجمع Node.js + PostgreSQL + Redis',
    topics: [
      makeTopic(
        23,
        1,
        'Behavioral Design Patterns (Observer, Strategy)',
        'DevGeeks Behavioral Patterns',
        [
          'تبديل الخوارزميات ديناميكياً باستخدام Strategy Pattern',
          'فك الارتباط بين الأحداث والمشتركين باستخدام Observer Pattern',
        ],
        [
          'تطبيق Strategy أو Observer في سيناريو عملي كطرق الدفع أو الإشعارات',
          'مراجعة نظافة التبعيات بين الكلاسات',
        ]
      ),
      makeTopic(
        23,
        2,
        'Docker & Docker Compose',
        'Tresmerge Docker (عربي)',
        [
          'كتابة Dockerfile متعدد المراحل (Multi-Stage) لتقليل حجم صورة الإنتاج',
          'تشغيل وربط عدة حاويات (Node.js + PostgreSQL + Redis) عبر docker-compose.yml',
        ],
        [
          'كتابة Dockerfile متعدد المراحل يبني TypeScript ويشغل نسخة الإنتاج فقط',
          'إنشاء docker-compose.yml وتشغيل التطبيق مع PostgreSQL وRedis محلياً',
        ]
      ),
    ],
  },
  {
    number: 24,
    hours: 6,
    task: 'المشروع الحقيقي 8: Production-Ready Dockerized Backend (التخرج) (راجع تفاصيل المشاريع بالأسفل)',
    topics: [
      makeTopic(
        24,
        1,
        'CI/CD (GitHub Actions)',
        'GitHub Actions CI/CD (عربي)',
        [
          'إنشاء Workflow في GitHub Actions لتشغيل الاختبارات والبناء تلقائياً عند كل Push',
          'ربط مرحلة النشر التلقائي (CD) بعد نجاح الاختبارات',
        ],
        [
          'كتابة ملف .github/workflows لتشغيل الاختبارات وبناء صورة Docker',
          'التأكد من نجاح الـ Pipeline بالكامل على GitHub',
        ]
      ),
      makeTopic(
        24,
        2,
        'Real Cloud Deployment (VPS/Railway + Nginx)',
        'GitHub Actions Tutorial',
        [
          'نشر الخدمة الحاوية على خادم فعلي (VPS أو Railway) مع إعداد Nginx كـ Reverse Proxy',
          'التحقق من الجاهزية عبر /health وتوثيق Swagger وLogging منظم',
        ],
        [
          'رفع مشروع التخرج وتشغيله مع Docker وdocker-compose على الخادم',
          'اختبار الرابط المباشر (Live URL) ونقطة /health وتوثيق Swagger',
        ]
      ),
    ],
    project: {
      title: 'Production-Ready Dockerized Backend',
      requirements: [
        'خدمة Backend متكاملة جاهزة للإنتاج ومرفوعة على خادم فعلي مع نشر تلقائي عند كل تحديث.',
        'حاويات Docker & docker-compose، خط CI/CD عبر GitHub Actions، نقطة فحص /health، Logging منظم، وتوثيق Swagger.',
      ],
    },
  },
];

export const INITIAL_PORTFOLIO_CHECKLIST: PortfolioChecklistItem[] = [
  {
    id: 'pf-1',
    title: 'مشروع RESTful API متكامل بقاعدة بيانات علائقية (PostgreSQL + Prisma/TypeORM)',
    description:
      'يوضح إتقانك لتصميم الجداول، العلاقات، Migrations، الـ Pagination، ومعالجة الأخطاء الموحدة.',
    checked: false,
  },
  {
    id: 'pf-2',
    title: 'مشروع يثبت الأمان والمصادقة المتقدمة',
    description:
      'يحتوي على JWT مع Refresh Tokens، تشفير كلمات المرور، صلاحيات RBAC، Rate Limiting، والتحقق الصارم من المدخلات.',
    checked: false,
  },
  {
    id: 'pf-3',
    title: 'مشروع معمارية حديثة (NestJS + TypeScript) مع طوابير مهام (BullMQ/RabbitMQ) وRedis',
    description:
      'يبرز قدرتك على بناء أنظمة قابلة للتوسع ومعالجة المهام في الخلفية والتخزين المؤقت.',
    checked: false,
  },
  {
    id: 'pf-4',
    title: 'مشروع يتضمن تكاملاً خارجياً (3rd-Party Integration)',
    description:
      'مثل رفع الملفات على AWS S3/Cloudinary، وبوابة دفع (Stripe/PayPal مع Webhooks)، أو إرسال البريد الإلكتروني.',
    checked: false,
  },
  {
    id: 'pf-5',
    title: 'اختبارات آلية وتوثيق واضح في كل مشروع',
    description:
      'ملف README.md يشرح طريقة التشغيل، متغيرات البيئة (.env.example)، رابط Swagger/Postman، واختبارات Jest/Supertest تعمل بنجاح.',
    checked: false,
  },
  {
    id: 'pf-6',
    title: 'مشروع واحد على الأقل حاويته جاهزة ومرفوع فعلياً (Dockerized & Deployed)',
    description:
      'يحتوي على Dockerfile وdocker-compose.yml وGitHub Actions CI/CD مع رابط Live شغال يمكن للمقيم اختباره مباشرة.',
    checked: false,
  },
];
