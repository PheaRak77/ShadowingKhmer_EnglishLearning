import React, { useEffect } from 'react';
import {
  Youtube,
  X,
  Sparkles,
  Loader2,
  Lock,
  Check,
  Clock,
  Link2,
  Play,
} from 'lucide-react';
import { useAppContext } from '../reducer/appReducer.js';

function extractYouTubePreviewId(url) {
  if (!url) return null;
  const match = url
    .trim()
    .match(
      /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/i
    );
  if (match?.[1]) return match[1];
  return /^[a-zA-Z0-9_-]{11}$/.test(url.trim()) ? url.trim() : null;
}

export default function CreateLessonModal({ onSubmit }) {
  const { state, dispatch } = useAppContext();
  const {
    auth,
    studentQuota,
    videoUrlInput,
    studentLessonLevel,
    creatingLesson,
    createProgress,
    notification,
    shadowing,
  } = state;

  const isOpen = Boolean(shadowing?.showYoutubeCreator || creatingLesson);
  const isGuest = !auth.user || !auth.token;
  const isStudent = !isGuest && auth.user?.role === 'student';
  const previewVideoId = extractYouTubePreviewId(videoUrlInput);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape' && !creatingLesson) {
        dispatch({ type: 'SHADOWING_UPDATE', payload: { showYoutubeCreator: false } });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, creatingLesson, dispatch]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (creatingLesson) return;
    dispatch({ type: 'SHADOWING_UPDATE', payload: { showYoutubeCreator: false } });
  };

  return (
    <div
      className="fixed inset-0 z-[75] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-lesson-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden animate-fade-in-up"
      >
        {/* Top Close Button */}
        {!creatingLesson && (
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center shrink-0">
            <Youtube className="w-6 h-6" />
          </div>
          <div className="min-w-0 pr-6">
            <h2
              id="create-lesson-modal-title"
              className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight"
            >
              Learn From Any YouTube Video
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 khmer-text">
              បិទភ្ជាប់តំណភ្ជាប់ YouTube (រហូតដល់ 4 នាទី) ដើម្បីបង្កើតមេរៀនអង់គ្លេស-ខ្មែរ
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Student Quota + 7-Day Auto-Cleanup Badges */}
          {isStudent && (
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              {studentQuota && !studentQuota.isUnlimited && (
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-bold border ${
                    studentQuota.remaining > 0
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  <span>
                    Quota: {studentQuota.remaining}/{studentQuota.maxLessons} left
                  </span>
                  <span className="font-normal opacity-80">
                    ({studentQuota.maxLessons} per {studentQuota.windowDays}d)
                  </span>
                </span>
              )}

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-[#2563EB] border border-blue-200/80 font-semibold">
                <Clock className="w-3 h-3" />
                <span>Auto-removes after 7 days</span>
              </span>
            </div>
          )}

          {isStudent &&
            studentQuota &&
            !studentQuota.isUnlimited &&
            studentQuota.remaining === 0 &&
            studentQuota.nextResetAt && (
              <div className="px-3.5 py-2.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 font-medium">
                You reached your link quota. Next YouTube link available:{' '}
                <strong>{new Date(studentQuota.nextResetAt).toLocaleString()}</strong>
              </div>
            )}

          {/* URL Form */}
          <form onSubmit={onSubmit} className="space-y-3.5">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                English YouTube Video URL
              </label>
              <div className="relative">
                <Link2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                  value={videoUrlInput}
                  onChange={(e) =>
                    dispatch({ type: 'SET_VIDEO_URL_INPUT', payload: e.target.value })
                  }
                  disabled={creatingLesson}
                  className="w-full pl-10 pr-9 py-3 rounded-2xl border border-slate-200 bg-[#FAF9F6] text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-[#2563EB] transition-all"
                />
                {videoUrlInput && !creatingLesson && (
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'SET_VIDEO_URL_INPUT', payload: '' })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* English Level Selector for Student/Admin Lessons */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                English Level (CEFR)
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'A1', label: 'A1 Beginner' },
                  { id: 'A2', label: 'A2 Elem.' },
                  { id: 'B1', label: 'B1 Interm.' },
                  { id: 'B2', label: 'B2 Upper' },
                ].map((lv) => {
                  const selected = (studentLessonLevel || 'A2') === lv.id;
                  return (
                    <button
                      key={lv.id}
                      type="button"
                      disabled={creatingLesson}
                      onClick={() =>
                        dispatch({ type: 'SET_STUDENT_LESSON_LEVEL', payload: lv.id })
                      }
                      className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                          : 'bg-[#FAF9F6] text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {lv.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Instant Live Video Thumbnail Preview when valid YouTube link is pasted */}
            {previewVideoId && !creatingLesson && (
              <div className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-2.5 flex items-center gap-3 animate-fade-in">
                <div className="relative w-24 h-14 rounded-xl overflow-hidden bg-slate-900 shrink-0">
                  <img
                    src={`https://i.ytimg.com/vi/${previewVideoId}/mqdefault.jpg`}
                    alt="YouTube preview"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <Play className="w-4 h-4 text-white fill-white" />
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>Valid YouTube video detected</span>
                  </div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">
                    Video ID: {previewVideoId} · English + Khmer lesson ready to generate
                  </div>
                </div>
              </div>
            )}

            {/* Animated 3-Step Creation Progress */}
            {creatingLesson && (
              <div className="p-4 rounded-2xl border border-blue-200/80 bg-blue-50/60 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-[#2563EB] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-800">
                      {createProgress < 35
                        ? 'Step 1/3: Connecting to YouTube video...'
                        : createProgress < 75
                        ? 'Step 2/3: Generating English & Khmer...'
                        : 'Step 3/3: Preparing interactive lesson...'}
                    </span>
                  </div>
                  <span className="text-sm font-extrabold text-[#2563EB] tabular-nums">
                    {createProgress}%
                  </span>
                </div>

                <div className="relative w-full h-2.5 bg-slate-200/80 rounded-full overflow-hidden">
                  <div
                    className="relative h-full bg-gradient-to-r from-[#2563EB] via-indigo-500 to-purple-500 rounded-full transition-all duration-500 ease-out overflow-hidden"
                    style={{ width: `${createProgress}%` }}
                  >
                    <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: '1. Video', min: 0, doneAt: 35 },
                    { label: '2. AI Khmer', min: 35, doneAt: 75 },
                    { label: '3. Ready', min: 75, doneAt: 100 },
                  ].map((step) => {
                    const done = createProgress >= step.doneAt;
                    const active = createProgress >= step.min && !done;
                    return (
                      <div
                        key={step.label}
                        className={`px-2 py-1.5 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1 border ${
                          done
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : active
                            ? 'bg-white text-[#2563EB] border-blue-300 shadow-sm'
                            : 'bg-white/60 text-slate-400 border-slate-200/70'
                        }`}
                      >
                        {done ? (
                          <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                        ) : active ? (
                          <Loader2 className="w-3 h-3 animate-spin text-[#2563EB] shrink-0" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
                        )}
                        <span className="truncate">{step.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Inline Error Message if Creation Failed */}
            {notification && notification.type === 'error' && !creatingLesson && (
              <div className="px-3.5 py-2.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center justify-between gap-2">
                <span>{notification.message}</span>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'SET_NOTIFICATION', payload: null })}
                  className="text-rose-500 hover:text-rose-800 shrink-0 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Modal Footer Buttons */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                disabled={creatingLesson}
                onClick={handleClose}
                className="py-2.5 px-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-50 text-slate-700 text-xs sm:text-sm font-bold transition-all cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={!isGuest && (creatingLesson || !videoUrlInput.trim())}
                className="py-2.5 px-4 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm shadow-blue-600/20 transition-all cursor-pointer"
              >
                {creatingLesson ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Creating {createProgress}%</span>
                  </>
                ) : isGuest ? (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Sign In to Create</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Create Lesson</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

