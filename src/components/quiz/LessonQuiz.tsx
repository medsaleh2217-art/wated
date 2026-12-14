import React, { useState } from 'react';
import { QuizQuestion } from '../../types/curriculum';
import { CheckCircle2, XCircle, Award, RotateCcw, ArrowLeft, ArrowRight, Sparkles, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  lessonId: string;
  lessonTitle: string;
  quizzes: QuizQuestion[];
  onComplete: (score: number, total: number) => void;
  savedScore?: { score: number; total: number; passed: boolean };
}

export const LessonQuiz: React.FC<Props> = ({
  lessonId,
  lessonTitle,
  quizzes,
  onComplete,
  savedScore
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submittedAnswers, setSubmittedAnswers] = useState<Record<number, boolean>>({});
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentQ = quizzes[currentIdx];
  const isSubmitted = submittedAnswers[currentIdx];
  const selectedOpt = selectedAnswers[currentIdx];

  const handleSelect = (optIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentIdx]: optIndex
    });
  };

  const handleConfirmAnswer = () => {
    if (selectedOpt === undefined) return;
    
    const isCorrect = selectedOpt === currentQ.correctIndex;
    setSubmittedAnswers({
      ...submittedAnswers,
      [currentIdx]: true
    });

    if (isCorrect) {
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.8 }
      });
    }
  };

  const handleNext = () => {
    if (currentIdx < quizzes.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      // Calculate total score
      let correctCount = 0;
      quizzes.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correctIndex) {
          correctCount++;
        }
      });
      setIsFinished(true);
      onComplete(correctCount, quizzes.length);

      if (correctCount >= Math.ceil(quizzes.length * 0.6)) {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setSubmittedAnswers({});
    setCurrentIdx(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const total = quizzes.length;
    let correct = 0;
    quizzes.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) correct++;
    });
    const percentage = Math.round((correct / total) * 100);
    const passed = correct >= Math.ceil(total * 0.6);

    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-100 max-w-xl mx-auto shadow-2xl animate-fadeIn">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
          passed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
        }`}>
          <Award className="w-8 h-8" />
        </div>

        <h3 className="text-xl font-bold text-white mb-1">
          {passed ? 'أحسنت! تم ترسيخ الدرس بنجاح 🎉' : 'محاولة جيدة! راجع المفاهيم وحاول مجدداً 💪'}
        </h3>
        <p className="text-xs text-slate-400 mb-6">{lessonTitle}</p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400">النتيجة النهائية</div>
            <div className="text-2xl font-bold font-mono text-white mt-1">
              {correct} / {total}
            </div>
            <div className="text-[11px] text-emerald-400 mt-1">{percentage}% إجابات صحيحة</div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400">النقاط المكتسبة (XP)</div>
            <div className="text-2xl font-bold font-mono text-yellow-400 mt-1">
              +{correct * 15} XP
            </div>
            <div className="text-[11px] text-slate-400 mt-1">ترقية مستوى التعلم</div>
          </div>
        </div>

        <div className="flex gap-3 justify-center">
          <button
            onClick={handleRetake}
            className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold transition"
          >
            <RotateCcw className="w-4 h-4" />
            إعادة الاختبار للترسيخ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 text-slate-100 max-w-2xl mx-auto shadow-xl">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">أسئلة ترسيخ الفهم</h4>
            <p className="text-[11px] text-slate-400">اختبر معلوماتك لضمان ثبات المفاهيم وتطبيقها</p>
          </div>
        </div>

        <div className="text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
          السؤال <span className="text-indigo-400 font-bold">{currentIdx + 1}</span> من {quizzes.length}
        </div>
      </div>

      {/* Progress Line */}
      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-6">
        <div
          className="bg-indigo-500 h-full transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / quizzes.length) * 100}%` }}
        ></div>
      </div>

      {/* Question Text */}
      <div className="mb-6">
        <h3 className="text-base md:text-lg font-bold text-slate-100 leading-relaxed mb-3">
          {currentQ.question}
        </h3>

        {currentQ.codeSnippet && (
          <pre className="bg-slate-950 border border-slate-800 p-3 rounded-xl text-xs font-mono text-emerald-300 mb-4 overflow-x-auto text-left dir-ltr">
            {currentQ.codeSnippet}
          </pre>
        )}
      </div>

      {/* Options List */}
      <div className="space-y-3 mb-6">
        {currentQ.options.map((opt, optIdx) => {
          const isSelected = selectedOpt === optIdx;
          const isRight = optIdx === currentQ.correctIndex;

          let btnStyle = 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/50';

          if (isSubmitted) {
            if (isRight) {
              btnStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-300 font-semibold shadow-sm ring-1 ring-emerald-500';
            } else if (isSelected && !isRight) {
              btnStyle = 'bg-rose-950/40 border-rose-500 text-rose-300 shadow-sm ring-1 ring-rose-500';
            } else {
              btnStyle = 'bg-slate-950/40 border-slate-800/80 text-slate-500 opacity-60';
            }
          } else if (isSelected) {
            btnStyle = 'bg-indigo-950/40 border-indigo-500 text-indigo-200 shadow-sm ring-1 ring-indigo-500';
          }

          return (
            <button
              key={optIdx}
              onClick={() => handleSelect(optIdx)}
              disabled={isSubmitted}
              className={`w-full text-right p-4 rounded-xl border transition flex items-center justify-between ${btnStyle}`}
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full border border-slate-700 flex items-center justify-center text-xs font-mono shrink-0">
                  {String.fromCharCode(65 + optIdx)}
                </span>
                <span className="text-xs md:text-sm">{opt}</span>
              </div>

              {isSubmitted && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
              {isSubmitted && isSelected && !isRight && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Explanation Box */}
      {isSubmitted && (
        <div className={`p-4 rounded-xl mb-6 text-xs leading-relaxed border ${
          selectedOpt === currentQ.correctIndex
            ? 'bg-emerald-950/30 border-emerald-900/60 text-emerald-200'
            : 'bg-rose-950/30 border-rose-900/60 text-rose-200'
        }`}>
          <div className="font-bold mb-1 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>الشرح والترسيخ:</span>
          </div>
          {currentQ.explanation}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-2">
        <div className="text-xs text-slate-500">
          {savedScore && savedScore.passed && (
            <span className="text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> تم اجتياز هذا الاختبار سابقاً بنجاح
            </span>
          )}
        </div>

        <div>
          {!isSubmitted ? (
            <button
              onClick={handleConfirmAnswer}
              disabled={selectedOpt === undefined}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white rounded-xl text-xs font-semibold transition shadow-lg"
            >
              تأكيد الإجابة
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold transition shadow-lg"
            >
              <span>{currentIdx < quizzes.length - 1 ? 'السؤال التالي' : 'عرض النتيجة النهائية'}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
