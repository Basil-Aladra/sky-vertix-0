# وصف مشروع Sky Vertix

## نظرة عامة

`Sky Vertix` هو موقع واجهة أمامية لشركة تقنية تقدم خدمات البرمجيات، الأمن السيبراني، الاستشارات التقنية، حلول السحابة، تصميم المنتجات، وتطوير تطبيقات الويب والجوال. المشروع مبني كتطبيق صفحة واحدة `SPA` باستخدام React و Vite، مع تصميم داكن وحركات تفاعلية وخلفيات بصرية متقدمة.

## نوع المشروع

- تطبيق Frontend فقط.
- مبني باستخدام React.
- يعتمد على Vite للتطوير والبناء.
- يستخدم Tailwind CSS للتنسيق.
- لا يحتوي حاليا على Backend أو API داخلية.
- نموذج التواصل الموجود في الواجهة بصري فقط، وزر الإرسال لا يرسل البيانات إلى خدمة خارجية حاليا.

## بيئة العمل المطلوبة

- Node.js إصدار 18 أو أحدث.
- npm، ويظهر من وجود `package-lock.json` أن المشروع يستخدم npm كمدير حزم.
- متصفح حديث مثل Chrome أو Edge أو Firefox لتجربة الواجهة.

## أوامر التشغيل

الأوامر المعرفة في `package.json`:

```bash
npm run dev
```

يشغل بيئة التطوير باستخدام Vite.

```bash
npm run build
```

ينشئ نسخة الإنتاج داخل مجلد `dist`.

```bash
npm run preview
```

يعرض نسخة الإنتاج محليا بعد البناء.

```bash
npm run lint
```

يشغل ESLint على ملفات المشروع، لكن لا توجد ملفات إعداد ESLint ظاهرة في جذر المشروع حاليا.

## المكتبات الأساسية

### Dependencies

- `react`: مكتبة بناء واجهات المستخدم.
- `react-dom`: تشغيل React داخل المتصفح.
- `framer-motion`: الحركات والانتقالات عند التحميل والتمرير والتفاعل.
- `lucide-react`: أيقونات الواجهة.
- `react-scroll`: دعم التنقل السلس بين أقسام الصفحة.
- `react-hook-form`: مكتبة نماذج مثبتة في المشروع، لكنها غير مستخدمة بوضوح في نموذج التواصل الحالي.
- `react-hot-toast`: نظام تنبيهات، مستخدم عبر مكون `Toaster` في `App.jsx`.
- `three`: رسومات WebGL ثلاثية/تفاعلية، مستخدمة في خلفية `WebGLShader`.

### Dev Dependencies

- `vite`: أداة التطوير والبناء.
- `@vitejs/plugin-react`: إضافة React الخاصة بـ Vite.
- `tailwindcss`: إطار CSS utility-first.
- `postcss`: معالجة CSS.
- `autoprefixer`: إضافة بادئات CSS للمتصفحات.
- `@types/react`: تعريفات TypeScript خاصة بـ React، رغم أن المشروع مكتوب حاليا بـ JavaScript/JSX.
- `@types/react-dom`: تعريفات TypeScript خاصة بـ React DOM.

## بنية الملفات

```text
sky-vertix-0/
├── public/
│   └── logo.jpg
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── logo.jpg
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── FlickeringGrid.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── LinkedInPopup.jsx
│   │   ├── Navbar.jsx
│   │   ├── Process.jsx
│   │   ├── Services.jsx
│   │   ├── Technologies.jsx
│   │   ├── WebGLShader.jsx
│   │   └── WhyUs.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── project.txt
```

## مكونات الواجهة

- `Navbar`: شريط التنقل الرئيسي.
- `Hero`: القسم الرئيسي الأول مع العنوان وأزرار الدعوة للإجراء وخلفية WebGL.
- `About`: نبذة عن Sky Vertix مع إحصائيات وصورة.
- `Services`: بطاقات تعرض خدمات الشركة مثل تطوير البرمجيات، السحابة، التصميم، والاستراتيجية التقنية.
- `Process`: خطوات تنفيذ المشاريع من الاكتشاف والتخطيط حتى الدعم المستمر.
- `Technologies`: عرض تصنيفات التقنيات مثل Frontend و Backend و Cloud & Ops وقواعد البيانات.
- `WhyUs`: أسباب اختيار الشركة، مثل الخبرة، الأمن، سرعة التسليم، والدعم.
- `Contact`: معلومات التواصل ونموذج واجهة للتواصل.
- `Footer`: تذييل الموقع.
- `LinkedInPopup`: نافذة/عنصر مرتبط بلينكدإن.
- `WebGLShader`: خلفية بصرية تفاعلية باستخدام Three.js/WebGL.
- `FlickeringGrid`: مكون بصري لخلفية أو شبكة متحركة.

## إعدادات التصميم

- الثيم الأساسي داكن.
- الألوان الرئيسية معرفة في `tailwind.config.js`:
  - Primary: `#0066FF`
  - Secondary: `#00D9A3`
  - Dark: `#0A0E27`
- الخطوط المستخدمة من Google Fonts:
  - `Inter` للنصوص.
  - `Poppins` للعناوين.
- يحتوي `src/index.css` على طبقات Tailwind الأساسية، ومكونات CSS مشتركة مثل:
  - `btn-primary`
  - `btn-secondary`
  - `section-title`
  - `glass-card`

## إعدادات Vite

ملف `vite.config.js` يستخدم React plugin، ويضبط قيمة `base` كالتالي:

```js
base: process.env.VITE_BASE_URL || '/sky-vertix-0'
```

هذا يعني أن مسار النشر الافتراضي هو `/sky-vertix-0`، مع إمكانية تغييره عبر متغير البيئة `VITE_BASE_URL`.

## ملاحظات فنية

- المشروع يحتوي على ملف `project.txt` يبدو كخطة أولية للمشروع، لكنه محفوظ بترميز غير صحيح ويظهر النص العربي داخله بشكل غير مقروء.
- بعض الصور والأيقونات محملة من روابط خارجية مثل Unsplash و Icons8، لذلك تحتاج الواجهة إلى اتصال إنترنت لظهورها كاملة.
- أيقونة الصفحة في `index.html` ما زالت تشير إلى `/vite.svg`، بينما توجد صور شعار داخل `public/logo.jpg` و `src/assets/images/logo.jpg`.
- لا توجد اختبارات أو إعدادات اختبار ظاهرة في المشروع حاليا.
