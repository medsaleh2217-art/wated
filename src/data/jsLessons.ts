import { Lesson } from '../types/curriculum';

export const jsLessons: Lesson[] = [
  {
    id: 'js-01',
    trackId: 'javascript',
    order: 1,
    title: 'مقدمة جافاسكريبت، المتغيرات وأنواع البيانات',
    englishTitle: 'Introduction, Variables & Data Types',
    subtitle: 'عقل الصفحة: let و const والفرق بين النصوص والأرقام والمنطق',
    description: `إذا كان HTML هو الهيكل و CSS هو المظهر، فإن جافاسكريبت (JavaScript) هي لغة البرمجة الحقيقية التي تمنح الموقع العقل، الحركة، والتفكير الذكي.

المتغيرات (Variables):
المتغير هو مساحة محجوزة في ذاكرة الحاسوب لتخزين قيمة معينة واستدعائها لاحقاً.
في جافاسكريبت الحديثة نستخدم نوعين رئيسيين:
• const: لتعريف قيمة ثابتة لا تتغير ولا يمكن إعادة إسنادها (مثل اسم الموقع، مسار الخادم). استخدمها دائماً كخيار افتراضي.
• let: لتعريف قيمة متغيرة قابلة للتعديل والزيادة (مثل عداد النقاط، نتيجة مباراة).
(تجنب var القديمة لأنها تسبب مشاكل في نطاق الكود Scope).

أنواع البيانات الأساسية (Primitive Types):
1. String: نصوص بين علامات تنصيص: 'أحمد' أو "مطور".
2. Number: أرقام صحيحة وعشرية: 25 أو 9.99.
3. Boolean: قيمة منطقية حاسمة: إما true (صحيح) أو false (خطأ).
4. Null: عدم وجود قيمة بشكل مقصود.
5. Undefined: متغير تم الإعلان عنه ولكن لم يتم إعطاؤه قيمة بعد.`,
    realWorldAnalogy: 'المتغير مثل علبة عليها ملصق بالاسم: علبة const محكمة الإغلاق ومختومة بشمع أحمر لا يمكن تغيير محتواها، وعلبة let سحابة يمكنك فتحها وتغيير ما بداخلها متى شئت.',
    keyTakeaways: [
      'استخدم const لكل شيء ما لم تكن متأكداً أنك ستقوم بتغيير قيمته لاحقاً، حينها استخدم let.',
      'جافاسكريبت لغة ديناميكية الأنواع (Dynamically Typed)؛ تحدد نوع البيانات تلقائياً دون إعلان مسبق.',
      'دالة console.log() هي صديقك الأفضل لطباعة وفحص أي متغير في شاشة الكونسول.'
    ],
    animationType: 'js-variables',
    codeExample: {
      html: `<div class="user-card">
  <h3 id="name-display">جاري التحميل...</h3>
  <p id="score-display">النقاط: 0</p>
  <button id="add-point-btn">أضف نقطة</button>
</div>`,
      css: `.user-card {
  background: #0f172a;
  color: white;
  padding: 20px;
  border-radius: 12px;
  max-width: 280px;
}
button {
  background: #10b981;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
}`,
      js: `// تعريف ثابت لاسم المستخدم
const userName = 'سارة';

// تعريف متغير قابل للزيادة
let score = 10;

// عرض البيانات في عناصر HTML
document.getElementById('name-display').textContent = 'المبرمجة: ' + userName;
document.getElementById('score-display').textContent = 'النقاط الحالية: ' + score;

// زيادة النقاط عند الضغط
document.getElementById('add-point-btn').addEventListener('click', () => {
  score += 5; // تغيير قيمة المتغير let
  document.getElementById('score-display').textContent = 'النقاط الحالية: ' + score;
});`
    },
    estimatedMinutes: 10,
    quizzes: [
      {
        id: 'q-js-1-1',
        question: 'ماذا يحدث إذا حاولت إعادة تعيين قيمة لمتغير تم تعريفه بـ const (مثل const pi = 3.14; pi = 4;)؟',
        options: [
          'يحدث خطأ برمجي (TypeError: Assignment to constant variable) ويتوقف التنفيذ',
          'يتم تغيير القيمة بنجاح وبدون أي مشاكل',
          'يتحول المتغير إلى let تلقائياً',
          'يتم مسح المتغير من الذاكرة'
        ],
        correctIndex: 0,
        explanation: 'المتغيرات المعرفة بـ const محمية من إعادة الإسناد، ومحاولة تغيير قيمتها ستولد خطأ TypeError صريحاً.'
      },
      {
        id: 'q-js-1-2',
        question: 'ما هو نوع البيانات للناتج من التعبير التالي: typeof "2026"؟',
        options: [
          'string (نص)',
          'number (رقم)',
          'boolean (منطقي)',
          'undefined'
        ],
        correctIndex: 0,
        explanation: 'أي قيمة محاطة بعلامات تنصيص مفردة أو مزدوجة تعتبر نصاً (string) في جافاسكريبت حتى وإن احتوت على أرقام.'
      },
      {
        id: 'q-js-1-3',
        question: 'ما هي الطريقة القياسية الموصى بها في جافاسكريبت الحديثة لطباعة الرسائل في كونسول المتصفح لتصحيح الأخطاء؟',
        options: [
          'console.log()',
          'print()',
          'echo()',
          'System.out.println()'
        ],
        correctIndex: 0,
        explanation: 'الدالة console.log() هي الأداة القياسية في جافاسكريبت لطباعة وفحص القيم داخل لوحة المطورين (Console).'
      }
    ]
  },
  {
    id: 'js-02',
    trackId: 'javascript',
    order: 2,
    title: 'العمليات الحسابية والشروط (Operators & Conditions)',
    englishTitle: 'Operators, Logic & Conditional Statements',
    subtitle: 'اتخاذ القرارات البرمجية عبر if و else ومقارنات القيمة والنوع',
    description: `البرمجة تقوم في جوهرها على "اتخاذ القرارات": إذا تحقق شرط معين، نفذ أمراً محدداً، وإلا فنفذ أمراً بديلاً.

العمليات الحسابية والمنطقية:
• الحساب: + (جمع), - (طرح), * (ضرب), / (قسمة), % (باقي القسمة).
• المقارنة الصارمة (Strict Equality):
  === : يقارن القيمة والنوع معاً (موصى به دائماً). مثال: 5 === "5" يعطي false.
  !== : لا يساوي بالقيمة أو النوع.
• العوامل المنطقية:
  && (AND): يجب تحقق كل الشروط معاً.
  || (OR): يكفي تحقق شرط واحد على الأقل.
  ! (NOT): عكس القيمة المنطقية.

جمل الشروط (if / else):
if (age >= 18) {
  // كود ينفذ فقط إذا كان العمر 18 فأكثر
} else if (age >= 13) {
  // كود للمراهقين
} else {
  // كود للأطفال
}`,
    realWorldAnalogy: 'جملة if مثل إشارة المرور أو حارس أمن البوابة: يفحص تذكرتك، إن كانت صالحة يفتح لك الباب، وإن لم تكن صالحة يوجهك لمكتب التذاكر.',
    keyTakeaways: [
      'استخدم دائماً المساواة الثلاثية === وتجنب المساواة الثنائية == لتفادي التحويل التلقائي الغريب للأنواع.',
      'العامل الثلاثي المختصر (Ternary Operator): condition ? trueVal : falseVal ممتاز للشروط البسيطة السريعة.',
      'القيم الزائفة (Falsy values) في JS هي: false, 0, "", null, undefined, NaN.'
    ],
    animationType: 'js-conditions',
    codeExample: {
      html: `<div class="gate-checker">
  <input type="number" id="age-input" placeholder="أدخل عمرك" value="20" />
  <button id="check-btn">فحص الأهلية</button>
  <div id="gate-result">اضغط للفحص</div>
</div>`,
      css: `.gate-checker {
  background: #1e293b;
  padding: 20px;
  border-radius: 10px;
  max-width: 320px;
  color: white;
}
input {
  width: 100%;
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #475569;
  background: #0f172a;
  color: white;
  margin-bottom: 10px;
}
#gate-result {
  margin-top: 12px;
  padding: 10px;
  border-radius: 6px;
  background: #334155;
  font-weight: bold;
  text-align: center;
}`,
      js: `const input = document.getElementById('age-input');
const btn = document.getElementById('check-btn');
const result = document.getElementById('gate-result');

btn.addEventListener('click', () => {
  const age = Number(input.value);

  if (age >= 18) {
    result.textContent = 'مرحباً بك! مؤهل للتسجيل المباشر.';
    result.style.backgroundColor = '#16a34a';
  } else if (age > 0) {
    result.textContent = 'يتطلب موافقة ولي الأمر (أقل من 18).';
    result.style.backgroundColor = '#d97706';
  } else {
    result.textContent = 'الرجاء إدخال عمر صحيح!';
    result.style.backgroundColor = '#dc2626';
  }
});`
    },
    estimatedMinutes: 11,
    quizzes: [
      {
        id: 'q-js-2-1',
        question: 'ما هي نتيجة المقارنة التالية: (5 === "5")؟',
        options: [
          'false (لأن أحدهما رقم number والآخر نص string رغم تشابه القيمة)',
          'true (لأن الأرقام متطابقة)',
          'undefined',
          'خطأ Syntax Error'
        ],
        correctIndex: 0,
        explanation: 'المعامل === يتحقق من تطابق القيمة والنوع معاً؛ الرقم 5 لا يطابق النص "5" في النوع لذلك تكون النتيجة false.'
      },
      {
        id: 'q-js-2-2',
        question: 'أي عامل منطقي يتطلب تحقق كلا الشرطين معاً ليعطي true؟',
        options: [
          'عامل && (AND)',
          'عامل || (OR)',
          'عامل ! (NOT)',
          'عامل ? :'
        ],
        correctIndex: 0,
        explanation: 'العامل المنطقي && لا يعطي true إلا إذا كانت كل الأطراف المقترنة به صحيحة (True).'
      },
      {
        id: 'q-js-2-3',
        question: 'أي من القيم التالية تعتبر قيمة غير صحيحة (Falsy) في جافاسكريبت؟',
        options: [
          'الرقم 0 والنص الفارغ "" و null',
          'الرقم 1',
          'النص "false"',
          'المصفوفة الفارغة []'
        ],
        correctIndex: 0,
        explanation: 'الرقم 0، النص الفارغ ""، null، undefined، و NaN كلها تعتبر Falsy وتتحول إلى false عند اختبارها في جمل الشروط.'
      }
    ]
  },
  {
    id: 'js-03',
    trackId: 'javascript',
    order: 3,
    title: 'الدوال والمدخلات ومخرجات الإرجاع (Functions)',
    englishTitle: 'Functions, Parameters & Return Values',
    subtitle: 'مصانع الكود الذكية وتجنب التكرار والدوال السهمية Arrow Functions',
    description: `الدالة (Function) هي كتلة كود قابلة لإعادة الاستخدام تؤدي مهمة محددة. بدلاً من تكرار 20 سطراً في كل مكان، تجمعها في دالة وتستدعيها باسمها في سطر واحد.

تشريح الدالة:
1. الاسم (Name): يوضح ماذا تفعل الدالة بدقة (مثل calculateTotal).
2. المدخلات (Parameters): المتغيرات التي تستقبلها الدالة بين القوسين (a, b).
3. جسم الدالة: الأوامر البرمجية التي تنفذها.
4. الإرجاع (return): القيمة الناتجة التي تعيدها الدالة لمن استدعاها. بمجرد تنفيذ return تتوقف الدالة فوراً.

الدوال السهمية الحديثة (Arrow Functions):
صيغة عصرية وأنيقة تم إدخالها في ES6:
const multiply = (x, y) => x * y;`,
    realWorldAnalogy: 'الدالة مثل خلاط العصير في المطبخ: تضع فيه الفواكه والسكر (Parameters)، يضغط زر التشغيل ليخلط المكونات (جسم الدالة)، ويسكب لك كوب عصير جاهز (Return).',
    keyTakeaways: [
      'مبدأ DRY (Don\'t Repeat Yourself): إذا كررت كوداً مرتين، حان الوقت لتحويله إلى دالة.',
      'إذا لم تكتب كلمة return داخل الدالة، ستعيد الدالة تلقائياً القيمة undefined.',
      'الدوال السهمية () => {} ممتازة للدوال السريعة والمختصرة.'
    ],
    animationType: 'js-functions',
    codeExample: {
      html: `<div class="converter-box">
  <input type="number" id="celsius-input" placeholder="درجة الحرارة بالمئوي" value="25" />
  <button id="convert-btn">تحويل إلى فهرنهايت</button>
  <p id="temp-output">النتيجة: 77 °F</p>
</div>`,
      css: `.converter-box {
  background: #1e1b4b;
  color: white;
  padding: 20px;
  border-radius: 12px;
  max-width: 300px;
}
button {
  background: #6366f1;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  margin-top: 8px;
  cursor: pointer;
}`,
      js: `// تعريف دالة الحساب السهمية
const celsiusToFahrenheit = (celsius) => {
  const fahrenheit = (celsius * 9/5) + 32;
  return fahrenheit;
};

// الاستدعاء وربط النتيجة بالواجهة
const btn = document.getElementById('convert-btn');
btn.addEventListener('click', () => {
  const c = Number(document.getElementById('celsius-input').value);
  const result = celsiusToFahrenheit(c);
  document.getElementById('temp-output').textContent = 'النتيجة: ' + result + ' °F';
});`
    },
    estimatedMinutes: 10,
    quizzes: [
      {
        id: 'q-js-3-1',
        question: 'ماذا تفعل الكلمة المفتاحية return داخل الدالة؟',
        options: [
          'تعيد القيمة الناتجة وتنهي تنفيذ الدالة فوراً',
          'تقوم بإعادة تشغيل الدالة من البداية',
          'تحذف المدخلات من الذاكرة',
          'تطبع النتيجة في شاشة الكونسول فقط'
        ],
        correctIndex: 0,
        explanation: 'تعليمة return تقوم بإخراج القيمة المحددة للخارج وإيقاف تنفيذ باقي أسطر الدالة على الفور.'
      },
      {
        id: 'q-js-3-2',
        question: 'ما هي القيمة التي تعيدها أي دالة في جافاسكريبت إذا خلت من تعليمة return؟',
        options: [
          'undefined',
          'null',
          '0',
          'false'
        ],
        correctIndex: 0,
        explanation: 'في جافاسكريبت، أي دالة تنتهي بدون أمر return صريح تعيد تلقائياً القيمة undefined.'
      },
      {
        id: 'q-js-3-3',
        question: 'كيف تُكتب الدالة السهمية (Arrow Function) التي تجمع رقمين بشكل سليم؟',
        options: [
          'const add = (a, b) => a + b;',
          'function add = (a, b) -> a + b;',
          'def add(a, b) => a + b;',
          'arrow add(a, b) { a + b }'
        ],
        correctIndex: 0,
        explanation: 'الصيغة (a, b) => a + b هي الصيغة القياسية للدوال السهمية في جافاسكريبت الحديثة مع إرجاع ضمني.'
      }
    ]
  },
  {
    id: 'js-04',
    trackId: 'javascript',
    order: 4,
    title: 'المصفوفات والكائنات (Arrays & Objects)',
    englishTitle: 'Arrays, Objects & Data Structures',
    subtitle: 'هيكلة البيانات المعقدة والقوائم والفهارس والخصائص والقيم',
    description: `في العالم الحقيقي، نادراً ما نتعامل مع متغيرات فردية منعزلة؛ نحن نتعامل مع "قوائم من العناصر" أو "كيانات مترابطة".

1. المصفوفات (Arrays):
قائمة مرتبة من العناصر محاطة بأقواس مربعة [ ].
تبدأ الفهارس (Indexes) دائماً من الصفر (0-indexed):
const fruits = ['تفاح', 'موز', 'برتقال'];
fruits[0] يعطي 'تفاح'.
أشهر الدوال:
• fruits.push('عنب'): إضافة في النهاية.
• fruits.pop(): حذف آخر عنصر.
• fruits.length: معرفة عدد العناصر.

2. الكائنات (Objects):
تجمع بيانات تصف كياناً واحداً بنظام مفتاح وقيمة (Key-Value) محاطة بأقواس معقوفة { }:
const user = {
  name: 'خالد',
  age: 26,
  role: 'Frontend Developer',
  isSubscribed: true
};
للوصول للقيمة: user.name أو user['name'].`,
    realWorldAnalogy: 'المصفوفة مثل رف أحذية مرقم من الصندوق 0 إلى 9، والكائن مثل بطاقة الهوية الوطنية: فيها خانة الاسم، خانة تاريخ الميلاد، وخانة المهنة.',
    keyTakeaways: [
      'الفهرس في المصفوفات يبدأ دائماً من 0 وليس من 1.',
      'يمكنك وضع كائنات داخل مصفوفة لإنشاء قوائم بيانات غنية مثل قائمة المستخدمين أو المنتجات.',
      'تفكيك الكائنات والمصفوفات (Destructuring) يتيح استخراج القيم بمرونة عالية.'
    ],
    animationType: 'js-arrays-objects',
    codeExample: {
      html: `<div class="store-box">
  <h4>قائمة التسوق السريعة</h4>
  <ul id="items-list"></ul>
  <button id="add-item-btn">إضافة صنف جديد</button>
</div>`,
      css: `.store-box {
  background: #0f172a;
  color: white;
  padding: 20px;
  border-radius: 12px;
  max-width: 300px;
}
ul {
  padding-right: 20px;
  margin: 12px 0;
}
li {
  padding: 4px 0;
  color: #38bdf8;
}`,
      js: `// مصفوفة من العناصر
const cart = ['لوحة مفاتيح ميكانيكية', 'شاشة 4K', 'سماعة رأس'];

const listEl = document.getElementById('items-list');

const renderList = () => {
  listEl.innerHTML = '';
  cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.textContent = \`[\${index}] \${item}\`;
    listEl.appendChild(li);
  });
};

renderList();

document.getElementById('add-item-btn').addEventListener('click', () => {
  cart.push('ماوس احترافي ' + (cart.length + 1));
  renderList();
});`
    },
    estimatedMinutes: 12,
    quizzes: [
      {
        id: 'q-js-4-1',
        question: 'إذا كان لدينا مصفوفة: const arr = ["A", "B", "C"]، فما هي قيمة arr[1]؟',
        options: [
          '"B" (لأن الفهرسة تبدأ من 0، فالعنصر الأول 0 والثاني 1)',
          '"A"',
          '"C"',
          'undefined'
        ],
        correctIndex: 0,
        explanation: 'الفهارس في جافاسكريبت تبدأ من الصفر [0]، لذلك فالعنصر ذو الفهرس 1 هو العنصر الثاني "B".'
      },
      {
        id: 'q-js-4-2',
        question: 'أي دالة مصفوفات تُستخدم لإضافة عنصر جديد إلى نهاية المصفوفة؟',
        options: [
          'push()',
          'pop()',
          'shift()',
          'appendEnd()'
        ],
        correctIndex: 0,
        explanation: 'دالة push() تضيف عنصراً أو أكثر إلى نهاية المصفوفة وتعيد الطول الجديد للمصفوفة.'
      },
      {
        id: 'q-js-4-3',
        question: 'كيف نقرأ خاصية age من الكائن const person = { name: "Omar", age: 22 }؟',
        options: [
          'person.age أو person["age"]',
          'person->age',
          'person(age)',
          'person#age'
        ],
        correctIndex: 0,
        explanation: 'في جافاسكريبت نستخدم Dot Notation (person.age) أو Bracket Notation (person["age"]) لقراءة قيم الكائن.'
      }
    ]
  },
  {
    id: 'js-05',
    trackId: 'javascript',
    order: 5,
    title: 'حلقات التكرار (Loops: for, while, forEach)',
    englishTitle: 'Loops & Iterations',
    subtitle: 'تنفيذ العمليات المتكررة آلاف المرات في أجزاء من الثانية',
    description: `حلقات التكرار (Loops) صُممت لأتمتة المهام المكررة دون كتابة الكود يدوياً عشرات المرات.

1. حلقة for الكلاسيكية:
تتكون من ثلاثة أجزاء:
for (let i = 0; i < 5; i++) {
  console.log('رقم الدورة:', i);
}
• البداية (Initialization): let i = 0 (نقطة الانطلاق).
• شرط الاستمرار (Condition): i < 5 (استمر طالما هذا الشرط صحيح).
• الخطوة (Increment): i++ (زد العداد بواحد بعد كل دورة).

2. حلقة while:
تكرر الكود طالما الشرط متحقق:
while (energy > 0) {
  run();
  energy--;
}

3. دوال التكرار الحديثة للمصفوفات (forEach و map):
const names = ['علي', 'سالم', 'هدى'];
names.forEach(name => console.log('مرحباً ' + name));`,
    realWorldAnalogy: 'حلقة التكرار مثل العدّاء في حلبة السباق: يبدأ من الدورة 1، ويستمر بالجري طالما لم يكمل 5 دورات، وفي نهاية كل دورة يزيد العداد رقماً واحداً.',
    keyTakeaways: [
      'تأكد دائماً من وجود شرط يوقف الحلقة لمنع حدوث حلقة لا نهائية (Infinite Loop) تجمد المتصفح.',
      'دالة map تنشئ مصفوفة جديدة معدلة، بينما forEach فقط تمر على العناصر لتنفيذ أمر.',
      'الكلمة المفتاحية break توقف الحلقة فوراً وتخرج منها.'
    ],
    animationType: 'js-loops',
    codeExample: {
      html: `<div class="loop-sandbox">
  <button id="run-loop-btn">توليد الأرقام المربعة</button>
  <div id="numbers-grid"></div>
</div>`,
      css: `.loop-sandbox {
  background: #1e293b;
  padding: 20px;
  border-radius: 12px;
  max-width: 320px;
}
#numbers-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}
.number-pill {
  background: #0284c7;
  color: white;
  padding: 6px 12px;
  border-radius: 6px;
  font-family: monospace;
  font-weight: bold;
}`,
      js: `const grid = document.getElementById('numbers-grid');
const btn = document.getElementById('run-loop-btn');

btn.addEventListener('click', () => {
  grid.innerHTML = '';
  // تشغيل حلقة تكرار لحساب مربعات الأعداد من 1 إلى 6
  for (let i = 1; i <= 6; i++) {
    const square = i * i;
    const item = document.createElement('div');
    item.className = 'number-pill';
    item.textContent = \`\${i}² = \${square}\`;
    grid.appendChild(item);
  }
});`
    },
    estimatedMinutes: 10,
    quizzes: [
      {
        id: 'q-js-5-1',
        question: 'كم مرة ستطبع الحلقة التالية في الكونسول: for (let i = 0; i < 4; i++) { ... }؟',
        options: [
          '4 مرات (لقيم i: 0, 1, 2, 3)',
          '5 مرات',
          '3 مرات',
          'مرة واحدة فقط'
        ],
        correctIndex: 0,
        explanation: 'الحلقة تبدأ من 0 وتستمر طالما i < 4، أي ستدور للقيم 0 و 1 و 2 و 3 بإجمالي 4 دورات كاملة.'
      },
      {
        id: 'q-js-5-2',
        question: 'ما هي الكلمة المفتاحية المستخدمة للخروج فوراً من حلقة التكرار وقطعها؟',
        options: [
          'break',
          'stop',
          'exit',
          'return-loop'
        ],
        correctIndex: 0,
        explanation: 'أمر break ينهي تنفيذ الحلقة فوراً ويقفز لتنفيذ الأسطر البرمجية التي تليها.'
      },
      {
        id: 'q-js-5-3',
        question: 'ما هو الخطر الرئيسي لحلقة while إذا نسي المبرمج تحديث المتغير الذي ينهي الشرط؟',
        options: [
          'حدوث حلقة لا نهائية (Infinite Loop) تستهلك الذاكرة وتجمد تبويب المتصفح',
          'حذف ملفات النظام',
          'تحول الأرقام إلى نصوص',
          'إغلاق السيرفر السحابي'
        ],
        correctIndex: 0,
        explanation: 'الحلقة اللانهائية تستمر بالدوران دون توقف لأن الشرط يظل true دائماً، مما يتسبب في تجميد وتوقف الصفحة تماماً عن الاستجابة.'
      }
    ]
  },
  {
    id: 'js-06',
    trackId: 'javascript',
    order: 6,
    title: 'التحكم في شجرة المستند (DOM Manipulation)',
    englishTitle: 'The DOM & Dynamic Page Manipulation',
    subtitle: 'كيف تقرأ جافاسكريبت عناصر HTML وتعدل نصوصها وتصميمها في الوقت الفعلي',
    description: `الـ DOM هو اختصار لـ (Document Object Model)؛ وهو التمثيل البرمجي الذي يبنيه المتصفح لصفحة الـ HTML على شكل شجرة كائنات يمكن لجافاسكريبت قراءتها وتعديلها.

اختيار العناصر (Selecting Elements):
• document.querySelector('.card'): يختار أول عنصر يطابق المحدد.
• document.querySelectorAll('p'): يختار كل العناصر المطابقة في قائمة.
• document.getElementById('myId'): يختار العنصر بالمعرف بسرعة.

تعديل العناصر (Manipulating Content & Styles):
• element.textContent = 'نص جديد': لتغيير النص داخل العنصر بأمان.
• element.innerHTML = '<b>نص عريض</b>': لحقن كود HTML بالداخل.
• element.style.backgroundColor = '#2563eb': لتعديل التنسيق المباشر.
• element.classList.add('active') و remove('active') و toggle('dark'): لإضافة وحذف الفئات بحرفية وأناقة.`,
    realWorldAnalogy: 'الـ DOM مثل جهاز التحكم عن بعد (الريموت): التلفزيون هو صفحة HTML، والريموت هو كود JavaScript الذي يغير القناة، يرفع الصوت، أو يطفئ الشاشة بنقرة زر.',
    keyTakeaways: [
      'يفضل استخدام classList.toggle() بدلاً من كتابة ستايلات مضمنة كثيرة في element.style.',
      'textContent آمن وسريع ويمنع ثغرات الحقن (XSS)، بينما innerHTML يحتاج الحذر عند التعامل مع مدخلات الزوار.',
      'يمكنك إنشاء عناصر جديدة ديناميكياً بـ document.createElement() وربطها بـ appendChild().'
    ],
    animationType: 'js-dom-manipulation',
    codeExample: {
      html: `<div id="interactive-card" class="sample-box">
  <h3 id="card-heading">النص الأصلي</h3>
  <p id="card-desc">هذا النص سيتم تغييره عبر شجرة الـ DOM.</p>
  <button id="morph-btn">تغيير المظهر والمحتوى</button>
</div>`,
      css: `.sample-box {
  background: #ffffff;
  color: #0f172a;
  padding: 24px;
  border-radius: 12px;
  border: 2px solid #e2e8f0;
  max-width: 320px;
  transition: all 0.3s ease;
}
.sample-box.dark-theme {
  background: #0f172a;
  color: #38bdf8;
  border-color: #38bdf8;
}`,
      js: `const card = document.getElementById('interactive-card');
const heading = document.getElementById('card-heading');
const btn = document.getElementById('morph-btn');

btn.addEventListener('click', () => {
  // تبديل فئة التنسيق الداكن
  card.classList.toggle('dark-theme');

  // فحص الحالة وتغيير النصوص ديناميكياً
  if (card.classList.contains('dark-theme')) {
    heading.textContent = 'تم التفعيل بالـ DOM!';
  } else {
    heading.textContent = 'الوضع الافتراضي';
  }
});`
    },
    estimatedMinutes: 11,
    quizzes: [
      {
        id: 'q-js-6-1',
        question: 'ما هي الطريقة الأحدث والأشمل لاختيار عنصر في جافاسكريبت باستخدام نفس محددات CSS؟',
        options: [
          'document.querySelector()',
          'document.findCss()',
          'document.pick()',
          'document.selectTag()'
        ],
        correctIndex: 0,
        explanation: 'الدالة document.querySelector() تقبل أي محدد CSS صالح (.class, #id, tag, attribute) وتلتقط العنصر المطابق.'
      },
      {
        id: 'q-js-6-2',
        question: 'ما هو الأسلوب الأفضل والأكثر أماناً لتغيير النص العادي داخل عنصر دون تفسير وسوم HTML؟',
        options: [
          'element.textContent',
          'element.innerHTML',
          'element.writeText()',
          'element.setPlain()'
        ],
        correctIndex: 0,
        explanation: 'الخاصية textContent تغير النص الصرف وتمنع حقن الأكواد الضارة (XSS) بعكس innerHTML.'
      },
      {
        id: 'q-js-6-3',
        question: 'ماذا تفعل الدالة element.classList.toggle("active")؟',
        options: [
          'تضيف الفئة active إذا لم تكن موجودة، وتحذفها إذا كانت موجودة بالفعل',
          'تحذف جميع فئات العنصر الأخرى',
          'تقوم بإخفاء العنصر بالكامل',
          'تنسخ العنصر في أسفل الصفحة'
        ],
        correctIndex: 0,
        explanation: 'الدالة toggle تعمل كزر تشغيل/إطفاء: تضيف الكلاس إن غاب وتحذفه إن وجد، مما يجعلها مثالية للقوائم والوضع الليلي.'
      }
    ]
  },
  {
    id: 'js-07',
    trackId: 'javascript',
    order: 7,
    title: 'الأحداث والتفاعل مع المستخدم (Events & Listeners)',
    englishTitle: 'Event Listeners & User Interactions',
    subtitle: 'الاستماع لنقرات الفأرة، وضغطات لوحة المفاتيح وإرسال النماذج',
    description: `الموقع بدون أحداث هو شاشة صامتة؛ الأحداث (Events) هي إشارات يطلقها المتصفح عندما يقوم المستخدم بإجراء ما (نقرة ماوس، كتابة في حقل، تمرير الصفحة).

كيف نستمع للحدث؟
عبر الدالة السحرية addEventListener:
element.addEventListener('click', (event) => {
  // كود ينفذ عند نقر العنصر
});

أشهر أنواع الأحداث:
• الفأرة: 'click', 'dblclick', 'mouseenter', 'mouseleave'.
• لوحة المفاتيح: 'keydown', 'keyup' (معرفة الحرف المضغوط عبر event.key).
• النماذج: 'input' (أثناء الكتابة لحظة بلحظة), 'change' (عند الخروج من الحقل), 'submit' (عند إرسال النموذج).

كائن الحدث (Event Object):
المتصفح يمرر تلقائياً كائناً يحتوي كل تفاصيل الحدث:
• event.target: العنصر الذي وقع عليه الحدث.
• event.preventDefault(): منع السلوك الافتراضي (مثل منع الفورم من تحديث الصفحة عند الإرسال).`,
    realWorldAnalogy: 'مستمع الحدث مثل جرس باب منزلك: يجلس صامتاً في مكانه يستمع، وبمجرد أن يضغطه زائر ينطلق الرنين في الحال لينبهك.',
    keyTakeaways: [
      'استخدم دائماً event.preventDefault() عند التعامل مع أحداث إرسال النماذج عبر AJAX.',
      'حدث input ينطلق مع كل حرف يُكتب، بينما change لا ينطلق إلا بعد فقدان التركيز (blur).',
      'يمكنك إزالة مستمع الحدث لاحقاً بـ removeEventListener لتوفير الذاكرة.'
    ],
    animationType: 'js-events',
    codeExample: {
      html: `<div class="radar-box">
  <input type="text" id="live-input" placeholder="اكتب أي شيء هنا..." />
  <p>المعاينة المباشرة: <span id="mirror-text" style="color: #38bdf8;"></span></p>
  <p id="key-tracker">آخر مفتاح تم ضغطه: -</p>
</div>`,
      css: `.radar-box {
  background: #0f172a;
  color: white;
  padding: 20px;
  border-radius: 12px;
  max-width: 340px;
}
input {
  width: 100%;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #334155;
  background: #1e293b;
  color: white;
}`,
      js: `const input = document.getElementById('live-input');
const mirror = document.getElementById('mirror-text');
const tracker = document.getElementById('key-tracker');

// الاستماع لحدث الكتابة لحظياً
input.addEventListener('input', (e) => {
  mirror.textContent = e.target.value;
});

// الاستماع لضغطات المفاتيح
input.addEventListener('keydown', (e) => {
  tracker.textContent = 'آخر مفتاح تم ضغطه: ' + e.key;
});`
    },
    estimatedMinutes: 10,
    quizzes: [
      {
        id: 'q-js-7-1',
        question: 'ما هي وظيفة الأمر e.preventDefault() في حدث إرسال النموذج (submit)؟',
        options: [
          'منع السلوك الافتراضي للمتصفح وهو إعادة تحميل الصفحة بالكامل',
          'مسح محتوى الحقول فوراً',
          'إيقاف الإنترنت عن الصفحة',
          'تأكيد حفظ البيانات في السيرفر'
        ],
        correctIndex: 0,
        explanation: 'النماذج في HTML تعيد تحميل الصفحة تلقائياً عند الإرسال، واستدعاء e.preventDefault() يمنع ذلك لنتمكن من معالجة البيانات بسلاسة عبر JavaScript.'
      },
      {
        id: 'q-js-7-2',
        question: 'ما هو الحدث الذي ينطلق فوراً مع كل حرف يكتبه المستخدم داخل حقل الإدخال؟',
        options: [
          'حدث input',
          'حدث submit',
          'حدث hover',
          'حدث blur'
        ],
        correctIndex: 0,
        explanation: 'حدث input ينطلق في نفس اللحظة التي تتغير فيها قيمة الحقل مع كل ضغطة حرف أو مسح.'
      },
      {
        id: 'q-js-7-3',
        question: 'كيف يمكننا معرفة العنصر الدقيق الذي ضغط عليه المستخدم داخل كائن الحدث؟',
        options: [
          'عبر الخاصية e.target',
          'عبر الخاصية e.where',
          'عبر الدالة e.getElement()',
          'عبر e.sender'
        ],
        correctIndex: 0,
        explanation: 'الخاصية e.target تشير مباشرة إلى عقدة الـ DOM الدقيقة التي تم إطلاق الحدث عليها بواسطة المستخدم.'
      }
    ]
  },
  {
    id: 'js-08',
    trackId: 'javascript',
    order: 8,
    title: 'العمليات غير المتزامنة وحلقة الأحداث (Async & Fetch)',
    englishTitle: 'Asynchronous JS, Promises, Fetch & Event Loop',
    subtitle: 'جلب البيانات من الخوادم، الوعود Promises والـ async/await وحلقة الأحداث',
    description: `جافاسكريبت تعمل في خيط أحادي (Single Threaded)؛ أي تنفذ تعليمة واحدة فقط في نفس اللحظة.
إذا قمنا بطلب ملف كبير من السيرفر بشكل متزامن، ستتجمد الصفحة بالكامل لثوانٍ!

الحل: البرمجة غير المتزامنة (Asynchronous JavaScript):
المتصفح يرسل طلب السيرفر في الخلفية (عبر Web APIs)، ويستمر في تشغيل الموقع للمستخدم دون أي تجمد.
عندما تنتهي العملية، تعود النتيجة عبر حلقة الأحداث (Event Loop) لمعالجتها.

دالة fetch لجلب البيانات من السيرفر:
fetch('https://api.example.com/users')
  .then(res => res.json())
  .then(data => console.log(data));

الصيغة الحديثة الأسهل (async / await):
async function loadUsers() {
  const response = await fetch('https://api.example.com/users');
  const data = await response.json();
  console.log(data);
}`,
    realWorldAnalogy: 'العمليات غير المتزامنة مثل طلب القهوة في المقهى: يعطيك الموظف قرص المناداة (Promise) وتجلس على طاولتك تتصفح هاتفك براحة (دون تجمد)، وعندما تجهز القهوة يهتز القرص لتستلمها.',
    keyTakeaways: [
      'كلمة await لا يمكن استخدامها إلا داخل دالة معرفة بـ async.',
      'استخدم كتلة try...catch مع async/await للتعامل مع أخطاء انقطاع الاتصال بالسيرفر.',
      'حلقة الأحداث (Event Loop) تراقب طابور المهام (Task Queue) وتنقله للمكدس (Call Stack) عند فراغه.'
    ],
    animationType: 'js-async',
    codeExample: {
      html: `<div class="api-demo">
  <button id="fetch-quote-btn">جلب مقولة ملهمة من الخادم</button>
  <div id="quote-display" class="quote-box">اضغط على الزر أعلاه...</div>
</div>`,
      css: `.api-demo {
  background: #0f172a;
  color: white;
  padding: 24px;
  border-radius: 12px;
  max-width: 360px;
}
button {
  background: #0284c7;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}
.quote-box {
  margin-top: 14px;
  padding: 14px;
  background: #1e293b;
  border-radius: 8px;
  border-right: 4px solid #38bdf8;
  font-style: italic;
}`,
      js: `const btn = document.getElementById('fetch-quote-btn');
const display = document.getElementById('quote-display');

// دالة غير متزامنة تحاكي جلب البيانات
async function getInspiringQuote() {
  display.textContent = 'جاري إرسال الطلب للخادم... ⏳';
  try {
    // محاكاة تأخير الشبكة لمدة ثانية واحدة
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // البيانات الواردة
    const quotes = [
      'البرمجة ليست مجرد كتابة كود، بل هي فن حل المشكلات.',
      'كل مطور عظيم بدأ بسطر كود أول لم يكن يفهمه جيداً.',
      'الممارسة اليومية المستمرة تصنع المعجزات.'
    ];
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    
    display.textContent = '✨ ' + randomQuote;
  } catch (error) {
    display.textContent = 'تعذر الاتصال بالخادم!';
  }
}

btn.addEventListener('click', getInspiringQuote);`
    },
    estimatedMinutes: 12,
    quizzes: [
      {
        id: 'q-js-8-1',
        question: 'ما هي الفائدة الأساسية للبرمجة غير المتزامنة (Asynchronous) في جافاسكريبت؟',
        options: [
          'تنفيذ المهام الطويلة (مثل جلب البيانات من السيرفر) في الخلفية دون تجميد واجهة المستخدم',
          'زيادة سرعة معالج الحاسوب الشخصي',
          'تلوين الكود البرمجي تلقائياً',
          'الاستغناء عن استخدام الدوال'
        ],
        correctIndex: 0,
        explanation: 'العمليات غير المتزامنة تسمح للمتصفح بالبقاء سريع الاستجابة لتفاعلات المستخدم أثناء انتظار استجابات السيرفر والشبكة.'
      },
      {
        id: 'q-js-8-2',
        question: 'أين يُسمح فقط بكتابة الكلمة المفتاحية await في جافاسكريبت القياسية؟',
        options: [
          'فقط داخل دالة تم تعريفها بكلمة async (أو في أعلى مستوى من وحدات ES Modules)',
          'داخل أي حلقة تكرار عادية',
          'داخل ملفات CSS فقط',
          'في أي مكان بدون قيود'
        ],
        correctIndex: 0,
        explanation: 'كلمة await تنتظر اكتمال الوعد (Promise)، ولا تعمل إلا في سياق الدوال غير المتزامنة (async functions).'
      },
      {
        id: 'q-js-8-3',
        question: 'ما هو دور حلقة الأحداث (Event Loop) في محرك جافاسكريبت؟',
        options: [
          'مراقبة مكدس التنفيذ (Call Stack) وعند فراغه تنقل دوال الاستدعاء من طابور المهام (Queue) للتنفيذ',
          'رسم الخطوط ثنائية الأبعاد على الشاشة',
          'إغلاق النوافذ المنبثقة تلقائياً',
          'تحديث تاريخ ووقت النظام'
        ],
        correctIndex: 0,
        explanation: 'الـ Event Loop هو المنسق الذكي الذي يراقب تفريغ الـ Call Stack ثم يسحب المهام الجاهزة من الـ Callback Queue لينفذها دون أي تصادم.'
      }
    ]
  }
];
