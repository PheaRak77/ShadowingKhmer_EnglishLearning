import React, { useMemo } from 'react';
import {
  AudioLines,
  Volume2,
  Sparkles,
  CheckCircle2,
  XCircle,
  Gauge,
  HelpCircle,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  SlidersHorizontal,
} from 'lucide-react';
import { useAppContext } from '../reducer/appReducer.js';
import { IPA_CATEGORIES, IPA_SOUNDS, IPA_QUIZ_ITEMS } from '../data/ipaData.js';

export default function IpaPronunciationLab({ onSpeak, accent = 'US', onToggleAccent }) {
  const { state, dispatch } = useAppContext();
  const { ipaLab } = state;
  const {
    activeCategory = 'all',
    selectedSoundId = 'i-long',
    slowMode = false,
    practicedSoundIds = [],
    isQuizMode = false,
    quizIndex = 0,
    quizAnswers = {},
  } = ipaLab || {};

  const speakRate = slowMode ? 0.72 : 0.96;

  const filteredSounds = useMemo(() => {
    if (activeCategory === 'all') return IPA_SOUNDS;
    return IPA_SOUNDS.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const activeSound = useMemo(
    () => IPA_SOUNDS.find((s) => s.id === selectedSoundId) || IPA_SOUNDS[0],
    [selectedSoundId]
  );

  const handleSelectAndPlaySound = (sound) => {
    dispatch({ type: 'IPA_SELECT_SOUND', payload: sound.id });
    dispatch({ type: 'IPA_PRACTICE_SOUND', payload: sound.id });
    onSpeak?.(sound.sampleWord, speakRate);
  };

  const handleSpeakWord = (text, soundIdForXp = null) => {
    if (soundIdForXp) {
      dispatch({ type: 'IPA_PRACTICE_SOUND', payload: soundIdForXp });
    }
    onSpeak?.(text, speakRate);
  };

  const practicedCount = practicedSoundIds.length;
  const masteredPct = Math.round((practicedCount / IPA_SOUNDS.length) * 100);

  // =========================================================================
  // VIEW A: INTERACTIVE IPA SOUND QUIZ
  // =========================================================================
  if (isQuizMode) {
    const totalQ = IPA_QUIZ_ITEMS.length;
    const safeIdx = Math.min(Math.max(0, quizIndex), totalQ - 1);
    const currentQ = IPA_QUIZ_ITEMS[safeIdx];
    const selectedOpt = quizAnswers[safeIdx];
    const hasAnswered = selectedOpt !== undefined;
    const isRight = currentQ && selectedOpt === currentQ.correctIndex;
    const scoreCount = IPA_QUIZ_ITEMS.filter((q, idx) => quizAnswers[idx] === q.correctIndex).length;
    const answeredCount = Object.keys(quizAnswers).length;

    return (
      <div className="max-w-3xl mx-auto space-y-4 sm:space-y-5 animate-fade-in-up">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => dispatch({ type: 'IPA_TOGGLE_QUIZ', payload: false })}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-500 hover:text-[#2563EB] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to 44 IPA Chart</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-[#2563EB]">
              Score: {scoreCount}/{totalQ}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'OPEN_CONFIRM_DIALOG',
                    payload: {
                      variant: 'warning',
                      title: 'Reset IPA Sound Quiz?',
                      message: 'Clear your current IPA quiz answers and restart from Question 1?',
                      khmerMessage: 'តើអ្នកចង់លុបចម្លើយតេស្ត IPA ហើយចាប់ផ្តើមម្តងទៀតមែនទេ?',
                      confirmText: 'Yes, Reset',
                      cancelText: 'Cancel',
                      actionType: 'reset_ipa_quiz',
                    },
                  })
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-7 shadow-sm space-y-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB]">
              IPA LISTENING CHECK · QUESTION {safeIdx + 1} OF {totalQ}
            </span>
            <button
              type="button"
              onClick={() => dispatch({ type: 'IPA_TOGGLE_SLOW' })}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                slowMode
                  ? 'bg-amber-50 border-amber-200 text-amber-700'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              {slowMode ? 'Slow 0.7x' : 'Normal 1.0x'}
            </button>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
              style={{ width: `${Math.round(((safeIdx + 1) / totalQ) * 100)}%` }}
            />
          </div>

          {/* Target Sound & Audio Trigger */}
          <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-5 text-center space-y-3">
            <div className="text-xs font-bold text-slate-500">
              Tap the speaker, listen closely, and choose the matching IPA word:
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#2563EB]">
              {currentQ.ipa}
            </div>
            <button
              type="button"
              onClick={() => onSpeak?.(currentQ.word, speakRate)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Play Pronunciation ({accent})</span>
            </button>
          </div>

          {/* 4 Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {currentQ.options.map((opt, oIdx) => {
              let btnStyle =
                'bg-white border-slate-200 text-slate-800 hover:border-[#2563EB] hover:bg-blue-50/40';
              if (hasAnswered) {
                if (oIdx === currentQ.correctIndex) {
                  btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-800 font-bold';
                } else if (oIdx === selectedOpt) {
                  btnStyle = 'bg-rose-50 border-rose-400 text-rose-800 font-bold';
                } else {
                  btnStyle = 'bg-white/60 border-slate-200 text-slate-400';
                }
              }

              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'IPA_ANSWER_QUIZ',
                      payload: {
                        index: safeIdx,
                        optionIndex: oIdx,
                        isCorrect: oIdx === currentQ.correctIndex,
                      },
                    })
                  }
                  className={`px-4 py-3.5 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition-all flex items-center justify-between gap-2 cursor-pointer active:scale-[0.985] ${btnStyle}`}
                >
                  <span className="font-mono">{opt}</span>
                  {hasAnswered && oIdx === currentQ.correctIndex && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                  {hasAnswered && oIdx === selectedOpt && oIdx !== currentQ.correctIndex && (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div
              className={`p-3.5 rounded-2xl border text-xs space-y-1 ${
                isRight
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50/80 border-rose-200 text-rose-900'
              }`}
            >
              <div className="font-bold">
                {isRight ? '✓ Correct! (+15 IPA Skill XP)' : `✗ Answer: ${currentQ.options[currentQ.correctIndex]}`}
              </div>
              <div className="khmer-text opacity-90">{currentQ.tipKm}</div>
            </div>
          )}

          {/* Quiz Footer Nav */}
          <div className="pt-2 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => dispatch({ type: 'IPA_SET_QUIZ_INDEX', payload: safeIdx - 1 })}
              className="px-4 py-2 rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Previous
            </button>
            {safeIdx < totalQ - 1 ? (
              <button
                type="button"
                onClick={() => dispatch({ type: 'IPA_SET_QUIZ_INDEX', payload: safeIdx + 1 })}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
              >
                <span>Next Sound</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => dispatch({ type: 'IPA_TOGGLE_QUIZ', payload: false })}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Finish Quiz</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW B: 44-SOUND INTERACTIVE IPA CHART + SOUND SPOTLIGHT STUDIO
  // =========================================================================
  return (
    <div className="max-w-6xl mx-auto space-y-5 sm:space-y-6 animate-fade-in-up">
      {/* Apple-Style Open Editorial Hero + Quick Controls */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-sm">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-[#2563EB] border border-blue-100">
              <AudioLines className="w-3.5 h-3.5 shrink-0" />
              <span>IPA Pronunciation Skill · 44 Sounds</span>
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              English IPA Sound Studio
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
              Tap any IPA symbol to hear authentic {accent} pronunciation, learn exact mouth placement
              in Khmer, and practice minimal pairs.
            </p>
            <p className="text-[11px] sm:text-xs text-slate-400 khmer-text">
              ចុចលើនិមិត្តសញ្ញា IPA ណាមួយដើម្បីស្តាប់សំឡេង និងរៀនទីតាំងអណ្តាត/បបូរមាត់ឱ្យច្បាស់ដូចជនជាតិដើម។
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onToggleAccent && (
              <button
                type="button"
                onClick={onToggleAccent}
                className="px-3.5 py-2 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer active:scale-95 transition-all"
                title="Switch US / UK Pronunciation Voice"
              >
                {accent === 'UK' ? '🇬🇧 UK Voice' : '🇺🇸 US Voice'}
              </button>
            )}

            <button
              type="button"
              onClick={() => dispatch({ type: 'IPA_TOGGLE_SLOW' })}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-bold cursor-pointer active:scale-95 transition-all ${
                slowMode
                  ? 'bg-amber-50 border-amber-200 text-amber-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
              title="Toggle slow crystal-clear speed"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{slowMode ? 'Slow 0.7x' : 'Normal 1.0x'}</span>
            </button>

            <button
              type="button"
              onClick={() => dispatch({ type: 'IPA_TOGGLE_QUIZ', payload: true })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm cursor-pointer active:scale-95 transition-all"
            >
              <Gauge className="w-3.5 h-3.5" />
              <span>IPA Sound Quiz</span>
            </button>
          </div>
        </div>

        {/* Category Filter Dock + Practiced Progress */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200/90 px-4 py-3 shadow-sm">
          <div className="flex items-center gap-1.5 touch-scroll-x">
            <button
              type="button"
              onClick={() => dispatch({ type: 'IPA_SET_CATEGORY', payload: 'all' })}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeCategory === 'all'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All 44 Sounds
            </button>
            {IPA_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => dispatch({ type: 'IPA_SET_CATEGORY', payload: cat.id })}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-600 shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>
              {practicedCount}/{IPA_SOUNDS.length} practiced ({masteredPct}%)
            </span>
          </div>
        </div>
      </section>

      {/* Main 2-Column Studio: Left = Interactive IPA Grid, Right = Sound Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT: Interactive IPA Symbol Tiles */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-5 shadow-sm">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 sm:gap-2.5">
            {filteredSounds.map((sound) => {
              const isSelected = activeSound?.id === sound.id;
              const isPracticed = practicedSoundIds.includes(sound.id);
              return (
                <button
                  key={sound.id}
                  type="button"
                  onClick={() => handleSelectAndPlaySound(sound)}
                  className={`relative rounded-2xl border px-2 py-3 text-center transition-all cursor-pointer active:scale-95 flex flex-col items-center justify-center gap-0.5 ${
                    isSelected
                      ? 'bg-[#2563EB] border-[#2563EB] text-white shadow-md'
                      : 'bg-slate-50/80 border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/50 text-slate-900'
                  }`}
                >
                  {isPracticed && (
                    <span
                      className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full ${
                        isSelected ? 'bg-white' : 'bg-emerald-500'
                      }`}
                      title="Practiced"
                    />
                  )}
                  <span className="text-lg sm:text-xl font-extrabold font-mono leading-tight">
                    /{sound.symbol}/
                  </span>
                  <span
                    className={`text-[10px] font-semibold truncate max-w-full ${
                      isSelected ? 'text-white/90' : 'text-slate-500'
                    }`}
                  >
                    {sound.sampleWord}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Active IPA Sound Spotlight Card */}
        {activeSound && (
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4 lg:sticky lg:top-20">
            {/* Hero Symbol + Play Button */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-16 h-16 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center text-2xl font-extrabold font-mono shadow-md shrink-0">
                  /{activeSound.symbol}/
                </div>
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200/70 text-[10px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                    {activeSound.typeTag}
                  </span>
                  <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1 flex items-center gap-2 flex-wrap">
                    <span>{activeSound.sampleWord}</span>
                    <span className="text-xs font-mono font-semibold text-slate-500">
                      {activeSound.sampleIpa}
                    </span>
                  </div>
                  <div className="text-[13.5px] sm:text-sm text-slate-500 khmer-text">{activeSound.sampleKm}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSpeakWord(activeSound.sampleWord, activeSound.id)}
                className="w-11 h-11 rounded-2xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-[#2563EB] flex items-center justify-center shrink-0 cursor-pointer active:scale-90 transition-transform"
                title={`Listen to ${activeSound.sampleWord}`}
                aria-label={`Listen to ${activeSound.sampleWord}`}
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            {/* Mouth & Tongue Placement Tip (EN + Khmer) */}
            <div className="rounded-2xl bg-amber-50/70 border border-amber-200/70 p-3.5 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>How to Pronounce</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {activeSound.mouthTipEn}
              </p>
              <p className="text-[13px] sm:text-sm text-slate-600 khmer-text leading-relaxed">
                {activeSound.mouthTipKm}
              </p>
            </div>

            {/* 3 Example Words */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Example Words (Tap to Listen)
              </div>
              <div className="space-y-1.5">
                {activeSound.words.map((w, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleSpeakWord(w.word, activeSound.id)}
                    className="p-2.5 rounded-xl bg-slate-50/90 border border-slate-200/70 hover:border-blue-300 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                  >
                    <div className="min-w-0 flex items-center gap-2 flex-wrap">
                      <span className="text-xs sm:text-sm font-bold text-slate-900">{w.word}</span>
                      <span className="text-[11px] font-mono text-[#2563EB] font-semibold">
                        {w.ipa}
                      </span>
                      <span className="text-[13px] sm:text-sm text-slate-500 khmer-text">· {w.km}</span>
                    </div>
                    <Volume2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Minimal Pair Contrast (if applicable) */}
            {activeSound.contrast && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Compare Sound Pair
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { w: activeSound.contrast.left, ipa: activeSound.contrast.leftIpa },
                    { w: activeSound.contrast.right, ipa: activeSound.contrast.rightIpa },
                  ].map((side, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSpeakWord(side.w, activeSound.id)}
                      className="p-2.5 rounded-xl border border-slate-200 bg-white hover:border-[#2563EB] hover:bg-blue-50/40 flex items-center justify-between gap-2 cursor-pointer active:scale-95 transition-all"
                    >
                      <div className="text-left min-w-0">
                        <div className="text-xs font-extrabold text-slate-900">{side.w}</div>
                        <div className="text-[10.5px] font-mono text-[#2563EB]">{side.ipa}</div>
                      </div>
                      <Volume2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Practice Sentence */}
            {activeSound.sentence && (
              <div className="p-3 rounded-2xl bg-blue-50/60 border border-blue-200/70 flex items-start justify-between gap-2.5">
                <div className="min-w-0 space-y-0.5">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                    Shadowing Sentence
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-900">
                    {activeSound.sentence.en}
                  </div>
                  <div className="text-[13.5px] sm:text-sm text-slate-500 khmer-text">{activeSound.sentence.km}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeakWord(activeSound.sentence.en, activeSound.id)}
                  className="w-9 h-9 rounded-xl bg-white border border-blue-200 text-[#2563EB] hover:bg-blue-100 flex items-center justify-center shrink-0 cursor-pointer active:scale-90 transition-transform"
                  title="Listen to sentence"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

