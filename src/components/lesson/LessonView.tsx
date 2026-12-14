import React, { useState } from 'react';
import { Lesson, Track } from '../../types/curriculum';
import { LessonAnimationHost } from '../animations/LessonAnimationHost';
import { LessonQuiz } from '../quiz/LessonQuiz';
import {
  BookOpen,
  Sparkles,
  Code2,
  HelpCircle,
  Clock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Copy,
  Check,
  Play,
  Lightbulb,
  Bookmark
} from 'lucide-react';

interface Props {
  lesson: Lesson;
  track: Track;
  isCompleted: boolean;
  savedScore?: { score: number; total: number; passed: boolean };
  onCompleteQuiz: (score: number, total: number) => void;
  onPrevLesson?: () => void;
  onNextLesson?: () => void;
  onOpenPlaygroundWithCode?: (code: { html?: string; css?: string; js?: string }) => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

export const LessonView: React.FC<Props> = ({
  lesson,
  track,
  isCompleted,
  savedScore,
  onCompleteQuiz,
  onPrevLesson,
  onNextLesson,
  onOpenPlaygroundWithCode,
  isBookmarked,
  onToggleBookmark
}) => {
  const [activeTab, setActiveTab] = useState<'explanation' | 'animation' | 'code' | 'quiz'>('explanation');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopyCode = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSection(label);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Lesson Header Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className={`font-semibold ${track.themeColor.text}`}>
              {track.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>الدرس {lesson.order}</span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5" />
              {lesson.estimatedMinutes} دقائق
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleBookmark}
              className={`p-2 rounded-xl border transition ${
                isBookmarked
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
              title={isBookmarked ? 'إزالة من المحفوظات' : 'حفظ الدرس للرجوع إليه'}
            >
              <Bookmark className="w-4 h-4" />
            </button>

            {isCompleted && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-full text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                مكتمل
              </span>
            )}
          </div>
        </div>

        <h1 className="text-xl md:text-3xl font-extrabold text-white mb-2 leading-tight">
          {lesson.title}
        </h1>
        <div className="text-xs md:text-sm text-slate-400 font-mono mb-3 dir-ltr text-right">
          {lesson.englishTitle}
        </div>
        <p className="text-xs md:text-sm text-slate-300 max-w-3xl leading-relaxed">
          {lesson.subtitle}
        </p>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800/80 mt-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('explanation')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition whitespace-nowrap ${
              activeTab === 'explanation'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4 text-sky-400" />
            <span>الشرح المبسط والمفاهيم</span>
          </button>

          <button
            onClick={() => setActiveTab('animation')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition whitespace-nowrap ${
              activeTab === 'animation'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>المحاكي التفاعلي والمتحرك</span>
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition whitespace-nowrap ${
              activeTab === 'code'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-4 h-4 text-emerald-400" />
            <span>الأكواد والتطبيق العملي</span>
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition whitespace-nowrap ${
              activeTab === 'quiz'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-indigo-400" />
            <span>أسئلة الترسيخ والتحدي</span>
            {savedScore && savedScore.passed && (
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            )}
          </button>
        </div>
      </div>

      {/* Content Area Based on Active Tab */}
      <div>
        {activeTab === 'explanation' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Real World Analogy Callout */}
            <div className="bg-gradient-to-r from-amber-950/30 to-slate-900 border border-amber-500/30 rounded-2xl p-6 flex items-start gap-4">
              <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl shrink-0">
                <Lightbulb className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-amber-300 mb-1">تشبيه واقعي لتقريب الفهم:</h4>
                <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                  {lesson.realWorldAnalogy}
                </p>
              </div>
            </div>

            {/* Deep Simplified Explanation */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
              <h3 className="text-lg font-bold text-white mb-2">الشرح المفصل بأسلوب مبسط</h3>
              <div className="text-xs md:text-sm text-slate-300 leading-loose whitespace-pre-line">
                {lesson.description}
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                أهم النقاط التي يجب أن تتذكرها:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {lesson.keyTakeaways.map((point, idx) => (
                  <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Call to try simulation */}
            <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-white mb-1">تريد رؤية هذا المفهوم يتحرك أمامك؟</h4>
                <p className="text-xs text-slate-400">انتقل للمحاكي التفاعلي المخصص لهذا الدرس واستكشفه عملياً.</p>
              </div>
              <button
                onClick={() => setActiveTab('animation')}
                className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition flex items-center gap-2 shadow shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                فتح المحاكي المتحرك
              </button>
            </div>
          </div>
        )}

        {activeTab === 'animation' && (
          <div className="space-y-4 animate-fadeIn">
            <LessonAnimationHost animationType={lesson.animationType} />
            <div className="text-center pt-2">
              <button
                onClick={() => setActiveTab('quiz')}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition shadow-lg"
              >
                <HelpCircle className="w-4 h-4" />
                فهمت المفهوم؟ انتقل لأسئلة الترسيخ الآن
              </button>
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-white">كود الدرس التطبيقي الشامل</h3>
              {onOpenPlaygroundWithCode && (
                <button
                  onClick={() => onOpenPlaygroundWithCode(lesson.codeExample)}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl transition shadow"
                >
                  <Play className="w-3.5 h-3.5" />
                  جرب في المختبر الحي (Playground)
                </button>
              )}
            </div>

            {lesson.codeExample.html && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-orange-400 font-bold">HTML</span>
                  <button
                    onClick={() => handleCopyCode(lesson.codeExample.html!, 'html')}
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white"
                  >
                    {copiedSection === 'html' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedSection === 'html' ? 'تم النسخ' : 'نسخ'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto dir-ltr text-left leading-relaxed">
                  {lesson.codeExample.html}
                </pre>
              </div>
            )}

            {lesson.codeExample.css && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-sky-400 font-bold">CSS</span>
                  <button
                    onClick={() => handleCopyCode(lesson.codeExample.css!, 'css')}
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white"
                  >
                    {copiedSection === 'css' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedSection === 'css' ? 'تم النسخ' : 'نسخ'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-sky-200 overflow-x-auto dir-ltr text-left leading-relaxed">
                  {lesson.codeExample.css}
                </pre>
              </div>
            )}

            {lesson.codeExample.js && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-yellow-400 font-bold">JavaScript</span>
                  <button
                    onClick={() => handleCopyCode(lesson.codeExample.js!, 'js')}
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white"
                  >
                    {copiedSection === 'js' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedSection === 'js' ? 'تم النسخ' : 'نسخ'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-yellow-200 overflow-x-auto dir-ltr text-left leading-relaxed">
                  {lesson.codeExample.js}
                </pre>
              </div>
            )}
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="animate-fadeIn">
            <LessonQuiz
              lessonId={lesson.id}
              lessonTitle={lesson.title}
              quizzes={lesson.quizzes}
              onComplete={onCompleteQuiz}
              savedScore={savedScore}
            />
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-6 border-t border-slate-800">
        <div>
          {onPrevLesson ? (
            <button
              onClick={onPrevLesson}
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-medium border border-slate-800 transition"
            >
              <ArrowRight className="w-4 h-4" />
              <span>الدرس السابق</span>
            </button>
          ) : (
            <div></div>
          )}
        </div>

        <div>
          {onNextLesson ? (
            <button
              onClick={onNextLesson}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition shadow-lg"
            >
              <span>الدرس التالي</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          ) : (
            <div className="text-xs text-emerald-400 font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              وصلت لآخر درس في هذا المسار!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
