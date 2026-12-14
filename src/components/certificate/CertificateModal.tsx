import React, { useState } from 'react';
import { Award, Download, CheckCircle, X, Sparkles, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  completedCount: number;
  totalLessons: number;
  xp: number;
}

export const CertificateModal: React.FC<Props> = ({
  isOpen,
  onClose,
  userName,
  completedCount,
  totalLessons,
  xp
}) => {
  const [name, setName] = useState<string>(userName || 'طالب برمجة الويب');
  const isEligible = completedCount >= 5; // Eligible if completed at least 5 lessons

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCelebrate = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 md:p-8 shadow-2xl relative text-slate-100 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-3">
            <Award className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-white">شهادة إنجاز أساسيات تطوير الويب</h2>
          <p className="text-xs text-slate-400 mt-1">توثيق إتقانك لمسارات HTML5 و CSS3 و JavaScript ES6+</p>
        </div>

        {/* Certificate Card Printable Area */}
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/80 border-2 border-amber-500/40 rounded-xl p-8 text-center relative overflow-hidden shadow-inner my-4">
          <div className="absolute top-2 right-3 text-[10px] text-amber-400/60 font-mono">
            WATAD-CERT-{Math.floor(100000 + Math.random() * 900000)}
          </div>

          <div className="text-xs font-mono text-amber-400 uppercase tracking-widest mb-1">
            Certificate of Achievement
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
            شهادة إتمام المسار التأسيسي للويب
          </h3>
          <p className="text-xs text-slate-400 mb-4">يشهد هذا المستند بأن المتعلم المجد:</p>

          <div className="inline-block border-b-2 border-amber-400/80 px-8 py-2 text-lg md:text-xl font-bold text-amber-300 font-serif mb-4">
            {name}
          </div>

          <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed mb-6">
            قد أكمل بنجاح متطلبات المسار التفاعلي، واجتاز شروحات ومحاكيات واختبارات الترسيخ في تقنيات هيكلة الويب (HTML)، والتنسيق البصري المتجاوب (CSS)، والبرمجة التفاعلية (JavaScript).
          </p>

          <div className="grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-4 text-center">
            <div>
              <div className="text-[10px] text-slate-500">الدروس المنجزة</div>
              <div className="text-xs font-bold font-mono text-emerald-400 mt-0.5">
                {completedCount} / {totalLessons}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500">مجموع الخبرة</div>
              <div className="text-xs font-bold font-mono text-yellow-400 mt-0.5">
                {xp} XP
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500">حالة الاعتماد</div>
              <div className="text-xs font-bold text-sky-400 flex items-center justify-center gap-1 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5" /> معتمد
              </div>
            </div>
          </div>
        </div>

        {/* Edit Name & Actions */}
        <div className="space-y-4 mt-6">
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-300 shrink-0 font-medium">الاسم على الشهادة:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
              placeholder="اكتب اسمك الكامل"
            />
          </div>

          <div className="flex gap-2 justify-end">
            <button
              onClick={handleCelebrate}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              احتفال 🎉
            </button>
            <button
              onClick={handlePrint}
              className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow"
            >
              <Download className="w-3.5 h-3.5" />
              طباعة / حفظ الشهادة PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
