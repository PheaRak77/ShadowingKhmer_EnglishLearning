// Student English Level, XP, Streak & Badge Engine for ShadowingKhmer

export const ENGLISH_LEVELS = [
  {
    level: 1,
    cefr: 'A1',
    name: 'Beginner',
    nameKm: 'កម្រិតដំបូង (A1)',
    emoji: '🌱',
    minXp: 0,
    nextXp: 1000,
    descEn: 'Building core daily phrases, sounds & basic grammar.',
    descKm: 'ចាប់ផ្តើមរៀនឃ្លាប្រចាំថ្ងៃ សំឡេង និងវេយ្យាករណ៍មូលដ្ឋាន។',
  },
  {
    level: 2,
    cefr: 'A2',
    name: 'Elementary',
    nameKm: 'កម្រិតមូលដ្ឋាន (A2)',
    emoji: '🌿',
    minXp: 1000,
    nextXp: 2500,
    descEn: 'Holding everyday conversations & understanding short stories.',
    descKm: 'អាចសន្ទនាប្រចាំថ្ងៃ និងស្តាប់រឿងនិទានខ្លីៗយល់បានល្អ។',
  },
  {
    level: 3,
    cefr: 'B1',
    name: 'Pre-Intermediate',
    nameKm: 'កម្រិតមធ្យមដំបូង (B1)',
    emoji: '🌳',
    minXp: 2500,
    nextXp: 5000,
    descEn: 'Speaking naturally about plans, stories & real experiences.',
    descKm: 'និយាយពីផែនការ រឿងរ៉ាវ និងបទពិសោធន៍ជីវិតដោយទំនុកចិត្ត។',
  },
  {
    level: 4,
    cefr: 'B1+',
    name: 'Intermediate',
    nameKm: 'កម្រិតមធ្យម (B1+)',
    emoji: '⚡',
    minXp: 5000,
    nextXp: 8500,
    descEn: 'Shadowing native-speed videos & connecting complex ideas.',
    descKm: 'ហាត់និយាយតាមវីដេអូល្បឿនធម្មជាតិ និងភ្ជាប់គំនិតបានរលូន។',
  },
  {
    level: 5,
    cefr: 'B2',
    name: 'Upper-Intermediate',
    nameKm: 'កម្រិតមធ្យមខ្ពស់ (B2)',
    emoji: '🔥',
    minXp: 8500,
    nextXp: 13500,
    descEn: 'Confident English for work, interviews, travel & presentations.',
    descKm: 'ប្រើប្រាស់អង់គ្លេសបានស្ទាត់សម្រាប់ការងារ សម្ភាសន៍ និងការធ្វើបទបង្ហាញ។',
  },
  {
    level: 6,
    cefr: 'C1',
    name: 'Fluent Practical',
    nameKm: 'កម្រិតស្ទាត់ជំនាញ (C1)',
    emoji: '👑',
    minXp: 13500,
    nextXp: null,
    descEn: 'Smooth rhythm, idioms, phrasal verbs & effortless real-world flow.',
    descKm: 'និយាយរលូនដូចជនជាតិដើម ប្រើ Phrasal Verbs និងសំនួនវោហារបានច្បាស់។',
  },
];

function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function progressStorageKey(userId) {
  return `sk_progress_v1_${userId || 'guest'}`;
}

export function loadStoredProgress(userId) {
  try {
    const raw = JSON.parse(localStorage.getItem(progressStorageKey(userId)) || '{}');
    const bonusXp = Math.max(0, Number(raw?.bonusXp || 0));
    const activeDates = Array.isArray(raw?.activeDates)
      ? Array.from(new Set(raw.activeDates.filter((d) => typeof d === 'string')))
      : [];
    return { bonusXp, activeDates };
  } catch {
    return { bonusXp: 0, activeDates: [] };
  }
}

export function saveStoredProgress(userId, next) {
  try {
    localStorage.setItem(progressStorageKey(userId), JSON.stringify(next));
  } catch {}
}

export function addActivityXp(currentStats, userId, xpDelta = 0) {
  const today = getTodayKey();
  const prevDates = Array.isArray(currentStats?.activeDates) ? currentStats.activeDates : [];
  const activeDates = prevDates.includes(today) ? prevDates : [...prevDates, today];
  const bonusXp = Math.max(0, Number(currentStats?.bonusXp || 0) + Math.max(0, Number(xpDelta || 0)));
  const updated = { bonusXp, activeDates };
  saveStoredProgress(userId, updated);
  return updated;
}

export function computeDayStreak(activeDates = []) {
  if (!Array.isArray(activeDates) || activeDates.length === 0) return 0;
  const dateSet = new Set(activeDates);
  const cursor = new Date();
  const format = (dt) =>
    `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(
      dt.getDate()
    ).padStart(2, '0')}`;

  if (!dateSet.has(format(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!dateSet.has(format(cursor))) return 0;
  }

  let streak = 0;
  while (dateSet.has(format(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function computeStudentProgressSummary({
  user,
  history = [],
  lessonsList = [],
  allSavedVocabulary = [],
  grammarCompletedIds = [],
  completedSentencesMap = {},
  progressStats = { bonusXp: 0, activeDates: [] },
}) {
  const practicedFromHistory = (history || []).reduce(
    (sum, item) => sum + Math.max(0, Number(item?.practiced_sentences || 0)),
    0
  );
  const practicedInSession = Object.values(completedSentencesMap || {}).filter(Boolean).length;
  const totalSentencesPracticed = Math.max(practicedFromHistory, practicedInSession);
  const savedWordsCount = (allSavedVocabulary || []).length;
  const grammarDoneCount = (grammarCompletedIds || []).length;
  const lessonsStudiedCount = Math.max((history || []).length, (lessonsList || []).length);

  // Real earned XP from every study activity across the website
  const baselineXp =
    totalSentencesPracticed * 10 +
    savedWordsCount * 15 +
    grammarDoneCount * 50 +
    lessonsStudiedCount * 20;

  const totalXp = Math.max(baselineXp, Number(progressStats?.bonusXp || 0));

  // Merge active dates from study history + local activity tracking
  const dateSet = new Set(progressStats?.activeDates || []);
  for (const h of history || []) {
    if (h?.last_studied_at) {
      const dt = new Date(h.last_studied_at);
      if (!Number.isNaN(dt.getTime())) {
        dateSet.add(
          `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(
            dt.getDate()
          ).padStart(2, '0')}`
        );
      }
    }
  }
  const activeDates = Array.from(dateSet);
  const activeDays = activeDates.length;
  const dayStreak = computeDayStreak(activeDates);

  // Resolve current English Level tier
  let levelObj = ENGLISH_LEVELS[0];
  for (const tier of ENGLISH_LEVELS) {
    if (totalXp >= tier.minXp) {
      levelObj = tier;
    }
  }

  const isMaxLevel = levelObj.nextXp === null;
  const xpIntoLevel = totalXp - levelObj.minXp;
  const xpSpan = isMaxLevel ? 1 : Math.max(1, levelObj.nextXp - levelObj.minXp);
  const xpToNext = isMaxLevel ? 0 : Math.max(0, levelObj.nextXp - totalXp);
  const progressPct = isMaxLevel ? 100 : Math.min(100, Math.max(2, Math.round((xpIntoLevel / xpSpan) * 100)));

  // Unlockable achievement badges
  const badges = [
    {
      id: 'first-step',
      title: 'First Shadow',
      titleKm: 'ជំហានដំបូង',
      desc: 'Practice your first English sentence',
      unlocked: totalSentencesPracticed >= 1 || totalXp >= 10,
      icon: '🎧',
    },
    {
      id: 'word-collector',
      title: 'Word Collector',
      titleKm: 'អ្នកប្រមូលពាក្យសព្ទ',
      desc: 'Save 10+ English vocabulary words',
      unlocked: savedWordsCount >= 10,
      icon: '📚',
    },
    {
      id: 'grammar-builder',
      title: 'Grammar Builder',
      titleKm: 'គ្រឹះវេយ្យាករណ៍',
      desc: 'Complete 3+ Grammar lessons',
      unlocked: grammarDoneCount >= 3,
      icon: '📖',
    },
    {
      id: 'streak-3',
      title: '3-Day Streak',
      titleKm: 'ហ្វឹកហាត់ ៣ ថ្ងៃជាប់គ្នា',
      desc: 'Study English 3 days in a row',
      unlocked: dayStreak >= 3,
      icon: '🔥',
    },
    {
      id: 'shadowing-50',
      title: 'Speaking Hero',
      titleKm: 'វីរបុរសនិយាយអង់គ្លេស',
      desc: 'Shadow 50+ real English sentences',
      unlocked: totalSentencesPracticed >= 50,
      icon: '🎙️',
    },
    {
      id: 'elementary-rise',
      title: 'Level 2 Rising',
      titleKm: 'ឡើងដល់កម្រិត A2',
      desc: 'Reach 1,000 Total XP (Level 2)',
      unlocked: totalXp >= 1000,
      icon: '🏆',
    },
  ];

  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;

  let memberSince = 'Member';
  if (user?.created_at) {
    const dt = new Date(user.created_at);
    if (!Number.isNaN(dt.getTime())) {
      memberSince = `Member since ${dt.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })}`;
    }
  } else {
    const now = new Date();
    memberSince = `Member since ${now.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    })}`;
  }

  return {
    totalXp,
    levelObj,
    isMaxLevel,
    xpIntoLevel,
    xpSpan,
    xpToNext,
    progressPct,
    dayStreak,
    activeDays,
    badges,
    unlockedBadgesCount,
    totalSentencesPracticed,
    savedWordsCount,
    grammarDoneCount,
    lessonsStudiedCount,
    memberSince,
  };
}
