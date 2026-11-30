# التحليل الشامل لمشروع البورتفوليو الشخصي (`Personal-Portfolio`)

> **تاريخ الفحص:** 2026-11-30  
> **مسار المشروع:** `c:\Users\momen\Documents\GitHub\Personal-Portfolio`  
> **النطاق المنشور:** `https://www.momen.info/`  
> **مستودع Git:** `https://github.com/dev-momensalman/Personal-Portfolio.git`

---

## الملخص التنفيذي (Executive Summary)

المشروع عبارة عن موقع بورتفوليو شخصي أحادي الصفحة (**SPA**) لمطور تطبيقات الموبايل **مؤمن سلمان (Momen Salman)**، مبني بـ **React 19 + TypeScript + Vite + Tailwind CSS + Framer Motion**، ومنشور عبر **GitHub Pages** على الدومين المخصص `www.momen.info` من خلال مجلد `docs/` وأتمتة GitHub Actions.

### التقييم العام حسب المحاور

| المحور | التقييم | أبرز الملاحظات |
| :--- | :---: | :--- |
| **التصميم والهوية البصرية** | **8.0 / 10** | ثيم Coastal/Teal نظيف وعصري مع Glassmorphism وحركة Wavy حول الصورة الشخصية، لكن يوجد تضارب بصري بين شاشة البداية الداكنة والموقع الفاتح، وضعف تباين في اللون الرمادي الثانوي `#6d797e`. |
| **المحتوى وتناسق البيانات** | **6.5 / 10** | تسلسل أقسام ممتاز ومناسب للـ Recruiters، لكن يوجد **تضارب خطير في رقم الواتساب** بين الواجهة وملف `index.html`، وفجوة بين المهارات المعلنة في SEO وتلك المعروضة في قسم `Skills`. |
| **جودة الكود والـ TypeScript/ESLint** | **6.0 / 10** | `tsc -b` يمر بدون أخطاء، لكن **`npm run lint` يفشل بـ 10 أخطاء** أبرزها 7 انتهاكات لقواعد React Hooks + تسرب ذاكرة (`Memory Leak`) في `CustomCursor.tsx`، مع وجود 41 حزمة غير مستخدمة في `dependencies`. |
| **الأداء والـ Core Web Vitals** | **6.5 / 10** | تحسينات جيدة للموبايل (`content-visibility` وتعطيل `backdrop-filter`)، لكن `SplashScreen` يحجب المحتوى بالكامل ~1.5 ثانية، وصورة `profile.png` حجمها **1.05 MB**. |
| **الـ SEO والـ AEO** | **8.5 / 10** | Schema.org JSON-LD متكامل جداً (`Person` + `SoftwareApplication` + `ProfilePage` + `WebSite`) مع `sitemap.xml` و `robots.txt`، لكن يحتاج إصلاح `stopColor` في `favicon.svg` وإزالة اعتماد المحتوى الأولي على تأخير JS. |
| **إمكانية الوصول (Accessibility)** | **6.0 / 10** | غياب `MotionConfig reducedMotion="user"`، غياب `htmlFor`/`id` في حقول الفورم، زر قائمة الموبايل بدون `aria-label`، وتباين أزرار التدرج اللوني مع النص الأبيض على الطرف الفاتح (`2.46:1`). |

---

## 1. البنية المعمارية والتقنية (Architecture & Tech Stack)

### 1.1 التقنيات الأساسية الفعلية

| الأداة / المكتبة | الإصدار (`package.json`) | الاستخدام الفعلي في المشروع |
| :--- | :--- | :--- |
| **React & React DOM** | `19.2.0` | بناء واجهة التطبيق (SPA) |
| **TypeScript** | `~5.9.3` | التنميط الثابت (`strict: true`) |
| **Vite** | `7.2.4` | التطوير والبناء إلى مجلد `docs/` |
| **Tailwind CSS** | `3.4.19` | التنسيق وتوليد الـ Utilities |
| **Framer Motion** | `12.34.3` | جميع الحركات، التمرير، والـ 3D Tilt |
| **Lucide React** | `0.562.0` | الأيقونات الرئيسية |
| **Sonner** | `2.0.7` | إشعارات النسخ والمشاركة (`Toaster`) |
| **Formspree** | Endpoint خارجي | استقبال رسائل نموذج التواصل (`https://formspree.io/f/mlgwoygb`) |
| **gh-pages** | `^6.3.0` | سكريبت النشر اليدوي من مجلد `docs/` |

### 1.2 هيكل الملفات وتدفق التنفيذ

```text
Personal-Portfolio/
├── .github/workflows/build-pages-docs.yml  # بناء تلقائي إلى docs/ عند الدفع لـ main
├── docs/                                   # مخرجات Vite النهائية المنشورة على GitHub Pages
│   └── assets/
│       ├── index-CWrsAH1g.css              # 41.91 KB
│       └── index-DKWnlTyR.js               # 432.18 KB
├── public/                                 # الأصول الثابتة وملفات التحقق
│   ├── CNAME                               # www.momen.info
│   ├── favicon.svg                         # أيقونة <M> (تحتوي خطأ SVG تقني)
│   ├── profile.png                         # 1200×1511 — 1,100,139 bytes (~1.05 MB)
│   ├── profile.jpg                         # 1200×1511 — 182,653 bytes (للـ OG Image)
│   ├── khaleek-momen.jpg                   # 1024×1024 — 357,816 bytes
│   ├── iot-controller.jpg                  # 1024×1024 — 191,732 bytes
│   ├── robots.txt                          # سماح كامل + رابط Sitemap
│   ├── sitemap.xml                         # يشمل الصفحة الرئيسية + 3 صور
│   ├── google6840bf375b48650d.html         # ملف تحقق Google Search Console
│   └── googleb8c474e666f5c411.html         # ملف تحقق Google Search Console إضافي
└── src/
    ├── main.tsx                            # نقطة الدخول (StrictMode + App)
    ├── App.tsx                             # إدارة حالة SplashScreen + تجميع الـ 8 أقسام
    ├── index.css                           # خط Inter + متغيرات CSS + glass/glow + تحسينات الموبايل
    ├── hooks/use-mobile.ts                 # هوك لكشف عرض < 768px (غير مستخدم حالياً في المكونات)
    ├── components/
    │   ├── SplashScreen.tsx                # شاشة بوابة افتتاحية (MOMEN | SALMAN) ~1.5 ثانية
    │   ├── CustomCursor.tsx                # مؤشر مخصص لأجهزة الماوس فقط
    │   ├── ShareButton.tsx                 # مشاركة عبر Web Share API مع Fallback للحافظة
    │   └── WhatsAppIcon.tsx                # أيقونة SVG مخصصة لواتساب
    └── sections/
        ├── Navigation.tsx                  # شريط التنقل الثابت + Mobile Drawer
        ├── Hero.tsx                        # القسم الافتتاحي + الصورة + الموجة المتحركة
        ├── About.tsx                       # النبذة الشخصية + 4 بطاقات تميز + إحصائيات
        ├── Skills.tsx                      # 6 تصنيفات مهارات (18 مهارة)
        ├── Experience.tsx                  # خط زمني تفاعلي لـ 3 محطات تدريبية
        ├── Certifications.tsx              # 3 شهادات موثقة بتصميم بطاقات حديث
        ├── Education.tsx                   # البكالوريوس في هندسة الحاسبات (BHI)
        ├── Projects.tsx                    # 3 مشاريع مميزة مع 3D Tilt على الديسكتوب
        ├── Contact.tsx                     # بطاقات التواصل + نموذج Formspree
        └── Footer.tsx                      # التذييل + روابط سريعة + زر الصعود للأعلى
```

### 1.3 تضخم التبعيات غير المستخدمة في `package.json`

يحتوي ملف `package.json` على عدد كبير جداً من الحزم المثبتة في `dependencies` و `devDependencies` دون أي استيراد لها في `src/` (على الأرجح متبقية من قالب `shadcn/ui` أولي):
- **26 حزمة `@radix-ui/react-*`** غير مستخدمة نهائياً (`accordion`, `alert-dialog`, `avatar`, `checkbox`, `dialog`, `dropdown-menu`, `popover`, `select`, `tabs`, `tooltip`, إلخ).
- **حزم UI وأدوات غير مستخدمة:** `recharts`, `zod`, `react-hook-form`, `@hookform/resolvers`, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `next-themes`, `react-day-picker`, `react-resizable-panels`, `vaul`, `clsx`, `tailwind-merge`, `class-variance-authority`.
- **أداة غير مستخدمة في `devDependencies`:** `kimi-plugin-inspect-react`.
- **الحزم المستخدمة فعلياً في `src/` فقط هي:** `react`, `react-dom`, `framer-motion`, `lucide-react`, `sonner` (+ أدوات البناء `vite`, `tailwindcss`, `typescript`, `eslint`, `gh-pages`).
- **الأثر:** ورغم أن Vite يقوم بعمل Tree-shaking وقت البناء، إلا أن بقاء هذه الحزم يضخّم `package-lock.json` (**323,711 bytes**)، ويطيل وقت `npm ci` في GitHub Actions، ويزيد سطح الثغرات الأمنية (`npm audit`). وكذلك `src/hooks/use-mobile.ts` غير مستورد في أي ملف.

---

## 2. تحليل التصميم والهوية البصرية (Design & UI/UX Audit)

### 2.1 لوحة الألوان ونظام التصميم (Color Palette & Design Tokens)

الموقع يتبنى أسلوب **Light Coastal / Medical-Tech Glassmorphism** (مستوحى من Material 3 Surface Hierarchy):

| الدور البصري | اللون (HEX) | الاستخدام الفعلي في الواجهة |
| :--- | :--- | :--- |
| **Background / Surface** | `#f5fafd` | خلفية جميع الأقسام الرئيسية وجسم الصفحة |
| **Surface Container Low** | `#eff4f7` | خلفية حقول الإدخال، التدرجات الثانوية، وحاويات الإبراز |
| **Surface Container** | `#e9eff1` | خلفية التذييل (`Footer`) ونهاية تدرج الـ Hero |
| **Primary (Deep Teal)** | `#00677d` | العناوين الفرعية، النصوص المميزة، وبداية التدرج الأساسي |
| **Primary Container (Cyan)** | `#00b4d8` | التوهج، النقاط الفاصلة، حدود التركيز، ونهاية التدرج |
| **Primary Fixed Dim** | `#4cd6fb` | لمعان شريط التحميل ونهاية الموجة الجيبية |
| **On-Surface (Ink)** | `#171c1f` | العناوين الرئيسية والنصوص الأساسية + خلفية شاشة البداية |
| **On-Surface Variant** | `#3d494d` | الفقرات الوصفية والروابط العادية |
| **Outline (Muted Gray)** | `#6d797e` | النصوص المساعدة، التواريخ، والتصنيفات الصغيرة |
| **Outline Variant (Border)** | `#bcc9ce` | حدود البطاقات الزجاجية وشريط التمرير |
| **Status / Success** | `emerald-500` / `#059669` | مؤشر التوفر (`Available for opportunities`) وشارة `Current` و`Verified` |

### 2.2 فحص التباين اللوني (WCAG 2.1 Contrast Audit)

تم حساب نسب التباين الدقيقة للأزواج اللونية المستخدمة في المشروع:

| زوج الألوان (Foreground / Background) | نسبة التباين | معيار WCAG AA (4.5:1 للنص العادي) | التقييم والأثر |
| :--- | :---: | :---: | :--- |
| `#171c1f` على `#f5fafd` | **16.34 : 1** | ✅ AAA | ممتاز جداً للعناوين والنصوص الأساسية |
| `#3d494d` على `#f5fafd` | **8.84 : 1** | ✅ AAA | ممتاز للفقرات والوصف |
| `#00677d` على `#f5fafd` | **6.17 : 1** | ✅ AA | قوي وواضح للعناوين الفرعية |
| `#00677d` على `#ffffff` | **6.49 : 1** | ✅ AA | ممتاز داخل البطاقات البيضاء |
| `#00414f` على `#e6f4f8` | **9.98 : 1** | ✅ AAA | ممتاز في شارات المهارات |
| `#0f766e` على `#e6f7f2` | **4.94 : 1** | ✅ AA | جيد في شارة `Verified` |
| `#6d797e` على `#ffffff` | **4.48 : 1** | ❌ يفشل بهامش بسيط | مستخدم بكثافة في نصوص `text-xs` و`text-sm` (يحتاج تغميقه إلى `#546065` مثلاً) |
| `#6d797e` على `#f5fafd` | **4.26 : 1** | ❌ **يفشل** | يقلل وضوح التواريخ والوصف الثانوي على الموبايل وتحت إضاءة قوية |
| `#ffffff` على `#00b4d8` | **2.46 : 1** | ❌ **يفشل** | بما أن `.gradient-bg` ينتهي بـ `#00b4d8`، فإن النصف السفلي/الأيمن من أزرار `Hire Me` و`View My Work` و`Send Message` يعاني من ضعف تباين مع النص الأبيض؛ وأشد في بطاقة `Weather App` المتدرجة نحو `#4cd6fb` |

### 2.3 ملاحظات التصميم والـ UX

1. **انفصام الثيم بين البداية والمحتوى + توثيق قديم:**
   - `SplashScreen.tsx` و`favicon.svg` مصممان بثيم **داكن سايبربانك (`#171c1f`)**، بينما الموقع بأكمله بعد الفتح **فاتح ومشرق (`#f5fafd`)**.
   - ملف `README.md` ما زال يصف الموقع بأنه *"polished dark interface"*، وهو وصف متبقٍ من نسخة قديمة قبل التحول للثيم الفاتح.
2. **فجوة في استغلال `tailwind.config.js`:**
   - ملف `tailwind.config.js` يعرّف نظام Tokens كامل (`surface-container-low`, `on-surface-variant`, `primary-fixed`, `shadow-glass`, إلخ) ويفعل `darkMode: ["class"]`، ولكن **المكونات لا تستخدم هذه الأسماء الدلالية تقريباً** وتعتمد على كتابة أكواد الـ HEX مباشرة (`bg-[#f5fafd]`, `text-[#171c1f]`, `border-[#bcc9ce]/60`). هذا يصعّب مستقبلاً إضافة Dark Mode أو تعديل لوحة الألوان مركزياً.
3. **غياب هوية العلامة التجارية (Brand Mark) في Navbar الديسكتوب:**
   - شريط التنقل (`Navigation.tsx`) في الديسكتوب يبدأ بالروابط مباشرة على اليسار وزر `Hire Me` على اليمين، بدون عرض اسم/شعار `Momen.` أو أيقونة `<M>` (الموجودة في `SplashScreen` و`Footer` و`favicon`).
4. **جمالية الـ Hero والموجة الجيبية (Wavy Spinner):**
   - نقطة تميز بصرية حقيقية: دالة `generateSineWavePath(120, 120, 104, 4, 20)` ترسم مسار SVG رياضي لموجة جيبية دائرية مستوحاة من Material 3 / Google Play تحيط بصورة البورتريه المفرغة `profile.png` بدون إطار، مما يمنح طابعاً احترافياً وفريداً.
5. **تكرار بصري في خلفيات الأقسام وتوحيد المسافات:**
   - جميع الأقسام تشارك خلفية `#f5fafd` مع تدرجات شعاعية خفيفة جداً (`rgba(0,180,216,0.06)`–`0.08`)، مما يجعل الانتقال بين `About` و`Skills` و`Experience` و`Certifications` و`Education` و`Projects` متشابهاً جداً في الإيقاع اللوني. استخدام درجات `surface-container-low` (`#eff4f7`) بالتبادل بين الأقسام (كما فعل `Footer` بـ `#e9eff1`) سيزيد الفصل البصري والوضوح.
   - اختلاف غير مبرر في الـ Padding الرأسي: `About`, `Skills`, `Experience`, `Projects`, `Contact` تستخدم `py-12 sm:py-28 lg:py-32` بينما `Certifications` و`Education` تستخدم `py-16 sm:py-24 lg:py-32`.
6. **تأثير التفاعل الزائف (Dead Clicks) في الشارات:**
   - في `Skills.tsx` (سطر 154) و`Projects.tsx` (سطر 238)، شارات المهارات والتقنيات تحمل `cursor-pointer` و`whileTap={{ scale: 0.95 }}` رغم عدم ارتباطها بأي حدث `onClick` أو فلترة، مما يوحي للمستخدم بأنها أزرار قابلة للضغط دون نتيجة.

---

## 3. تحليل المحتوى والنسخة النصية (Content & Copy Audit)

### 3.1 خريطة المحتوى عبر الأقسام

| القسم | الـ ID | المحتوى الفعلي |
| :--- | :--- | :--- |
| **Navigation** | — | 8 روابط (`Home`, `About`, `Skills`, `Experience`, `Certifications`, `Education`, `Projects`, `Contact`) + زر `Hire Me`. |
| **Hero** | `#home` | شارة `Available for opportunities`، اسم `Momen Salman`، مسمى `Mobile App Developer`، نبذة Flutter & Dart، إحصائيات (`2+ Years Experience`, `5+ Projects`, `3+ Certifications` قابل للضغط)، زر `View My Work`، زر `Download CV` (Google Drive)، 4 روابط تواصل + `ShareButton`. |
| **About** | `#about` | 3 فقرات تعرف به كـ Mobile App Developer وطالب هندسة حاسبات ومحلل بيانات Power BI، تكرار نفس الإحصائيات الثلاث (`2+`, `5+`, `3+`)، و4 بطاقات (`Mobile Development`, `Clean Architecture`, `Modern UI/UX`, `Data Analytics`). |
| **Skills** | `#skills` | 6 بطاقات × 3 مهارات = 18 مهارة: `Programming` (`C++`, `Dart`, `OOP`), `Mobile Dev` (`Flutter`, `Android`, `iOS`), `UI/UX Design` (`Figma`, `Prototyping`, `User Research`), `Data Analytics` (`Power BI`, `SQL`, `Visualization`), `Core Concepts` (`DSA`, `Networks`, `Embedded`), `Tools` (`Git`, `VS Code`, `Android Studio`). |
| **Experience** | `#experience` | 3 محطات تدريبية (Trainee): 1) `Cross-Platform Mobile Developer` في Hybrid Training Program (Alexandria، `Dec 2025 – Present`, حالي)، 2) `Data Analyst(Power BI)` في MCIT – "Tawar We Ghayar" (Remote، `Oct 2025`), 3) `Operations & Control Sector` في EETC (Ismailia، `Jul – Aug 2025`). |
| **Certifications** | `#certifications` | 3 شهادات لعام 2025: 1) `Cross-Platform Mobile Development` (Hybrid Training)، 2) `Web Data Analysis` (Microsoft Egypt & MCIT)، 3) `SCADA Systems & Control Engineering` (EETC). |
| **Education** | `#education` | `Bachelor of Computer Engineering` في `High Institute of Engineering and Technology (BHI)` — El Behira, Egypt (`2023 – 2027`) + 6 مواد أساسية + 3 إنجازات طلابية. |
| **Projects** | `#projects` | 3 مشاريع: 1) **Khaleek Momen** (تطبيق منشور على Google Play، بدون GitHub)، 2) **Weather App** (GitHub فقط + صورة Unsplash)، 3) **IOT Controller** (GitHub فقط + صورة محلية). |
| **Contact** | `#contact` | 5 بطاقات (`Email`, `WhatsApp`, `Phone`, `Location: Red Sea, Egypt`, `LinkedIn`) + بطاقة `Spread the Word` للمشاركة + نموذج تواصل مربوط بـ Formspree. |
| **Footer** | — | شعار `Momen.`، وصف مختصر، 8 روابط تنقل، 4 أيقونات تواصل + زر مشاركة، نص حقوق النشر `© 2025`، وزر `Back to top`. |

### 3.2 تناقضات وفجوات المحتوى المكتشفة

1. **🚨 تضارب رقم الواتساب (خطأ حرج):**
   - في الواجهة المرئية (`Hero.tsx:260`, `Contact.tsx:19,26`, `Footer.tsx:20`): الرقم هو **`+20 11 01029309`** (`https://wa.me/201101029309`).
   - في `index.html:69` داخل الـ JSON-LD Schema (`sameAs`): الرقم هو **`https://wa.me/201016839352`**! يجب توحيد الرقم فوراً حتى لا توجه محركات البحث والذكاء الاصطناعي المستخدمين لرقم قديم أو خاطئ.
2. **فجوة بين المهارات المعلنة للـ SEO والمهارات المعروضة للمستخدم:**
   - الـ Schema في `index.html` (`knowsAbout`) والشهادات والمشاريع تذكر تقنيات سوق عمل قوية جداً مثل: **`BLoC Pattern`, `Provider`, `Clean Architecture`, `Hive Database`, `Firebase`, `Supabase`, `REST APIs`**.
   - قسم `Skills.tsx` لا يذكر أياً من هذه التقنيات السبع! ويقتصر في `Mobile Dev` على (`Flutter`, `Android`, `iOS`) فقط، مما يُظهر الملف الشخصي بمستوى أكاديمي أقل من مستواه الفعلي المنشور في التطبيقات.
3. **ادعاء `5+ Projects` مقابل عرض 3 مشاريع فقط:**
   - القسمان `Hero` و`About` يذكران `5+ Projects`، بينما قسم `Projects` يعرض 3 بطاقات فقط دون زر "عرض المزيد على GitHub". إضافة مشروعين آخرين أو رابط صريح لباقي المشاريع على GitHub يرفع المصداقية.
4. **صورة غير حقيقية لمشروع `Weather App`:**
   - مشروع `Khaleek Momen` و`IOT Controller` يستخدمان صور تطبيقات/أجهزة حقيقية من `public/`، بينما `Weather App` يستخدم صورة سحاب عامة من Unsplash (`w=2070`) وليس لقطة شاشة من واجهة التطبيق نفسه.
5. **سنة حقوق نشر قديمة وأخطاء تنسيق نصية:**
   - `Footer.tsx:128` يعرض `© 2025` رغم أن التحديثات والـ Sitemap وصلت إلى `2026`.
   - `Experience.tsx:22` يحتوي خطأ مسافة: `'Data Analyst(Power BI)'` بدلاً من `'Data Analyst (Power BI)'`.
   - `Projects.tsx:42` يستخدم `'IOT Controller'` بدلاً من الكتابة القياسية `'IoT Controller'`.
   - تكرار الإحصائيات (`2+`, `5+`, `3+`) في `Hero` ثم بعده مباشرة في `About` يعطي انطباعاً بالتكرار الحرفي؛ يمكن استبدال إحصائيات `About` بمقاييس مختلفة (مثل: `+100 قارئ في خليك مؤمن`، أو `تطبيق منشور على Google Play`، أو `تاريخ التخرج المتوقع 2027`).
6. **تعدد المواقع الجغرافية بدون توضيح:**
   - `Contact` يذكر `Red Sea, Egypt`، بينما `Education` يذكر `El Behira, Egypt`، و`Experience` يذكر `Alexandria` و`Ismailia`. هذا طبيعي كطالب من البحر الأحمر يدرس بالبحيرة ويتدرب بالإسكندرية والإسماعيلية، لكن إضافة جملة صغيرة في `About` توضح ذلك تمنع الحيرة لدى مسؤولي التوظيف الدوليين.
7. **روابط CV والتواصل:**
   - رابط السيرة الذاتية في `Hero.tsx:93` يشير إلى Google Drive خارجي (`view?usp=drive_link`)؛ إذا تغيرت صلاحيات الملف أو حُدثت النسخة يتعطل الرابط، كما أن `Download CV` يفتح تبويب معاينة Google Drive وليس تنزيلاً مباشراً.
   - الشهادات في `Certifications.tsx` تحمل شارة `Verified` ولكن لا تحتوي روابط تحقق خارجية (Credential URL / PDF / Certificate ID) لإثبات التوثيق فعلياً.

---

## 4. التحليل التقني والأخطاء البرمجية (Code Quality, Lint & Bugs)

### 4.1 نتائج فحص الـ TypeScript والـ ESLint الفعلية

- **`npx tsc -b --noEmit`:** ينجح (`Exit code 0`).
- **`npm run lint`:** **يفشل بـ 10 أخطاء (`Exit code 1`)**:

| الملف | السطور | نوع الخطأ | التفاصيل |
| :--- | :---: | :--- | :--- |
| `src/components/CustomCursor.tsx` | 13, 14, 16, 17, 20, 21, 23 | `react-hooks/rules-of-hooks` (7 أخطاء) | استدعاء `if (isTouchDevice) return null;` في السطر 9–11 **قبل** استدعاء `useState`, `useMotionValue`, `useSpring`, و`useEffect`! |
| `src/sections/Contact.tsx` | 78 | `@typescript-eslint/no-unused-vars` | متغير `error` داخل `catch (error)` معرف وغير مستخدم. |
| `src/sections/Hero.tsx` | 348 | `@typescript-eslint/no-explicit-any` | معامل `icon: any` في `SocialLink`. |
| `src/sections/Projects.tsx` | 110 | `@typescript-eslint/no-explicit-any` | معامل `project: any` في `ProjectCard`. |

### 4.2 أخطاء برمجية ومنطقية مكتشفة في الكود

1. **تسرب ذاكرة (`Memory Leak`) وتراكم Listeners في `CustomCursor.tsx` (السطور 49–60):**
   - يتم تسجيل `document.addEventListener('mouseleave', ...)` و`document.addEventListener('mouseenter', ...)` داخل `useEffect` دون إزالتهما في دالة الـ cleanup!
   - الأسوأ أن `[isVisible, cursorX, cursorY]` موجود في dependency array، ما يعني أن كل دخول أو خروج للماوس يعيد تشغيل `useEffect` ويضيف Listeners جديدة متراكمة على `document`.
   - علاوة على ذلك، حالة `isVisible` لا تُستخدم أصلاً في الـ JSX لإخفاء المؤشر!
2. **خطأ SVG حرج في `public/favicon.svg` (السطور 4–19):**
   - الملف يستخدم صيغة React JSX (`stopColor="#00677d"`) بدلاً من صيغة SVG القياسية (`stop-color="#00677d"`). المتصفحات تتجاهل `stopColor` في ملفات `.svg` المستقلة وتعرض نقاط التدرج باللون **الأسود (`#000000`)**!
   - كذلك `index.html:7` يستخدم `<link rel="apple-touch-icon" href="/favicon.svg?v=2" />`، ونظام iOS/Safari لا يدعم SVG كأيقونة `apple-touch-icon` (يتطلب PNG بمقاس `180×180`).
3. **أخطاء في `Contact.tsx`:**
   - **بطاقة الموقع (`Location`)** في السطر 33 تستخدم `href: '#'` داخل `<motion.a>`؛ الضغط على "Red Sea, Egypt" يُعيد المتصفح لأعلى الصفحة (`#`) بدون داعٍ!
   - السطران 76 و79 يستخدمان `alert(...)` التقليدية في المتصفح عند فشل الإرسال، رغم أن مكتبة `sonner` (`toast`) مثبتة ومفعّلة بالفعل في `App.tsx` وتُستخدم في `ShareButton.tsx`.
   - السطر 285 يعرض أيقونة `<Send>` في حالة النجاح (`Sent Successfully!`) بدلاً من `<CheckCircle2>` أو `<Check>`.
4. **أخطاء في `Navigation.tsx`:**
   - السطر 64 يستخدم `sm:h-18`، وهو كلاس **غير موجود في Tailwind v3** (الارتفاع القياسي ينتقل من `h-16` إلى `h-20`)، لذا يتم تجاهله تماماً.
   - السطران 22–40 يربطان `handleScroll` المباشر على `window` بدون `requestAnimationFrame` أو throttle، وبمنطق `rect.top <= 150` الذي قد يفشل في تفعيل تبويب `Contact` إذا كانت الشاشة طويلة وكان أعلى قسم Contact لم يصل إلى `150px` من الأعلى عند الوصول لقاع الصفحة.
   - السطر 110: زر فتح/إغلاق القائمة في الموبايل يفتقر إلى `aria-label` و`aria-expanded`.
5. **أخطاء وملاحظات في `Projects.tsx`:**
   - زر المعاينة العائم في أعلى يمين الكارت (السطور 202–211) يفتقر إلى `target="_blank"`, `rel="noopener noreferrer"`, و`aria-label` (على عكس الزر السفلي الذي يحتويها)، كما يظهر فقط عند hover (`opacity-0 group-hover:opacity-100`) ولا يظهر مع التركيز بلوحة المفاتيح (`group-focus-within:opacity-100`)، ويكرر نفس رابط Google Play الموجود بالأسفل.
6. **خلل هندسي طفيف في `Experience.tsx` + كود ميت في `Certifications.tsx`:**
   - في `Experience.tsx` (السطور 111–128): عرض العمودين `w-[calc(50%-2rem)]` مع `gap-8` (2rem مرتين) وقطر النقطة `w-4` (1rem) يجعل المجموع `100% + 1rem`، مما يزيح نقطة التايملاين `8px` عن الخط العمودي المتمركز في `left-1/2` على شاشات الديسكتوب.
   - في `Certifications.tsx:62,73`: تعريف `const ref = useRef(null)` وربطه بالـ header دون استخدام `useInView` (كود زائد غير مستخدم لأن القسم يعتمد على `whileInView`).
7. **إعدادات `eslint.config.js`:**
   - السطر 9 يتجاهل `['dist']` فقط بدلاً من `['dist', 'docs']`، رغم أن `docs` هو مجلد البناء الفعلي في `vite.config.ts`.

---

## 5. تحليل الأداء والأصول (Performance & Core Web Vitals)

### 5.1 العوائق المؤثرة على السرعة

1. **شاشة البداية تحجب DOM الموقع بالكامل (`App.tsx` + `SplashScreen.tsx`):**
   - في `App.tsx:19-25`، يبدأ `isLoading = true` ولا يتم تركيب (`mount`) محتوى الموقع (`<Navigation />`, `<Hero />`, `<main>`) إطلاقاً إلا بعد انتهاء `SplashScreen`:
     - العداد من 0 إلى 100 (+4 كل 25ms) ≈ `625ms`
     - `openTimer` (`150ms`) + `completeTimer` (`850ms`) = `~1.48 ثانية` قبل بدء تحميل المكونات وظهور `Hero`!
   - **الحل الهندسي الأفضل:** تركيب `<main>` فوراً في الخلفية من اللحظة الأولى، وعرض `SplashScreen` كطبقة علوية (`fixed inset-0 z-50`) تختفي ثم تُزال، مع تقصير مدتها أو عرضها مرة واحدة لكل جلسة (`sessionStorage`)، وبذلك يتحسن LCP وتُقرأ العناصر فوراً.
2. **أحجام الصور غير محسنة (`public/`):**

| الصورة | الأبعاد الحالية | الحجم الحالي | الحجم المعروض على الشاشة | التوصية |
| :--- | :---: | :---: | :--- | :--- |
| `profile.png` | `1200×1511` | **1.05 MB** (`1,100,139 B`) | دائرة بحد أقصى `384×384` (ديسكتوب) و`160×160` (موبايل) | تحويل إلى **WebP شفاف** بمقاس `~768×967` (2x Retina) سيخفض الحجم إلى أقل من ~100 KB (**توفير ~90%**). |
| `khaleek-momen.jpg` | `1024×1024` | **349.4 KB** (`357,816 B`) | كارت بارتفاع `176px`–`224px` | تحويل إلى **WebP** بمقاس `800×800` أو `800×500`. |
| `iot-controller.jpg` | `1024×1024` | **187.2 KB** (`191,732 B`) | كارت بارتفاع `176px`–`224px` | تحويل إلى **WebP** بمقاس متناسب. |
| صورة Weather App | خارجية `w=2070` | تحميل خارجي من Unsplash | كارت بارتفاع `176px`–`224px` | استبدالها بلقطة شاشة محلية محسّنة للتطبيق بصيغة WebP. |

3. **تحميل خط `Inter` بطريقة تحجب الرندر:**
   - في `src/index.css:1`: `@import url('https://fonts.googleapis.com/...')` يجبر المتصفح على تحميل ملف CSS الرئيسي أولاً ثم انتظار طلب شبكة ثانٍ للخطوط. يُفضل نقلها إلى `index.html` باستخدام `<link rel="preconnect" href="https://fonts.googleapis.com">` و`<link rel="stylesheet">`.
4. **ثغرة في تحسينات الموبايل داخل `src/index.css`:**
   - السطور `122–126` تطبق `content-visibility: auto; contain-intrinsic-size: 1px 650px;` على `#about, #skills, #experience, #projects, #contact`، لكنها **نسيت إضافتي `#certifications` و`#education`**!
5. **نقص دعم `prefers-reduced-motion`:**
   - لا يوجد أي التفاف بـ `<MotionConfig reducedMotion="user">` في `App.tsx`، ولا قواعد `@media (prefers-reduced-motion: reduce)` للانيميشنز المستمرة (`.wavy-spinner-rotate`, `.wavy-progress-circle`, `.animate-pulse`).
6. **أداء البناء والنشر:**
   - ملف JS الناتج (`docs/assets/index-DKWnlTyR.js`) حجمه `432.18 KB` غير مضغوط (واحد للجميع بدون `manualChunks`).
   - وجود مجلد `dist/` محلي غير مستخدم إلى جانب `docs/` لأن `vite.config.ts` يبني في `docs/`.

---

## 6. تحليل الـ SEO والـ AEO (محركات البحث والذكاء الاصطناعي)

### نقاط القوة الحالية
- **عنوان ووصف مدروسان (`index.html:11-16`):** طول الوصف 154 حرفاً (مُحسن لمدقق Bing)، مع `canonical` و`robots` شامل (`max-image-preview:large`).
- **Schema.org `@graph` غني جداً (`index.html:36-158`):** يربط بين `Person` (`Momen Salman` + أسماء بديلة بالعربية والإنجليزية)، `SoftwareApplication` (`Khaleek Momen`), `WebSite`, و`ProfilePage` مع شهادات `hasCredential`.
- **دعم جيد للأرشفة:** وجود `robots.txt` و`sitemap.xml` (بإضافة الصور الثلاث) و`CNAME`.

### الثغرات والملاحظات
1. **رقم الواتساب في JSON-LD (`201016839352`) مختلف عن الموقع (`201101029309`).**
2. **صورة Open Graph (`og:image`):** تستخدم `profile.jpg` بأبعاد `1200×1511` (نسبة طولية 4:5)، بينما المواصفات القياسية لـ Facebook/LinkedIn/X (`summary_large_image`) هي **`1200×630`** (أفقية 1.91:1) لمنع قص الرأس أو الحواف عند مشاركة الرابط.
3. **الأرشفة الأولية (CSR vs Pre-rendering):**
   - محركات البحث التي لا تنفذ JS (أو تنتظر وقتاً قصيراً) لا ترى إلا الـ `<h1>` المخفي داخل `<div id="root">` بدون نص السيرة أو المشاريع أو الشهادات.
   - يمكن استخدام **Pre-rendering** بسيط وقت البناء (أو على الأقل إظهار `<main>` فوراً دون حجبه بـ `isLoading`).
4. **ملفا تحقق Google Search Console في `public/`:**
   - يوجد ملفان مختلفان: `google6840bf375b48650d.html` و`googleb8c474e666f5c411.html` بالإضافة إلى `<meta name="google-site-verification" ... />`؛ يُنصح بمراجعة وإزالة ملف التحقق القديم غير المستخدم إن وجد.
5. **تاريخ `lastmod` في `sitemap.xml`:** مكتوب يدوياً `2026-09-29` ويجب تحديثه مع التعديلات الجوهرية.

---

## 7. خطة التحسين حسب الأولوية (Prioritized Action Plan)

### 🔴 أولوية قصوى (P0 — إصلاحات فورية وأخطاء حرجة)
1. **توحيد رقم الهاتف/الواتساب:** التحقق من الرقم المعتمد (`+20 11 01029309` أم `201016839352`) وتعديله في `index.html:69` أو في مكونات الواجهة (`Hero`, `Contact`, `Footer`).
2. **إصلاح `CustomCursor.tsx`:**
   - نقل التحقق `isTouchDevice` إلى ما بعد استدعاء الـ Hooks (أو داخل wrapper component) لإنهاء أخطاء `react-hooks/rules-of-hooks` السبعة.
   - إزالة تسرب `document.addEventListener('mouseleave'/'mouseenter')` وإصلاح مصفوفة التبعيات.
3. **إصلاح `npm run lint` بالكامل:**
   - إزالة `error` غير المستخدم في `Contact.tsx:78`.
   - استبدال `any` بأنواع صريحة (`LucideIcon` / `React.ComponentType<{ size?: number; className?: string }>` في `Hero.tsx:348`، وواجهة `Project` في `Projects.tsx:110`).
4. **إصلاح `public/favicon.svg`:** تغيير كل `stopColor` إلى `stop-color` حتى تظهر التدرجات اللونية الفعلية بدل اللون الأسود، وإضافة `apple-touch-icon.png` بمقاس `180×180`.
5. **إصلاح مشاكل UX السريعة في `Contact.tsx` و`Projects.tsx`:**
   - إزالة `href="#"` من بطاقة الموقع (`Red Sea, Egypt`) وتحويلها لـ `<div>` أو رابط خرائط.
   - استبدال `alert()` بـ `toast.error()` من `sonner`.
   - إضافة `target="_blank" rel="noopener noreferrer" aria-label` للزر العائم في `Projects.tsx` (أو إزالة تكراره).

### 🟡 أولوية عالية (P1 — رفع الجودة والأداء والتباين)
1. **عدم حجب `<main>` خلف `SplashScreen`:** عرض المحتوى الأساسي فوراً في الـ DOM مع وضع شاشة الترحيب كـ Overlay قصير (~600ms أو مرة واحدة بالجلسة) لتحسين LCP وSEO.
2. **ضغط وتحويل الصور لـ WebP:** تحويل `profile.png` (من `1.05 MB` إلى `< 100 KB`) وكذلك صور المشاريع، وإضافة لقطة شاشة حقيقية لمشروع `Weather App`.
3. **تحديث قسم `Skills.tsx`:** إضافة التقنيات الفعلية المذكورة في سيرتك والـ Schema (`BLoC`, `Provider`, `Clean Architecture`, `Hive`, `Firebase`, `Supabase`, `REST APIs`).
4. **تحسين التباين اللوني (WCAG AA):**
   - تغميق اللون الثانوي `#6d797e` إلى درجة تحقق `>= 4.5:1` (مثل `#525e63`).
   - تغميق الطرف الفاتح في تدرج الأزرار (أو جعل خلفية الأزرار ذات النص الأبيض أغمق من `#0086a3` بدلاً من `#00b4d8`).
5. **إمكانية الوصول (`a11y`) والـ Reduced Motion:**
   - تغليف التطبيق بـ `<MotionConfig reducedMotion="user">` وإضافة `@media (prefers-reduced-motion: reduce)` في `index.css`.
   - ربط `<label htmlFor="...">` بـ `id` في `Contact.tsx` وإضافة `aria-label` و`aria-expanded` لزر القائمة في `Navigation.tsx`.
   - إضافة `#certifications` و`#education` إلى قاعدة `content-visibility: auto` في `index.css`.
6. **تحديث النصوص وتوحيدها:** تصحيح `© 2026` في `Footer`، وتصحيح `Data Analyst (Power BI)` و`IoT Controller`، وتحديث `README.md` ليعكس التصميم الفاتح الحالي وقسم `Certifications`.

### 🟢 أولوية متوسطة (P2 — تحسين الهيكلة والصيانة طويلة المدى)
1. **تنظيف `package.json`:** حذف 41 حزمة غير مستخدمة في `dependencies` وحذف `src/hooks/use-mobile.ts` إن لم يُستخدم، وإضافة `'docs'` إلى `globalIgnores` في `eslint.config.js`.
2. **فصل البيانات عن العرض (`src/data/`):** نقل مصفوفات `projects`, `skills`, `experiences`, `certifications`, `education`, `contactInfo` إلى ملفات بيانات مستقلة في `src/data/` ليسهل تعديلها وتحديثها وتقليل تكرار الإحصائيات.
3. **تحسين التمييز البصري وتوحيد Tokens:** استخدام المتغيرات المعرفة في `tailwind.config.js` بدلاً من كتابة الـ HEX يدوياً، والمبادلة بين `#f5fafd` و`#eff4f7` لخلفيات الأقسام المتجاورة، مع إضافة شعار `Momen.` في Navbar الديسكتوب وإزالة `sm:h-18` غير الفعال.
4. **نقل Google Font إلى `index.html` وإضافة `og-image.png` (`1200×630`):** لتسريع تحميل الخط وتحسين معاينة مشاركة الرابط على المنصات الاجتماعية.
