import React, { useState } from 'react';
import { Play, RotateCcw, Check, Sparkles, Layers, Globe, Eye, FileText, Send, AlertTriangle } from 'lucide-react';

// 1. Browser Parser & Web Flow Simulator
export const HtmlBrowserParserSim: React.FC = () => {
  const [step, setStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const steps = [
    {
      title: '1. كتابة كود الـ HTML في المحرر',
      desc: 'المطور يكتب وسوماً نصية نظيفة مثل <h1>مرحباً</h1> و <p>أنا أتعلم الويب</p>.',
      state: 'code',
      detail: '<!DOCTYPE html><html><body><h1>مرحباً</h1></body></html>'
    },
    {
      title: '2. طلب الصفحة من خادم الويب (HTTP Request)',
      desc: 'المتصفح يطلب الملف عبر الإنترنت، فيرسل السيرفر حزم البيانات بتنسيق نصي مضغوط.',
      state: 'network',
      detail: 'HTTP/2 200 OK -> Content-Type: text/html -> 1.4 KB'
    },
    {
      title: '3. تفكيك الرموز وبناء شجرة DOM (Tokenization & Parsing)',
      desc: 'محرك المتصفح يحلل الوسوم سطراً بسطر ويحولها إلى كائنات متفرعة (DOM Tree).',
      state: 'dom',
      detail: 'Document -> html -> body -> [h1: "مرحباً", p: "أنا أتعلم الويب"]'
    },
    {
      title: '4. عرض الصفحة الحية على الشاشة (Rendering & Paint)',
      desc: 'يقوم المتصفح برسم البكسلات وتوزيع النصوص والألوان بدقة كما يراها المستخدم النهائي.',
      state: 'render',
      detail: 'Painted to screen in 14.2ms at 60fps'
    }
  ];

  const handleNext = () => {
    setStep((prev) => (prev + 1) % steps.length);
  };

  const handleReset = () => {
    setStep(0);
    setIsPlaying(false);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
        <div>
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-orange-400" />
            محاكي معالجة المتصفح لكود HTML
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">شاهد خطوة بخطوة كيف يتحول النص البرمجي إلى صفحة تفاعلية حقيقية</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-xs font-semibold transition"
          >
            <Play className="w-3.5 h-3.5" />
            الخطوة التالية
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            title="إعادة من البداية"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Track */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {steps.map((s, idx) => (
          <button
            key={idx}
            onClick={() => setStep(idx)}
            className={`p-2.5 rounded-lg text-right transition border ${
              step === idx
                ? 'bg-orange-500/15 border-orange-500 text-orange-300 font-semibold shadow-sm'
                : idx < step
                ? 'bg-slate-800/80 border-emerald-500/40 text-emerald-400'
                : 'bg-slate-950/40 border-slate-800 text-slate-500'
            }`}
          >
            <div className="text-[11px] flex items-center justify-between">
              <span>مرحلة {idx + 1}</span>
              {idx < step && <Check className="w-3.5 h-3.5 text-emerald-400" />}
            </div>
            <div className="text-xs truncate font-medium mt-1">{s.title.split('.')[1]}</div>
          </button>
        ))}
      </div>

      {/* Visual Stage */}
      <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-6 min-h-[220px] flex flex-col justify-center">
        {step === 0 && (
          <div className="space-y-3 animate-fadeIn">
            <div className="flex items-center gap-2 text-xs text-orange-400 font-mono">
              <FileText className="w-4 h-4" />
              <span>index.html (ملف نصي عادي)</span>
            </div>
            <pre className="bg-slate-900 border border-slate-800 p-4 rounded-lg text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
{`<!DOCTYPE html>
<html lang="ar">
  <head><title>موقعي</title></head>
  <body>
    <h1>أهلاً بكم في البرمجة!</h1>
    <p>المتصفح يقرأ هذا النص ويحلله.</p>
  </body>
</html>`}
            </pre>
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col items-center justify-center py-4 space-y-4">
            <div className="flex items-center justify-between w-full max-w-md px-4">
              <div className="bg-slate-800 p-3 rounded-xl text-center border border-slate-700">
                <Globe className="w-6 h-6 text-sky-400 mx-auto mb-1" />
                <span className="text-xs font-medium">المتصفح (Client)</span>
              </div>
              
              <div className="flex-1 mx-4 relative flex items-center justify-center">
                <div className="w-full h-0.5 bg-slate-700"></div>
                <div className="absolute px-2 py-1 bg-orange-500 text-white rounded text-[10px] font-mono animate-pulse">
                  GET index.html ⚡
                </div>
              </div>

              <div className="bg-slate-800 p-3 rounded-xl text-center border border-slate-700">
                <Layers className="w-6 h-6 text-amber-400 mx-auto mb-1" />
                <span className="text-xs font-medium">الخادم (Server)</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 text-center font-mono">
              إرسال حزم الـ HTML عبر بروتوكول HTTP/HTTPS إلى جهازك
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <div className="text-xs text-purple-400 font-semibold flex items-center gap-1.5">
              <Layers className="w-4 h-4" />
              <span>بناء شجرة كائنات المستند (DOM Tree)</span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-slate-900 border border-purple-500/40 p-3 rounded-lg">
                <div className="text-[11px] text-slate-400">العقدة الجذرية</div>
                <div className="text-sm font-mono text-purple-300 font-bold mt-1">&lt;html&gt;</div>
              </div>
              <div className="bg-slate-900 border border-purple-500/40 p-3 rounded-lg">
                <div className="text-[11px] text-slate-400">فرع الرأس</div>
                <div className="text-sm font-mono text-purple-300 font-bold mt-1">&lt;head&gt;</div>
                <div className="text-[10px] text-slate-400 mt-1">&lt;title&gt; موجه للمتصفح</div>
              </div>
              <div className="bg-slate-900 border border-purple-500/40 p-3 rounded-lg">
                <div className="text-[11px] text-slate-400">فرع المحتوى</div>
                <div className="text-sm font-mono text-purple-300 font-bold mt-1">&lt;body&gt;</div>
                <div className="text-[10px] text-emerald-400 mt-1">&lt;h1&gt; + &lt;p&gt; للعرض</div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-white text-slate-900 p-6 rounded-xl shadow-lg border border-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-xs text-slate-500 font-mono mr-2">https://my-first-site.com</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">أهلاً بكم في البرمجة!</h1>
            <p className="text-slate-600 text-sm">المتصفح يقرأ هذا النص ويحلله ويعرضه في ثوانٍ معدودة.</p>
          </div>
        )}
      </div>

      {/* Description Box */}
      <div className="mt-4 p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-300 leading-relaxed">
        <span className="font-bold text-orange-400">{steps[step].title}: </span>
        {steps[step].desc}
      </div>
    </div>
  );
};

// 2. Tag Anatomy Inspector
export const HtmlTagAnatomySim: React.FC = () => {
  const [activePart, setActivePart] = useState<'opening' | 'name' | 'attr' | 'val' | 'content' | 'closing'>('opening');

  const parts: Record<string, { name: string; explanation: string; color: string }> = {
    opening: {
      name: 'وسم البداية (Opening Tag)',
      explanation: 'هو القوس < ومحتواه الذي يعلن للمتصفح بداية العنصر ونوعه وخياراته.',
      color: 'text-amber-400'
    },
    name: {
      name: 'اسم الوسم (Tag Name)',
      explanation: 'يحدد نوع العنصر (مثل a للروابط، h1 للعناوين، p للفقرات، img للصور).',
      color: 'text-rose-400'
    },
    attr: {
      name: 'اسم الخاصية (Attribute Name)',
      explanation: 'مفتاح يوفر إعدادات ومعلومات إضافية للعنصر؛ يكتب دائماً داخل وسم البداية فقط.',
      color: 'text-sky-400'
    },
    val: {
      name: 'قيمة الخاصية (Attribute Value)',
      explanation: 'القيمة المخصصة للخاصية وتوضع دائماً بين علامتي تنصيص " " مثل رابط الوجهة أو حجم العرض.',
      color: 'text-emerald-400'
    },
    content: {
      name: 'محتوى العنصر (Element Content)',
      explanation: 'النص أو العناصر الأخرى التي تظهر للمستخدم وتقع بين وسم البداية ووسم النهاية.',
      color: 'text-purple-300'
    },
    closing: {
      name: 'وسم النهاية (Closing Tag)',
      explanation: 'يختم العنصر ويتميز بوجود الشرطة المائلة (Slash /) مثل </a> أو </h1>.',
      color: 'text-amber-400'
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          المشرح التفاعلي لتشريح وسم HTML
        </h4>
        <p className="text-xs text-slate-400 mt-1">اضغط على أي جزء من أجزاء الكود بالأسفل لاكتشاف وظيفته بالتفصيل</p>
      </div>

      {/* Code Dissection Visualizer */}
      <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl flex flex-wrap items-center justify-center gap-1.5 text-base md:text-xl font-mono dir-ltr select-none">
        <button
          onClick={() => setActivePart('opening')}
          className={`px-2 py-1 rounded transition border ${
            activePart === 'opening'
              ? 'bg-amber-500/20 border-amber-400 text-amber-300'
              : 'hover:bg-slate-800 border-transparent text-slate-400'
          }`}
        >
          &lt;
        </button>

        <button
          onClick={() => setActivePart('name')}
          className={`px-2 py-1 rounded transition border ${
            activePart === 'name'
              ? 'bg-rose-500/20 border-rose-400 text-rose-300'
              : 'hover:bg-slate-800 border-transparent text-rose-400 font-bold'
          }`}
        >
          a
        </button>

        <button
          onClick={() => setActivePart('attr')}
          className={`px-2 py-1 rounded transition border ${
            activePart === 'attr'
              ? 'bg-sky-500/20 border-sky-400 text-sky-300'
              : 'hover:bg-slate-800 border-transparent text-sky-400'
          }`}
        >
          href
        </button>

        <span className="text-slate-500">=</span>

        <button
          onClick={() => setActivePart('val')}
          className={`px-2 py-1 rounded transition border ${
            activePart === 'val'
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
              : 'hover:bg-slate-800 border-transparent text-emerald-400'
          }`}
        >
          "https://google.com"
        </button>

        <button
          onClick={() => setActivePart('attr')}
          className={`px-2 py-1 rounded transition border ${
            activePart === 'attr'
              ? 'bg-sky-500/20 border-sky-400 text-sky-300'
              : 'hover:bg-slate-800 border-transparent text-sky-400'
          }`}
        >
          target
        </button>

        <span className="text-slate-500">=</span>

        <button
          onClick={() => setActivePart('val')}
          className={`px-2 py-1 rounded transition border ${
            activePart === 'val'
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
              : 'hover:bg-slate-800 border-transparent text-emerald-400'
          }`}
        >
          "_blank"
        </button>

        <button
          onClick={() => setActivePart('opening')}
          className={`px-2 py-1 rounded transition border ${
            activePart === 'opening'
              ? 'bg-amber-500/20 border-amber-400 text-amber-300'
              : 'hover:bg-slate-800 border-transparent text-slate-400'
          }`}
        >
          &gt;
        </button>

        <button
          onClick={() => setActivePart('content')}
          className={`px-3 py-1 rounded transition border ${
            activePart === 'content'
              ? 'bg-purple-500/20 border-purple-400 text-purple-200'
              : 'hover:bg-slate-800 border-transparent text-slate-200 font-sans'
          }`}
        >
          زيارة محرك البحث
        </button>

        <button
          onClick={() => setActivePart('closing')}
          className={`px-2 py-1 rounded transition border ${
            activePart === 'closing'
              ? 'bg-amber-500/20 border-amber-400 text-amber-300'
              : 'hover:bg-slate-800 border-transparent text-slate-400 font-bold'
          }`}
        >
          &lt;/a&gt;
        </button>
      </div>

      {/* Explanatory Callout */}
      <div className="mt-5 p-4 rounded-xl bg-slate-950/70 border border-slate-800">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
          <span className="text-sm font-bold text-white">
            {parts[activePart]?.name || 'اختر جزءاً لمعرفة دوره'}
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          {parts[activePart]?.explanation || ''}
        </p>
      </div>
    </div>
  );
};

// 3. Headings & Hierarchy Ladder
export const HtmlHeadingsSim: React.FC = () => {
  const [selectedHeading, setSelectedHeading] = useState<number>(1);

  const headings = [
    { tag: 'h1', size: 'text-2xl md:text-3xl', weight: 'الأعلى أهمية (عنوان الصفحة الرئيسي)', count: '1 فقط لكل صفحة', seo: '100% أهمية في SEO' },
    { tag: 'h2', size: 'text-xl md:text-2xl', weight: 'عنوان رئيسي للقسم الأول', count: 'متعدد حسب الأقسام', seo: '85% أهمية' },
    { tag: 'h3', size: 'text-lg md:text-xl', weight: 'عنوان فرعي يتبع h2', count: 'متعدد للمواضيع الفرعية', seo: '65% أهمية' },
    { tag: 'h4', size: 'text-base md:text-lg', weight: 'عنوان فرعي إضافي', count: 'للقوائم والبطاقات', seo: '40% أهمية' },
    { tag: 'h5', size: 'text-sm md:text-base', weight: 'عنوان دقيق جداً', count: 'نادراً ما يلزم', seo: '20% أهمية' },
    { tag: 'h6', size: 'text-xs md:text-sm', weight: 'أصغر مستوى للعناوين', count: 'لتفاصيل الهوامش', seo: '10% أهمية' }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          السلم الهرمي للعناوين من h1 إلى h6
        </h4>
        <p className="text-xs text-slate-400 mt-1">توضح درجات الأهمية البصرية ومقاييس محركات البحث SEO</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Ladder buttons */}
        <div className="space-y-2">
          {headings.map((h, i) => (
            <button
              key={h.tag}
              onClick={() => setSelectedHeading(i + 1)}
              className={`w-full text-right p-3 rounded-xl border transition flex items-center justify-between ${
                selectedHeading === i + 1
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm'
                  : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm px-2 py-0.5 rounded bg-slate-800 text-indigo-300 font-bold">
                  &lt;{h.tag}&gt;
                </span>
                <span className="text-xs font-medium">{h.weight}</span>
              </div>
              <span className="text-[11px] text-slate-500 font-mono">{h.count}</span>
            </button>
          ))}
        </div>

        {/* Right: Live Preview */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 flex flex-col justify-center">
          <div className="text-xs text-slate-500 mb-2 font-mono">معاينة المتصفح المباشرة:</div>
          <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
            {selectedHeading === 1 && (
              <h1 className="text-2xl font-bold text-indigo-400 border-b border-slate-800 pb-2">
                دليل هندسة الويب الشامل 2026
              </h1>
            )}
            {selectedHeading === 2 && (
              <h2 className="text-xl font-bold text-indigo-300">
                الفصل الأول: البنية الأساسية للغات الويب
              </h2>
            )}
            {selectedHeading === 3 && (
              <h3 className="text-lg font-semibold text-slate-200">
                1.1 كيفية قراءة المتصفح للعناصر
              </h3>
            )}
            {selectedHeading === 4 && (
              <h4 className="text-base font-semibold text-slate-300">
                ملاحظة فنية هامة للمطورين
              </h4>
            )}
            {selectedHeading === 5 && (
              <h5 className="text-sm font-medium text-slate-400">
                مرجع الكود والمعايير القياسية
              </h5>
            )}
            {selectedHeading === 6 && (
              <h6 className="text-xs font-medium text-slate-500">
                تاريخ آخر تحديث: مارس 2026
              </h6>
            )}
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              هذه فقرة نصية &lt;p&gt; عادية توضح نسبة التناسب بين حجم العنوان المحدد والخط المقروء اليومي.
            </p>
          </div>

          <div className="mt-4 p-3 bg-indigo-950/30 border border-indigo-900/50 rounded-lg text-xs text-indigo-200">
            <span className="font-bold">مؤشر الفهرسة: </span>
            {headings[selectedHeading - 1].seo} · {headings[selectedHeading - 1].count}
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Media & Links Simulator
export const HtmlMediaSim: React.FC = () => {
  const [altVisible, setAltVisible] = useState<boolean>(true);
  const [isBroken, setIsBroken] = useState<boolean>(false);
  const [linkTarget, setLinkTarget] = useState<'_blank' | '_self'>('_blank');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Eye className="w-5 h-5 text-emerald-400" />
          مختبر الروابط والصور التفاعلي
        </h4>
        <p className="text-xs text-slate-400 mt-1">جرب سيناريو انقطاع الصورة وأهمية خاصية alt للوصولية وتهيئة المتصفح</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-3">
            <span className="text-xs font-bold text-slate-300">محاكاة سيناريو الصورة:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setIsBroken(false)}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium border transition ${
                  !isBroken ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'border-slate-800 text-slate-400'
                }`}
              >
                صورة سليمة 100%
              </button>
              <button
                onClick={() => setIsBroken(true)}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium border transition ${
                  isBroken ? 'bg-rose-500/20 border-rose-500 text-rose-300' : 'border-slate-800 text-slate-400'
                }`}
              >
                محاكاة فشل التحميل
              </button>
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer pt-2">
              <input
                type="checkbox"
                checked={altVisible}
                onChange={(e) => setAltVisible(e.target.checked)}
                className="rounded border-slate-700 text-emerald-500"
              />
              <span>تضمين خاصية النص البديل alt="مطور ويب يصمم واجهة مستخدم"</span>
            </label>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
            <span className="text-xs font-bold text-slate-300">سلوك الرابط التشعبي:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setLinkTarget('_blank')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium border transition ${
                  linkTarget === '_blank' ? 'bg-sky-500/20 border-sky-500 text-sky-300' : 'border-slate-800 text-slate-400'
                }`}
              >
                target="_blank" (نافذة جديدة)
              </button>
              <button
                onClick={() => setLinkTarget('_self')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium border transition ${
                  linkTarget === '_self' ? 'bg-sky-500/20 border-sky-500 text-sky-300' : 'border-slate-800 text-slate-400'
                }`}
              >
                target="_self" (نفس النافذة)
              </button>
            </div>
          </div>
        </div>

        {/* Visual Box */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl flex flex-col justify-center">
          <div className="border border-slate-800 rounded-lg overflow-hidden bg-slate-900 min-h-[160px] flex items-center justify-center p-4">
            {!isBroken ? (
              <div className="text-center">
                <div className="w-full h-32 bg-gradient-to-r from-emerald-600 to-teal-700 rounded flex items-center justify-center text-white font-bold text-sm shadow">
                  صورة حقيقية تم تحميلها بنجاح 🖼️
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-rose-500/50 p-4 rounded-lg text-center w-full">
                <AlertTriangle className="w-6 h-6 text-rose-400 mx-auto mb-2" />
                <div className="text-xs text-rose-300 font-bold mb-1">تعذر تحميل ملف الصورة من السيرفر!</div>
                {altVisible ? (
                  <div className="text-xs bg-slate-800 p-2 rounded text-slate-300 border border-slate-700 font-mono mt-2">
                    النص البديل المعروض بدلاً عنها: "مطور ويب يصمم واجهة مستخدم"
                  </div>
                ) : (
                  <div className="text-[11px] text-slate-500 italic mt-1">
                    لم تتم إضافة alt؛ سيظهر مربع فارغ للمستخدم وقارئات الشاشة ستتجاهله!
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="mt-4 text-center">
            <a
              href="#preview"
              onClick={(e) => {
                e.preventDefault();
                alert(
                  linkTarget === '_blank'
                    ? 'تم فتح الرابط في نافذة جديدة (target="_blank")'
                    : 'تم استبدال الصفحة الحالية (target="_self")'
                );
              }}
              className="inline-flex items-center gap-1.5 text-xs text-sky-400 font-bold hover:underline"
            >
              انقر لتجربة رابط {linkTarget} 🔗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// 5. Lists & Tables Visualizer
export const HtmlListsTablesSim: React.FC = () => {
  const [listType, setListType] = useState<'ul' | 'ol'>('ul');
  const [activeCell, setActiveCell] = useState<string>('tr');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-yellow-400" />
          مختبر القوائم وجداول البيانات المنسقة
        </h4>
        <p className="text-xs text-slate-400 mt-1">فهم الفرق بين القوائم النقطية والمرقمة وتشريح وسوم الجدول tr, th, td</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Lists Sandbox */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-white">نوع القائمة:</span>
            <div className="flex gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => setListType('ul')}
                className={`px-3 py-1 text-xs rounded font-medium transition ${
                  listType === 'ul' ? 'bg-yellow-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                &lt;ul&gt; نقطية
              </button>
              <button
                onClick={() => setListType('ol')}
                className={`px-3 py-1 text-xs rounded font-medium transition ${
                  listType === 'ol' ? 'bg-yellow-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                &lt;ol&gt; مرقمة
              </button>
            </div>
          </div>

          <div className="bg-slate-900 p-4 rounded-lg border border-slate-800/80">
            {listType === 'ul' ? (
              <ul className="list-disc list-inside space-y-2 text-xs text-slate-300">
                <li>تعلم أساسيات HTML5 (عنصر &lt;li&gt;)</li>
                <li>تنسيق المظهر عبر CSS3</li>
                <li>إضافة المنطق التفاعلي عبر JavaScript</li>
              </ul>
            ) : (
              <ol className="list-decimal list-inside space-y-2 text-xs text-slate-300">
                <li>الخطوة الأولى: كتابة الهيكل النصي</li>
                <li>الخطوة الثانية: تصميم القوالب المتجاوبة</li>
                <li>الخطوة الثالثة: برمجة الأحداث ومعالجة البيانات</li>
              </ol>
            )}
          </div>
        </div>

        {/* Tables Sandbox */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-white">تشريح خلايا الجدول &lt;table&gt;:</span>
            <div className="flex gap-1 text-[11px] font-mono">
              <button
                onClick={() => setActiveCell('th')}
                className={`px-2 py-0.5 rounded border ${
                  activeCell === 'th' ? 'bg-yellow-500/20 border-yellow-400 text-yellow-300' : 'border-slate-800 text-slate-400'
                }`}
              >
                &lt;th&gt; رأس
              </button>
              <button
                onClick={() => setActiveCell('td')}
                className={`px-2 py-0.5 rounded border ${
                  activeCell === 'td' ? 'bg-yellow-500/20 border-yellow-400 text-yellow-300' : 'border-slate-800 text-slate-400'
                }`}
              >
                &lt;td&gt; خلية
              </button>
            </div>
          </div>

          <table className="w-full text-xs text-right border-collapse">
            <thead>
              <tr className="bg-slate-800 border-b border-slate-700">
                <th className={`p-2.5 transition ${activeCell === 'th' ? 'bg-yellow-500/20 text-yellow-300' : 'text-slate-300'}`}>
                  المسار
                </th>
                <th className={`p-2.5 transition ${activeCell === 'th' ? 'bg-yellow-500/20 text-yellow-300' : 'text-slate-300'}`}>
                  المستوى
                </th>
                <th className={`p-2.5 transition ${activeCell === 'th' ? 'bg-yellow-500/20 text-yellow-300' : 'text-slate-300'}`}>
                  المدة
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-800/80 hover:bg-slate-900/60">
                <td className={`p-2.5 transition ${activeCell === 'td' ? 'bg-yellow-500/10 text-yellow-200' : 'text-slate-400'}`}>
                  HTML5
                </td>
                <td className={`p-2.5 transition ${activeCell === 'td' ? 'bg-yellow-500/10 text-yellow-200' : 'text-slate-400'}`}>
                  مبتدئ
                </td>
                <td className={`p-2.5 transition ${activeCell === 'td' ? 'bg-yellow-500/10 text-yellow-200' : 'text-slate-400'}`}>
                  3 ساعات
                </td>
              </tr>
              <tr className="hover:bg-slate-900/60">
                <td className={`p-2.5 transition ${activeCell === 'td' ? 'bg-yellow-500/10 text-yellow-200' : 'text-slate-400'}`}>
                  CSS3
                </td>
                <td className={`p-2.5 transition ${activeCell === 'td' ? 'bg-yellow-500/10 text-yellow-200' : 'text-slate-400'}`}>
                  متوسط
                </td>
                <td className={`p-2.5 transition ${activeCell === 'td' ? 'bg-yellow-500/10 text-yellow-200' : 'text-slate-400'}`}>
                  5 ساعات
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 6. Forms & Input Data Flow
export const HtmlFormsSim: React.FC = () => {
  const [formData, setFormData] = useState({ name: 'سارة أحمد', email: 'sara@example.com', role: 'developer' });
  const [isSent, setIsSent] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Send className="w-5 h-5 text-emerald-400" />
          محاكي تدفق بيانات النماذج (Form Flow & Payload)
        </h4>
        <p className="text-xs text-slate-400 mt-1">اكتب في النموذج وشاهد كيف تتجمع حزم البيانات المجهزة للإرسال إلى السيرفر</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Form Client */}
        <form onSubmit={handleSubmit} className="bg-slate-950 border border-slate-800 p-5 rounded-xl space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              اسم المستخدم (name="username"):
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              البريد الإلكتروني (type="email"):
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 rounded-lg text-xs transition flex items-center justify-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            إرسال النموذج (Submit POST)
          </button>
        </form>

        {/* Server Payload Inspector */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
              <span className="text-xs font-bold text-slate-300 font-mono">حزمة البيانات المرسلة للخادم:</span>
              {isSent && (
                <span className="text-[10px] px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full font-bold animate-pulse">
                  تم الاستلام بنجاح 200 OK!
                </span>
              )}
            </div>
            <pre className="bg-slate-900 p-3 rounded-lg text-xs font-mono text-emerald-300 leading-relaxed overflow-x-auto">
{`POST /api/register HTTP/1.1
Content-Type: application/x-www-form-urlencoded

username=${encodeURIComponent(formData.name)}&
email=${encodeURIComponent(formData.email)}`}
            </pre>
          </div>

          <div className="text-[11px] text-slate-400 mt-3 bg-slate-900/50 p-2.5 rounded border border-slate-800/80">
            خاصية <code className="text-emerald-400 font-bold">name</code> في حقل الإدخال هي المفتاح الذي يتعرف به السيرفر على محتوى كل حقل.
          </div>
        </div>
      </div>
    </div>
  );
};

// 7. Semantic HTML vs Div Soup
export const HtmlSemanticSim: React.FC = () => {
  const [mode, setMode] = useState<'div' | 'semantic'>('semantic');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
        <div>
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-400" />
            مقارنة الهيكل الدلالي (Semantic HTML) ضد حساء الـ Div
          </h4>
          <p className="text-xs text-slate-400 mt-1">بدّل بين النمطين لترى الفارق الجوهري في وضوح البنية لـ SEO وقارئات الشاشة</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setMode('div')}
            className={`px-3 py-1.5 text-xs rounded-lg font-medium border transition ${
              mode === 'div' ? 'bg-rose-500/20 border-rose-500 text-rose-300' : 'border-slate-800 text-slate-400'
            }`}
          >
            حساء الـ &lt;div&gt; القديم
          </button>
          <button
            onClick={() => setMode('semantic')}
            className={`px-3 py-1.5 text-xs rounded-lg font-medium border transition ${
              mode === 'semantic' ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300' : 'border-slate-800 text-slate-400'
            }`}
          >
            الهيكل الدلالي الحديث &lt;header, main&gt;
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Visual Wireframe */}
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
          <div className={`p-3 rounded-lg border text-center text-xs font-mono font-bold transition ${
            mode === 'semantic' ? 'bg-indigo-900/30 border-indigo-500 text-indigo-300' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}>
            {mode === 'semantic' ? '<header> ترويسة الموقع الشاملة </header>' : '<div class="header"> رأس الصفحة </div>'}
          </div>

          <div className={`p-2 rounded-lg border text-center text-xs font-mono font-bold transition ${
            mode === 'semantic' ? 'bg-sky-900/30 border-sky-500 text-sky-300' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}>
            {mode === 'semantic' ? '<nav> روابط التنقل الرئيسية </nav>' : '<div class="navbar"> روابط </div>'}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className={`col-span-2 p-6 rounded-lg border text-center text-xs font-mono font-bold transition ${
              mode === 'semantic' ? 'bg-emerald-900/30 border-emerald-500 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}>
              {mode === 'semantic' ? '<main> + <article> المحتوى الفريد </main>' : '<div class="content"> محتوى </div>'}
            </div>

            <div className={`p-6 rounded-lg border text-center text-xs font-mono font-bold transition ${
              mode === 'semantic' ? 'bg-purple-900/30 border-purple-500 text-purple-300' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}>
              {mode === 'semantic' ? '<aside> جانبي </aside>' : '<div class="sidebar"> </div>'}
            </div>
          </div>

          <div className={`p-3 rounded-lg border text-center text-xs font-mono font-bold transition ${
            mode === 'semantic' ? 'bg-slate-800/80 border-slate-600 text-slate-300' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}>
            {mode === 'semantic' ? '<footer> تذييل الصفحة وحقوق النشر </footer>' : '<div class="footer"> فوتر </div>'}
          </div>
        </div>

        {/* Benefits Breakdown */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl flex flex-col justify-center space-y-3">
          <div className="text-xs font-bold text-white mb-1">
            {mode === 'semantic' ? 'مميزات الهيكل الدلالي القياسي:' : 'سلبيات الاعتماد المفرط على div:'}
          </div>
          {mode === 'semantic' ? (
            <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>محركات البحث (Google) تفهم مباشرة أين يقع محتوى المقال الفعلي فتمنحك أسبقية في الترتيب.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>قارئات الشاشة للمكفوفين تستطيع القفز مباشرة إلى &lt;main&gt; دون إضاعة وقت المستخدم.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>سهولة قراءة الكود وصيانته عند العمل ضمن فريق برمجي كبير.</span>
              </li>
            </ul>
          ) : (
            <ul className="space-y-2 text-xs text-rose-300/90 leading-relaxed">
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>المتصفح يرى كل العناصر كصناديق مبهمة لا معنى لها.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>صعوبة وصول ذوي الاحتياجات الخاصة لأجزاء الصفحة الحيوية.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>تداخل وتضخم في الكود البرمجي (Div Soup).</span>
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
