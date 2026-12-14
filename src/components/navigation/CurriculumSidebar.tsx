import React, { useState } from 'react';
import { TRACKS } from '../../data/tracks';
import { TrackId, Lesson } from '../../types/curriculum';
import {
  FileCode2,
  Palette,
  Cpu,
  CheckCircle2,
  Clock,
  Search,
  BookOpen,
  ChevronRight,
  Code
} from 'lucide-react';

interface Props {
  selectedTrackId: TrackId;
  selectedLessonId: string;
  onSelectTrack: (trackId: TrackId) => void;
  onSelectLesson: (lessonId: string) => void;
  completedLessonIds: string[];
  activeView: 'lesson' | 'playground';
  onSelectPlayground: () => void;
}

export const CurriculumSidebar: React.FC<Props> = ({
  selectedTrackId,
  selectedLessonId,
  onSelectTrack,
  onSelectLesson,
  completedLessonIds,
  activeView,
  onSelectPlayground
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');

  const currentTrack = TRACKS.find((t) => t.id === selectedTrackId)!;

  const filteredLessons = currentTrack.lessons.filter((l) =>
    l.title.includes(searchTerm) || l.englishTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside className="w-full lg:w-80 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col h-full max-h-[850px] shadow-xl">
      {/* Track Selector Tabs */}
      <div className="flex gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800/80 mb-4">
        {TRACKS.map((t) => {
          const isActive = selectedTrackId === t.id && activeView === 'lesson';
          const completedInTrack = t.lessons.filter((l) => completedLessonIds.includes(l.id)).length;

          return (
            <button
              key={t.id}
              onClick={() => onSelectTrack(t.id)}
              className={`flex-1 py-2 px-1 text-center rounded-lg transition relative ${
                isActive
                  ? 'bg-slate-800 text-white font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <div className="text-xs font-mono font-semibold">
                {t.id.toUpperCase()}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">
                {completedInTrack}/{t.lessons.length}
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick Playground Button */}
      <button
        onClick={onSelectPlayground}
        className={`w-full py-2.5 px-3 rounded-xl border transition flex items-center justify-between text-xs font-bold mb-4 ${
          activeView === 'playground'
            ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300'
            : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800/60'
        }`}
      >
        <span className="flex items-center gap-2">
          <Code className="w-4 h-4 text-emerald-400" />
          <span>مختبر الأكواد الحي (Sandbox)</span>
        </span>
        <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded">
          تفاعلي
        </span>
      </button>

      {/* Track Info Banner */}
      <div className={`p-3 rounded-xl border mb-4 ${currentTrack.themeColor.bg} ${currentTrack.themeColor.border}`}>
        <div className="flex items-center justify-between text-xs">
          <span className={`font-bold ${currentTrack.themeColor.text}`}>
            {currentTrack.name}
          </span>
          <span className="text-[11px] text-slate-400">
            {currentTrack.lessons.length} دروس
          </span>
        </div>
        <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
          {currentTrack.tagline}
        </p>
      </div>

      {/* Search Input */}
      <div className="relative mb-3">
        <Search className="w-3.5 h-3.5 text-slate-500 absolute top-3 right-3" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="ابحث عن درس أو مفهوم..."
          className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-9 pl-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
        />
      </div>

      {/* Lessons List */}
      <div className="flex-1 overflow-y-auto space-y-1.5 min-h-0 pr-1">
        {filteredLessons.map((lesson) => {
          const isSelected = selectedLessonId === lesson.id && activeView === 'lesson';
          const isDone = completedLessonIds.includes(lesson.id);

          return (
            <button
              key={lesson.id}
              onClick={() => onSelectLesson(lesson.id)}
              className={`w-full text-right p-3 rounded-xl border transition flex items-center justify-between ${
                isSelected
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm'
                  : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5 ${
                  isDone ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'
                }`}>
                  {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : lesson.order}
                </span>

                <div className="min-w-0">
                  <div className="text-xs font-semibold truncate leading-tight">
                    {lesson.title}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono truncate mt-0.5">
                    {lesson.englishTitle}
                  </div>
                </div>
              </div>

              <ChevronRight className={`w-3.5 h-3.5 text-slate-600 shrink-0 mr-1 ${isSelected ? 'text-indigo-400' : ''}`} />
            </button>
          );
        })}

        {filteredLessons.length === 0 && (
          <div className="text-center p-6 text-xs text-slate-500">
            لم يتم العثور على دروس مطابقة لبحثك
          </div>
        )}
      </div>
    </aside>
  );
};
