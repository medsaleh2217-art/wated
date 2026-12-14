import React, { useState, useEffect } from 'react';
import { Cpu, Terminal, GitBranch, RotateCcw, Play, CheckCircle2, AlertOctagon, Zap, Layers, RefreshCw } from 'lucide-react';

// 1. Variables & Memory Box Inspector
export const JsVariablesSim: React.FC = () => {
  const [constVal] = useState<string>('watad.dev');
  const [letVal, setLetVal] = useState<number>(100);
  const [attemptError, setAttemptError] = useState<string | null>(null);

  const handleAttemptConstMutate = () => {
    setAttemptError('TypeError: Assignment to constant variable! (const محمي من إعادة الإسناد)');
    setTimeout(() => setAttemptError(null), 3000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-yellow-400" />
          مختبر الذاكرة والمتغيرات (const ضد let)
        </h4>
        <p className="text-xs text-slate-400 mt-1">جرب تعديل قيمة let السلسة، ثم حاول تعديل const ولاحظ كيف تحمي جافاسكريبت الثوابت</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Const Memory Box */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-rose-400">const siteUrl = "{constVal}"</span>
            <span className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full font-bold">مغلق بقفل 🔒</span>
          </div>
          <div className="p-4 bg-slate-900 rounded-lg border border-slate-800 text-center font-mono text-sm text-slate-200">
            {constVal}
          </div>
          <button
            onClick={handleAttemptConstMutate}
            className="w-full bg-slate-800 hover:bg-rose-900/40 text-rose-300 py-1.5 rounded-lg text-xs font-semibold border border-rose-900/60 transition"
          >
            محاولة تغيير قيمة const siteUrl ⚠️
          </button>
          {attemptError && (
            <div className="text-[11px] text-rose-400 bg-rose-950/60 p-2 rounded border border-rose-800/80 animate-bounce">
              {attemptError}
            </div>
          )}
        </div>

        {/* Let Memory Box */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-400">let score = {letVal}</span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold">قابل للتغيير ✏️</span>
          </div>
          <div className="p-4 bg-slate-900 rounded-lg border border-slate-800 text-center font-mono text-sm text-emerald-300 font-bold">
            {letVal}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setLetVal((prev) => prev + 10)}
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-1.5 rounded-lg text-xs font-semibold transition"
            >
              score += 10
            </button>
            <button
              onClick={() => setLetVal(0)}
              className="px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 py-1.5 rounded-lg text-xs font-semibold transition"
            >
              تصفير
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. Conditions & Logic Gate Flow
export const JsConditionsSim: React.FC = () => {
  const [score, setScore] = useState<number>(75);

  let branch = 'fail';
  if (score >= 90) branch = 'excellent';
  else if (score >= 60) branch = 'pass';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-yellow-400" />
          شجرة القرارات الشرطية ومسارات التيار (if / else if / else)
        </h4>
        <p className="text-xs text-slate-400 mt-1">حرّك درجة الاختبار ولاحظ أي مسار شرطي يضيء تيار الكهرباء فيه</p>
      </div>

      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 mb-5">
        <div className="flex justify-between text-xs text-slate-300 mb-1">
          <span>درجة الطالب في الامتحان:</span>
          <span className="font-mono text-yellow-400 font-bold">{score} / 100</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={score}
          onChange={(e) => setScore(Number(e.target.value))}
          className="w-full accent-yellow-400"
        />
      </div>

      {/* Decision Tree Paths */}
      <div className="space-y-2">
        <div className={`p-3 rounded-lg border transition font-mono text-xs flex items-center justify-between ${
          branch === 'excellent'
            ? 'bg-emerald-950/60 border-emerald-400 text-emerald-300 font-bold shadow-md ring-1 ring-emerald-400'
            : 'bg-slate-950 border-slate-800 text-slate-500'
        }`}>
          <span>if (score &gt;= 90) &#123; تقدير ممتاز 🌟 &#125;</span>
          {branch === 'excellent' && <span className="text-[11px] bg-emerald-500 text-slate-950 px-2 py-0.5 rounded font-sans">نشط الآن ⚡</span>}
        </div>

        <div className={`p-3 rounded-lg border transition font-mono text-xs flex items-center justify-between ${
          branch === 'pass'
            ? 'bg-sky-950/60 border-sky-400 text-sky-300 font-bold shadow-md ring-1 ring-sky-400'
            : 'bg-slate-950 border-slate-800 text-slate-500'
        }`}>
          <span>else if (score &gt;= 60) &#123; ناجح ومؤهل 👍 &#125;</span>
          {branch === 'pass' && <span className="text-[11px] bg-sky-500 text-slate-950 px-2 py-0.5 rounded font-sans">نشط الآن ⚡</span>}
        </div>

        <div className={`p-3 rounded-lg border transition font-mono text-xs flex items-center justify-between ${
          branch === 'fail'
            ? 'bg-rose-950/60 border-rose-400 text-rose-300 font-bold shadow-md ring-1 ring-rose-400'
            : 'bg-slate-950 border-slate-800 text-slate-500'
        }`}>
          <span>else &#123; يحتاج إعادة المحاولة 🔄 &#125;</span>
          {branch === 'fail' && <span className="text-[11px] bg-rose-500 text-slate-950 px-2 py-0.5 rounded font-sans">نشط الآن ⚡</span>}
        </div>
      </div>
    </div>
  );
};

// 3. The Function Machine Factory
export const JsFunctionsSim: React.FC = () => {
  const [paramA, setParamA] = useState<number>(5);
  const [paramB, setParamB] = useState<number>(7);
  const [result, setResult] = useState<number>(35);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const runMachine = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setResult(paramA * paramB);
      setIsProcessing(false);
    }, 400);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-400" />
          مصنع الدوال البرمجية (Parameters in ➔ Return out)
        </h4>
        <p className="text-xs text-slate-400 mt-1">تغذي الدالة بالمدخلات، يعالجها خط الإنتاج، وتخرج القيمة الناتجة بالأمر return</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        {/* 1. Inputs */}
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-3">
          <div className="text-xs font-bold text-sky-400 font-mono">1. المدخلات (Parameters)</div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">المعامل x:</label>
            <input
              type="number"
              value={paramA}
              onChange={(e) => setParamA(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-xs text-white"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">المعامل y:</label>
            <input
              type="number"
              value={paramB}
              onChange={(e) => setParamB(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-xs text-white"
            />
          </div>
        </div>

        {/* 2. Factory processing */}
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-center space-y-3">
          <div className="text-xs font-bold text-yellow-400 font-mono">2. معالجة الدالة</div>
          <div className="text-xs font-mono bg-slate-900 p-2.5 rounded text-emerald-300 border border-slate-800">
            return x * y;
          </div>
          <button
            onClick={runMachine}
            disabled={isProcessing}
            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2 rounded-lg text-xs transition flex items-center justify-center gap-1.5 shadow"
          >
            {isProcessing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            تشغيل الدالة multiply(x, y)
          </button>
        </div>

        {/* 3. Output */}
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-center space-y-2">
          <div className="text-xs font-bold text-emerald-400 font-mono">3. المخرجات (return value)</div>
          <div className="p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-2xl font-mono font-bold text-emerald-300">
            {result}
          </div>
          <p className="text-[11px] text-slate-400">القيمة المرجعة جاهزة للتخزين أو الطباعة</p>
        </div>
      </div>
    </div>
  );
};

// 4. Arrays & Objects Visual Rack
export const JsArraysObjectsSim: React.FC = () => {
  const [items, setItems] = useState<string[]>(['HTML', 'CSS', 'JavaScript']);

  const handlePush = () => {
    const options = ['React', 'TypeScript', 'Node.js', 'Vite', 'Tailwind'];
    const nextItem = options[items.length % options.length];
    setItems([...items, nextItem]);
  };

  const handlePop = () => {
    if (items.length > 0) {
      setItems(items.slice(0, items.length - 1));
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-yellow-400" />
          رف المصفوفات والكائنات (Array Indexing & Methods)
        </h4>
        <p className="text-xs text-slate-400 mt-1">تفاعل مع الفهارس من [0] واختبر إضافة عناصر بـ push() وحذفها بـ pop()</p>
      </div>

      <div className="flex gap-2 mb-4">
        <button
          onClick={handlePush}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition"
        >
          array.push('عنصر') ➕
        </button>
        <button
          onClick={handlePop}
          disabled={items.length === 0}
          className="bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition"
        >
          array.pop() ➖
        </button>
      </div>

      {/* Array Rack */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto">
        <div className="text-[11px] font-mono text-slate-500 mb-3">
          const skills = [{items.map((i) => `"${i}"`).join(', ')}]; // length: {items.length}
        </div>
        <div className="flex gap-3 min-w-max">
          {items.map((item, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-center min-w-[90px] shadow">
              <span className="block text-[10px] font-mono text-yellow-400 font-bold mb-1">
                الفهرس [{idx}]
              </span>
              <span className="text-xs font-semibold text-white">{item}</span>
            </div>
          ))}
          {items.length === 0 && (
            <div className="text-xs text-slate-500 p-4">المصفوفة فارغة حالياً []</div>
          )}
        </div>
      </div>
    </div>
  );
};

// 5. Loops in Slow Motion
export const JsLoopsSim: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const maxSteps = 5;

  const handleStepForward = () => {
    if (currentStep < maxSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
        <div>
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-sky-400" />
            حلقة التكرار بالتصوير البطيء (for Loop Stepper)
          </h4>
          <p className="text-xs text-slate-400 mt-1">امشِ دورة بدورة لتفهم كيف يزيد العداد ومتى يتوقف شرط الاستمرار</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleStepForward}
            disabled={currentStep >= maxSteps}
            className="bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1"
          >
            <Play className="w-3.5 h-3.5" />
            الدورة التالية (i++)
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Loop Code with Highlights */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs leading-relaxed">
          <div className="text-slate-500">// الكود قيد التنفيذ:</div>
          <div className="text-slate-200 mt-1">
            for (<span className={currentStep === 0 ? 'bg-amber-500/30 text-amber-300 font-bold px-1 rounded' : ''}>let i = 0;</span>{' '}
            <span className={currentStep < maxSteps ? 'bg-sky-500/30 text-sky-300 font-bold px-1 rounded' : 'bg-rose-500/30 text-rose-300 px-1 rounded'}>
              i &lt; 5;
            </span>{' '}
            <span className="text-emerald-400">i++</span>) &#123;
          </div>
          <div className="pl-4 text-emerald-300">
            console.log("طبعنا الدورة: ", i);
          </div>
          <div className="text-slate-200">&#125;</div>
        </div>

        {/* Live Counters */}
        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 text-center space-y-3">
          <div className="text-xs text-slate-400">قيمة المتغير i الحالية في الذاكرة:</div>
          <div className="text-3xl font-mono font-bold text-sky-400">{currentStep}</div>
          <div className="text-xs">
            {currentStep < maxSteps ? (
              <span className="text-emerald-400">الشرط (i &lt; 5) صحيح ✅ الدورة مستمرة</span>
            ) : (
              <span className="text-rose-400 font-bold">الشرط (5 &lt; 5) غير صحيح ❌ انتهت الحلقة وخرج الكود</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 6. DOM Surgeon Lab
export const JsDomManipulationSim: React.FC = () => {
  const [title, setTitle] = useState<string>('العنوان الافتراضي');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [badgeText, setBadgeText] = useState<string>('عادي');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Terminal className="w-5 h-5 text-emerald-400" />
          مختبر جراحة الـ DOM (DOM Surgeon Lab)
        </h4>
        <p className="text-xs text-slate-400 mt-1">اضغط على أوامر JS بالأسفل وشاهد التغيير اللحظي في عناصر صفحة HTML</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Buttons / JS Commands */}
        <div className="space-y-2">
          <button
            onClick={() => setTitle('مبرمج ويب محترف 🚀')}
            className="w-full text-right p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-emerald-500 font-mono text-xs text-emerald-300 transition"
          >
            title.textContent = 'مبرمج ويب محترف 🚀';
          </button>

          <button
            onClick={() => setIsDark(!isDark)}
            className="w-full text-right p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-purple-500 font-mono text-xs text-purple-300 transition"
          >
            card.classList.toggle('dark-mode');
          </button>

          <button
            onClick={() => setBadgeText('VIP 🔥')}
            className="w-full text-right p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-amber-500 font-mono text-xs text-amber-300 transition"
          >
            badge.innerText = 'VIP 🔥';
          </button>

          <button
            onClick={() => {
              setTitle('العنوان الافتراضي');
              setIsDark(false);
              setBadgeText('عادي');
            }}
            className="w-full text-center p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-400 transition"
          >
            إعادة تعيين الحالة الأصلية
          </button>
        </div>

        {/* Live DOM Node preview */}
        <div
          className={`p-6 rounded-xl border transition-all duration-300 flex flex-col justify-center ${
            isDark ? 'bg-slate-950 border-purple-500 text-white shadow-xl' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              badgeText === 'VIP 🔥' ? 'bg-amber-500 text-slate-950' : 'bg-slate-200 text-slate-700'
            }`}>
              {badgeText}
            </span>
            <span className="text-[10px] font-mono opacity-50">&lt;div id="card"&gt;</span>
          </div>
          <h3 className="text-base font-bold mb-1">{title}</h3>
          <p className="text-xs opacity-75">
            هذا العنصر يعبر عن كائن حقيقي في شجرة DOM تم تعديل خصائصه بواسطة جافاسكريبت.
          </p>
        </div>
      </div>
    </div>
  );
};

// 7. Event Listener Radar
export const JsEventsSim: React.FC = () => {
  const [lastEvent, setLastEvent] = useState<string>('لم يحدث أي تفاعل بعد');
  const [clickCount, setClickCount] = useState<number>(0);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-400" />
          رادار الأحداث والتفاعل (Event Listeners Radar)
        </h4>
        <p className="text-xs text-slate-400 mt-1">انقر، مرر، أو اكتب في المساحة التالية لمشاهدة التقاط كائن الحدث (event object)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Interactive Event Pad */}
        <div
          onClick={(e) => {
            setClickCount((c) => c + 1);
            setLastEvent(`click في الإحداثيات (X: ${e.nativeEvent.offsetX}, Y: ${e.nativeEvent.offsetY})`);
          }}
          onMouseEnter={() => setLastEvent('mouseenter (المؤشر دخل منطقة الرصد)')}
          onMouseLeave={() => setLastEvent('mouseleave (المؤشر غادر منطقة الرصد)')}
          className="bg-slate-950 border-2 border-dashed border-amber-500/40 hover:border-amber-400 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition select-none group min-h-[160px]"
        >
          <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mb-2 group-hover:scale-110 transition">
            <Zap className="w-6 h-6 animate-pulse" />
          </div>
          <span className="text-xs font-bold text-slate-200">انقر هنا أو مرر المؤشر</span>
          <span className="text-[11px] text-slate-500 mt-1">إجمالي النقرات: {clickCount}</span>
        </div>

        {/* Console / Event Monitor */}
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl font-mono text-xs flex flex-col justify-between">
          <div>
            <div className="text-[11px] text-slate-500 mb-2">// سجل الأحداث المرصودة:</div>
            <div className="p-3 bg-slate-900 rounded border border-slate-800 text-amber-300">
              {lastEvent}
            </div>
          </div>
          <div className="text-[11px] text-slate-400 mt-3">
            المتصفح يمرر دالة الرد (Callback Function) مع كائن الحدث <code className="text-amber-400">e</code> متضمناً كافة التفاصيل.
          </div>
        </div>
      </div>
    </div>
  );
};

// 8. Event Loop & Async Fetch Simulator
export const JsAsyncSim: React.FC = () => {
  const [phase, setPhase] = useState<'idle' | 'stack' | 'webapi' | 'queue' | 'done'>('idle');

  const startAsyncProcess = () => {
    setPhase('stack');
    setTimeout(() => {
      setPhase('webapi');
      setTimeout(() => {
        setPhase('queue');
        setTimeout(() => {
          setPhase('done');
        }, 1000);
      }, 1500);
    }, 800);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
        <div>
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-indigo-400" />
            محاكي دورة الأحداث وجلب البيانات (The Event Loop & Fetch)
          </h4>
          <p className="text-xs text-slate-400 mt-1">شاهد كيف تنتقل دالة السيرفر من الـ Call Stack إلى الـ Web APIs ثم تعود دون تجميد الشاشة</p>
        </div>
        <button
          onClick={startAsyncProcess}
          disabled={phase !== 'idle' && phase !== 'done'}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          تشغيل fetch() تجريبي
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {/* 1. Call Stack */}
        <div className={`p-4 rounded-xl border text-center transition ${
          phase === 'stack' ? 'bg-indigo-950/70 border-indigo-400 shadow-md ring-1 ring-indigo-400' : 'bg-slate-950 border-slate-800'
        }`}>
          <div className="text-[11px] font-mono text-slate-400 mb-1">1. Call Stack</div>
          <div className="text-xs font-bold text-white">مكدس التنفيذ</div>
          <div className="mt-2 text-[10px] text-slate-400">
            {phase === 'stack' ? 'تنفيذ fetch() وتسليمها للخلفية 📤' : 'ينفذ بقية كود الموقع بحرية'}
          </div>
        </div>

        {/* 2. Web APIs */}
        <div className={`p-4 rounded-xl border text-center transition ${
          phase === 'webapi' ? 'bg-amber-950/70 border-amber-400 shadow-md ring-1 ring-amber-400' : 'bg-slate-950 border-slate-800'
        }`}>
          <div className="text-[11px] font-mono text-slate-400 mb-1">2. Web APIs (Background)</div>
          <div className="text-xs font-bold text-white">معالجة الشبكة</div>
          <div className="mt-2 text-[10px] text-slate-400">
            {phase === 'webapi' ? 'انتظار استجابة الخادم ⏳' : 'خامل'}
          </div>
        </div>

        {/* 3. Task Queue */}
        <div className={`p-4 rounded-xl border text-center transition ${
          phase === 'queue' ? 'bg-purple-950/70 border-purple-400 shadow-md ring-1 ring-purple-400' : 'bg-slate-950 border-slate-800'
        }`}>
          <div className="text-[11px] font-mono text-slate-400 mb-1">3. Callback Queue</div>
          <div className="text-xs font-bold text-white">طابور المهام الجاهزة</div>
          <div className="mt-2 text-[10px] text-slate-400">
            {phase === 'queue' ? 'البيانات وصلت وجاهزة للاستدعاء 📦' : 'خامل'}
          </div>
        </div>

        {/* 4. Event Loop Done */}
        <div className={`p-4 rounded-xl border text-center transition ${
          phase === 'done' ? 'bg-emerald-950/70 border-emerald-400 shadow-md ring-1 ring-emerald-400' : 'bg-slate-950 border-slate-800'
        }`}>
          <div className="text-[11px] font-mono text-slate-400 mb-1">4. The Event Loop</div>
          <div className="text-xs font-bold text-white">اكتمال العرض</div>
          <div className="mt-2 text-[10px] text-slate-400">
            {phase === 'done' ? 'تم حقن البيانات بالـ DOM بنجاح! 🎉' : 'بانتظار التفريغ'}
          </div>
        </div>
      </div>
    </div>
  );
};
