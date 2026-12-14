import React from 'react';
import { TrackId } from '../../types/curriculum';
import { ArrowLeft, Sparkles, Layers, CheckCircle2, Play } from 'lucide-react';

interface Props {
  onStartTrack: (trackId: TrackId) => void;
  onOpenPlayground: () => void;
  totalCompleted: number;
  totalLessons: number;
}

export const HeroBanner: React.FC<Props> = ({
  onStartTrack,
  onOpenPlayground,
  totalCompleted,
  totalLessons
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 mb-8 relative overflow-hidden shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Column: Copy & Actions */}
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400">
            <span>منصة وتد لتعلم برمجة الويب</span>
            <span aria-hidden="true">·</span>
            <span>مسار تعليمي متكامل 2026</span>
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">
            تعلم برمجة الويب خطوة بخطوة بالشرح المبسط والمحاكيات المتحركة
          </h1>

          <p className="text-xs md:text-sm text-slate-300 leading-relaxed max-w-xl">
            من الصفر وحتى الإتقان: أسس موقعك بلغة <span className="text-orange-400 font-bold">HTML</span>، ونسق المظهر بمرونة مع <span className="text-sky-400 font-bold">CSS</span>، وامنحه العقل والتفاعل الذكي عبر <span className="text-yellow-400 font-bold">JavaScript</span> مع أسئلة ترسيخ تفاعلية بعد كل درس.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onStartTrack('html')}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs md:text-sm font-bold transition shadow-lg"
            >
              <span>ابدأ بمسار HTML الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenPlayground}
              className="flex items-center gap-2 px-5 py-3 bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded-xl text-xs md:text-sm font-semibold transition"
            >
              <Play className="w-4 h-4 text-emerald-400" />
              <span>مختبر الأكواد الحي</span>
            </button>
          </div>

          {/* Metric highlights */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 text-xs text-slate-400">
            <div>
              <span className="block font-mono font-bold text-white text-base">23 درساً</span>
              <span>شامل ومبسط بالكامل</span>
            </div>
            <div>
              <span className="block font-mono font-bold text-amber-400 text-base">23 محاكياً</span>
              <span>رسوم وتفاعلات متحركة</span>
            </div>
            <div>
              <span className="block font-mono font-bold text-emerald-400 text-base">69 سؤالاً</span>
              <span>لترسيخ كل المفاهيم</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Artwork */}
        <div className="lg:col-span-5 relative">
          <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl relative bg-slate-950 group">
            <img
              src="/src/assets/images/hero_web_development_lab_1790783799845.jpg"
              alt="معمل برمجة الويب: تقنيات HTML و CSS و JavaScript"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
              <span className="text-xs text-slate-200 font-medium flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                معمل وتد التفاعلي لتطوير واجهات الويب
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
