import React from 'react';
import { TrackId } from '../../types/curriculum';
import { Award, Zap, Code, BookOpen } from 'lucide-react';

interface Props {
  selectedTrackId: TrackId;
  onSelectTrack: (trackId: TrackId) => void;
  activeView: 'lesson' | 'playground';
  onSelectPlayground: () => void;
  onOpenCertificate: () => void;
  totalXp: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
}

export const TopBar: React.FC<Props> = ({
  selectedTrackId,
  onSelectTrack,
  activeView,
  onSelectPlayground,
  onOpenCertificate,
  totalXp,
  completedLessonsCount,
  totalLessonsCount
}) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
      {/* Zone 1: Single text element wordmark */}
      <div className="flex items-center gap-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onSelectTrack('html');
          }}
          className="text-lg font-bold tracking-tight text-white hover:text-indigo-400 transition"
        >
          أكاديمية وتد للويب
        </a>
      </div>

      {/* Zone 2: 4-6 clean text navigation links */}
      <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
        <button
          onClick={() => onSelectTrack('html')}
          className={`hover:text-white transition whitespace-nowrap ${
            selectedTrackId === 'html' && activeView === 'lesson'
              ? 'text-orange-400 font-bold'
              : ''
          }`}
        >
          هيكلة HTML5
        </button>

        <button
          onClick={() => onSelectTrack('css')}
          className={`hover:text-white transition whitespace-nowrap ${
            selectedTrackId === 'css' && activeView === 'lesson'
              ? 'text-sky-400 font-bold'
              : ''
          }`}
        >
          تنسيق CSS3
        </button>

        <button
          onClick={() => onSelectTrack('javascript')}
          className={`hover:text-white transition whitespace-nowrap ${
            selectedTrackId === 'javascript' && activeView === 'lesson'
              ? 'text-yellow-400 font-bold'
              : ''
          }`}
        >
          برمجة JavaScript
        </button>

        <button
          onClick={onSelectPlayground}
          className={`hover:text-white transition whitespace-nowrap ${
            activeView === 'playground' ? 'text-emerald-400 font-bold' : ''
          }`}
        >
          مختبر الأكواد الحي
        </button>
      </nav>

      {/* Zone 3: 1-2 primary actions */}
      <div className="flex items-center gap-3">
        {/* XP Status counter */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono font-bold text-amber-300">
          <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>{totalXp} XP</span>
        </div>

        {/* Certificate trigger */}
        <button
          onClick={onOpenCertificate}
          className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition whitespace-nowrap shadow"
        >
          <Award className="w-4 h-4 text-amber-300" />
          <span>الشهادة</span>
        </button>
      </div>
    </header>
  );
};
