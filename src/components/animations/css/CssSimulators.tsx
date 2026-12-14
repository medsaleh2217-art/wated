import React, { useState } from 'react';
import { Palette, Box, Maximize2, Layout, Sliders, Smartphone, Laptop, Monitor, Move, Sparkles } from 'lucide-react';

// 1. Selectors & Specificity Simulator
export const CssSelectorsSim: React.FC = () => {
  const [selectedSelector, setSelectedSelector] = useState<'type' | 'class' | 'id'>('class');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Palette className="w-5 h-5 text-sky-400" />
          مختبر محددات CSS وقوة الأسبقية (Specificity)
        </h4>
        <p className="text-xs text-slate-400 mt-1">اختر نوع المحدد لرؤية العناصر المستهدفة تلقائياً ودرجة قوته في حسم التعارضات</p>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setSelectedSelector('type')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-mono font-semibold border transition ${
            selectedSelector === 'type'
              ? 'bg-sky-500/20 border-sky-400 text-sky-300'
              : 'border-slate-800 text-slate-400 hover:bg-slate-800'
          }`}
        >
          محدد الوسم: p (قوة: 0-0-1)
        </button>
        <button
          onClick={() => setSelectedSelector('class')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-mono font-semibold border transition ${
            selectedSelector === 'class'
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
              : 'border-slate-800 text-slate-400 hover:bg-slate-800'
          }`}
        >
          محدد الكلاس: .highlight (قوة: 0-1-0)
        </button>
        <button
          onClick={() => setSelectedSelector('id')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-mono font-semibold border transition ${
            selectedSelector === 'id'
              ? 'bg-amber-500/20 border-amber-400 text-amber-300'
              : 'border-slate-800 text-slate-400 hover:bg-slate-800'
          }`}
        >
          محدد المعرف: #special-box (قوة: 1-0-0)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Box 1: Plain tag */}
        <div className={`p-4 rounded-xl border transition ${
          selectedSelector === 'type'
            ? 'bg-sky-950/40 border-sky-400 shadow-md ring-1 ring-sky-400'
            : 'bg-slate-950 border-slate-800 text-slate-400 opacity-60'
        }`}>
          <div className="text-[11px] font-mono text-slate-500 mb-1">&lt;p&gt; عادي</div>
          <p className="text-xs">عنصر فقرة عادي يستجيب لمحددات النوع العامة.</p>
        </div>

        {/* Box 2: Tag with class */}
        <div className={`p-4 rounded-xl border transition ${
          selectedSelector === 'class' || selectedSelector === 'type'
            ? 'bg-emerald-950/40 border-emerald-400 shadow-md ring-1 ring-emerald-400 text-white'
            : 'bg-slate-950 border-slate-800 text-slate-400 opacity-60'
        }`}>
          <div className="text-[11px] font-mono text-emerald-400 mb-1">&lt;p class="highlight"&gt;</div>
          <p className="text-xs">عنصر مميز بالكلاس يجمع أكثر من خاصية بتنسيق راقٍ.</p>
        </div>

        {/* Box 3: Tag with ID */}
        <div className={`p-4 rounded-xl border transition ${
          selectedSelector === 'id' || selectedSelector === 'type'
            ? 'bg-amber-950/40 border-amber-400 shadow-md ring-1 ring-amber-400 text-white'
            : 'bg-slate-950 border-slate-800 text-slate-400 opacity-60'
        }`}>
          <div className="text-[11px] font-mono text-amber-400 mb-1">&lt;p id="special-box"&gt;</div>
          <p className="text-xs font-bold">عنصر فريد بالـ ID؛ يملك أعلى أسبقية تلغي ما قبله!</p>
        </div>
      </div>
    </div>
  );
};

// 2. The Interactive Box Model Playground
export const CssBoxModelSim: React.FC = () => {
  const [margin, setMargin] = useState<number>(20);
  const [border, setBorder] = useState<number>(4);
  const [padding, setPadding] = useState<number>(24);
  const [boxSizing, setBoxSizing] = useState<'border-box' | 'content-box'>('border-box');

  const contentWidth = 160;
  const totalWidth = boxSizing === 'content-box' 
    ? contentWidth + (padding * 2) + (border * 2) 
    : contentWidth;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
        <div>
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Box className="w-5 h-5 text-sky-400" />
            المحاكي التفاعلي لنموذج الصندوق (The CSS Box Model)
          </h4>
          <p className="text-xs text-slate-400 mt-1">حرّك المنزلقات ولاحظ كيف تتراكب الطبقات الأربعة من المحتوى إلى الهامش</p>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => setBoxSizing('border-box')}
            className={`px-2.5 py-1 rounded font-semibold transition ${
              boxSizing === 'border-box' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            border-box (الموصى به)
          </button>
          <button
            onClick={() => setBoxSizing('content-box')}
            className={`px-2.5 py-1 rounded font-semibold transition ${
              boxSizing === 'content-box' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            content-box (القديم)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Sliders */}
        <div className="lg:col-span-4 space-y-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div>
            <div className="flex justify-between text-xs text-amber-400 font-semibold mb-1">
              <span>الهامش الخارجي (Margin):</span>
              <span className="font-mono">{margin}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={margin}
              onChange={(e) => setMargin(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs text-purple-400 font-semibold mb-1">
              <span>الإطار (Border):</span>
              <span className="font-mono">{border}px</span>
            </div>
            <input
              type="range"
              min="1"
              max="12"
              value={border}
              onChange={(e) => setBorder(Number(e.target.value))}
              className="w-full accent-purple-400"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs text-emerald-400 font-semibold mb-1">
              <span>الحشوة الداخلية (Padding):</span>
              <span className="font-mono">{padding}px</span>
            </div>
            <input
              type="range"
              min="4"
              max="40"
              value={padding}
              onChange={(e) => setPadding(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
          </div>

          <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-300">
            العرض الكلي المحسوب: <span className="font-mono text-sky-400 font-bold">{totalWidth}px</span>
            {boxSizing === 'content-box' && (
              <span className="block text-rose-400 mt-0.5">⚠️ تضخم الصندوق بسبب content-box!</span>
            )}
          </div>
        </div>

        {/* 2D/3D Layer Visualizer */}
        <div className="lg:col-span-8 bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center min-h-[300px] overflow-hidden">
          {/* Margin Layer (Amber) */}
          <div
            className="bg-amber-500/15 border-2 border-dashed border-amber-500/50 rounded-2xl flex items-center justify-center transition-all duration-150 relative"
            style={{ padding: `${margin}px` }}
          >
            <span className="absolute top-1 right-2 text-[10px] font-mono text-amber-400 font-bold">margin</span>

            {/* Border Layer (Purple) */}
            <div
              className="bg-purple-500/25 border-purple-500 rounded-xl flex items-center justify-center transition-all duration-150 relative"
              style={{ borderWidth: `${border}px`, borderStyle: 'solid' }}
            >
              <span className="absolute top-0 right-1 text-[9px] font-mono text-purple-300 font-bold">border</span>

              {/* Padding Layer (Emerald) */}
              <div
                className="bg-emerald-500/25 rounded-lg flex items-center justify-center transition-all duration-150 relative"
                style={{ padding: `${padding}px` }}
              >
                <span className="absolute top-0.5 right-1.5 text-[9px] font-mono text-emerald-300 font-bold">padding</span>

                {/* Content Layer (Sky) */}
                <div
                  className="bg-sky-600 text-white font-mono text-xs font-bold py-3 px-4 rounded text-center shadow-lg transition-all"
                  style={{ width: `${contentWidth}px` }}
                >
                  <div>Content</div>
                  <div className="text-[10px] text-sky-200 mt-0.5">{contentWidth}px × Auto</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 3. Colors & Typography Visualizer
export const CssColorsTypographySim: React.FC = () => {
  const [hue, setHue] = useState<number>(210);
  const [fontSize, setFontSize] = useState<number>(18);
  const [lineHeight, setLineHeight] = useState<number>(1.6);
  const [fontWeight, setFontWeight] = useState<number>(600);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Palette className="w-5 h-5 text-pink-400" />
          مختبر الألوان والخطوط والطباعة
        </h4>
        <p className="text-xs text-slate-400 mt-1">تعديل مباشر لدرجات HSL وتأثير حجم الخط وارتفاع السطر على القراءة</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>تدرج اللون (Hue - HSL):</span>
              <span className="font-mono text-pink-400">{hue}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              value={hue}
              onChange={(e) => setHue(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>حجم الخط (font-size):</span>
              <span className="font-mono text-sky-400">{fontSize}px</span>
            </div>
            <input
              type="range"
              min="14"
              max="28"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full accent-sky-500"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>ارتفاع السطر (line-height):</span>
              <span className="font-mono text-emerald-400">{lineHeight}</span>
            </div>
            <input
              type="range"
              min="1.2"
              max="2.2"
              step="0.1"
              value={lineHeight}
              onChange={(e) => setLineHeight(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>وزن الخط (font-weight):</span>
              <span className="font-mono text-purple-400">{fontWeight}</span>
            </div>
            <div className="flex gap-2">
              {[400, 600, 800].map((w) => (
                <button
                  key={w}
                  onClick={() => setFontWeight(w)}
                  className={`flex-1 py-1 text-xs rounded border transition ${
                    fontWeight === w ? 'bg-purple-600 border-purple-400 text-white' : 'border-slate-800 text-slate-400'
                  }`}
                >
                  {w === 400 ? 'عادي (400)' : w === 600 ? 'متوسط (600)' : 'عريض (800)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Typography Output */}
        <div
          className="p-6 rounded-xl border border-slate-800 flex flex-col justify-center transition-all"
          style={{
            backgroundColor: `hsl(${hue}, 40%, 10%)`,
            color: `hsl(${hue}, 80%, 95%)`
          }}
        >
          <div
            className="mb-2 transition-all"
            style={{
              fontSize: `${fontSize}px`,
              lineHeight: lineHeight,
              fontWeight: fontWeight,
              color: `hsl(${hue}, 85%, 65%)`
            }}
          >
            جمال الخط العربي وروعة الألوان الرقمية
          </div>
          <p
            className="text-xs opacity-80 leading-relaxed transition-all"
            style={{ lineHeight: lineHeight }}
          >
            تنسيق الخطوط الجيد هو ما يجعل القارئ يستمتع بالمحتوى دون أي إجهاد بصري. لاحظ كيف يتغير التباين وراحة القراءة عند تغيير ارتفاع السطر ودرجة اللون.
          </p>
        </div>
      </div>
    </div>
  );
};

// 4. Flexbox Playground
export const CssFlexboxSim: React.FC = () => {
  const [direction, setDirection] = useState<'row' | 'column' | 'row-reverse'>('row');
  const [justify, setJustify] = useState<'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around'>('center');
  const [align, setAlign] = useState<'stretch' | 'center' | 'flex-start' | 'flex-end'>('center');
  const [gap, setGap] = useState<number>(12);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Layout className="w-5 h-5 text-sky-400" />
          ملعب فليكس بوكس التفاعلي (Flexbox Playground)
        </h4>
        <p className="text-xs text-slate-400 mt-1">بدّل اتجاه المحاور وقيم المحاذاة وشاهد صناديق الفليكس تتحرك بنعومة</p>
      </div>

      {/* Control bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <div>
          <label className="block text-[11px] text-slate-400 mb-1 font-mono">flex-direction:</label>
          <select
            value={direction}
            onChange={(e: any) => setDirection(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-xs text-sky-400 font-mono"
          >
            <option value="row">row (أفقي)</option>
            <option value="column">column (عمودي)</option>
            <option value="row-reverse">row-reverse (معكوس)</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] text-slate-400 mb-1 font-mono">justify-content:</label>
          <select
            value={justify}
            onChange={(e: any) => setJustify(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-xs text-emerald-400 font-mono"
          >
            <option value="flex-start">flex-start</option>
            <option value="center">center</option>
            <option value="flex-end">flex-end</option>
            <option value="space-between">space-between</option>
            <option value="space-around">space-around</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] text-slate-400 mb-1 font-mono">align-items:</label>
          <select
            value={align}
            onChange={(e: any) => setAlign(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-xs text-purple-400 font-mono"
          >
            <option value="center">center</option>
            <option value="flex-start">flex-start</option>
            <option value="flex-end">flex-end</option>
            <option value="stretch">stretch</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] text-slate-400 mb-1 font-mono">gap: {gap}px</label>
          <input
            type="range"
            min="0"
            max="32"
            value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
            className="w-full accent-sky-500 mt-2"
          />
        </div>
      </div>

      {/* Visual Flex Container */}
      <div
        className="bg-slate-950 border-2 border-dashed border-slate-800 rounded-xl p-4 min-h-[200px] transition-all duration-300 flex"
        style={{
          flexDirection: direction,
          justifyContent: justify,
          alignItems: align,
          gap: `${gap}px`
        }}
      >
        <div className="bg-sky-500/20 border border-sky-400 text-sky-300 font-mono font-bold p-4 rounded-lg text-xs shadow transition-all duration-300">
          عنصر 1
        </div>
        <div className="bg-emerald-500/20 border border-emerald-400 text-emerald-300 font-mono font-bold p-5 rounded-lg text-xs shadow transition-all duration-300">
          عنصر 2 (أطول)
        </div>
        <div className="bg-amber-500/20 border border-amber-400 text-amber-300 font-mono font-bold p-3 rounded-lg text-xs shadow transition-all duration-300">
          عنصر 3
        </div>
      </div>
    </div>
  );
};

// 5. CSS Grid Visualizer
export const CssGridSim: React.FC = () => {
  const [cols, setCols] = useState<number>(3);
  const [gap, setGap] = useState<number>(16);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
        <div>
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Layout className="w-5 h-5 text-indigo-400" />
            محاكي شبكة CSS Grid ثنائية الأبعاد
          </h4>
          <p className="text-xs text-slate-400 mt-1">تعديل عدد الأعمدة ووحدة 1fr والمسافات البينية (gap)</p>
        </div>
        <div className="flex gap-2">
          {[2, 3, 4].map((c) => (
            <button
              key={c}
              onClick={() => setCols(c)}
              className={`px-3 py-1 text-xs rounded-lg font-mono font-bold border transition ${
                cols === c ? 'bg-indigo-600 border-indigo-400 text-white' : 'border-slate-800 text-slate-400'
              }`}
            >
              repeat({c}, 1fr)
            </button>
          ))}
        </div>
      </div>

      <div
        className="bg-slate-950 border border-slate-800 rounded-xl p-5 grid transition-all duration-300"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: `${gap}px`
        }}
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-indigo-950/40 border border-indigo-500/40 p-4 rounded-xl text-center text-xs font-mono text-indigo-200 transition-all hover:border-indigo-400"
          >
            <div className="font-bold mb-1">بطاقة #{idx + 1}</div>
            <div className="text-[10px] text-slate-500">grid-cell (1fr)</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 6. Positioning & Z-Index Simulator
export const CssPositioningSim: React.FC = () => {
  const [posType, setPosType] = useState<'static' | 'relative' | 'absolute' | 'fixed'>('relative');
  const [topOffset, setTopOffset] = useState<number>(20);
  const [leftOffset, setLeftOffset] = useState<number>(30);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Move className="w-5 h-5 text-amber-400" />
          مختبر التموضع والطبقات (Positioning Sandbox)
        </h4>
        <p className="text-xs text-slate-400 mt-1">قارن بين static و relative و absolute و fixed وكيف يخرج العنصر من التدفق</p>
      </div>

      <div className="flex gap-2 mb-4">
        {(['static', 'relative', 'absolute', 'fixed'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setPosType(type)}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-mono font-bold border transition ${
              posType === type ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'border-slate-800 text-slate-400'
            }`}
          >
            position: {type}
          </button>
        ))}
      </div>

      <div className="relative bg-slate-950 border border-slate-800 rounded-xl p-6 h-56 overflow-hidden">
        <div className="text-[11px] text-slate-500 font-mono mb-2">الحاوية الأب (position: relative)</div>

        <div className="bg-slate-800/60 p-3 rounded text-xs text-slate-400 mb-2">
          عنصر 1 في التدفق الطبيعي
        </div>

        {/* Target Element */}
        <div
          className="bg-amber-500 text-slate-950 font-bold p-3 rounded text-xs shadow-xl transition-all duration-200 z-20"
          style={{
            position: posType,
            top: posType !== 'static' ? `${topOffset}px` : undefined,
            left: posType !== 'static' ? `${leftOffset}px` : undefined
          }}
        >
          العنصر المستهدف ({posType})
          {posType !== 'static' && (
            <span className="block text-[10px] font-mono text-slate-900">
              top: {topOffset}px, left: {leftOffset}px
            </span>
          )}
        </div>

        <div className="bg-slate-800/60 p-3 rounded text-xs text-slate-400 mt-2">
          عنصر 3 (لاحظ هل يحل محل العنصر 2 عند خروجه من التدفق؟)
        </div>
      </div>
    </div>
  );
};

// 7. Transitions & Animation Curves
export const CssTransitionsSim: React.FC = () => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [duration, setDuration] = useState<number>(0.3);
  const [curve, setCurve] = useState<'ease' | 'linear' | 'cubic-bezier(0.16, 1, 0.3, 1)'>('cubic-bezier(0.16, 1, 0.3, 1)');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="border-b border-slate-800 pb-3 mb-5">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          استوديو الحركة والانتقالات الفيزيائية
        </h4>
        <p className="text-xs text-slate-400 mt-1">اختبر منحنيات التسارع (Cubic-bezier) وسرعة الاستجابة للحركة</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>مدة الانتقال (duration):</span>
              <span className="font-mono text-purple-400">{duration}s</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1.2"
              step="0.1"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full accent-purple-500"
            />
          </div>

          <div>
            <span className="block text-xs text-slate-300 mb-1.5">منحنى التسارع:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setCurve('ease')}
                className={`flex-1 py-1 text-xs rounded border transition ${
                  curve === 'ease' ? 'bg-purple-600 border-purple-400 text-white' : 'border-slate-800 text-slate-400'
                }`}
              >
                ease (الافتراضي)
              </button>
              <button
                onClick={() => setCurve('cubic-bezier(0.16, 1, 0.3, 1)')}
                className={`flex-1 py-1 text-xs rounded border transition ${
                  curve.includes('cubic') ? 'bg-purple-600 border-purple-400 text-white font-bold' : 'border-slate-800 text-slate-400'
                }`}
              >
                انسيابي فيزيائي
              </button>
            </div>
          </div>

          <button
            onClick={() => setIsHovered(!isHovered)}
            className="w-full bg-slate-800 hover:bg-slate-700 py-2 rounded-lg text-xs font-semibold text-slate-200 transition"
          >
            {isHovered ? 'إعادة للحالة الأصلية' : 'تشغيل الحركة 🚀'}
          </button>
        </div>

        {/* Live Motion Stage */}
        <div className="bg-slate-950 border border-slate-800 p-8 rounded-xl flex items-center justify-center min-h-[180px]">
          <div
            className="bg-gradient-to-tr from-purple-600 to-indigo-500 text-white font-bold p-5 rounded-xl text-center shadow-lg select-none cursor-pointer"
            style={{
              transition: `transform ${duration}s ${curve}, box-shadow ${duration}s ${curve}`,
              transform: isHovered ? 'scale(1.2) rotate(6deg) translateY(-8px)' : 'scale(1) rotate(0deg) translateY(0px)',
              boxShadow: isHovered ? '0 20px 25px -5px rgba(147, 51, 234, 0.4)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            onClick={() => setIsHovered(!isHovered)}
          >
            <span>انقر أو مرر للتجربة ✨</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 8. Responsive Design & Media Queries Viewport
export const CssResponsiveSim: React.FC = () => {
  const [device, setDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

  const widths = {
    mobile: 'max-w-[340px]',
    tablet: 'max-w-[580px]',
    desktop: 'w-full'
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
        <div>
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-emerald-400" />
            محاكي استعلامات الوسائط والتصميم المتجاوب (Responsive Simulator)
          </h4>
          <p className="text-xs text-slate-400 mt-1">بدّل بين مقاييس الشاشة وشاهد كيف تتكيف الأعمدة والمحتوى فوراً</p>
        </div>
        <div className="flex gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setDevice('mobile')}
            className={`p-1.5 rounded transition ${device === 'mobile' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'}`}
            title="جوال (<640px)"
          >
            <Smartphone className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDevice('tablet')}
            className={`p-1.5 rounded transition ${device === 'tablet' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'}`}
            title="تابلت (768px)"
          >
            <Laptop className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDevice('desktop')}
            className={`p-1.5 rounded transition ${device === 'desktop' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'}`}
            title="حاسوب (>1024px)"
          >
            <Monitor className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 flex justify-center">
        <div className={`${widths[device]} transition-all duration-300 border border-slate-700 bg-slate-900 rounded-xl overflow-hidden shadow-2xl`}>
          {/* Header */}
          <div className="bg-slate-800 p-3 border-b border-slate-700 flex justify-between items-center text-xs">
            <span className="font-bold text-white">متجري العصري</span>
            <span className="text-[11px] text-slate-400 font-mono">
              {device === 'mobile' ? 'عرض 375px' : device === 'tablet' ? 'عرض 768px' : 'عرض 1200px'}
            </span>
          </div>

          {/* Layout Content */}
          <div className={`p-4 ${device === 'mobile' ? 'space-y-3' : 'grid grid-cols-3 gap-3'}`}>
            <div className="bg-slate-800/80 p-3 rounded-lg text-center text-xs">
              <div className="w-8 h-8 rounded bg-sky-500/20 text-sky-400 mx-auto mb-2 flex items-center justify-center font-bold">1</div>
              <span>بطاقة المنتج أ</span>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-lg text-center text-xs">
              <div className="w-8 h-8 rounded bg-emerald-500/20 text-emerald-400 mx-auto mb-2 flex items-center justify-center font-bold">2</div>
              <span>بطاقة المنتج ب</span>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-lg text-center text-xs">
              <div className="w-8 h-8 rounded bg-amber-500/20 text-amber-400 mx-auto mb-2 flex items-center justify-center font-bold">3</div>
              <span>بطاقة المنتج ج</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
