import React, { memo, useMemo } from 'react';
import {
  Play,
  Volume2,
  Eye,
  EyeOff,
  Check,
  RotateCcw,
  Award,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useAppContext } from '../reducer/appReducer.js';

function cleanToken(word) {
  return String(word || '')
    .toLowerCase()
    .replace(/[^a-z0-9']/g, '');
}

function splitWordAndPunctuation(rawWord) {
  const match = String(rawWord || '').match(/^([^a-zA-Z0-9']*)([a-zA-Z0-9']+)([^a-zA-Z0-9']*)$/);
  if (!match) {
    return { prefix: '', core: rawWord, suffix: '' };
  }
  return { prefix: match[1] || '', core: match[2] || rawWord, suffix: match[3] || '' };
}

function computeBlankIndices(words, difficulty, sentenceIndex) {
  const total = words.length;
  if (total === 0) return new Set();

  const ratio = difficulty === 'hard' ? 0.78 : difficulty === 'medium' ? 0.52 : 0.34;
  const targetBlanks = Math.max(1, Math.min(total, Math.round(total * ratio)));

  // Score words deterministically (prefer longer content words in Easy, spread evenly in Hard)
  const scored = words.map((w, idx) => {
    const clean = cleanToken(w);
    const hash = ((idx + 1) * 37 + Number(sentenceIndex || 1) * 17) % 13;
    const score =
      difficulty === 'hard'
        ? clean.length * 2 + hash
        : difficulty === 'medium'
        ? clean.length * 3 + hash
        : clean.length * 4 + (idx % 2 === 1 ? 5 : 0) + hash;
    return { idx, clean, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return new Set(scored.slice(0, targetBlanks).map((s) => s.idx));
}

function deterministicShuffle(words, difficulty, sentenceIndex) {
  const indexed = words.map((word, bankIdx) => ({
    bankIdx,
    word,
    sortKey: ((bankIdx + 3) * 73 + Number(sentenceIndex || 1) * 29 + word.length * 11) % 997,
  }));
  indexed.sort((a, b) => a.sortKey - b.sortKey);

  // Guarantee scrambled order when possible (>1 word)
  if (
    indexed.length > 1 &&
    indexed.every((item, pos) => item.bankIdx === pos)
  ) {
    const swapped = [...indexed];
    const last = swapped.length - 1;
    [swapped[0], swapped[last]] = [swapped[last], swapped[0]];
    return swapped;
  }

  // On Easy mode with long sentences, pre-anchor nothing but show word count cleanly
  if (difficulty === 'easy') return indexed;
  return indexed;
}

function DictationWorkspace({ activeSentence, onPlayClip, onSpeakSlow, onJumpSentence }) {
  const { state, dispatch } = useAppContext();
  const { sentences, activeSentenceIndex, playbackRate, dictation } = state;

  const {
    difficulty = 'easy',
    mode = 'fill',
    started = false,
    blankInputs = {},
    arrangePicked = [],
    userInput = '',
    isChecked = false,
    accuracy = 0,
    showHint = false,
  } = dictation || {};

  const words = useMemo(
    () => String(activeSentence?.english_text || '').trim().split(/\s+/).filter(Boolean),
    [activeSentence?.english_text]
  );

  const blankSet = useMemo(
    () => computeBlankIndices(words, difficulty, activeSentence?.sentence_index),
    [words, difficulty, activeSentence?.sentence_index]
  );

  const shuffledBank = useMemo(
    () => deterministicShuffle(words, difficulty, activeSentence?.sentence_index),
    [words, difficulty, activeSentence?.sentence_index]
  );

  if (!activeSentence) return null;

  const pickedBankIds = new Set((arrangePicked || []).map((item) => item.bankIdx));
  const blankIndicesOrdered = words
    .map((_, idx) => idx)
    .filter((idx) => blankSet.has(idx));

  const handleStart = () => {
    dispatch({ type: 'DICTATION_START' });
    if (onPlayClip) onPlayClip(activeSentence);
  };

  const handleCheckAnswers = (e) => {
    if (e) e.preventDefault();
    if (words.length === 0) return;

    let score = 0;

    if (mode === 'fill') {
      let correctCount = 0;
      blankIndicesOrdered.forEach((idx) => {
        const expected = splitWordAndPunctuation(words[idx]).core.toLowerCase();
        const typed = cleanToken(blankInputs[idx] || '');
        if (typed && typed === expected.toLowerCase()) {
          correctCount += 1;
        }
      });
      score =
        blankIndicesOrdered.length > 0
          ? Math.round((correctCount / blankIndicesOrdered.length) * 100)
          : 100;
    } else if (mode === 'arrange') {
      let matches = 0;
      words.forEach((rawWord, idx) => {
        const picked = arrangePicked[idx];
        if (picked && cleanToken(picked.word) === cleanToken(rawWord)) {
          matches += 1;
        }
      });
      score = Math.round((matches / words.length) * 100);
    } else {
      const expectedTokens = words.map(cleanToken).filter(Boolean);
      const userTokens = String(userInput || '')
        .split(/\s+/)
        .map(cleanToken)
        .filter(Boolean);
      let matches = 0;
      expectedTokens.forEach((tok, idx) => {
        if (userTokens[idx] === tok) matches += 1;
      });
      score =
        expectedTokens.length > 0 ? Math.round((matches / expectedTokens.length) * 100) : 0;
    }

    dispatch({ type: 'DICTATION_CHECK', payload: score });
    if (score >= 80) {
      dispatch({ type: 'MARK_SENTENCE_COMPLETED', payload: activeSentence.sentence_index });
    }
  };

  const canCheck =
    mode === 'fill'
      ? blankIndicesOrdered.some((idx) => String(blankInputs[idx] || '').trim().length > 0)
      : mode === 'arrange'
      ? arrangePicked.length === words.length
      : String(userInput || '').trim().length > 0;

  const previewDescription =
    mode === 'fill'
      ? 'Some key words are hidden — fill in each blank box'
      : mode === 'arrange'
      ? 'Word chips are shuffled — tap them in the right order'
      : 'Listen carefully and type the full sentence';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-3.5 sm:p-5 space-y-3.5 sm:space-y-4">
      {/* Top Toolbar: Difficulty (Easy/Medium/Hard) + Mode (Fill/Arrange/Sentence) + Audio */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {/* Difficulty Segmented Pill */}
          <div className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 border border-slate-200/80">
            {[
              { id: 'easy', label: 'Easy' },
              { id: 'medium', label: 'Medium' },
              { id: 'hard', label: 'Hard' },
            ].map((lvl) => {
              const active = difficulty === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() =>
                    dispatch({ type: 'DICTATION_SET_DIFFICULTY', payload: lvl.id })
                  }
                  className={`px-2.5 sm:px-3 py-1 rounded-[10px] text-[11px] sm:text-xs font-bold transition-all cursor-pointer active:scale-95 ${
                    active
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl.label}
                </button>
              );
            })}
          </div>

          {/* Mode Segmented Pill */}
          <div className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 border border-slate-200/80">
            {[
              { id: 'fill', label: 'Fill' },
              { id: 'arrange', label: 'Arrange' },
              { id: 'sentence', label: 'Sentence' },
            ].map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => dispatch({ type: 'DICTATION_SET_MODE', payload: m.id })}
                  className={`px-2.5 sm:px-3 py-1 rounded-[10px] text-[11px] sm:text-xs font-bold transition-all cursor-pointer active:scale-95 ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Quick Controls: Listen + Slow Voice + Khmer Hint + Sentence Counter */}
        <div className="flex items-center gap-1.5 ml-auto">
          <button
            type="button"
            onClick={() => onSpeakSlow?.(activeSentence.english_text)}
            className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-[#2563EB] border border-slate-200/80 flex items-center justify-center transition-colors cursor-pointer active:scale-95"
            title={`Listen slowly (${playbackRate}x)`}
          >
            <Volume2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => dispatch({ type: 'DICTATION_TOGGLE_HINT' })}
            className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-xl border text-[11px] font-bold transition-colors cursor-pointer active:scale-95 ${
              showHint
                ? 'bg-amber-50 border-amber-200 text-amber-800'
                : 'bg-slate-50 border-slate-200/80 text-slate-600 hover:bg-slate-100'
            }`}
            title="Toggle Khmer translation hint"
          >
            {showHint ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">Hint</span>
          </button>

          <span className="px-2 py-1 rounded-lg bg-slate-100 text-[11px] font-bold text-slate-600 tabular-nums">
            #{activeSentence.sentence_index}/{sentences.length}
          </span>
        </div>
      </div>

      {/* Optional Khmer Meaning Hint */}
      {showHint && activeSentence.khmer_text && (
        <div className="px-3.5 py-2.5 rounded-xl bg-amber-50/75 border border-amber-200/70 text-[14px] sm:text-[15px] text-slate-800 khmer-text animate-fade-in">
          <span className="font-bold text-amber-800 mr-1.5">ខ្មែរ:</span>
          {activeSentence.khmer_text}
        </div>
      )}

      {/* PREVIEW & START SCREEN (Matches Reference Screenshot #2) */}
      {!started ? (
        <div className="py-2 sm:py-3 flex flex-col items-center text-center space-y-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200/90 bg-slate-50/60 px-4 py-4 sm:px-6 sm:py-5 space-y-2.5">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
              PREVIEW
            </div>

            {mode === 'fill' && (
              <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 text-sm sm:text-base font-medium text-slate-800">
                {words.map((rawWord, idx) => {
                  if (!blankSet.has(idx)) {
                    return <span key={idx}>{rawWord}</span>;
                  }
                  const { prefix, suffix } = splitWordAndPunctuation(rawWord);
                  return (
                    <span key={idx} className="inline-flex items-center">
                      {prefix && <span>{prefix}</span>}
                      <span className="inline-block w-14 sm:w-16 h-6 rounded-lg border border-amber-300/80 bg-amber-100/70 align-middle" />
                      {suffix && <span>{suffix}</span>}
                    </span>
                  );
                })}
              </div>
            )}

            {mode === 'arrange' && (
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {shuffledBank.slice(0, 8).map((chip) => (
                  <span
                    key={chip.bankIdx}
                    className="px-2.5 py-1 rounded-xl border border-slate-200/90 bg-white text-xs font-semibold text-slate-700"
                  >
                    {chip.word}
                  </span>
                ))}
                {shuffledBank.length > 8 && (
                  <span className="text-xs font-semibold text-slate-400">...</span>
                )}
              </div>
            )}

            {mode === 'sentence' && (
              <div className="h-9 rounded-xl border border-dashed border-amber-300/80 bg-amber-50/50 flex items-center justify-center text-xs text-slate-400 italic">
                •••• •••• •••••• ••••
              </div>
            )}

            <p className="text-[11px] sm:text-xs text-slate-500 pt-0.5">{previewDescription}</p>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-[0.97] text-white text-sm font-extrabold shadow-md transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start</span>
            </button>
            <p className="text-[11px] sm:text-xs text-slate-400">
              Press Start to listen and begin recording your answers.
            </p>
          </div>
        </div>
      ) : (
        /* ACTIVE DICTATION WORKSPACE (FILL / ARRANGE / SENTENCE) */
        <form onSubmit={handleCheckAnswers} className="space-y-3.5">
          {/* Quick Replay Audio Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onPlayClip?.(activeSentence)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 active:scale-95 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play Clip</span>
              </button>
              <button
                type="button"
                onClick={() => onSpeakSlow?.(activeSentence.english_text)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 active:scale-95 text-slate-700 text-xs font-bold transition-all cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Voice ({playbackRate}x)</span>
              </button>
            </div>

            <span className="text-[11px] font-semibold text-slate-400">
              {mode === 'fill'
                ? `${blankIndicesOrdered.length} blank${blankIndicesOrdered.length === 1 ? '' : 's'}`
                : `${words.length} words`}
            </span>
          </div>

          {/* MODE 1: FILL IN THE BLANKS */}
          {mode === 'fill' && (
            <div className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 bg-slate-50/60 flex flex-wrap items-center gap-x-1.5 gap-y-2.5 text-sm sm:text-[15px] leading-relaxed">
              {words.map((rawWord, idx) => {
                if (!blankSet.has(idx)) {
                  return (
                    <span key={idx} className="font-medium text-slate-800">
                      {rawWord}
                    </span>
                  );
                }

                const { prefix, core, suffix } = splitWordAndPunctuation(rawWord);
                const val = blankInputs[idx] || '';
                const right = cleanToken(val) === core.toLowerCase();
                const inputWidthCh = Math.max(5, Math.min(14, core.length + 2));

                let boxClass =
                  'bg-white border-slate-300 text-slate-900 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20';
                if (isChecked) {
                  boxClass = right
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-800 font-bold'
                    : 'bg-rose-50 border-rose-400 text-rose-800 font-bold';
                }

                return (
                  <span key={idx} className="inline-flex items-center gap-1">
                    {prefix && <span className="font-medium text-slate-700">{prefix}</span>}
                    <input
                      type="text"
                      value={val}
                      autoComplete="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      onChange={(e) =>
                        dispatch({
                          type: 'DICTATION_UPDATE_BLANK',
                          payload: { index: idx, value: e.target.value },
                        })
                      }
                      style={{ width: `${inputWidthCh}ch` }}
                      placeholder="···"
                      className={`px-2 py-1 rounded-lg border text-center text-xs sm:text-sm font-semibold focus:outline-none transition-all ${boxClass}`}
                    />
                    {isChecked && !right && (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md">
                        {core}
                      </span>
                    )}
                    {suffix && <span className="font-medium text-slate-700">{suffix}</span>}
                  </span>
                );
              })}
            </div>
          )}

          {/* MODE 2: ARRANGE SHUFFLED WORD CHIPS */}
          {mode === 'arrange' && (
            <div className="space-y-3">
              {/* Target Sentence Answer Tray */}
              <div className="min-h-[68px] p-3.5 rounded-2xl border-2 border-dashed border-slate-200/90 bg-slate-50/50 flex flex-wrap items-center gap-1.5">
                {arrangePicked.length === 0 ? (
                  <span className="text-xs text-slate-400 mx-auto">
                    Tap the word chips below in the exact order you hear...
                  </span>
                ) : (
                  arrangePicked.map((chip, pos) => {
                    const isPosRight =
                      words[pos] && cleanToken(chip.word) === cleanToken(words[pos]);
                    let chipStyle =
                      'bg-white border-slate-200 text-slate-800 hover:border-rose-300';
                    if (isChecked) {
                      chipStyle = isPosRight
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                        : 'bg-rose-50 border-rose-400 text-rose-800';
                    }
                    return (
                      <button
                        key={chip.bankIdx}
                        type="button"
                        onClick={() =>
                          dispatch({
                            type: 'DICTATION_ARRANGE_UNPICK',
                            payload: chip.bankIdx,
                          })
                        }
                        className={`px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer active:scale-95 ${chipStyle}`}
                        title="Tap to remove"
                      >
                        {chip.word}
                      </button>
                    );
                  })
                )}
              </div>

              {/* Word Bank */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 p-2 rounded-2xl bg-slate-50/40 border border-slate-100">
                {shuffledBank.map((chip) => {
                  const used = pickedBankIds.has(chip.bankIdx);
                  return (
                    <button
                      key={chip.bankIdx}
                      type="button"
                      disabled={used}
                      onClick={() =>
                        dispatch({
                          type: 'DICTATION_ARRANGE_PICK',
                          payload: { bankIdx: chip.bankIdx, word: chip.word },
                        })
                      }
                      className={`px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                        used
                          ? 'opacity-25 bg-slate-100 border-slate-200 text-slate-400 cursor-default'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-[#2563EB] hover:bg-blue-50/40 shadow-sm cursor-pointer active:scale-95'
                      }`}
                    >
                      {chip.word}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* MODE 3: FULL SENTENCE TYPING */}
          {mode === 'sentence' && (
            <textarea
              rows={3}
              placeholder="Type the complete English sentence you hear..."
              value={userInput}
              onChange={(e) =>
                dispatch({
                  type: 'DICTATION_UPDATE_INPUT',
                  payload: e.target.value,
                })
              }
              className="w-full p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all"
            />
          )}

          {/* Action Buttons Row */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => dispatch({ type: 'DICTATION_RESET' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>

            <button
              type="submit"
              disabled={!canCheck}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-45 active:scale-95 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Check Answer</span>
            </button>
          </div>

          {/* Accuracy & Bilingual Feedback Card */}
          {isChecked && (
            <div className="p-3.5 sm:p-4 rounded-2xl border border-slate-200 bg-slate-50/80 space-y-2.5 animate-fade-in">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>Accuracy Score</span>
                  {accuracy >= 80 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700">
                      <Sparkles className="w-3 h-3" /> +15 XP
                    </span>
                  )}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold tabular-nums ${
                    accuracy >= 80
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {accuracy}%
                </span>
              </div>

              <div className="text-xs sm:text-sm font-bold text-slate-900">
                {activeSentence.english_text}
              </div>

              {activeSentence.khmer_text && (
                <div className="pt-2 border-t border-slate-200/70 text-[14px] sm:text-[15px] text-slate-600 khmer-text">
                  {activeSentence.khmer_text}
                </div>
              )}
            </div>
          )}

          {/* Sentence Navigation Footer */}
          <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
            <button
              type="button"
              disabled={activeSentenceIndex <= 1}
              onClick={() => onJumpSentence?.(-1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-bold text-slate-700 cursor-pointer active:scale-95 transition-all"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              disabled={activeSentenceIndex >= sentences.length}
              onClick={() => onJumpSentence?.(1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-bold shadow-sm cursor-pointer active:scale-95 transition-all"
            >
              <span>Next Clip</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default memo(DictationWorkspace);

