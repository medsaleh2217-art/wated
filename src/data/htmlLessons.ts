import { Lesson } from '../types/curriculum';

export const htmlLessons: Lesson[] = [
  {
    id: 'html-01',
    trackId: 'html',
    order: 1,
    title: 'مقدمة في HTML وكيف يعمل الويب',
    englishTitle: 'Introduction to HTML & How Web Works',
    subtitle: 'الهيكل العظمي لصفحات الإنترنت وكيف يترجم المتصفح الكود',
    description: `لغة HTML هي اختصار لـ (HyperText Markup Language) وتعني لغة ترميز النص التشعبي. هي ليست لغة برمجة تقوم بالعمليات الحسابية، بل هي "لغة هيكلة وتوصيف" تحدد للمتصفح (مثل Chrome أو Safari) أين توجد العناوين، الفقرات، الصور، والأزرار.

تخيل صفحة الويب مثل بناء منزل:
• HTML هو الطوب والأعمدة والخرسانة (الهيكل).
• CSS هو الدهانات والستائر وتوزيع الإضاءة (الشكل والجماليات).
• JavaScript هو شبكة الكهرباء والمصعد والأبواب الذكية (الحركة والتفاعل).`,
    realWorldAnalogy: 'مثل الهيكل العظمي لجسم الإنسان؛ بدونه لا يمكن وضع العضلات (CSS) أو الأعصاب والحركة (JavaScript).',
    keyTakeaways: [
      'HTML هي حجر الأساس لأي موقع على الإنترنت بدون استثناء.',
      'الملف يبدأ دائماً بـ <!DOCTYPE html> لإخبار المتصفح بإصدار HTML5 الحديث.',
      'المتصفح يقرأ الكود من الأعلى للأسفل ويحوله لشجرة كائنات تسمى DOM.',
      'الملفات تحفظ بامتداد index.html.'
    ],
    animationType: 'html-browser-parser',
    codeExample: {
      html: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8">
    <title>صفحتي الأولى</title>
  </head>
  <body>
    <h1>مرحباً بكم في عالم الويب!</h1>
    <p>هذا أول سطر كود أكتبه بيدي.</p>
    <button>اضغط هنا</button>
  </body>
</html>`,
      css: `body {
  font-family: sans-serif;
  text-align: center;
  padding: 40px;
  background-color: #f1f5f9;
}
h1 {
  color: #1e293b;
}
button {
  background: #3b82f6;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}`,
      js: `const btn = document.querySelector('button');
btn.addEventListener('click', () => {
  alert('رائع! كود HTML الخاص بك يعمل بنجاح!');
});`
    },
    estimatedMinutes: 8,
    quizzes: [
      {
        id: 'q-html-1-1',
        question: 'ما هي الوظيفة الأساسية للغة HTML في تطوير المواقع؟',
        options: [
          'بناء الهيكل العظمي وتنظيم محتوى الصفحة',
          'تصميم الألوان والرسومات المتحركة المتقدمة',
          'الاتصال بقواعد البيانات وإجراء العمليات الحسابية',
          'حماية السيرفر من الهجمات الإلكترونية'
        ],
        correctIndex: 0,
        explanation: 'HTML هي لغة هيكلة (Markup) مسؤولة عن بناء وتوزيع العناصر مثل النصوص، الصور، والروابط.'
      },
      {
        id: 'q-html-1-2',
        question: 'ما هو دور السطر <!DOCTYPE html> في بداية الملف؟',
        options: [
          'يخبر المتصفح أن الصفحة تستخدم أحدث معايير HTML5',
          'يقوم بربط ملفات التنسيق CSS تلقائياً',
          'يقوم بإغلاق الموقع عند حدوث خطأ',
          'ينشئ قائمة الموقع الرئيسية'
        ],
        correctIndex: 0,
        explanation: 'إعلان <!DOCTYPE html> إلزامي في بداية الملف ليعرف المتصفح نمط العرض الصحيح ويتبع معيار HTML5 القياسي.'
      },
      {
        id: 'q-html-1-3',
        question: 'أي جزء من الصفحة يحتوي على البيانات الوصفية (Metadata) كعنوان التبويب وترميز الأحرف؟',
        options: [
          'عنصر <head>',
          'عنصر <body>',
          'عنصر <footer>',
          'عنصر <section>'
        ],
        correctIndex: 0,
        explanation: 'عنصر <head> يحتوي على معلومات الصفحة التي لا تظهر مباشرة داخل مساحة العرض (مثل العنوان، الكلمات المفتاحية، والخطوط).'
      }
    ]
  },
  {
    id: 'html-02',
    trackId: 'html',
    order: 2,
    title: 'تشريح الوسوم والخصائص (Tags & Attributes)',
    englishTitle: 'Anatomy of Tags & Attributes',
    subtitle: 'فهم وسم البداية، المحتوى، وسم النهاية والخصائص الإضافية',
    description: `يتكون كود HTML من "وسوم" (Tags). أغلب الوسوم تأتي في زوجين:
1. وسم البداية (Opening Tag): مثل <h1>
2. المحتوى (Content): النص أو العناصر الموجودة بالداخل
3. وسم النهاية (Closing Tag): مثل </h1> ويتميز بوجود شرطة مائلة (Slash /).

الخصائص (Attributes):
توضع الخصائص دائماً داخل وسم البداية، وتوفر معلومات أو إعدادات إضافية للعنصر بصيغة: name="value".
مثال: <a href="https://google.com" target="_blank">رابط</a>
هنا href هي الخاصية وقيمتها الرابط المطلوب، و target تحدد الفتح في تبويب جديد.`,
    realWorldAnalogy: 'العنصر مثل صندوق شحن: اسم الوسم هو نوع الصندوق، المحتوى هو ما بداخله، والخصائص هي بطاقة الشحن الملصقة بالخارج (الوزن، العنوان، الاتجاه).',
    keyTakeaways: [
      'تتكون العناصر عادة من: <tag>محتوى</tag>',
      'هناك وسوم ذاتية الإغلاق (Self-closing) مثل <img /> و <input /> لا تحتوي على نص داخلي.',
      'الخصائص تكتب داخل وسم البداية ولا تكتب أبداً في وسم النهاية.',
      'أشهر الخصائص العامة: class و id و title و style.'
    ],
    animationType: 'html-tag-anatomy',
    codeExample: {
      html: `<!-- مثال على وسم كامل بخصائص متعددة -->
<a href="https://example.com" target="_blank" class="nav-link" id="home-link">
  زيارة الموقع الرسمي
</a>

<!-- وسم ذاتي الإغلاق -->
<img src="https://picsum.photos/300/200" alt="صورة توضيحية طبيعية" width="300" />`,
      css: `.nav-link {
  display: inline-block;
  color: #2563eb;
  font-weight: bold;
  text-decoration: none;
  margin-bottom: 12px;
}
.nav-link:hover {
  text-decoration: underline;
}`,
      js: `// قراءة خصائص العنصر برمجياً
const link = document.getElementById('home-link');
console.log('وجهة الرابط:', link.getAttribute('href'));`
    },
    estimatedMinutes: 10,
    quizzes: [
      {
        id: 'q-html-2-1',
        question: 'أين يجب أن تُكتب الخصائص (Attributes) في عنصر HTML؟',
        options: [
          'داخل وسم البداية (Opening Tag)',
          'داخل وسم النهاية (Closing Tag)',
          'بين وسم البداية ووسم النهاية',
          'في سطر منفصل في نهاية الصفحة'
        ],
        correctIndex: 0,
        explanation: 'تكتب الخصائص حصراً داخل وسم البداية مباشرة بعد اسم الوسم وبمسافة فاصلة مثل: <p class="text">.'
      },
      {
        id: 'q-html-2-2',
        question: 'أي من العناصر التالية يعتبر وسماً ذاتي الإغلاق (Self-closing)؟',
        options: [
          '<img>',
          '<p>',
          '<h1>',
          '<div>'
        ],
        correctIndex: 0,
        explanation: 'عنصر <img> هو وسم ذاتي الإغلاق لأنه لا يحتوي على نص داخلي، بل يستورد الصورة عبر خاصية src.'
      },
      {
        id: 'q-html-2-3',
        question: 'ما هو الغرض من خاصية id في عناصر HTML؟',
        options: [
          'إعطاء معرف فريد ومميز للعنصر لا يتكرر في نفس الصفحة',
          'تغيير حجم خط النص تلقائياً',
          'تحويل العنصر إلى رابط تشعبي',
          'إخفاء العنصر عن المتصفح'
        ],
        correctIndex: 0,
        explanation: 'خاصية id تعطي العنصر هوية فريدة تماماً داخل المستند، مما يسهل استهدافه في CSS أو JavaScript.'
      }
    ]
  },
  {
    id: 'html-03',
    trackId: 'html',
    order: 3,
    title: 'العناوين والفقرات وتنسيق النصوص',
    englishTitle: 'Headings, Paragraphs & Text Formatting',
    subtitle: 'التسلسل الهرمي للنصوص من h1 إلى h6 وفقرات المحتوى',
    description: `تنظيم المحتوى المكتوب هو أهم خطوات تجربة المستخدم وتهيئة الموقع لمحركات البحث (SEO).

العناوين (Headings):
توفر لغة HTML ستة مستويات للعناوين من <h1> (الأهم والأكبر) إلى <h6> (الأصغر).
قاعدة ذهبية: الصفحة يجب أن تحتوي على عنوان <h1> واحد فقط يمثل الموضوع الرئيسي للصفحة، تليه العناوين الفرعية <h2> ثم <h3>.

الفقرات وتنسيق النصوص:
• <p>: لإنشاء فقرة نصية عادية.
• <strong>: لإبراز كلمة بأهمية دلالية (تظهر بخط عريض).
• <em>: لإعطاء تأكيد صوتي أو دلالي (تظهر بخط مائل).
• <mark>: لتظليل النص بلون أصفر كأنه قلم تمييز.
• <br>: لإنشاء سطر جديد بدون ترك مسافة فقرة.`,
    realWorldAnalogy: 'مثل صحيفة ورقية: المانشيت الرئيسي العريض (h1)، عناوين الأقسام الفرعية (h2)، عناوين المقالات (h3)، والنص المقروء العادي (p).',
    keyTakeaways: [
      'لا تستخدم العناوين لتكبير حجم الخط فقط؛ استخدمها لترتيب المعنى الهرمي.',
      'عنصر <strong> يعطي دلالة للأجهزة القارئة ومحركات البحث وليس مجرد مظهر عريض.',
      'عنصر <p> يضيف تلقائياً مسافة رأسية قبل وبعد الفقرة لعزل الأفكار.'
    ],
    animationType: 'html-headings',
    codeExample: {
      html: `<article>
  <h1>دليلك الشامل لتعلم البرمجة</h1>
  <p>البرمجة هي <strong>مهارة العصر</strong> التي تفتح أمامك آفاقاً واسعة من الإبداع والعمل الحر.</p>

  <h2>1. البداية مع تطوير الويب</h2>
  <p>يعتبر تطوير الويب المدخل الأنسب للمبتدئين نظراً لسرعة رؤية النتائج على الشاشة.</p>

  <h3>أ. الخطوة الأولى: HTML</h3>
  <p>تعلم كيف تصنع هيكل موقعك بنفسك، وتذكر دائماً: <mark>الممارسة اليومية هي السر</mark>.</p>
</article>`,
      css: `article {
  max-width: 650px;
  line-height: 1.8;
  color: #334155;
}
h1 { color: #0f172a; font-size: 28px; margin-bottom: 12px; }
h2 { color: #1e3a8a; font-size: 22px; margin-top: 24px; }
h3 { color: #2563eb; font-size: 18px; margin-top: 16px; }
mark { background: #fef08a; padding: 2px 6px; border-radius: 4px; }`,
      js: `// عد العناوين والفقرات في الصفحة
const headings = document.querySelectorAll('h1, h2, h3');
console.log('عدد العناوين التوضيحية في المقال:', headings.length);`
    },
    estimatedMinutes: 9,
    quizzes: [
      {
        id: 'q-html-3-1',
        question: 'كم عنوان <h1> يُفضل استخدامه في الصفحة الواحدة بحسب معايير SEO؟',
        options: [
          'عنوان واحد فقط يعبر عن موضوع الصفحة الأساسي',
          'خمسة عناوين على الأقل',
          'لا توجد قاعدة، يمكن استخدام أي عدد',
          'يُمنع استخدام h1 ويجب البدء بـ h2'
        ],
        correctIndex: 0,
        explanation: 'القاعدة القياسية هي استخدام <h1> واحد فقط لكل صفحة ليمثل عنوان المقال أو الصفحة الرئيسية لمحركات البحث وقارئات الشاشة.'
      },
      {
        id: 'q-html-3-2',
        question: 'ما الفرق بين وسم <strong> ووسم <p>؟',
        options: [
          '<strong> لإبراز كلمة هامة دلالياً، بينما <p> يمثل فقرة نصية كاملة',
          '<p> يقوم بحفظ النص في قاعدة البيانات',
          '<strong> مخصص فقط للروابط التشعبية',
          'كلاهما يؤدي نفس الغرض تماماً'
        ],
        correctIndex: 0,
        explanation: 'وسم <p> ينشئ بلوك فقرة نصية، بينما <strong> هو عنصر سطر (inline) يبرز كلمة معينة بأهمية عالية.'
      },
      {
        id: 'q-html-3-3',
        question: 'أي وسم يُستخدم للنزول لسطر جديد دون إنشاء فقرة جديدة؟',
        options: [
          '<br>',
          '<hr>',
          '<span>',
          '<next>'
        ],
        correctIndex: 0,
        explanation: 'وسم <br> (Break Line) يقوم بكسر السطر الحالي والبدء في سطر جديد مباشرة بدون هوامش فقرة.'
      }
    ]
  },
  {
    id: 'html-04',
    trackId: 'html',
    order: 4,
    title: 'الروابط التشعبية والصور والوسائط',
    englishTitle: 'Links, Images & Multimedia',
    subtitle: 'ربط الصفحات وإضافة الصور مع خاصية alt والفيديو',
    description: `الويب قائم على فكرة الروابط التشعبية (Hyperlinks) التي تربط صفحات العالم ببعضها.

الروابط التشعبية (Links):
نستخدم وسم <a> وتعتبر خاصية href هي الأهم لأنها تحدد الوجهة:
• رابط خارجي: href="https://example.com"
• رابط داخلي: href="about.html"
• فتح في نافذة جديدة: target="_blank"

الصور (Images):
نستخدم وسم <img> وهو وسم ذاتي الإغلاق يحتاج خاصيتين رئيسيتين:
• src (المصدر): مسار الصورة أو رابطها.
• alt (النص البديل): نص يصف الصورة وهو إلزامي للوصولية (Accessibility) ويظهر إذا فشل تحميل الصورة.` ,
    realWorldAnalogy: 'الرابط مثل باب سحري ينقلك لغرفة أخرى فور لمسه، والصورة مع النص البديل (alt) مثل صورة معلقة يقرأها الكفيف عبر وصف صوتي دقيق.',
    keyTakeaways: [
      'خاصية alt في الصور ليست اختيارية؛ هي ضرورية لضعاف البصر ولتصنيف محركات البحث.',
      'استخدم rel="noopener noreferrer" عند استخدام target="_blank" لحماية أمان موقعك.',
      'يمكنك جعل الصورة رابطاً بالنقر عبر وضع <img> داخل <a>.'
    ],
    animationType: 'html-media',
    codeExample: {
      html: `<!-- رابط مع نافذة مستقلة -->
<p>تعلم المزيد من خلال 
  <a href="https://developer.mozilla.org" target="_blank" rel="noopener">
    موسوعة MDN العالمية
  </a>
</p>

<!-- صورة كاملة الإعدادات مع النص البديل -->
<figure>
  <img 
    src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500" 
    alt="حاسوب محمول يعرض شاشة كود برمجي على مكتب خشبي"
    width="500"
    height="300"
    loading="lazy"
  />
  <figcaption>بيئة عمل المطور العصري</figcaption>
</figure>`,
      css: `figure {
  margin: 0;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  max-width: 500px;
}
img {
  width: 100%;
  height: auto;
  display: block;
}
figcaption {
  padding: 10px 16px;
  background: #f8fafc;
  font-size: 14px;
  color: #64748b;
  text-align: center;
}`,
      js: `// التحقق من وجود النص البديل لكل الصور
const images = document.querySelectorAll('img');
images.forEach(img => {
  if (!img.alt) {
    console.warn('تنبيه: الصورة التالية تفتقد لخاصية alt:', img.src);
  }
});`
    },
    estimatedMinutes: 10,
    quizzes: [
      {
        id: 'q-html-4-1',
        question: 'ما هي أهمية خاصية alt في وسم الصور <img>؟',
        options: [
          'وصف الصورة لضعاف البصر ومحركات البحث ولتظهر عند فشل التحميل',
          'تغيير أبعاد الصورة بدون استخدام CSS',
          'تحميل الصورة بسرعة مضاعفة من السيرفر',
          'تشغيل صوت عند المرور فوق الصورة'
        ],
        correctIndex: 0,
        explanation: 'خاصية alt توفر نصاً بديلاً يصف الصورة، وتعتبر أساسية للوصولية (Screen Readers) وتهيئة SEO.'
      },
      {
        id: 'q-html-4-2',
        question: 'كيف تجعل رابط <a> يفتح في نافذة أو تبويب جديد؟',
        options: [
          'إضافة الخاصية target="_blank"',
          'إضافة الخاصية window="new"',
          'إضافة الخاصية open="tab"',
          'استخدام وسم <newtab>'
        ],
        correctIndex: 0,
        explanation: 'الخاصية target="_blank" تخبر المتصفح بفتح الرابط التشعبي في تبويب جديد أو نافذة مستقلة.'
      },
      {
        id: 'q-html-4-3',
        question: 'ما هو الوسم الصحيح لتضمين مقطع فيديو في HTML5؟',
        options: [
          '<video controls src="movie.mp4"></video>',
          '<movie play="movie.mp4"></movie>',
          '<media type="video"></media>',
          '<player src="movie.mp4"></player>'
        ],
        correctIndex: 0,
        explanation: 'وسم <video> هو الوسم القياسي المدعوم في HTML5 مع خاصية controls لإظهار أزرار التشغيل والتحكم في الصوت.'
      }
    ]
  },
  {
    id: 'html-05',
    trackId: 'html',
    order: 5,
    title: 'القوائم والجداول (Lists & Tables)',
    englishTitle: 'Lists & Tables',
    subtitle: 'تنظيم البيانات بالقوائم المرتبة وغير المرتبة وجداول البيانات',
    description: `تنظيم المعلومات يجعلها سريعة القراءة والفهم للمستخدم.

القوائم في HTML:
1. قوائم غير مرتبة (Unordered List - <ul>): تظهر بعلامات نقطية (bullet points)، وتستخدم غالباً في قوائم التنقل (Navbar).
2. قوائم مرتبة (Ordered List - <ol>): تظهر مرقمة (1, 2, 3...) للمهام والخطوات المتسلسلة.
العناصر بداخل أي قائمة تكتب بوسم <li> (List Item).

جداول البيانات (Tables):
تستخدم لعرض البيانات الرقمية أو المقارنات (وليس لتصميم شكل الموقع):
• <table>: الصندوق الحاوي للجدول.
• <tr>: سطر الجدول (Table Row).
• <th>: خلية رأس الجدول (تكون بخط عريض ومميز).
• <td>: خلية بيانات عادية (Table Data).`,
    realWorldAnalogy: 'القائمة المرتبة مثل وصفة طبخ (الخطوة 1 ثم 2 ثم 3)، والجدول مثل جدول مباريات كرة القدم أو كشف الدرجات.',
    keyTakeaways: [
      'القوائم <ul> و <ol> لا يجب أن تحتوي على أبناء مباشرين سوى وسوم <li>.',
      'الجداول مخصصة حصراً للبيانات المجدولة (Tabular Data) ولا تستخدم لهندسة مظهر الصفحة.',
      'استخدم <thead> و <tbody> لتنظيم أجزاء الجدول الكبيرة.'
    ],
    animationType: 'html-lists-tables',
    codeExample: {
      html: `<!-- قائمة غير مرتبة لخطوات التعلم -->
<h3>مسار المطور:</h3>
<ul>
  <li>تعلم أساسيات HTML5</li>
  <li>إتقان تنسيق CSS3 و Flexbox</li>
  <li>فهم منطق JavaScript والـ DOM</li>
</ul>

<!-- جدول مقارنة بسيط -->
<table border="1">
  <thead>
    <tr>
      <th>اللغة</th>
      <th>الدور الأساسي</th>
      <th>الصعوبة</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML</td>
      <td>الهيكل والبناء</td>
      <td>سهل ومباشر</td>
    </tr>
    <tr>
      <td>CSS</td>
      <td>التصميم والألوان</td>
      <td>ممتع وتجريبي</td>
    </tr>
  </tbody>
</table>`,
      css: `table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
}
th, td {
  padding: 10px 14px;
  border: 1px solid #cbd5e1;
  text-align: right;
}
th {
  background-color: #f1f5f9;
  color: #0f172a;
}`,
      js: `// حساب عدد الصفوف في الجدول
const rows = document.querySelectorAll('table tbody tr');
console.log('عدد صفوف البيانات:', rows.length);`
    },
    estimatedMinutes: 9,
    quizzes: [
      {
        id: 'q-html-5-1',
        question: 'ما هو الفرق بين وسوم <ul> و <ol>؟',
        options: [
          '<ul> قائمة نقطية غير مرتبة، بينما <ol> قائمة مرقمة متسلسلة',
          '<ul> للصور فقط و <ol> للنصوص',
          'لا يوجد أي فرق بينهما',
          '<ol> تعمل بدون وسوم <li>'
        ],
        correctIndex: 0,
        explanation: 'وسم <ul> ينشئ قائمة نقطية (Unordered)، بينما <ol> ينشئ قائمة رقمية متسلسلة تلقائياً (Ordered).'
      },
      {
        id: 'q-html-5-2',
        question: 'ما هو الوسم الذي يمثل كل عنصر داخل القائمة؟',
        options: [
          '<li>',
          '<item>',
          '<list>',
          '<point>'
        ],
        correctIndex: 0,
        explanation: 'وسم <li> يرمز إلى List Item وهو الحاوية لكل عنصر يوضع داخل <ul> أو <ol>.'
      },
      {
        id: 'q-html-5-3',
        question: 'ما هو الوسم المستخدم لتمثيل صف في الجدول؟',
        options: [
          '<tr>',
          '<td>',
          '<th>',
          '<row>'
        ],
        correctIndex: 0,
        explanation: 'وسم <tr> يرمز لـ Table Row ويقوم بإنشاء صف أفقي يحتوي على خلايا <td> أو <th>.'
      }
    ]
  },
  {
    id: 'html-06',
    trackId: 'html',
    order: 6,
    title: 'النماذج وحقول الإدخال (Forms & Inputs)',
    englishTitle: 'Forms & Input Controls',
    subtitle: 'استقبال بيانات المستخدم: النصوص، الأرقام، كلمات المرور وزر الإرسال',
    description: `النماذج (Forms) هي وسيلة التفاعل الأساسية لجمع البيانات من الزوار؛ مثل التسجيل، تسجيل الدخول، وإرسال الرسائل.

عنصر <form>:
هو الصندوق الحاوي للحقول، ويملك خاصيتين هامتين:
• action: رابط السيرفر الذي ستذهب إليه البيانات.
• method: طريقة الإرسال (GET لإرسال البيانات بالرابط، أو POST لإرسالها بشكل آمن ومخفي).

عناصر الإدخال الأساسية:
• <label>: لتسمية الحقل (ربطه بالمدخل عبر خاصية for و id يحسن الوصولية).
• <input type="text">: لإدخال اسم أو نص عادي.
• <input type="email">: يتحقق المتصفح تلقائياً من صحة صيغة الإيميل وجود @.
• <input type="password">: يخفي الحروف بنقاط لحماية السرية.
• <input type="checkbox">: لاختيار خيار أو أكثر.
• <input type="radio">: لاختيار خيار وحيد من بين مجموعة.
• <button type="submit">: زر إرسال النموذج.`,
    realWorldAnalogy: 'النموذج مثل استمارة ورقية في البنك أو المطار: كل سطر له تسمية (Label)، مكان مخصص للكتابة (Input)، وخاتم وتوقيع في النهاية للإرسال (Submit).',
    keyTakeaways: [
      'خاصية name في حقول الإدخال إلزامية لكي يستطيع السيرفر قراءة قيمة الحقل.',
      'ربط <label for="userId"> مع <input id="userId"> يسمح بالضغط على النص لتفعيل حقل الإدخال.',
      'خاصية required تمنع المستخدم من إرسال النموذج إذا كان الحقل فارغاً.'
    ],
    animationType: 'html-forms',
    codeExample: {
      html: `<form action="/api/register" method="POST" class="auth-form">
  <div>
    <label for="username">اسم المستخدم:</label>
    <input type="text" id="username" name="username" placeholder="مثال: أحمد" required />
  </div>

  <div>
    <label for="userEmail">البريد الإلكتروني:</label>
    <input type="email" id="userEmail" name="email" placeholder="name@domain.com" required />
  </div>

  <div>
    <label for="userPassword">كلمة المرور:</label>
    <input type="password" id="userPassword" name="password" minlength="8" required />
  </div>

  <button type="submit">إنشاء الحساب</button>
</form>`,
      css: `.auth-form {
  max-width: 320px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.auth-form input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  margin-top: 4px;
}
.auth-form button {
  background: #10b981;
  color: white;
  padding: 10px;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
}`,
      js: `// الاستماع لحدث إرسال النموذج ومنع إعادة تحميل الصفحة للتجربة
const form = document.querySelector('.auth-form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('تم استلام البيانات بنجاح في النموذج التجريبي!');
});`
    },
    estimatedMinutes: 11,
    quizzes: [
      {
        id: 'q-html-6-1',
        question: 'ما هي الخاصية التي تجعل حقل الإدخال إلزامياً ولا يمكن تجاوزه فارغاً؟',
        options: [
          'required',
          'mandatory',
          'important',
          'validate'
        ],
        correctIndex: 0,
        explanation: 'خاصية required البولينية تمنع المتصفح من إرسال النموذج وتظهر رسالة تنبيه إذا كان الحقل فارغاً.'
      },
      {
        id: 'q-html-6-2',
        question: 'ما نوع الإدخال المناسب لحقل كلمة المرور لإخفاء الحروف أثناء الكتابة؟',
        options: [
          'type="password"',
          'type="secret"',
          'type="hidden"',
          'type="code"'
        ],
        correctIndex: 0,
        explanation: 'النوع type="password" يقوم باستبدال الحروف بنقاط أو نجوم تلقائياً لحماية خصوصية وسرية المستخدم.'
      },
      {
        id: 'q-html-6-3',
        question: 'كيف نربط عنصر <label> بحقل الإدخال المقابل له بشكل صحيح؟',
        options: [
          'تطابق قيمة خاصية for في label مع قيمة خاصية id في input',
          'وضع نفس النص بالضبط في الاثنين',
          'استخدام كود JavaScript خاص',
          'وضع خاصية link في label'
        ],
        correctIndex: 0,
        explanation: 'عندما تكون قيمة for في التسمية مطابقة لقيمة id في الحقل، تصبح التسمية مرتبطة به وعند الضغط عليها يوضع المؤشر داخل الحقل.'
      }
    ]
  },
  {
    id: 'html-07',
    trackId: 'html',
    order: 7,
    title: 'الهيكل الدلالي الحديث (Semantic HTML)',
    englishTitle: 'Modern Semantic HTML',
    subtitle: 'تنظيم الصفحة بوسوم ذات معنى: header, nav, main, article, footer',
    description: `في الماضي كان المطورون يضعون كل شيء داخل وسوم <div class="header"> و <div class="footer"> غير المعبرة عن المعنى، وهو ما يسمى "Div Soup".

مع إطلاق HTML5، ظهرت الوسوم الدلالية (Semantic Tags) التي يوضح اسمها وظيفتها للمتصفح، محركات البحث (Google)، وقارئات الشاشة للمكفوفين.

أبرز الوسوم الدلالية:
• <header>: ترويسة الموقع أو المقال (تحتوي الشعار أو العنوان).
• <nav>: شريط روابط التنقل الرئيسية في الموقع.
• <main>: المحتوى الأساسي والفريد للصفحة (يوجد منه واحد فقط).
• <section>: قسم عام يجمع محتوى مترابطاً تحت موضوع واحد.
• <article>: مقال أو بطاقة مستقلة بذاتها يمكن مشاركتها خارج الصفحة.
• <aside>: شريط جانبي يحتوي روابط إضافية أو إعلانات جانبية.
• <footer>: تذييل الصفحة (حقوق الملكية، وسائل التواصل، روابط الدعم).`,
    realWorldAnalogy: 'الفرق بين كتاب مصنف بفصول وفهرس ومقدمة واضحة، وبين أوراق مبعثرة كلها بدون أسماء ولا عناوين.',
    keyTakeaways: [
      'الوسوم الدلالية ترفع تصنيف موقعك بشكل هائل في محركات البحث SEO.',
      'تساعد ذوي الاحتياجات الخاصة على التنقل في موقعك بسرعة عبر قارئات الشاشة.',
      'تجعل كودك نظيفاً وسهل الفهم والصيانة لأي مبرمج يقرأ مشروعك.'
    ],
    animationType: 'html-semantic',
    codeExample: {
      html: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<body>
  <header>
    <h2>أكاديمية وتد</h2>
    <nav>
      <a href="#html">HTML</a>
      <a href="#css">CSS</a>
      <a href="#js">JS</a>
    </nav>
  </header>

  <main>
    <article>
      <h1>مستقبل تطوير الويب</h1>
      <p>تتطور أدوات الويب يومياً لتصبح أسرع وأكثر مرونة للمطورين.</p>
    </article>

    <aside>
      <h4>مقالات ذات صلة</h4>
      <p>دليل تعلم جافاسكريبت الحديثة</p>
    </aside>
  </main>

  <footer>
    <p>جميع الحقوق محفوظة © 2026</p>
  </footer>
</body>
</html>`,
      css: `header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid #e2e8f0;
  padding: 12px 20px;
}
main {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  padding: 20px;
}
footer {
  text-align: center;
  border-top: 1px solid #e2e8f0;
  padding: 16px;
  color: #64748b;
}`,
      js: `// طباعة الهيكل الدلالي
console.log('عنصر المحتوى الرئيسي:', document.querySelector('main'));`
    },
    estimatedMinutes: 10,
    quizzes: [
      {
        id: 'q-html-7-1',
        question: 'ما هي الفائدة الكبرى لاستخدام عناصر Semantic HTML مقارنة بالاعتماد الكلي على <div>؟',
        options: [
          'تحسين الوصولية ومساعدة محركات البحث وقارئات الشاشة على فهم بنية المحتوى',
          'جعل الصفحة تعمل بدون كتابة كود CSS مطلقاً',
          'تسريع سرعة الإنترنت لدى المستخدم تلقائياً',
          'تلوين العناصر بألوان جذابة بدون تدخل'
        ],
        correctIndex: 0,
        explanation: 'الوسوم الدلالية تخبر المتصفحات والتقنيات المساعدة ومحركات البحث (SEO) بالمعنى الحقيقي لكل جزء من محتوى الصفحة.'
      },
      {
        id: 'q-html-7-2',
        question: 'أي وسم دلالي يجب أن يحتوي على شريط روابط التنقل الرئيسية للموقع؟',
        options: [
          '<nav>',
          '<menu-bar>',
          '<links>',
          '<navigate>'
        ],
        correctIndex: 0,
        explanation: 'عنصر <nav> مخصص بشكل قياسي لاحتواء مجموعات روابط التنقل الرئيسية في الموقع.'
      },
      {
        id: 'q-html-7-3',
        question: 'كم عنصر <main> يُسمح بوجوده في الصفحة الواحدة؟',
        options: [
          'عنصر واحد فقط يمثل المحتوى الرئيسي الفريد للصفحة',
          'عنصر في بداية كل فقرة',
          'ثلاثة عناصر على الأقل',
          'لا توجد قيود'
        ],
        correctIndex: 0,
        explanation: 'يجب أن تحتوي الصفحة على عنصر <main> واحد فقط لا يتكرر ليعبر عن المحتوى الفريد لتلك الصفحة بعيداً عن الهيدر والفوتر المتكررين.'
      }
    ]
  }
];
