import React, { useMemo } from 'react';
import {
  BookOpen,
  Play,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  Search,
  Flag,
  Shuffle,
  CheckCircle2,
  XCircle,
  Volume2,
  Languages,
  RotateCcw,
  Lightbulb,
  Sparkles,
  X,
  ClipboardCheck,
  Gauge,
  Award,
} from 'lucide-react';
import { useAppContext } from '../reducer/appReducer.js';
import { GRAMMAR_STAGES, GRAMMAR_LESSONS } from '../data/grammarCourseData.js';

const LEVEL_STYLES = {
  Beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Elementary: 'bg-sky-50 text-sky-700 border-sky-200',
  Intermediate: 'bg-amber-50 text-amber-700 border-amber-200',
  'Upper-Intermediate': 'bg-rose-50 text-rose-700 border-rose-200',
  Practical: 'bg-purple-50 text-purple-700 border-purple-200',
};

function cleanSpeakText(raw) {
  return String(raw || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/[→‿]/g, ' ')
    .replace(/\s*[·/]\s*/g, ', ')
    .replace(/_{2,}/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function GrammarCourse({ onSpeak }) {
  const { state, dispatch } = useAppContext();
  const { grammarCourse } = state;
  const {
    activeLessonId,
    selectedStageId,
    searchQuery,
    langMode,
    answers,
    completedLessonIds,
    basicsCheck = { isOpen: false, currentIndex: 0, answers: {}, submitted: false },
  } = grammarCourse;

  // Build 1 diagnostic question per Stage 1 lesson so students can test & skip what they already know
  const stage1Lessons = useMemo(
    () => GRAMMAR_LESSONS.filter((l) => l.stageId === 1),
    []
  );

  const stage1CheckQuestions = useMemo(
    () =>
      stage1Lessons
        .filter((l) => Array.isArray(l.exercises) && l.exercises.length > 0)
        .map((lesson) => ({
          lessonId: lesson.id,
          lessonNumber: lesson.number,
          lessonTitle: lesson.title,
          isMixedReview: Boolean(lesson.isMixedReview),
          exercise: lesson.exercises[0],
        })),
    [stage1Lessons]
  );

  const stage1CompletedCount = useMemo(
    () => stage1Lessons.filter((l) => completedLessonIds.includes(l.id)).length,
    [stage1Lessons, completedLessonIds]
  );
  const stage1AllDone = stage1Lessons.length > 0 && stage1CompletedCount === stage1Lessons.length;

  const activeLesson = activeLessonId
    ? GRAMMAR_LESSONS.find((l) => l.id === activeLessonId) || null
    : null;

  const openLesson = (lessonId) => {
    dispatch({ type: 'GRAMMAR_COURSE_OPEN_LESSON', payload: lessonId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // VIEW 3: STAGE 1 QUICK BASICS CHECK (Interactive Placement Diagnostic)
  // =========================================================================
  if (basicsCheck?.isOpen && !activeLesson) {
    const totalQ = stage1CheckQuestions.length;
    const safeIdx = Math.min(Math.max(0, basicsCheck.currentIndex || 0), Math.max(0, totalQ - 1));
    const currentItem = stage1CheckQuestions[safeIdx];
    const checkAnswers = basicsCheck.answers || {};
    const selectedOpt = checkAnswers[safeIdx];
    const hasAnsweredCurrent = selectedOpt !== undefined;
    const isCurrentRight = currentItem && selectedOpt === currentItem.exercise.correctIndex;
    const showEn = langMode === 'bilingual' || langMode === 'en';
    const showKm = langMode === 'bilingual' || langMode === 'km';

    const passedLessonIds = stage1CheckQuestions
      .filter((item, idx) => checkAnswers[idx] === item.exercise.correctIndex)
      .map((item) => item.lessonId);
    const totalAnswered = Object.keys(checkAnswers).length;
    const progressPct = totalQ > 0 ? Math.round(((safeIdx + (hasAnsweredCurrent ? 1 : 0)) / totalQ) * 100) : 0;

    return (
      <div className="max-w-2xl mx-auto space-y-4 sm:space-y-5 animate-fade-in-up">
        {/* Top Back Row */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              dispatch({ type: 'GRAMMAR_COURSE_CLOSE_BASICS_CHECK' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-500 hover:text-[#2563EB] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to grammar path</span>
          </button>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#2563EB] text-[11px] font-bold">
            <Gauge className="w-3.5 h-3.5" />
            <span>Stage 1 Check</span>
          </span>
        </div>

        {basicsCheck.submitted ? (
          /* Results Summary Card */
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200/80 text-[#2563EB] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                  CHECK COMPLETE
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                  You got {passedLessonIds.length} / {totalQ} right
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                  {passedLessonIds.length === totalQ
                    ? 'You know all of Stage 1! Apply your score to mark Stage 1 done and jump straight to Stage 2.'
                    : passedLessonIds.length > 0
                    ? `We can mark the ${passedLessonIds.length} topics you already know as done so you focus only on what's left.`
                    : 'Start from Lesson 1 — every lesson includes step-by-step English + Khmer guides and audio examples.'}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {stage1CheckQuestions.map((item, idx) => {
                const passed = checkAnswers[idx] === item.exercise.correctIndex;
                return (
                  <div
                    key={item.lessonId}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                      )}
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                        {item.isMixedReview ? 'Review · ' : `${item.lessonNumber}. `}
                        {item.lessonTitle}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 border ${
                        passed
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      {passed ? 'Skip ✓' : 'Study'}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => dispatch({ type: 'GRAMMAR_COURSE_OPEN_BASICS_CHECK' })}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake check</span>
              </button>

              {passedLessonIds.length > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    dispatch({
                      type: 'GRAMMAR_COURSE_MARK_MANY_COMPLETE',
                      payload: {
                        lessonIds: passedLessonIds,
                        nextStageId: passedLessonIds.length === totalQ ? 2 : 'ALL',
                      },
                    });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer"
                >
                  <span>
                    {passedLessonIds.length === totalQ
                      ? 'Skip Stage 1 & Start Stage 2'
                      : `Mark ${passedLessonIds.length} Passed Lessons Done`}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => openLesson(stage1Lessons[0].id)}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer"
                >
                  <span>Start Lesson 1</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </div>
        ) : currentItem ? (
          /* Active Question Card */
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-sm space-y-4">
            {/* Progress Header */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-500">
                  Question {safeIdx + 1} of {totalQ}
                </span>
                <span className="text-[#2563EB]">{passedLessonIds.length} correct</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                {currentItem.isMixedReview
                  ? `MIXED REVIEW · ${currentItem.lessonTitle}`
                  : `LESSON ${currentItem.lessonNumber} · ${currentItem.lessonTitle}`}
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                {currentItem.exercise.question}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {currentItem.exercise.options.map((opt, optIdx) => {
                let btnStyle =
                  'bg-white border-slate-200 text-slate-800 hover:border-[#2563EB] hover:bg-blue-50/40';
                if (hasAnsweredCurrent) {
                  if (optIdx === currentItem.exercise.correctIndex) {
                    btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-800 font-bold';
                  } else if (optIdx === selectedOpt) {
                    btnStyle = 'bg-rose-50 border-rose-400 text-rose-800 font-bold';
                  } else {
                    btnStyle = 'bg-white/60 border-slate-200 text-slate-400';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={hasAnsweredCurrent}
                    onClick={() =>
                      dispatch({
                        type: 'GRAMMAR_COURSE_ANSWER_BASICS_CHECK',
                        payload: { questionIndex: safeIdx, optionIndex: optIdx },
                      })
                    }
                    className={`px-4 py-3 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ${
                      hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                    } ${btnStyle}`}
                  >
                    <span className="min-w-0 break-words">{opt}</span>
                    {hasAnsweredCurrent && optIdx === currentItem.exercise.correctIndex && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {hasAnsweredCurrent &&
                      optIdx === selectedOpt &&
                      optIdx !== currentItem.exercise.correctIndex && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                  </button>
                );
              })}
            </div>

            {hasAnsweredCurrent && (
              <div
                className={`p-3.5 rounded-xl text-xs space-y-1 border ${
                  isCurrentRight
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50/80 border-rose-200 text-rose-900'
                }`}
              >
                <div className="font-bold">
                  {isCurrentRight ? '✓ Correct! You know this topic.' : '✗ Good one to review:'}
                </div>
                {showEn && <div>{currentItem.exercise.explanationEn}</div>}
                {showKm && (
                  <div className="khmer-text opacity-90">{currentItem.exercise.explanationKm}</div>
                )}
              </div>
            )}

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() =>
                  dispatch({ type: 'GRAMMAR_COURSE_BASICS_CHECK_STEP', payload: safeIdx - 1 })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              {safeIdx < totalQ - 1 ? (
                <button
                  type="button"
                  disabled={!hasAnsweredCurrent}
                  onClick={() =>
                    dispatch({ type: 'GRAMMAR_COURSE_BASICS_CHECK_STEP', payload: safeIdx + 1 })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Next question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={totalAnswered === 0}
                  onClick={() => dispatch({ type: 'GRAMMAR_COURSE_FINISH_BASICS_CHECK' })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>See Results</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: STEP-BY-STEP GRAMMAR LESSON DETAIL PAGE (Mobile-Polished)
  // =========================================================================
  if (activeLesson) {
    const stageInfo = GRAMMAR_STAGES.find((s) => s.id === activeLesson.stageId);
    const currentIndex = GRAMMAR_LESSONS.findIndex((l) => l.id === activeLesson.id);
    const prevLesson = currentIndex > 0 ? GRAMMAR_LESSONS[currentIndex - 1] : null;
    const nextLesson =
      currentIndex >= 0 && currentIndex < GRAMMAR_LESSONS.length - 1
        ? GRAMMAR_LESSONS[currentIndex + 1]
        : null;

    const exercises = activeLesson.exercises || [];
    const answeredCount = Object.keys(answers).length;
    const correctCount = exercises.reduce(
      (acc, ex, idx) => (answers[idx] === ex.correctIndex ? acc + 1 : acc),
      0
    );
    const isCompleted = completedLessonIds.includes(activeLesson.id);
    const showEn = langMode === 'bilingual' || langMode === 'en';
    const showKm = langMode === 'bilingual' || langMode === 'km';

    return (
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 animate-fade-in-up">
        {/* Top Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              dispatch({ type: 'GRAMMAR_COURSE_BACK_TO_LIST' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-500 hover:text-[#2563EB] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>All grammar lessons</span>
          </button>

          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Completed</span>
            </span>
          )}
        </div>

        {/* Lesson Title Header */}
        <div className="space-y-2">
          <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
            {activeLesson.isMixedReview
              ? `MIXED REVIEW · ${stageInfo?.code || 'STAGE 1'}: ${stageInfo?.title || ''}`
              : `LESSON ${activeLesson.number} · ${stageInfo?.code || 'STAGE 1'}: ${
                  stageInfo?.title || ''
                }`}
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {activeLesson.title}
            </h1>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-bold border ${
                LEVEL_STYLES[activeLesson.level] || LEVEL_STYLES.Beginner
              }`}
            >
              {activeLesson.level}
            </span>
          </div>
        </div>

        {/* FORM & USE Card with Language Switcher */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-sm space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              FORM &amp; USE
            </span>

            {/* Language Mode Selector */}
            <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-fit">
              {[
                { id: 'bilingual', label: 'EN + ខ្មែរ' },
                { id: 'en', label: 'English' },
                { id: 'km', label: 'ខ្មែរ' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => dispatch({ type: 'GRAMMAR_COURSE_SET_LANG', payload: opt.id })}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    langMode === opt.id
                      ? 'bg-white text-[#2563EB] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.id === 'bilingual' && <Languages className="w-3 h-3" />}
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {showEn && (
            <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed font-medium">
              {activeLesson.shortEn}
            </p>
          )}
          {showKm && (
            <p className="text-[13.5px] sm:text-[15px] text-slate-600 khmer-text bg-amber-50/60 border border-amber-100 rounded-xl px-3.5 py-2.5 leading-relaxed">
              {activeLesson.shortKm}
            </p>
          )}
        </div>

        {/* KEY GRAMMAR VOCABULARY & PRONUNCIATION CARDS */}
        {Array.isArray(activeLesson.vocab) && activeLesson.vocab.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                  GRAMMAR VOCABULARY &amp; SOUNDS
                </span>
                <p className="text-xs text-slate-500 mt-0.5">
                  Essential words for this lesson — tap the speaker icon to hear pronunciation.
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200/70 text-[#2563EB] text-[11px] font-bold">
                {activeLesson.vocab.length} key items
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {activeLesson.vocab.map((vItem, vIdx) => (
                <div
                  key={vIdx}
                  className="p-3 sm:p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/70 hover:border-blue-200 transition-colors flex items-start justify-between gap-2.5"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center flex-wrap gap-1.5">
                      <span className="text-sm font-extrabold text-slate-900 break-words">
                        {vItem.word}
                      </span>
                      {vItem.pos && (
                        <span className="px-1.5 py-0.5 rounded-md bg-slate-200/70 text-[10px] font-bold text-slate-600">
                          {vItem.pos}
                        </span>
                      )}
                    </div>
                    {vItem.ipa && (
                      <div className="text-[11px] font-mono text-[#2563EB] font-semibold">
                        {vItem.ipa}
                      </div>
                    )}
                    {showKm && vItem.km && (
                      <div className="text-[13.5px] sm:text-[14.5px] text-slate-600 khmer-text leading-snug">
                        {vItem.km}
                      </div>
                    )}
                    {showEn && vItem.example && (
                      <div className="text-[11px] text-slate-500 italic leading-snug pt-0.5">
                        &ldquo;{vItem.example}&rdquo;
                      </div>
                    )}
                  </div>

                  {onSpeak && (
                    <button
                      type="button"
                      onClick={() => onSpeak(cleanSpeakText(vItem.word))}
                      className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-[#2563EB] hover:bg-blue-50 flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-transform"
                      title={`Listen to ${vItem.word}`}
                      aria-label={`Pronounce ${vItem.word}`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP-BY-STEP EXPLANATION CARDS */}
        {(activeLesson.steps || []).map((step) => (
          <div
            key={step.number}
            className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-sm space-y-3.5 sm:space-y-4"
          >
            <h2 className="text-[15px] sm:text-lg font-extrabold text-slate-900 flex items-baseline gap-2 leading-snug">
              <span className="text-[#2563EB] shrink-0">{step.number}.</span>
              <span>{step.title}</span>
            </h2>

            <div className="space-y-2">
              {showEn && (
                <p className="text-[13px] sm:text-sm text-slate-700 leading-relaxed">
                  {step.explanationEn}
                </p>
              )}
              {showKm && (
                <p className="text-[13.5px] sm:text-[15px] text-slate-600 khmer-text leading-relaxed">
                  {step.explanationKm}
                </p>
              )}
            </div>

            {/* Clean Responsive Grammar Table */}
            {step.table && (
              <div className="rounded-xl border border-slate-200/80 overflow-hidden">
                <div className="overflow-x-auto smooth-scroll">
                  <table className="w-full text-left border-collapse min-w-[420px]">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {step.table.headers.map((header, hIdx) => (
                          <th key={hIdx} className="py-2.5 px-3.5">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {step.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/70">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 px-3.5 ${
                                cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-700'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Interactive Text & Pronunciation Sound Pairs */}
            {Array.isArray(step.soundPairs) && step.soundPairs.length > 0 && (
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Sound Contrast Pairs (Tap either speaker to compare)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {step.soundPairs.map((pair, pIdx) => (
                    <div
                      key={pIdx}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5 sm:p-3 grid grid-cols-2 gap-2"
                    >
                      {[
                        { word: pair.left, ipa: pair.leftIpa, km: pair.leftKm },
                        { word: pair.right, ipa: pair.rightIpa, km: pair.rightKm },
                      ].map((side, sIdx) => (
                        <div
                          key={sIdx}
                          className={`rounded-lg bg-white border border-slate-200/80 px-2.5 py-2 flex items-center justify-between gap-1.5 ${
                            sIdx === 1 ? 'border-blue-100' : ''
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                              {side.word}
                            </div>
                            <div className="text-[10.5px] font-mono text-[#2563EB] font-semibold">
                              {side.ipa}
                            </div>
                            {showKm && side.km && (
                              <div className="text-[10.5px] text-slate-500 khmer-text truncate">
                                {side.km}
                              </div>
                            )}
                          </div>
                          {onSpeak && (
                            <button
                              type="button"
                              onClick={() => onSpeak(cleanSpeakText(side.word))}
                              className="w-7 h-7 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#2563EB] flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-transform"
                              title={`Hear ${side.word}`}
                              aria-label={`Hear ${side.word}`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Common Mistake / Key Tip Callout */}
            {(step.noteEn || step.noteKm) && (
              <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-3.5 space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Important Tip</span>
                </div>
                {showEn && step.noteEn && (
                  <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                    {step.noteEn}
                  </p>
                )}
                {showKm && step.noteKm && (
                  <p className="text-[13.5px] sm:text-[15px] text-slate-600 khmer-text leading-relaxed">
                    {step.noteKm}
                  </p>
                )}
              </div>
            )}

            {/* Spoken Example Sentences with Audio */}
            {step.examples && step.examples.length > 0 && (
              <div className="space-y-2 pt-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Real Spoken Examples (Tap speaker to listen)
                </div>
                <div className="space-y-2">
                  {step.examples.map((ex, eIdx) => (
                    <div
                      key={eIdx}
                      className="flex items-start justify-between gap-2.5 sm:gap-3 p-3 rounded-xl bg-slate-50/90 border border-slate-100 hover:border-blue-200 transition-colors"
                    >
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="text-[13px] sm:text-sm font-semibold text-slate-900 break-words leading-snug">
                          {ex.en}
                        </div>
                        {showKm && ex.km && (
                          <div className="text-[13.5px] sm:text-[15px] text-slate-500 khmer-text leading-relaxed">
                            {ex.km}
                          </div>
                        )}
                      </div>
                      {onSpeak && (
                        <button
                          type="button"
                          onClick={() => onSpeak(ex.en.replace(/\s*\([^)]*\)\s*/g, ''))}
                          className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-[#2563EB] hover:bg-blue-50 flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-transform"
                          title="Listen to pronunciation"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* INTERACTIVE PRACTICE EXERCISES (INSTANT GRADING) */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-sm space-y-4 sm:space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-[15px] sm:text-lg font-extrabold text-slate-900">
                  Practice Exercises
                </h2>
                <p className="text-xs text-slate-500">
                  Tap an answer to check instantly with English &amp; Khmer explanations.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                Score: {correctCount} / {exercises.length}
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'OPEN_CONFIRM_DIALOG',
                      payload: {
                        variant: 'warning',
                        title: 'Reset Practice Exercises?',
                        message: 'Clear your current exercise answers and try again?',
                        khmerMessage: 'តើអ្នកចង់លុបចម្លើយលំហាត់ ហើយធ្វើឡើងវិញមែនទេ?',
                        targetLabel: activeLesson.title,
                        confirmText: 'Yes, Reset',
                        cancelText: 'Cancel',
                        actionType: 'reset_grammar_quiz',
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retry</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3.5 sm:space-y-4">
            {exercises.map((ex, exIdx) => {
              const selected = answers[exIdx];
              const hasAnswered = selected !== undefined;
              const isRight = selected === ex.correctIndex;

              return (
                <div
                  key={exIdx}
                  className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 bg-slate-50/40 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-[13px] sm:text-sm font-bold text-slate-900 leading-snug">
                      <span className="text-[#2563EB] mr-1.5">Q{exIdx + 1}.</span>
                      {ex.question}
                    </div>
                    {onSpeak && (
                      <button
                        type="button"
                        onClick={() => onSpeak(cleanSpeakText(ex.question))}
                        className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-[#2563EB] hover:bg-blue-50 flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-transform"
                        title="Listen to question"
                        aria-label="Listen to question"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {ex.options.map((opt, optIdx) => {
                      let btnStyle =
                        'bg-white border-slate-200 text-slate-700 hover:border-[#2563EB] hover:bg-blue-50/40';
                      if (hasAnswered) {
                        if (optIdx === ex.correctIndex) {
                          btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-800 font-bold';
                        } else if (optIdx === selected && optIdx !== ex.correctIndex) {
                          btnStyle = 'bg-rose-50 border-rose-400 text-rose-800 font-bold';
                        } else {
                          btnStyle = 'bg-white/60 border-slate-200 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            dispatch({
                              type: 'GRAMMAR_COURSE_ANSWER_EXERCISE',
                              payload: { exerciseIndex: exIdx, optionIndex: optIdx },
                            })
                          }
                          className={`px-3.5 py-3 sm:py-2.5 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between gap-2 cursor-pointer active:scale-[0.99] ${btnStyle}`}
                        >
                          <span className="min-w-0 break-words">{opt}</span>
                          {hasAnswered && optIdx === ex.correctIndex && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {hasAnswered &&
                            optIdx === selected &&
                            optIdx !== ex.correctIndex && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )}
                        </button>
                      );
                    })}
                  </div>

                  {hasAnswered && (
                    <div
                      className={`p-3 rounded-xl text-xs space-y-1 border leading-relaxed ${
                        isRight
                          ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                          : 'bg-rose-50/80 border-rose-200 text-rose-900'
                      }`}
                    >
                      <div className="font-bold">
                        {isRight ? '✓ Correct!' : '✗ Not quite — here is why:'}
                      </div>
                      {showEn && <div>{ex.explanationEn}</div>}
                      {showKm && <div className="khmer-text opacity-90">{ex.explanationKm}</div>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Complete & Lesson Navigation Footer */}
          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              {prevLesson && (
                <button
                  type="button"
                  onClick={() => openLesson(prevLesson.id)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() =>
                  dispatch({ type: 'GRAMMAR_COURSE_MARK_COMPLETE', payload: activeLesson.id })
                }
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer shrink-0 ${
                  isCompleted
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-slate-900 hover:bg-slate-800 border-slate-900 text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{isCompleted ? 'Lesson Completed' : 'Mark as Complete'}</span>
              </button>

              {nextLesson && (
                <button
                  type="button"
                  onClick={() => {
                    dispatch({ type: 'GRAMMAR_COURSE_MARK_COMPLETE', payload: activeLesson.id });
                    openLesson(nextLesson.id);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm cursor-pointer min-w-0 max-w-full sm:max-w-[260px]"
                >
                  <span className="truncate">Next: {nextLesson.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 1: COURSE PATH OVERVIEW (ShadowingEnglish Mobile-First Design)
  // =========================================================================
  const q = (searchQuery || '').trim().toLowerCase();
  const nextRecommendedLesson =
    GRAMMAR_LESSONS.find((l) => !completedLessonIds.includes(l.id)) || GRAMMAR_LESSONS[0];
  const progressPct = Math.round((completedLessonIds.length / GRAMMAR_LESSONS.length) * 100);

  const visibleStages = GRAMMAR_STAGES.filter(
    (stage) => selectedStageId === 'ALL' || stage.id === selectedStageId
  );

  const stageSections = visibleStages
    .map((stage) => {
      const stageAllLessons = GRAMMAR_LESSONS.filter((l) => l.stageId === stage.id);
      const stageDoneCount = stageAllLessons.filter((l) =>
        completedLessonIds.includes(l.id)
      ).length;
      const filteredLessons = stageAllLessons.filter((l) => {
        if (!q) return true;
        const vocabMatch = Array.isArray(l.vocab)
          ? l.vocab.some(
              (v) =>
                (v.word || '').toLowerCase().includes(q) ||
                (v.km || '').toLowerCase().includes(q)
            )
          : false;
        return (
          l.title.toLowerCase().includes(q) ||
          l.shortEn.toLowerCase().includes(q) ||
          l.shortKm.toLowerCase().includes(q) ||
          l.level.toLowerCase().includes(q) ||
          vocabMatch
        );
      });
      return { stage, stageAllLessons, stageDoneCount, filteredLessons };
    })
    .filter((sec) => sec.filteredLessons.length > 0);

  return (
    <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6 animate-fade-in-up">
      {/* Page Title Header (Clean & Crisp on Mobile + Desktop) */}
      <div className="space-y-1.5 sm:space-y-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shadow-sm shrink-0">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <h1 className="text-[24px] sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            English grammar, vocab &amp; sounds
          </h1>
        </div>
        <p className="text-[13px] sm:text-sm text-slate-500 leading-relaxed max-w-2xl">
          Every structure you&apos;ll hear in real English — with grammar vocabulary, IPA
          pronunciation sounds, Khmer guides, and instant exercises.
        </p>
      </div>

      {/* Main 2-Column Layout on Desktop (>= lg), Clean Focused Single Stream on Mobile (< lg) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
        {/* LEFT SIDEBAR: COURSE PATH (Desktop >= lg only — hidden on mobile so Hero CTA is immediately above the fold!) */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              COURSE PATH
            </span>
            <span className="text-[11px] font-bold text-[#2563EB]">
              {completedLessonIds.length}/{GRAMMAR_LESSONS.length} done ({progressPct}%)
            </span>
          </div>

          <div className="bg-white/80 rounded-2xl border border-slate-200/80 p-3.5 space-y-1">
            <button
              type="button"
              onClick={() => dispatch({ type: 'GRAMMAR_COURSE_SET_STAGE', payload: 'ALL' })}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                selectedStageId === 'ALL'
                  ? 'bg-blue-50 text-[#2563EB]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>All Stages ({GRAMMAR_LESSONS.length} lessons)</span>
              <Sparkles className="w-3.5 h-3.5" />
            </button>

            <div className="pt-1 space-y-1">
              {GRAMMAR_STAGES.map((stage) => {
                const stageLessons = GRAMMAR_LESSONS.filter((l) => l.stageId === stage.id);
                const stageDone = stageLessons.filter((l) =>
                  completedLessonIds.includes(l.id)
                ).length;
                const isSelected = selectedStageId === stage.id;
                const allStageDone = stageLessons.length > 0 && stageDone === stageLessons.length;

                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() =>
                      dispatch({ type: 'GRAMMAR_COURSE_SET_STAGE', payload: stage.id })
                    }
                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-start gap-2.5 cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50/90 border border-blue-200/80'
                        : 'hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <div
                      className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        allStageDone
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : isSelected
                          ? 'border-[#2563EB] bg-blue-100'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {allStageDone && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        {stage.code}
                      </div>
                      <div
                        className={`text-xs font-bold leading-snug ${
                          isSelected ? 'text-[#2563EB]' : 'text-slate-800'
                        }`}
                      >
                        {stage.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {stageDone}/{stageLessons.length} lessons
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* MAIN COLUMN: START HERE HERO + BASICS CHECK + SEARCH + TIMELINE STAGES */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-3.5 sm:space-y-5 min-w-0">
          {/* 1. Full-Width Tappable START HERE / CONTINUE LEARNING Hero Banner */}
          <button
            type="button"
            onClick={() => openLesson(nextRecommendedLesson.id)}
            className="w-full text-left rounded-2xl bg-gradient-to-r from-[#2563EB] via-blue-600 to-indigo-600 text-white px-4 py-4 sm:p-5 shadow-md shadow-blue-600/20 flex items-center justify-between gap-3.5 cursor-pointer hover:brightness-105 active:scale-[0.99] transition-all group"
          >
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Play className="w-5 h-5 fill-white text-white ml-0.5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-white/85">
                  {completedLessonIds.length === 0 ? 'START HERE' : 'CONTINUE LEARNING'}
                </div>
                <div className="text-[15px] sm:text-base font-extrabold text-white truncate mt-0.5">
                  Lesson {nextRecommendedLesson.number} · {nextRecommendedLesson.title}
                </div>
                <div className="text-xs text-white/85 font-medium mt-0.5">
                  {completedLessonIds.length}/{GRAMMAR_LESSONS.length} lessons done
                </div>
              </div>
            </div>

            <span className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white/15 group-hover:bg-white/25 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors">
              <span>{completedLessonIds.length === 0 ? 'Start' : 'Continue'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>

          {/* 2. "Already know the basics?" Quick Stage 1 Placement Check Card */}
          <button
            type="button"
            onClick={() => {
              dispatch({ type: 'GRAMMAR_COURSE_OPEN_BASICS_CHECK' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full text-left rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 px-3.5 py-3.5 sm:p-5 shadow-sm flex items-center gap-2.5 sm:gap-4 transition-all cursor-pointer active:scale-[0.99] group"
          >
            <div
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center shrink-0 ${
                stage1AllDone
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                  : 'bg-blue-50 border-blue-200/80 text-[#2563EB]'
              }`}
            >
              {stage1AllDone ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <Gauge className="w-5 h-5" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] sm:text-[15px] font-extrabold text-slate-900 leading-snug">
                {stage1AllDone ? 'Stage 1 basics mastered!' : 'Already know the basics?'}
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed mt-0.5">
                {stage1AllDone
                  ? `All ${stage1Lessons.length} Stage 1 lessons complete — retake anytime.`
                  : `A 3-minute check, ${stage1CheckQuestions.length} questions — skip what you know in Stage 1.`}
              </p>
            </div>

            <span className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-bold text-[#2563EB] whitespace-nowrap shrink-0">
              <span>{stage1AllDone ? 'Retake' : 'Take the check'}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>

          {/* 3. Rounded Search Pill Input + Helper Line */}
          <div className="space-y-2 pt-0.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search grammar, vocab, pronunciation: make vs do, vowels, passive..."
                value={searchQuery}
                onChange={(e) =>
                  dispatch({ type: 'GRAMMAR_COURSE_SET_SEARCH', payload: e.target.value })
                }
                className="w-full pl-11 pr-9 py-3 rounded-2xl border border-slate-200/90 bg-white text-[13px] sm:text-sm text-slate-800 placeholder:text-slate-400 shadow-sm focus:outline-none focus:border-[#2563EB] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'GRAMMAR_COURSE_SET_SEARCH', payload: '' })}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <p className="text-xs text-slate-500 leading-relaxed px-0.5">
              Follow the path from top to bottom, or jump straight to any lesson.
            </p>
          </div>

          {/* 4. Compact Horizontal Stage Jump Pills on Mobile/Tablet (< lg) */}
          <div className="flex lg:hidden items-center gap-1.5 touch-scroll-x -mx-0.5 px-0.5 pb-0.5">
            <button
              type="button"
              onClick={() => dispatch({ type: 'GRAMMAR_COURSE_SET_STAGE', payload: 'ALL' })}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 whitespace-nowrap transition-colors cursor-pointer border ${
                selectedStageId === 'ALL'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white border-slate-200/90 text-slate-600 hover:bg-slate-50'
              }`}
            >
              All ({GRAMMAR_LESSONS.length})
            </button>
            {GRAMMAR_STAGES.map((stage) => {
              const isSelected = selectedStageId === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => dispatch({ type: 'GRAMMAR_COURSE_SET_STAGE', payload: stage.id })}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 whitespace-nowrap transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-[#2563EB] text-white border-[#2563EB]'
                      : 'bg-white border-slate-200/90 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {stage.id === 7 ? 'Stage 7 · Sounds' : `Stage ${stage.id}`}
                </button>
              );
            })}
          </div>

          {/* 5. Vertical Timeline Stage Sections + Compact Lesson Cards */}
          {stageSections.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/90 p-8 text-center space-y-3">
              <p className="text-sm font-bold text-slate-800">
                No grammar lessons match &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-xs text-slate-500">
                Try searching for &ldquo;present perfect&rdquo;, &ldquo;passive&rdquo;, &ldquo;have
                got&rdquo;, or a Khmer keyword.
              </p>
              <button
                type="button"
                onClick={() => {
                  dispatch({ type: 'GRAMMAR_COURSE_SET_SEARCH', payload: '' });
                  dispatch({ type: 'GRAMMAR_COURSE_SET_STAGE', payload: 'ALL' });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Show all lessons</span>
              </button>
            </div>
          ) : (
            stageSections.map(({ stage, stageAllLessons, stageDoneCount, filteredLessons }) => {
              const isStageComplete =
                stageAllLessons.length > 0 && stageDoneCount === stageAllLessons.length;

              return (
                <section key={stage.id} className="pt-2 sm:pt-3 space-y-2.5 sm:space-y-3">
                  {/* Timeline Stage Header (Circular Flag + Vertical Connector + "0/10 done" Pill) */}
                  <div className="flex items-stretch gap-3 sm:gap-3.5">
                    <div className="flex flex-col items-center shrink-0 w-10">
                      <div
                        className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 ${
                          isStageComplete
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                            : 'bg-orange-50 border-orange-200 text-orange-500'
                        }`}
                      >
                        {isStageComplete ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Flag className="w-4 h-4" />
                        )}
                      </div>
                      <div
                        className="w-px flex-1 bg-slate-200/90 mt-2 min-h-[24px]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0 flex-1 pb-2.5 sm:pb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                          {stage.code}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                            isStageComplete
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                              : 'bg-slate-100 border-slate-200/80 text-slate-500'
                          }`}
                        >
                          {stageDoneCount}/{stageAllLessons.length} done
                        </span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1 leading-tight">
                        {stage.title}
                      </h2>
                      <p className="text-[13px] sm:text-sm text-slate-500 leading-relaxed mt-1.5">
                        {stage.subtitleEn}
                      </p>
                      <p className="text-xs text-slate-400 khmer-text leading-relaxed mt-1">
                        {stage.subtitleKm}
                      </p>
                    </div>
                  </div>

                  {/* Lesson Cards List */}
                  <div className="space-y-2.5 sm:space-y-3 sm:pl-1">
                    {filteredLessons.map((lesson) => {
                      const isDone = completedLessonIds.includes(lesson.id);

                      // Mixed Review Dashed Card
                      if (lesson.isMixedReview) {
                        return (
                          <div key={lesson.id} className="flex items-start gap-3">
                            <div className="hidden sm:flex w-8 h-8 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] items-center justify-center shrink-0 mt-4">
                              <Shuffle className="w-3.5 h-3.5" />
                            </div>
                            <button
                              type="button"
                              onClick={() => openLesson(lesson.id)}
                              className="w-full text-left flex-1 rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/30 hover:bg-blue-50/60 p-3.5 sm:p-5 transition-all cursor-pointer active:scale-[0.99] space-y-2 min-w-0"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                                  <Shuffle className="w-3 h-3 sm:hidden" />
                                  <span>MIXED REVIEW</span>
                                </span>
                                {isDone && (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>Done</span>
                                  </span>
                                )}
                              </div>

                              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                                {lesson.title}
                              </h3>
                              <div className="text-xs font-semibold text-[#2563EB]">
                                {lesson.reviewPair}
                              </div>
                              <div className="flex items-start gap-1.5 text-xs text-slate-600 leading-relaxed">
                                <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                                <div className="min-w-0">
                                  <div>{lesson.tipEn}</div>
                                  <div className="khmer-text text-slate-500 mt-0.5">
                                    {lesson.tipKm}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-3 pt-1">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2563EB] text-white text-xs font-bold shadow-sm">
                                  <Shuffle className="w-3.5 h-3.5" />
                                  <span>Review</span>
                                </span>
                                <span className="text-xs text-slate-500 font-medium">
                                  {lesson.exercises.length} exercises
                                </span>
                              </div>
                            </button>
                          </div>
                        );
                      }

                      // Standard Numbered Grammar Lesson Card
                      return (
                        <div key={lesson.id} className="flex items-start gap-3">
                          {/* Desktop/Tablet External Number Circle */}
                          <div
                            className={`hidden sm:flex w-8 h-8 rounded-full border text-xs font-bold items-center justify-center shrink-0 mt-4 ${
                              isDone
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-600'
                                : 'bg-white border-slate-200 text-slate-500'
                            }`}
                          >
                            {isDone ? <CheckCircle2 className="w-4 h-4" /> : lesson.number}
                          </div>

                          <button
                            type="button"
                            onClick={() => openLesson(lesson.id)}
                            className="w-full text-left flex-1 bg-white rounded-2xl border border-slate-200/90 hover:border-blue-300 hover:shadow-md p-3.5 sm:p-5 transition-all cursor-pointer active:scale-[0.99] flex items-start sm:items-center justify-between gap-2.5 sm:gap-3 group min-w-0"
                          >
                            <div className="flex items-start gap-2.5 sm:gap-0 min-w-0 flex-1">
                              {/* Mobile Integrated Compact Number/Check Circle */}
                              <div
                                className={`sm:hidden w-7 h-7 rounded-full border text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                                  isDone
                                    ? 'bg-emerald-50 border-emerald-300 text-emerald-600'
                                    : 'bg-slate-50 border-slate-200 text-slate-500'
                                }`}
                              >
                                {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : lesson.number}
                              </div>

                              <div className="space-y-1 sm:space-y-1.5 min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                                  <h3 className="text-[14px] sm:text-base font-extrabold text-slate-900 group-hover:text-[#2563EB] transition-colors leading-snug">
                                    {lesson.title}
                                  </h3>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold border ${
                                      LEVEL_STYLES[lesson.level] || LEVEL_STYLES.Beginner
                                    }`}
                                  >
                                    {lesson.level}
                                  </span>
                                </div>

                                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed line-clamp-2 sm:line-clamp-none">
                                  {lesson.shortEn}
                                </p>
                                <p className="text-[13px] sm:text-[14px] text-slate-400 khmer-text leading-relaxed line-clamp-2 sm:line-clamp-none">
                                  {lesson.shortKm}
                                </p>

                                <div className="flex items-center flex-wrap gap-2 sm:gap-2.5 pt-0.5 text-[11px] text-slate-400 font-medium">
                                  <span>{lesson.steps.length} guides</span>
                                  {Array.isArray(lesson.vocab) && lesson.vocab.length > 0 && (
                                    <>
                                      <span>•</span>
                                      <span className="text-[#2563EB] font-semibold">
                                        {lesson.vocab.length} vocab &amp; sounds
                                      </span>
                                    </>
                                  )}
                                  <span>•</span>
                                  <span>{lesson.exercises.length} exercises</span>
                                </div>
                              </div>
                            </div>

                            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all shrink-0 mt-1 sm:mt-0" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
