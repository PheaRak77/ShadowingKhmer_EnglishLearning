import React, { useMemo } from 'react';
import {
  Flame,
  Trophy,
  Calendar,
  Award,
  Share2,
  Mic,
  Headphones,
  BookOpen,
  GraduationCap,
  AudioLines,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { useAppContext } from '../reducer/appReducer.js';
import { ENGLISH_LEVELS, computeStudentProgressSummary } from '../utils/studentLevel.js';
import { GRAMMAR_LESSONS } from '../data/grammarCourseData.js';

const SKILL_ICON_META = {
  shadowing: {
    icon: Mic,
    colorClass: 'text-sky-600',
  },
  dictation: {
    icon: Headphones,
    colorClass: 'text-amber-600',
  },
  vocabulary: {
    icon: BookOpen,
    colorClass: 'text-purple-600',
  },
  grammar: {
    icon: GraduationCap,
    colorClass: 'text-rose-600',
  },
  ipa: {
    icon: AudioLines,
    colorClass: 'text-teal-600',
  },
};

const HEATMAP_CELL_STYLES = {
  0: 'bg-slate-200/70 border border-slate-200/80',
  1: 'bg-blue-100 border border-blue-200/80',
  2: 'bg-blue-200 border border-blue-300/80',
  3: 'bg-[#2563EB]/75 border border-[#2563EB]/50',
  4: 'bg-[#2563EB] border border-[#2563EB]',
};

export default function StudentProgress({
  onStartShadowing,
  onOpenGrammar,
  onOpenVocabulary,
  onOpenIpa,
}) {
  const { state, dispatch } = useAppContext();
  const {
    auth,
    library,
    lessonsList,
    allSavedVocabulary,
    grammarCourse,
    completedSentencesMap,
    progressStats,
  } = state;

  const user = auth.user;
  const summary = useMemo(
    () =>
      computeStudentProgressSummary({
        user,
        history: library?.history || [],
        lessonsList,
        allSavedVocabulary,
        grammarCompletedIds: grammarCourse?.completedLessonIds || [],
        completedSentencesMap,
        progressStats,
      }),
    [
      user,
      library?.history,
      lessonsList,
      allSavedVocabulary,
      grammarCourse?.completedLessonIds,
      completedSentencesMap,
      progressStats,
    ]
  );

  const handleShareProgress = async () => {
    const shareText = `🎧 ShadowingKhmer Progress — ${user?.username || 'Student'} 🇰🇭\n${
      summary.levelObj.emoji
    } Level ${summary.levelObj.level} (${summary.levelObj.name} · ${summary.levelObj.cefr}) · ${
      summary.totalXp
    } XP\n🔥 ${summary.dayStreak} Day Streak · 📚 ${summary.savedWordsCount} Saved Words · 📖 ${
      summary.grammarDoneCount
    }/${GRAMMAR_LESSONS.length} Grammar Lessons`;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
      }
      dispatch({
        type: 'SET_NOTIFICATION',
        payload: {
          type: 'success',
          message: 'Progress summary copied to clipboard! Share it with your friends.',
        },
      });
    } catch {
      dispatch({
        type: 'SET_NOTIFICATION',
        payload: {
          type: 'info',
          message: `${summary.levelObj.emoji} Level ${summary.levelObj.level} (${summary.levelObj.name}) · ${summary.totalXp} XP`,
        },
      });
    }
  };

  const initials = String(user?.username || 'ST')
    .trim()
    .slice(0, 2)
    .toUpperCase();

  const unlockedBadges = summary.badges.filter((b) => b.unlocked);

  return (
    <div className="max-w-5xl mx-auto space-y-5 sm:space-y-6 animate-fade-in-up">
      {/* Page Heading (matches Claude.com + Reference Progress Layout) */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          My progress
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
          Everything you have built so far — your streak, your standing on the board, and the words you now own.
        </p>
        <p className="text-xs text-slate-500 khmer-text">
          វឌ្ឍនភាពសិក្សាភាសាអង់គ្លេសរបស់អ្នក — កម្រិតភាសា ពិន្ទុ XP សកម្មភាពប្រចាំថ្ងៃ និងពាក្យសព្ទដែលបានរក្សាទុក។
        </p>
      </div>

      {/* HERO PROFILE + LEVEL PROGRESS + 4 STAT CARDS + BADGES STRIP */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-7 shadow-sm space-y-5 sm:space-y-6">
        {/* Top Row: Avatar + Name + Flag + Member Since + Share Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            {user?.avatar_url ? (
              <img
                src={user.avatar_url}
                alt={user.username}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-blue-200 shadow-sm shrink-0"
              />
            ) : (
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#2563EB] text-white text-lg sm:text-xl font-extrabold flex items-center justify-center shadow-sm shrink-0">
                {initials}
              </div>
            )}

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-xl font-extrabold text-slate-900 truncate">
                  {user?.username || 'Student'}
                </h2>
                <span className="text-base sm:text-lg leading-none" title="Cambodia" aria-label="Cambodia">
                  🇰🇭
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 border border-blue-200 text-[#2563EB]">
                  {summary.levelObj.cefr}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">{summary.memberSince}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleShareProgress}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:scale-95 text-xs font-semibold text-slate-700 shadow-sm transition-all cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-slate-500" />
            <span>Share</span>
          </button>
        </div>

        {/* English Level Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <span className="text-base leading-none">{summary.levelObj.emoji}</span>
              <span>{summary.levelObj.name}</span>
              <span className="text-xs font-medium text-slate-500 khmer-text hidden sm:inline">
                · {summary.levelObj.nameKm}
              </span>
            </div>
            <span className="text-xs font-bold text-slate-600">
              Level {summary.levelObj.level}
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-blue-500 to-indigo-600 transition-all duration-500 ease-out"
              style={{ width: `${summary.progressPct}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] sm:text-xs">
            <span className="font-semibold text-slate-500 tabular-nums">
              {summary.isMaxLevel
                ? `${summary.totalXp.toLocaleString()} XP · Max Level Reached!`
                : `${summary.xpIntoLevel.toLocaleString()} / ${summary.xpSpan.toLocaleString()} XP`}
            </span>
            {!summary.isMaxLevel && (
              <span className="font-bold text-[#2563EB] tabular-nums">
                {summary.xpToNext.toLocaleString()} XP to Level {summary.levelObj.level + 1}
              </span>
            )}
          </div>
        </div>

        {/* 4 Clean Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {[
            {
              label: 'DAY STREAK',
              value: summary.dayStreak,
              icon: Flame,
              iconColor: 'text-orange-500',
            },
            {
              label: 'TOTAL XP',
              value: summary.totalXp.toLocaleString(),
              icon: Trophy,
              iconColor: 'text-[#2563EB]',
            },
            {
              label: 'ACTIVE DAYS',
              value: summary.activeDays,
              icon: Calendar,
              iconColor: 'text-emerald-600',
            },
            {
              label: 'BADGES',
              value: `${summary.unlockedBadgesCount}/${summary.badges.length}`,
              icon: Award,
              iconColor: 'text-purple-600',
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-center gap-3"
              >
                <div className={`shrink-0 ${stat.iconColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* BADGES Inline Strip Inside Hero Card (Matches Screenshot #3) */}
        <div className="pt-4 border-t border-slate-100 space-y-2.5">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
            BADGES
          </div>

          {unlockedBadges.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              {unlockedBadges.map((badge) => (
                <span
                  key={badge.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/90 text-emerald-700 text-xs font-bold shadow-sm"
                  title={badge.desc}
                >
                  <span className="text-xs leading-none">{badge.icon}</span>
                  <span>{badge.title}</span>
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500">
              Practice your first Shadowing, Dictation, or Grammar activity to unlock your first badge.
            </p>
          )}
        </div>
      </section>

      {/* SKILLS — LAST 30 DAYS HEATMAP (Matches Screenshot #3 Across Mobile, Tablet & Laptop) */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-extrabold text-slate-900">Skills</h3>
          <span className="text-xs font-semibold text-slate-400">Last 30 days</span>
        </div>

        <div className="touch-scroll-x pb-1">
          <div className="min-w-[520px] space-y-2.5">
            {summary.skillRows.map((row) => {
              const meta = SKILL_ICON_META[row.id] || SKILL_ICON_META.shadowing;
              const SkillIcon = meta.icon;
              return (
                <div
                  key={row.id}
                  className="grid grid-cols-[116px_1fr_72px] sm:grid-cols-[130px_1fr_76px] items-center gap-3"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <SkillIcon className={`w-3.5 h-3.5 shrink-0 ${meta.colorClass}`} />
                    <span className="text-xs sm:text-[13px] font-semibold text-slate-800 truncate">
                      {row.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-[repeat(30,minmax(0,1fr))] gap-[3px] sm:gap-1">
                    {row.cells.map((cell) => (
                      <div
                        key={cell.dateKey}
                        title={`${row.label} · ${cell.label}: ${cell.count} activit${
                          cell.count === 1 ? 'y' : 'ies'
                        }`}
                        className={`h-4 sm:h-[18px] rounded-[4px] transition-transform duration-150 hover:scale-110 ${
                          HEATMAP_CELL_STYLES[cell.level] || HEATMAP_CELL_STYLES[0]
                        }`}
                      />
                    ))}
                  </div>

                  <div className="text-right text-[11px] font-semibold text-slate-500 tabular-nums whitespace-nowrap">
                    {row.activeDaysCount}/30 days
                  </div>
                </div>
              );
            })}

            {/* Calendar Range Axis Aligned with the 30-Day Grid */}
            <div className="grid grid-cols-[116px_1fr_72px] sm:grid-cols-[130px_1fr_76px] items-center gap-3 pt-0.5">
              <div />
              <div className="flex items-center justify-between text-[10px] font-medium text-slate-400">
                <span>{summary.rangeStartLabel}</span>
                <span>Today</span>
              </div>
              <div />
            </div>
          </div>
        </div>

        {/* Bottom Caption & Intensity Legend */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <div>
            Least practised:{' '}
            <span className="font-bold text-slate-800">{summary.leastPractised?.label}</span> —{' '}
            {summary.leastPractised?.activeDaysCount || 0} of the last 30 days.
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-slate-400 mr-0.5">Less</span>
            {[0, 1, 2, 3, 4].map((lvl) => (
              <span
                key={lvl}
                className={`w-3 h-3 rounded-[3px] inline-block ${HEATMAP_CELL_STYLES[lvl]}`}
              />
            ))}
            <span className="text-[10px] text-slate-400 ml-0.5">More</span>
          </div>
        </div>
      </section>

      {/* ENGLISH LEVEL ROADMAP (A1 -> C1) + EARNED BADGES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: 6-Tier English Level Roadmap */}
        <section className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                English Level Roadmap
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 khmer-text">
                ឡើងកម្រិតភាសាអង់គ្លេសពី A1 រហូតដល់ C1 តាមរយៈការហ្វឹកហាត់ប្រចាំថ្ងៃ
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-bold text-[#2563EB]">
              <Sparkles className="w-3 h-3" />
              <span>6 Levels</span>
            </span>
          </div>

          <div className="space-y-2.5">
            {ENGLISH_LEVELS.map((tier) => {
              const isCurrent = tier.level === summary.levelObj.level;
              const isUnlocked = summary.totalXp >= tier.minXp;
              return (
                <div
                  key={tier.level}
                  className={`rounded-2xl border px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                    isCurrent
                      ? 'bg-blue-50/70 border-blue-200'
                      : isUnlocked
                      ? 'bg-slate-50/70 border-slate-200/80'
                      : 'bg-white border-slate-200/60 opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-lg shrink-0">
                      {tier.emoji}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs sm:text-sm font-bold text-slate-900">
                          Level {tier.level} · {tier.name}
                        </span>
                        <span className="px-1.5 py-0.5 rounded-md bg-slate-100 text-[10px] font-extrabold text-slate-600">
                          {tier.cefr}
                        </span>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full bg-[#2563EB] text-white text-[10px] font-bold">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">{tier.descEn}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-[11px] font-bold text-slate-600 tabular-nums">
                      {tier.minXp.toLocaleString()} XP
                    </div>
                    <div className="mt-0.5 flex justify-end">
                      {isUnlocked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-slate-400" />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Badges + Quick XP Earn Actions */}
        <div className="lg:col-span-5 space-y-5">
          {/* Achievement Badges */}
          <section className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">Milestones &amp; Badges</h3>
              <span className="text-xs font-bold text-slate-500">
                {summary.unlockedBadgesCount} / {summary.badges.length}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {summary.badges.map((b) => (
                <div
                  key={b.id}
                  className={`rounded-2xl border p-3 space-y-1 transition-colors ${
                    b.unlocked
                      ? 'bg-amber-50/70 border-amber-200/80'
                      : 'bg-slate-50/60 border-slate-200/70 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg leading-none">{b.icon}</span>
                    {b.unlocked ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Lock className="w-3 h-3 text-slate-400" />
                    )}
                  </div>
                  <div className="text-xs font-bold text-slate-900 leading-snug">{b.title}</div>
                  <div className="text-[10px] text-slate-500 leading-snug">{b.desc}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Earn More XP Shortcuts */}
          <section className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-3">
            <h3 className="text-sm font-extrabold text-slate-900">Earn XP Faster Today</h3>

            <div className="space-y-2">
              {[
                {
                  label: 'Shadow video sentences',
                  xp: '+10 XP / sentence',
                  stat: `${summary.totalSentencesPracticed} practiced`,
                  icon: Mic,
                  onClick: onStartShadowing,
                },
                {
                  label: 'Practice IPA Pronunciation',
                  xp: '+10–15 XP / sound & quiz',
                  stat: `${state.ipaLab?.practicedSoundIds?.length || 0}/44 sounds`,
                  icon: AudioLines,
                  onClick: onOpenIpa,
                },
                {
                  label: 'Complete Grammar lessons',
                  xp: '+50 XP / lesson',
                  stat: `${summary.grammarDoneCount}/${GRAMMAR_LESSONS.length} done`,
                  icon: GraduationCap,
                  onClick: onOpenGrammar,
                },
                {
                  label: 'Save & review Vocabulary',
                  xp: '+15 XP / word',
                  stat: `${summary.savedWordsCount} saved`,
                  icon: BookOpen,
                  onClick: onOpenVocabulary,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.onClick}
                    className="w-full p-3 rounded-2xl border border-slate-200/80 bg-slate-50/60 hover:bg-blue-50/50 hover:border-blue-200 flex items-center justify-between gap-2.5 text-left transition-all active:scale-[0.985] cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-white border border-slate-200/80 text-[#2563EB] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 group-hover:text-[#2563EB] truncate">
                          {item.label}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {item.xp} · {item.stat}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB] shrink-0" />
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
