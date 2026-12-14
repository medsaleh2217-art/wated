import { Lesson } from '../types/curriculum';

export const cssLessons: Lesson[] = [
  {
    id: 'css-01',
    trackId: 'css',
    order: 1,
    title: 'قواعد CSS ومحددات العناصر (Selectors)',
    englishTitle: 'CSS Rules, Syntax & Selectors',
    subtitle: 'بنية القاعدة التنسيقية واستهداف العناصر بالنوع، الكلاس، والمعرف',
    description: `لغة CSS (Cascading Style Sheets) هي المسؤولة عن المظهر الجمالي: الألوان، الخطوط، المسافات، وتوزيع العناصر.

تشريح قاعدة الـ CSS:
تتكون أي قاعدة من جزأين:
1. المحدد (Selector): يحدد "من" هو العنصر المستهدف (مثل h1 أو .button).
2. كتلة الإعلانات (Declaration Block): بين القوسين { } وتضم الخصائص وقيمها.
مثال:
p {
  color: blue;
  font-size: 16px;
}

أنواع المحددات الأساسية:
• محدد النوع (Type Selector): يحدد الوسم باسمه مثل p أو h1.
• محدد الصنف (Class Selector): يبدأ بنقطة مثل .card ويصلح لمجموعة عناصر.
• محدد المعرف (ID Selector): يبدأ بعلامة الشباك مثل #main-header ويصلح لعنصر فريد فقط.`,
    realWorldAnalogy: 'المحدد مثل مناداة شخص: محدد النوع كأنك تنادي "يا طالب"، والكلاس كأنك تنادي "فريق كرة السلة"، والمعرف كأنك تنادي بالرقم القومي للشخص.',
    keyTakeaways: [
      'الكلاس (.class) يمكن تكراره على أكثر من عنصر، بينما المعرف (#id) فريد لعنصر واحد.',
      'لكل إعلان في CSS نقطتان تفصل الخاصية عن القيمة وتنتهي بفاصلة منقوطة (;).',
      'مبدأ التعاقب (Cascading) يعني أن القواعد المكتوبة لاحقاً تطغى على القواعد السابقة عند تساوي القوة.'
    ],
    animationType: 'css-selectors',
    codeExample: {
      html: `<h1 id="brand-title">أكاديمية الويب</h1>
<p class="intro-text">مرحباً بكم في الدرس الأول من مسار التنسيق.</p>
<p class="intro-text highlight">هنا نتعلم كيفية استهداف العناصر باحترافية.</p>`,
      css: `/* استهداف بالمعرف ID */
#brand-title {
  color: #1e3a8a;
  font-size: 26px;
  border-bottom: 2px solid #e2e8f0;
  padding-bottom: 8px;
}

/* استهداف بالكلاس Class */
.intro-text {
  color: #475569;
  line-height: 1.6;
}

/* استهداف كلاس متعدد */
.highlight {
  background-color: #fef3c7;
  color: #92400e;
  padding: 4px 8px;
  border-radius: 4px;
}`,
      js: `// التحقق من فئات العناصر المستهدفة
const highlighted = document.querySelectorAll('.highlight');
console.log('عدد العناصر المميزة بالكلاس:', highlighted.length);`
    },
    estimatedMinutes: 9,
    quizzes: [
      {
        id: 'q-css-1-1',
        question: 'أي رمز نستخدمه لاستهداف عنصر بواسطة الصنف (Class) في CSS؟',
        options: [
          'رمز النقطة (.) مثل .card',
          'رمز الشباك (#) مثل #card',
          'علامة الدولار ($) مثل $card',
          'علامة التعجب (!) مثل !card'
        ],
        correctIndex: 0,
        explanation: 'في CSS نستخدم النقطة (.) قبل اسم الكلاس مثل .button لاستهداف جميع العناصر الحاملة لهذا الصنف.'
      },
      {
        id: 'q-css-1-2',
        question: 'إذا كان لديك عنصر يحمل معرّفاً #header وكلاساً .navbar وتعارض لون النص بينهما، لمن تكون الأولوية؟',
        options: [
          'للمعرّف #header لأن قوته النوعية (Specificity) أعلى بكثير من الكلاس',
          'للكلاس .navbar دائماً',
          'للعنصر الذي يأتي في ملف منفصل فقط',
          'يقوم المتصفح بإلغاء التنسيق تماماً'
        ],
        correctIndex: 0,
        explanation: 'المعرفات (IDs) تتمتع بوزن ونوعية (Specificity) أعلى من الأصناف (Classes)، ولذلك تطغى عليها عند التعارض.'
      },
      {
        id: 'q-css-1-3',
        question: 'ما هي العلامة التي يجب أن تنتهي بها كل خاصية وقيمة في كتلة إعلانات CSS؟',
        options: [
          'فاصلة منقوطة (;)',
          'نقطتان رأسيتان (:)',
          'فاصلة عادية (,)',
          'علامة يساوي (=)'
        ],
        correctIndex: 0,
        explanation: 'تنتهي كل تعليمة خاصية في CSS بالفاصلة المنقوطة (;) لإعلام المتصفح بانتهاء القيمة وبدء خاصية جديدة.'
      }
    ]
  },
  {
    id: 'css-02',
    trackId: 'css',
    order: 2,
    title: 'نموذج الصندوق (The CSS Box Model)',
    englishTitle: 'The CSS Box Model',
    subtitle: 'المحتوى (Content)، الحشوة (Padding)، الإطار (Border)، والهامش (Margin)',
    description: `كل عنصر تراه على صفحة الويب هو في حقيقته "صندوق مستطيل" يخضع لقواعد نموذج الصندوق (Box Model).

يتكون نموذج الصندوق من 4 طبقات متداخلة من الداخل للخارج:
1. المحتوى (Content): النص أو الصورة الفعليين (العرض width والارتفاع height).
2. الحشوة (Padding): المساحة الشفافة الفارغة *داخل* الصندوق بين المحتوى والإطار (تأخذ لون خلفية العنصر).
3. الإطار (Border): الخط المحيط الذي يلف الحشوة والمحتوى ويمكن تغيير سمكه ولونه وشكله.
4. الهامش (Margin): المساحة الفارغة *خارج* الصندوق التي تفصل العنصر عن العناصر المجاورة له (تكون شفافة دائماً).

الخاصية السحرية box-sizing:
• content-box (الافتراضي القديم): إذا حددت العرض 200px وأضفت padding 20px، سيصبح الحجم الإجمالي 240px!
• border-box (الحديث الموصى به دائماً): يجعل الحجم الإجمالي ثابتاً 200px ويخصم الـ padding من المساحة الداخلية.`,
    realWorldAnalogy: 'مثل لوحة فنية داخل برواز: الرسمة هي (Content)، الورق الأبيض المحيط بها داخل البرواز هو (Padding)، إطار البرواز الخشبي هو (Border)، والمسافة الفارغة بين اللوحة ولوحة أخرى على الحائط هي (Margin).',
    keyTakeaways: [
      'استخدم دائماً * { box-sizing: border-box; } لتفادي الحسابات المعقدة لأحجام العناصر.',
      'الـ Padding ينتمي لجسم العنصر ويأخذ لونه، بينما Margin مسافة خارجية شفافة طاردة للعناصر.',
      'يمكن تحديد اتجاهات الصندوق بالترتيب: أعلى، يمين، أسفل، يسار (مثل عقارب الساعة).'
    ],
    animationType: 'css-box-model',
    codeExample: {
      html: `<div class="card">
  <h3>بطاقة منتج</h3>
  <p>هذا العنصر يعبر بوضوح عن طبقات نموذج الصندوق في CSS.</p>
</div>`,
      css: `* {
  box-sizing: border-box;
}

.card {
  width: 280px;
  background-color: #ffffff;
  /* الحشوة الداخلية: 20 بكسل */
  padding: 20px;
  /* الإطار الخارجي: 2 بكسل بلون أزرق */
  border: 2px solid #3b82f6;
  border-radius: 12px;
  /* الهامش الخارجي: عزل البطاقة بمقدار 24 بكسل */
  margin: 24px auto;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}`,
      js: `// قياس الأبعاد الكلية للعنصر على الشاشة
const card = document.querySelector('.card');
console.log('العرض الإجمالي بالبكسل:', card.offsetWidth);`
    },
    estimatedMinutes: 11,
    quizzes: [
      {
        id: 'q-css-2-1',
        question: 'أي طبقة في نموذج الصندوق تقع مباشرة بين المحتوى (Content) والإطار (Border)؟',
        options: [
          'الحشوة الداخلية (Padding)',
          'الهامش الخارجي (Margin)',
          'الظل (Box-shadow)',
          'الخلفية (Background)'
        ],
        correctIndex: 0,
        explanation: 'الحشوة (Padding) هي المساحة الداخلية العازلة التي تفصل محتوى العنصر عن إطاره وتتأثر بلون خلفيته.'
      },
      {
        id: 'q-css-2-2',
        question: 'لماذا يُفضل المطورون ضبط الخاصية box-sizing: border-box؟',
        options: [
          'لأنها تجعل العرض الكلي للعنصر ثابتاً وتدرج الـ padding والإطار ضمنه بدلاً من تضخيمه',
          'لأنها تضيف إطاراً متحركاً ثلاثي الأبعاد',
          'لأنها تمنع ظهور شريط التمرير فقط',
          'لأنها تحول الخطوط إلى خطوط عربية'
        ],
        correctIndex: 0,
        explanation: 'خاصية border-box تضمن أن العرض والارتفاع المحددين يشملان الحشوة والإطار، مما يمنع انكسار تخطيط الصفحة.'
      },
      {
        id: 'q-css-2-3',
        question: 'إذا كتبت margin: 10px 20px; فكيف تُوزع هذه القيم على الاتجاهات؟',
        options: [
          '10px للأعلى والأسفل، و 20px لليمين واليسار',
          '10px لليمين، و 20px لليسار فقط',
          '10px للأعلى، و 20px للأسفل فقط',
          'تطبق عشوائياً حسب المتصفح'
        ],
        correctIndex: 0,
        explanation: 'عند وضع قيمتين للـ margin أو padding: القيمة الأولى تطبق رأسياً (أعلى وأسفل)، والثانية أفقياً (يمين ويسار).'
      }
    ]
  },
  {
    id: 'css-03',
    trackId: 'css',
    order: 3,
    title: 'الألوان والخطوط والخلفيات (Colors & Fonts)',
    englishTitle: 'Colors, Typography & Backgrounds',
    subtitle: 'أنظمة الألوان HEX و RGB والشفافية وتنسيق الخطوط الحديثة',
    description: `الألوان والطباعة هي الروح البصرية لموقعك التي تنقل شعور الاحترافية والراحة للقارئ.

أنظمة كتابة الألوان في CSS:
1. الأسماء المباشرة: مثل red, blue, tomato (محدودة وبسيطة).
2. النظام الست عشري (HEX): يبدأ برمز الشباك، مثل #2563eb (الأكثر انتشاراً في التصميم).
3. نظام RGB و RGBA: مثل rgb(37, 99, 235) حيث تمثل القيم درجات الأحمر والأخضر والأزرق (من 0 إلى 255). حرف A يعني Alpha ويحدد الشفافية من 0 (شفاف تماماً) إلى 1 (معتم).
4. نظام HSL: يحدد تدرج اللون (Hue)، التشبع (Saturation)، والإضاءة (Lightness).

تنسيق الخطوط والطباعة:
• font-family: اسم الخط ونوع الخط البديل (Fallback font).
• font-size: حجم الخط (rem و px).
• font-weight: سمك الخط (400 للعادي، 700 للعريض).
• line-height: ارتفاع السطر ومسافة الراحة بين الأسطر.`,
    realWorldAnalogy: 'نظام RGB مثل خلط ألوان الإضاءة في المسرح، و font-family مثل اختيار القلم المناسب (ريشة خط عربي، أو قلم جاف عصري).',
    keyTakeaways: [
      'استخدم وحدة rem للأحجام لأنها تتجاوب تلقائياً مع تفضيلات حجم خط نظام المستخدم.',
      'اضبط دائماً line-height بنسبة مريحة (حوالي 1.6 للنصوص العربية) لمنع تلاصق الحروف.',
      'تأكد من تباين الألوان (Contrast) الكافي بين النص والخلفية لسهولة القراءة.'
    ],
    animationType: 'css-colors-typography',
    codeExample: {
      html: `<div class="typography-card">
  <h2>أناقة التصميم العربي</h2>
  <p>الخطوط الجميلة والألوان المتناسقة تحول تجربة القراءة العادية إلى متعة بصرية لا تُنسى.</p>
  <button class="action-btn">استكشف المزيد</button>
</div>`,
      css: `.typography-card {
  background: linear-gradient(135deg, #1e1b4b, #312e81);
  color: #f8fafc;
  padding: 32px;
  border-radius: 16px;
  max-width: 420px;
}
h2 {
  font-family: 'Cairo', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 8px;
}
p {
  color: rgba(248, 250, 252, 0.8);
  font-size: 0.95rem;
  line-height: 1.7;
}
.action-btn {
  background-color: #38bdf8;
  color: #082f49;
  font-weight: 600;
  border: none;
  padding: 8px 18px;
  border-radius: 8px;
  margin-top: 14px;
  cursor: pointer;
}`,
      js: `// فحص الشفافية واللون
const card = document.querySelector('.typography-card');
console.log('خلفية البطاقة:', getComputedStyle(card).background);`
    },
    estimatedMinutes: 9,
    quizzes: [
      {
        id: 'q-css-3-1',
        question: 'ما هو دور حرف A في الدالة rgba(255, 0, 0, 0.5)؟',
        options: [
          'يحدد درجة الشفافية (Alpha) للعنصر',
          'يزيد من سطوع اللون الأحمر',
          'يقوم بتحويل اللون إلى لون متحرك',
          'يجعل اللون صالحاً للطباعة فقط'
        ],
        correctIndex: 0,
        explanation: 'قيمة Alpha تمثل معامل الشفافية؛ 1 تعني معتم بالكامل و 0 تعني شفاف تماماً، و 0.5 تعني شفافية بنسبة 50%.'
      },
      {
        id: 'q-css-3-2',
        question: 'لماذا يُفضل استخدام وحدة rem بدلاً من px في تحديد أحجام الخطوط؟',
        options: [
          'لأنها تتناسب تلقائياً مع حجم الخط الافتراضي للمتصفح وتحسن تجربة الوصولية',
          'لأن المتصفحات لا تدعم px بعد الآن',
          'لأن rem تجعل الخط مائلاً تلقائياً',
          'لأن rem تختصر مساحة ملف الـ CSS فقط'
        ],
        correctIndex: 0,
        explanation: 'وحدة rem تعتمد على حجم الخط الأساسي للمستند (عادة 16px)، مما يحترم إعدادات حجم الخط التي يحددها المستخدم في جهازه.'
      },
      {
        id: 'q-css-3-3',
        question: 'أي خاصية CSS مسؤولة عن التحكم في المسافة الرأسية بين أسطر الفقرة؟',
        options: [
          'line-height',
          'letter-spacing',
          'word-spacing',
          'text-indent'
        ],
        correctIndex: 0,
        explanation: 'خاصية line-height تحدد ارتفاع السطر والمسافة الفاصلة بين سطور النص لضمان سهولة وراحة القراءة.'
      }
    ]
  },
  {
    id: 'css-04',
    trackId: 'css',
    order: 4,
    title: 'نظام التوزيع فليكس بوكس (Flexbox)',
    englishTitle: 'Mastering Flexbox Layout',
    subtitle: 'توزيع العناصر أفقياً ورأسياً بمرونة ومحاذاة المحتوى بسهولة',
    description: `الفليكس بوكس (Flexible Box Layout) هو أعظم إضافة لتنسيق صفحات الويب؛ أراح المطورين من مشاكل الترتيب والمحاذاة المعقدة.

المفهوم الأساسي:
عند إعطاء الحاوية (Container) الخاصية display: flex، تصبح جميع العناصر التي بداخلها مباشرة (Flex Items) مرنة وتتحكم بها محاور الفليكس:
1. المحور الرئيسي (Main Axis): المحور الذي تترتب عليه العناصر (افتراضياً أفقي من اليمين لليسار أو العكس).
2. المحور المتقاطع (Cross Axis): المحور العمودي على المحور الرئيسي (رأسي).

أهم خصائص الحاوية:
• flex-direction: اتجاه العناصر (row أفقياً، أو column عمودياً).
• justify-content: محاذاة العناصر على المحور الرئيسي (center, flex-start, flex-end, space-between).
• align-items: محاذاة العناصر على المحور المتقاطع (center, flex-start, stretch).
• gap: المسافة البينية المباشرة بين الصناديق بدون الحاجة لهوامش margin معقدة!
• flex-wrap: السماح للعناصر بالانتقال لسطر جديد إذا ضاقت المساحة (wrap).`,
    realWorldAnalogy: 'الفليكس بوكس مثل مسطرة مغناطيسية ذكية: بمجرد وضع الصناديق عليها، يمكنك بضغطة زر توزيعها بالتساوي، أو جمعها في المنتصف، أو قلبها رأسياً بكل دقة.',
    keyTakeaways: [
      'خاصية display: flex تطبق على الأب (الحاوية)، وتتحكم تلقائياً في الأبناء المباشرين.',
      'justify-content يتحكم دائماً في المحور الرئيسي، بينما align-items يتحكم في المحور العمودي.',
      'استخدم خاصية gap بدلاً من إضافة margin-right لكل عنصر يدويًا.'
    ],
    animationType: 'css-flexbox',
    codeExample: {
      html: `<div class="navbar-container">
  <div class="logo">شعارنا</div>
  <div class="nav-links">
    <span>الرئيسية</span>
    <span>الدروس</span>
    <span>تواصل</span>
  </div>
  <button class="login-btn">دخول</button>
</div>`,
      css: `.navbar-container {
  display: flex;
  /* توزيع العناصر: شعار في البداية، زر في النهاية، روابط في الوسط */
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  background-color: #0f172a;
  padding: 12px 24px;
  color: white;
  border-radius: 12px;
}
.nav-links {
  display: flex;
  gap: 20px;
}
.login-btn {
  background: #2563eb;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
}`,
      js: `// فحص عناصر الفليكس بوكس
const flexNav = document.querySelector('.navbar-container');
console.log('نوع التوزيع:', getComputedStyle(flexNav).display);`
    },
    estimatedMinutes: 12,
    quizzes: [
      {
        id: 'q-css-4-1',
        question: 'إذا أردت وضع العناصر تماماً في منتصف الحاوية أفقياً وعمودياً بواسطة Flexbox، أي خاصيتين تحتاج؟',
        options: [
          'justify-content: center; مع align-items: center;',
          'text-align: center; مع float: center;',
          'margin: auto; مع padding: 50%;',
          'display: block; مع vertical-align: middle;'
        ],
        correctIndex: 0,
        explanation: 'الجمع بين justify-content: center و align-items: center يحقق التوسيط المثالي ثنائي الأبعاد في ثوانٍ.'
      },
      {
        id: 'q-css-4-2',
        question: 'ما هي الخاصية المسؤولة عن إضافة مسافات متساوية بين عناصر الفليكس بدون كتابة margin لكل عنصر؟',
        options: [
          'gap',
          'space-between',
          'spacing',
          'gutter-width'
        ],
        correctIndex: 0,
        explanation: 'خاصية gap في CSS تحدد المسافة المباشرة بين الأبناء داخل حاوية الـ flex أو grid بسهولة فائقة.'
      },
      {
        id: 'q-css-4-3',
        question: 'ماذا يحدث عند تغيير flex-direction إلى column؟',
        options: [
          'يصبح المحور الرئيسي رأسياً وتترتب العناصر فوق بعضها عمودياً',
          'تختفي العناصر تماماً عن الشاشة',
          'تتحول العناصر إلى أزرار إدخال',
          'يتم عكس ألوان الخلفية فقط'
        ],
        correctIndex: 0,
        explanation: 'قيمة column تقلب اتجاه المحور الرئيسي ليصبح عمودياً من الأعلى للأسفل بدلاً من الترتيب الأفقي.'
      }
    ]
  },
  {
    id: 'css-05',
    trackId: 'css',
    order: 5,
    title: 'نظام الشبكة الحديث (CSS Grid)',
    englishTitle: 'CSS Grid Layout',
    subtitle: 'بناء تخطيطات ثنائية الأبعاد للأعمدة والصفوف والبطاقات',
    description: `إذا كان Flexbox مخصصاً للتعامل مع بُعد واحد (صف أو عمود)، فإن CSS Grid هو العملاق المخصص لتخطيط الصفحات ثنائية الأبعاد (صفوف وأعمدة معاً في نفس الوقت).

المفاهيم الأساسية في Grid:
• الحاوية: display: grid
• تقسيم الأعمدة: grid-template-columns
مثال: grid-template-columns: 1fr 1fr 1fr; (ينشئ 3 أعمدة متساوية باستخدام وحدة الكسر المرن fr).
• التكرار الذكي: repeat(3, 1fr) أو repeat(auto-fit, minmax(250px, 1fr)) لبناء شبكة متجاوبة تلقائياً بدون كتابة وسائط شاشة!
• المسافات: gap: 16px بين الصفوف والأعمدة.`,
    realWorldAnalogy: 'الجريد مثل لوح الشطرنج أو واجهة متجر مقسمة لرفوف وأعمدة متناسقة تضع فيها البضائع بدقة.',
    keyTakeaways: [
      'وحدة fr تعني Fraction (كسر من المساحة المتبقية الحرة).',
      'دالة minmax() تضمن عدم نزول العمود عن حد أدنى وعدم تجاوزه حداً أقصى.',
      'Grid ممتاز لهيكل الصفحة العام ومعارض البطاقات، بينما Flexbox ممتاز للأشرطة والأزرار الداخلية.'
    ],
    animationType: 'css-grid',
    codeExample: {
      html: `<div class="grid-showcase">
  <div class="card">بطاقة 1</div>
  <div class="card">بطاقة 2</div>
  <div class="card">بطاقة 3</div>
  <div class="card">بطاقة 4</div>
</div>`,
      css: `.grid-showcase {
  display: grid;
  /* شبكة أوتوماتيكية تتجاوب تلقائياً حسب حجم الشاشة */
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}
.card {
  background: #1e293b;
  color: #38bdf8;
  padding: 24px;
  border-radius: 10px;
  text-align: center;
  font-weight: bold;
  border: 1px solid #334155;
}`,
      js: `// طباعة عدد الأعمدة المتولدة حالياً
const grid = document.querySelector('.grid-showcase');
console.log('قيمة تخطيط الأعمدة:', getComputedStyle(grid).gridTemplateColumns);`
    },
    estimatedMinutes: 11,
    quizzes: [
      {
        id: 'q-css-5-1',
        question: 'ما هو الفرق المعماري الجوهري بين Flexbox و CSS Grid؟',
        options: [
          'Flexbox مخصص لبُعد واحد (صف أو عمود)، بينما Grid مصمم لبُعدين متزامنين (صفوف وأعمدة معاً)',
          'Flexbox يعمل فقط في الهواتف و Grid يعمل على الحواسب فقط',
          'Grid لا يقبل استخدام خاصية gap',
          'لا يوجد أي فرق حقيقي بينهما'
        ],
        correctIndex: 0,
        explanation: 'الفليكس بوكس ممتاز في خط أحادي البعد، بينما الجريد يتفوق في هندسة الصفحات ثنائية الأبعاد المعقدة كمعارض البطاقات والمجلات.'
      },
      {
        id: 'q-css-5-2',
        question: 'ماذا تعني وحدة 1fr في CSS Grid؟',
        options: [
          'جزء واحد (Fraction) من المساحة الحرة المتوفرة في الحاوية',
          'إطار واحد ثابت يعادل 100 بكسل دائماً',
          'نسبة سرعة الفريمات في الحركة',
          'حجم خط الخطوط الرئيسية'
        ],
        correctIndex: 0,
        explanation: 'وحدة fr تمثل حصة أو كسراً نسبياً من المساحة الشاغرة المتبقية في شبكة الجريد.'
      },
      {
        id: 'q-css-5-3',
        question: 'كيف ننشئ 4 أعمدة متساوية العرض في حاوية الجريد باختصار؟',
        options: [
          'grid-template-columns: repeat(4, 1fr);',
          'grid-template-columns: 4fr;',
          'grid-columns: 4;',
          'grid-split: 4-equal;'
        ],
        correctIndex: 0,
        explanation: 'دالة repeat(4, 1fr) تكرر وحدة 1fr أربع مرات لتوليد أربعة أعمدة متكافئة بدقة عالية.'
      }
    ]
  },
  {
    id: 'css-06',
    trackId: 'css',
    order: 6,
    title: 'التموضع والطبقات (Position & Z-Index)',
    englishTitle: 'CSS Positioning & Z-Index Depth',
    subtitle: 'التموضع النسبي والمطلق والثابت واللاصق والعمق ثلاثي الأبعاد',
    description: `افتراضياً، تتدفق العناصر على الصفحة من الأعلى للأسفل بنظام التدفق الطبيعي (Normal Flow). خاصية position تسمح لك بإخراج العنصر من هذا التدفق وتثبيته في أي مكان.

أنواع التموضع (Position Values):
1. static (الافتراضي): يتبع التدفق العادي، ولا يستجيب لخصائص top/left.
2. relative: يتحرك بالنسبة لمكانه الأصلي دون أن يؤثر على المساحة التي كان يشغلها.
3. absolute: يتحرك بحرية تامة بالنسبة لأقرب عنصر أب يملك position (غير static).
4. fixed: يلتصق بنافذة المتصفح (Viewport) ويبقى ثابتاً في مكانه مهما قمت بالتمرير للأسفل (مثل أزرار الواتساب العائمة).
5. sticky: هجين رائع؛ يتصرف كعنصر عادي حتى تصل إليه أثناء التمرير ثم يلتصق بالأعلى (مثل شريط الدروس).

خاصية z-index:
تحدد من يظهر فوق من في المحور العمودي (العمق Z). القيمة الأعلى تظهر في الطبقة الأمامية.`,
    realWorldAnalogy: 'الـ absolute مثل ملصق ستيكر تضعه في أي زاوية من الصندوق، والـ fixed مثل شعار القناة التلفزيونية الثابت في زاوية الشاشة طوال وقت البث.',
    keyTakeaways: [
      'لكي يعمل position: absolute داخل بطاقة، يجب إعطاء البطاقة الأب position: relative.',
      'خاصية z-index لا تعمل إلا على العناصر التي تمتلك position بقيمة غير static.',
      'الـ fixed يخرج العنصر تماماً من تدفق الصفحة ويربطه بإحداثيات الشاشة.'
    ],
    animationType: 'css-positioning',
    codeExample: {
      html: `<div class="product-badge-card">
  <span class="badge">جديد</span>
  <img src="https://picsum.photos/250/150" alt="منتج" />
  <h4>ساعة ذكية فاخرة</h4>
</div>`,
      css: `.product-badge-card {
  position: relative; /* نقطة الارتكاز للابن */
  width: 250px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  background: white;
}
.badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #ef4444;
  color: white;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  z-index: 10;
}
img {
  width: 100%;
  display: block;
}
h4 {
  padding: 12px;
  margin: 0;
}`,
      js: `// التحقق من إحداثيات الشارة
const badge = document.querySelector('.badge');
console.log('موقع الشارة من الأعلى:', badge.offsetTop);`
    },
    estimatedMinutes: 10,
    quizzes: [
      {
        id: 'q-css-6-1',
        question: 'إذا أردت وضع شارة (Badge) في زاوية بطاقة باستخدام position: absolute، ماذا يجب أن تعطي للبطاقة الأب؟',
        options: [
          'position: relative لكي تكون هي مرجع الإحداثيات للشارة',
          'position: static فقط',
          'display: none',
          'float: right'
        ],
        correctIndex: 0,
        explanation: 'العنصر ذو التموضع المطلق (absolute) يبحث عن أقرب أب يملك تموضعاً نسبياً (relative) ليقيس إحداثياته بالنسبة له.'
      },
      {
        id: 'q-css-6-2',
        question: 'أي قيمة لخاصية position تجعل شريط التنقل يلتصق بأعلى الشاشة أثناء تمرير الصفحة للأسفل؟',
        options: [
          'position: fixed أو sticky',
          'position: static',
          'position: inherit',
          'position: flex'
        ],
        correctIndex: 0,
        explanation: 'القيم fixed و sticky تسمح للعنصر بالبقاء ثابتاً في نافذة الرؤية أثناء حركة التمرير.'
      },
      {
        id: 'q-css-6-3',
        question: 'لماذا قد لا تعمل خاصية z-index: 999 على عنصر معين؟',
        options: [
          'لأن العنصر ما زال يحمل التموضع الافتراضي position: static',
          'لأن الرقم 999 غير مدعوم',
          'لأن الصفحة باللغة العربية',
          'لأن العنصر يحتوي على نصوص'
        ],
        correctIndex: 0,
        explanation: 'خاصية z-index لا تطبق إلا على العناصر التي تم تعيين position لها بقيمة غير static (مثل relative, absolute, fixed, sticky).'
      }
    ]
  },
  {
    id: 'css-07',
    trackId: 'css',
    order: 7,
    title: 'الانتقالات والحركات (Transitions & Animations)',
    englishTitle: 'CSS Transitions & Keyframe Animations',
    subtitle: 'إضافة الحيوية للموقع: التفاعل مع المؤشر وتحريك العناصر بسلاسة',
    description: `الحركة الهادفة تنقل موقعك من موقع جامد إلى تجربة رقمية تفاعلية جذابة.

1. الانتقالات (Transitions):
تحدث عند تغير حالة العنصر (مثل المرور فوقه بالماوس :hover).
تحدد أربعة معايير:
• transition-property: الخاصية المراد تحريكها (transform, opacity, background-color).
• transition-duration: مدة الحركة (مثل 0.3s).
• transition-timing-function: منحنى التسارع (ease-in-out, linear, cubic-bezier).
• transition-delay: فترة الانتظار قبل بدء الحركة.

قاعدة للأداء: حرك transform و opacity فقط، وتجنب تحريك width و height لأنهما يرهقان معالج المتصفح.

2. الحركات الإطارية (@keyframes):
لإنشاء حركات مستمرة أو معقدة دون الحاجة لتدخل المستخدم:
نحدد مراحل الحركة من 0% إلى 100%، ثم نربطها بالعنصر عبر خاصية animation.`,
    realWorldAnalogy: 'الـ transition مثل فتح وإغلاق باب بمقبض سلس عند لمسه، والـ animation مثل عقارب ساعة تدور باستمرار أو نبضات قلب متواصلة.',
    keyTakeaways: [
      'تحريك transform: scale() أو translateY() يعطي حركة سريعة ومثالية بأعلى معدل إطارات (60-120fps).',
      'احرص ألا تتجاوز مدة الانتقال 200ms - 300ms لكي لا يشعر المستخدم ببطء الموقع.',
      'احترم خاصية prefers-reduced-motion للمستخدمين الذين يعانون من الدوار البصري.'
    ],
    animationType: 'css-transitions',
    codeExample: {
      html: `<button class="interactive-btn">
  <span>انقر هنا</span>
</button>

<div class="pulse-indicator">
  <span class="dot"></span>
  <span>متصل بالخادم</span>
</div>`,
      css: `.interactive-btn {
  background: #6366f1;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  /* انتقال ناعم جداً */
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s;
}
.interactive-btn:hover {
  background: #4f46e5;
  transform: translateY(-3px) scale(1.03);
}
.interactive-btn:active {
  transform: translateY(1px) scale(0.98);
}

/* حركة مستمرة للنقطة */
@keyframes pulseGlow {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(1.4); }
}
.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  background-color: #22c55e;
  border-radius: 50%;
  animation: pulseGlow 1.5s infinite;
  margin-left: 8px;
}`,
      js: `// رصد نهاية الانتقال التفاعلي
const btn = document.querySelector('.interactive-btn');
btn.addEventListener('transitionend', () => {
  console.log('اكتمل الانتقال البصري بسلاسة!');
});`
    },
    estimatedMinutes: 10,
    quizzes: [
      {
        id: 'q-css-7-1',
        question: 'أي الخصائص التالية يُنصح بها للأداء العالي (GPU Acceleration) عند التحريك في CSS؟',
        options: [
          'transform و opacity',
          'width و height',
          'margin-top و padding-left',
          'top و left'
        ],
        correctIndex: 0,
        explanation: 'المتصفح يعالج transform و opacity مباشرة عبر كارت الشاشة (GPU Compositor)، مما يمنع إعادة حساب أبعاد الصفحة (Layout Thrashing).'
      },
      {
        id: 'q-css-7-2',
        question: 'ما هي الكلمة المفتاحية في CSS لتعريف حركة مخصصة بنقاط مئوية (Keyframes)؟',
        options: [
          '@keyframes',
          '@animation-rule',
          '@motion-timeline',
          '@transition-steps'
        ],
        correctIndex: 0,
        explanation: 'القاعدة @keyframes هي المسؤولة عن تعريف مراحل وسيناريو الحركة من 0% حتى 100% في CSS.'
      },
      {
        id: 'q-css-7-3',
        question: 'ما هي وظيفة cubic-bezier في خاصية transition-timing-function؟',
        options: [
          'رسم منحنى تسارع وتخميد الحركة بدقة وتخصيص فيزيائية ارتدادها',
          'تحديد مسار الحركة الدائري',
          'توليد ألوان الحركة تلقائياً',
          'حفظ الحركة في الذاكرة المؤقتة'
        ],
        correctIndex: 0,
        explanation: 'دالة cubic-bezier تحدد المنحنى الرياضي لتسارع الحركة وتباطؤها لإضفاء طابع فيزيائي طبيعي على التفاعل.'
      }
    ]
  },
  {
    id: 'css-08',
    trackId: 'css',
    order: 8,
    title: 'التصميم المتجاوب واستعلامات الوسائط (Responsive & Media Queries)',
    englishTitle: 'Responsive Design & Media Queries',
    subtitle: 'جعل الموقع يتكيف ببراعة على شاشات الجوال، التابلت، وشاشات الحواسب الكبيرة',
    description: `أكثر من 65% من زيارات الويب اليوم تأتي من الهواتف الذكية. الموقع الاحترافي هو الذي يتكيف تلقائياً مع أي قياس شاشة يفتح عليه.

المبادئ الذهبية للتصميم المتجاوب:
1. وسم Viewport في HTML:
<meta name="viewport" content="width=device-width, initial-scale=1.0">
بدونه، سيعامل المتصفح الهاتف كأنه شاشة حاسوب مصغرة بعيدة.

2. استعلامات الوسائط (@media):
تسمح بتطبيق أكواد CSS خاصة فقط عندما يتحقق شرط معين، مثل:
@media (max-width: 768px) {
  /* أكواد تطبق فقط على الشاشات التي يقل عرضها عن 768 بكسل (الجوال والتابلت) */
  .sidebar { display: none; }
  .nav { flex-direction: column; }
}

3. الوحدات النسبية والمرنة:
الابتعاد عن العرض الثابت (width: 900px) واستبداله بـ (width: 100%; max-width: 900px;) مع استخدام الصور المرنة (max-width: 100%; height: auto;).`,
    realWorldAnalogy: 'التصميم المتجاوب مثل الماء: "ضع الماء في كوب يصبح كوباً، ضعه في إبريق يصبح إبريقاً"؛ كود موقعك ينساب ليمتلك شكل الجهاز الذي يعرضه.',
    keyTakeaways: [
      'نهج Mobile-First: صمم للجوال أولاً بأبسط كود ثم أضف الأعمدة والتأثيرات للشاشات الأكبر.',
      'نقاط التوقف القياسية (Breakpoints): الجوال (<640px)، التابلت (768px)، سطح المكتب (>1024px).',
      'تجنب دائماً ظهور شريط التمرير الأفقي غير المقصود (Horizontal Scroll) على الجوال.'
    ],
    animationType: 'css-responsive',
    codeExample: {
      html: `<div class="responsive-layout">
  <aside class="sidebar">القائمة الجانبية</aside>
  <main class="content-body">المحتوى التفاعلي الرئيسي</main>
</div>`,
      css: `.responsive-layout {
  display: flex;
  gap: 20px;
}
.sidebar {
  width: 250px;
  background: #f1f5f9;
  padding: 16px;
  border-radius: 8px;
}
.content-body {
  flex: 1;
  background: #ffffff;
  padding: 16px;
  border-radius: 8px;
}

/* التجاوب مع شاشات الهواتف */
@media (max-width: 768px) {
  .responsive-layout {
    flex-direction: column; /* تحويل الترتيب من أفقي إلى عمودي */
  }
  .sidebar {
    width: 100%; /* احتلال كامل العرض على الشاشات الصغيرة */
  }
}`,
      js: `// مراقبة حجم النافذة برمجياً
window.addEventListener('resize', () => {
  const isMobile = window.innerWidth <= 768;
  console.log('هل الشاشة الحالية تصنف كجوال؟', isMobile);
});`
    },
    estimatedMinutes: 11,
    quizzes: [
      {
        id: 'q-css-8-1',
        question: 'ما هو دور سطر الـ Meta Viewport في ملف HTML لضمان التجاوب؟',
        options: [
          'يخبر المتصفح بمطابقة عرض محتوى الصفحة مع العرض الفعلي لشاشة جهاز المستخدم',
          'يحول الموقع تلقائياً إلى تطبيق موبايل في المتجر',
          'يقوم بتنزيل صور أصغر حجماً لتوفير الباقة',
          'يمنع التقاط صور للشاشة'
        ],
        correctIndex: 0,
        explanation: 'وسم <meta name="viewport" content="width=device-width, initial-scale=1.0"> يضبط مقياس الرؤية بنسبة 1:1 ليتناسب مع بكسلات الجهاز الفعلي.'
      },
      {
        id: 'q-css-8-2',
        question: 'في استعلام الوسائط التالي: @media (min-width: 1024px)، متى تطبق القواعد المكتوبة بداخله؟',
        options: [
          'على الشاشات التي يبلغ عرضها 1024 بكسل أو أكثر (الشاشات الكبيرة وسطح المكتب)',
          'على الشاشات الصغيرة فقط الأقل من 1024 بكسل',
          'على جميع الشاشات بدون استثناء',
          'في وضع الطباعة فقط'
        ],
        correctIndex: 0,
        explanation: 'الشرط min-width يعني "عرض أدنى"؛ لذا فإن القواعد تطبق على الأجهزة التي يبلغ عرضها 1024px فأكثر.'
      },
      {
        id: 'q-css-8-3',
        question: 'كيف نضمن ألا تخرج أي صورة عن حدود حاويتها على الشاشات الصغيرة؟',
        options: [
          'إعطاء الصورة التنسيق: max-width: 100%; height: auto;',
          'تثبيت العرض على: width: 300px;',
          'إخفاء الصور كلها في الجوال',
          'استخدام خاصية display: none'
        ],
        correctIndex: 0,
        explanation: 'التنسيق max-width: 100% مع height: auto يجعل الصورة تنكمش بمرونة مع الحاوية مع الحفاظ التام على أبعادها دون أي تشوه.'
      }
    ]
  }
];
