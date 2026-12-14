import React, { useState, useEffect } from 'react';
import { TRACKS, getAllLessons, getLessonById, getTrackById } from './data/tracks';
import { TrackId, UserProgress } from './types/curriculum';
import { TopBar } from './components/navigation/TopBar';
import { CurriculumSidebar } from './components/navigation/CurriculumSidebar';
import { LessonView } from './components/lesson/LessonView';
import { LivePlayground } from './components/playground/LivePlayground';
import { HeroBanner } from './components/home/HeroBanner';
import { CertificateModal } from './components/certificate/CertificateModal';
import { BookOpen, Code, Award, CheckCircle2, ChevronLeft, Menu, X } from 'lucide-react';

const STORAGE_KEY = 'watad_web_academy_progress_v1';

export default function App() {
  const [selectedTrackId, setSelectedTrackId] = useState<TrackId>('html');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('html-01');
  const [activeView, setActiveView] = useState<'lesson' | 'playground'>('lesson');
  const [isCertificateOpen, setIsCertificateOpen] = useState<boolean>(false);
  const [showHero, setShowHero] = useState<boolean>(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Playground preloaded code state
  const [playgroundInitialCode, setPlaygroundInitialCode] = useState<{
    html?: string;
    css?: string;
    js?: string;
  } | undefined>(undefined);

  // User progress persisted in localStorage
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading progress from storage:', e);
    }
    return {
      completedLessonIds: [],
      quizScores: {},
      xp: 0,
      bookmarkedLessonIds: []
    };
  });

  // Save progress changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Error saving progress:', e);
    }
  }, [progress]);

  const allLessons = getAllLessons();
  const currentLesson = getLessonById(selectedLessonId) || allLessons[0];
  const currentTrack = getTrackById(currentLesson.trackId) || TRACKS[0];

  // Lesson navigation
  const currentTrackLessons = currentTrack.lessons;
  const currentLessonIndex = currentTrackLessons.findIndex((l) => l.id === selectedLessonId);

  const prevLesson = currentLessonIndex > 0 ? currentTrackLessons[currentLessonIndex - 1] : undefined;
  const nextLesson =
    currentLessonIndex < currentTrackLessons.length - 1
      ? currentTrackLessons[currentLessonIndex + 1]
      : undefined;

  const handleSelectTrack = (trackId: TrackId) => {
    setSelectedTrackId(trackId);
    setActiveView('lesson');
    const targetTrack = TRACKS.find((t) => t.id === trackId);
    if (targetTrack && targetTrack.lessons.length > 0) {
      setSelectedLessonId(targetTrack.lessons[0].id);
    }
    setMobileSidebarOpen(false);
  };

  const handleSelectLesson = (lessonId: string) => {
    const l = getLessonById(lessonId);
    if (l) {
      setSelectedTrackId(l.trackId);
      setSelectedLessonId(lessonId);
      setActiveView('lesson');
    }
    setMobileSidebarOpen(false);
  };

  const handleOpenPlaygroundWithCode = (code: { html?: string; css?: string; js?: string }) => {
    setPlaygroundInitialCode(code);
    setActiveView('playground');
  };

  const handleCompleteQuiz = (score: number, total: number) => {
    const passed = score >= Math.ceil(total * 0.6);
    const addedXp = score * 15;

    setProgress((prev) => {
      const alreadyCompleted = prev.completedLessonIds.includes(selectedLessonId);
      const newCompleted = alreadyCompleted
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, selectedLessonId];

      return {
        ...prev,
        completedLessonIds: newCompleted,
        quizScores: {
          ...prev.quizScores,
          [selectedLessonId]: {
            score,
            total,
            passed,
            completedAt: new Date().toISOString()
          }
        },
        xp: prev.xp + addedXp
      };
    });
  };

  const handleToggleBookmark = (lessonId: string) => {
    setProgress((prev) => {
      const isBookmarked = prev.bookmarkedLessonIds.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessonIds: isBookmarked
          ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessonIds, lessonId]
      };
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Bar Navigation */}
      <TopBar
        selectedTrackId={selectedTrackId}
        onSelectTrack={handleSelectTrack}
        activeView={activeView}
        onSelectPlayground={() => {
          setActiveView('playground');
          setMobileSidebarOpen(false);
        }}
        onOpenCertificate={() => setIsCertificateOpen(true)}
        totalXp={progress.xp}
        completedLessonsCount={progress.completedLessonIds.length}
        totalLessonsCount={allLessons.length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 flex flex-col">
        {/* Hero Section if on intro */}
        {showHero && activeView === 'lesson' && currentLesson.order === 1 && (
          <HeroBanner
            onStartTrack={handleSelectTrack}
            onOpenPlayground={() => setActiveView('playground')}
            totalCompleted={progress.completedLessonIds.length}
            totalLessons={allLessons.length}
          />
        )}

        {/* Mobile Sidebar Toggle */}
        <div className="lg:hidden flex items-center justify-between bg-slate-900 border border-slate-800 p-3 rounded-xl mb-4">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="flex items-center gap-2 text-xs font-semibold text-slate-200"
          >
            {mobileSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4 text-indigo-400" />}
            <span>قائمة الدروس والمسارات ({currentTrack.name})</span>
          </button>
          <span className="text-[11px] font-mono text-indigo-400">
            الدرس {currentLesson.order} / {currentTrack.lessons.length}
          </span>
        </div>

        {/* 2-Zone Workspace Layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Area */}
          <div
            className={`lg:col-span-4 ${
              mobileSidebarOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <CurriculumSidebar
              selectedTrackId={selectedTrackId}
              selectedLessonId={selectedLessonId}
              onSelectTrack={handleSelectTrack}
              onSelectLesson={handleSelectLesson}
              completedLessonIds={progress.completedLessonIds}
              activeView={activeView}
              onSelectPlayground={() => {
                setActiveView('playground');
                setMobileSidebarOpen(false);
              }}
            />
          </div>

          {/* Main Stage Content */}
          <div className="lg:col-span-8 min-w-0">
            {activeView === 'lesson' ? (
              <LessonView
                lesson={currentLesson}
                track={currentTrack}
                isCompleted={progress.completedLessonIds.includes(currentLesson.id)}
                savedScore={progress.quizScores[currentLesson.id]}
                onCompleteQuiz={handleCompleteQuiz}
                onPrevLesson={prevLesson ? () => handleSelectLesson(prevLesson.id) : undefined}
                onNextLesson={nextLesson ? () => handleSelectLesson(nextLesson.id) : undefined}
                onOpenPlaygroundWithCode={handleOpenPlaygroundWithCode}
                isBookmarked={progress.bookmarkedLessonIds.includes(currentLesson.id)}
                onToggleBookmark={() => handleToggleBookmark(currentLesson.id)}
              />
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-4 rounded-xl">
                  <div>
                    <h2 className="text-base font-bold text-white flex items-center gap-2">
                      <Code className="w-5 h-5 text-emerald-400" />
                      مختبر وتد التفاعلي للأكواد (Live Code Playground)
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      محرر كامل لـ HTML5 و CSS3 و JavaScript مع معاينة فورية ومخرجات كونسول حية
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveView('lesson')}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg text-slate-200 transition"
                  >
                    العودة للدروس
                  </button>
                </div>
                <LivePlayground initialCode={playgroundInitialCode} />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        userName="طالب برمجة الويب"
        completedCount={progress.completedLessonIds.length}
        totalLessons={allLessons.length}
        xp={progress.xp}
      />

      {/* Subtle Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>أكاديمية وتد لتعلم برمجة الويب (HTML5 · CSS3 · JavaScript ES6+)</span>
          <div className="flex items-center gap-4 text-[11px]">
            <span>شروحات مبسطة</span>
            <span aria-hidden="true">·</span>
            <span>محاكيات بصرية متحركة</span>
            <span aria-hidden="true">·</span>
            <span>أسئلة ترسيخ وتحديات</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
