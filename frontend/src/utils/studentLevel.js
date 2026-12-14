// Student English Level, XP, Streak, 30-Day Skill Heatmap & Badge Engine for ShadowingKhmer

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

const SKILL_DEFS = [
  { id: 'shadowing', label: 'Shadowing', labelKm: 'ហាត់និយាយតាម' },
  { id: 'dictation', label: 'Dictation', labelKm: 'ស្តាប់និងសរសេរ' },
  { id: 'vocabulary', label: 'Vocabulary', labelKm: 'ពាក្យសព្ទ' },
  { id: 'grammar', label: 'Grammar', labelKm: 'វេយ្យាករណ៍' },
  { id: 'ipa', label: 'IPA Pronunciation', labelKm: 'ការបញ្ចេញសំឡេង IPA' },
];

function formatDateKey(dt) {
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(
    dt.getDate()
  ).padStart(2, '0')}`;
}

function getTodayKey() {
  return formatDateKey(new Date());
}

function progressStorageKey(userId) {
  return `sk_progress_v1_${userId || 'guest'}`;
}

function sanitizeSkillDays(rawSkillDays) {
  const result = {};
  for (const def of SKILL_DEFS) {
    const src = rawSkillDays?.[def.id];
    const cleanMap = {};
    if (src && typeof src === 'object') {
      for (const [k, v] of Object.entries(src)) {
        if (typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k) && Number(v) > 0) {
          cleanMap[k] = Number(v);
        }
      }
    }
    result[def.id] = cleanMap;
  }
  return result;
}

export function loadStoredProgress(userId) {
  try {
    const raw = JSON.parse(localStorage.getItem(progressStorageKey(userId)) || '{}');
    const bonusXp = Math.max(0, Number(raw?.bonusXp || 0));
    const activeDates = Array.isArray(raw?.activeDates)
      ? Array.from(new Set(raw.activeDates.filter((d) => typeof d === 'string')))
      : [];
    const skillDays = sanitizeSkillDays(raw?.skillDays);
    return { bonusXp, activeDates, skillDays };
  } catch {
    return { bonusXp: 0, activeDates: [], skillDays: sanitizeSkillDays({}) };
  }
}

export function saveStoredProgress(userId, next) {
  try {
    localStorage.setItem(progressStorageKey(userId), JSON.stringify(next));
  } catch {}
}

export function addActivityXp(currentStats, userId, xpDelta = 0, skillId = null) {
  const today = getTodayKey();
  const prevDates = Array.isArray(currentStats?.activeDates) ? currentStats.activeDates : [];
  const activeDates = prevDates.includes(today) ? prevDates : [...prevDates, today];
  const bonusXp = Math.max(0, Number(currentStats?.bonusXp || 0) + Math.max(0, Number(xpDelta || 0)));

  const nextSkillDays = sanitizeSkillDays(currentStats?.skillDays);
  if (skillId && nextSkillDays[skillId]) {
    nextSkillDays[skillId] = {
      ...nextSkillDays[skillId],
      [today]: (nextSkillDays[skillId][today] || 0) + 1,
    };
  }

  const updated = { bonusXp, activeDates, skillDays: nextSkillDays };
  saveStoredProgress(userId, updated);
  return updated;
}

export function computeDayStreak(activeDates = []) {
  if (!Array.isArray(activeDates) || activeDates.length === 0) return 0;
  const dateSet = new Set(activeDates);
  const cursor = new Date();

  if (!dateSet.has(formatDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!dateSet.has(formatDateKey(cursor))) return 0;
  }

  let streak = 0;
  while (dateSet.has(formatDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function getIntensityLevel(count) {
  if (!count || count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}

export function computeStudentProgressSummary({
  user,
  history = [],
  lessonsList = [],
  allSavedVocabulary = [],
  grammarCompletedIds = [],
  completedSentencesMap = {},
  progressStats = { bonusXp: 0, activeDates: [], skillDays: {} },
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

  // Merge active dates & skill counts from history + saved vocab + grammar + local activity
  const dateSet = new Set(progressStats?.activeDates || []);
  const skillDays = sanitizeSkillDays(progressStats?.skillDays);

  for (const h of history || []) {
    if (h?.last_studied_at) {
      const dt = new Date(h.last_studied_at);
      if (!Number.isNaN(dt.getTime())) {
        const key = formatDateKey(dt);
        dateSet.add(key);
        const practiced = Math.max(1, Number(h.practiced_sentences || 1));
        skillDays.shadowing[key] = Math.max(skillDays.shadowing[key] || 0, practiced);
      }
    }
  }

  for (const v of allSavedVocabulary || []) {
    const rawDate = v?.created_at || v?.next_review;
    if (rawDate) {
      const dt = new Date(rawDate);
      if (!Number.isNaN(dt.getTime())) {
        const key = formatDateKey(dt);
        dateSet.add(key);
        skillDays.vocabulary[key] = (skillDays.vocabulary[key] || 0) + 1;
      }
    }
  }

  // If the student completed grammar lessons previously before per-day tracking existed, reflect today lightly
  if (grammarDoneCount > 0 && Object.keys(skillDays.grammar).length === 0) {
    const todayKey = getTodayKey();
    skillDays.grammar[todayKey] = grammarDoneCount;
    dateSet.add(todayKey);
  }

  const activeDates = Array.from(dateSet);
  const activeDays = activeDates.length;
  const dayStreak = computeDayStreak(activeDates);

  // Build 30-day rolling calendar window (oldest -> Today)
  const calendarDays = [];
  const todayDate = new Date();
  for (let offset = 29; offset >= 0; offset--) {
    const d = new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate() - offset);
    calendarDays.push({
      dateKey: formatDateKey(d),
      label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    });
  }

  const skillRows = SKILL_DEFS.map((def) => {
    const countsMap = skillDays[def.id] || {};
    let activeDaysIn30 = 0;
    const cells = calendarDays.map((day) => {
      const count = countsMap[day.dateKey] || 0;
      if (count > 0) activeDaysIn30 += 1;
      return {
        dateKey: day.dateKey,
        label: day.label,
        count,
        level: getIntensityLevel(count),
      };
    });
    return {
      id: def.id,
      label: def.label,
      labelKm: def.labelKm,
      activeDaysCount: activeDaysIn30,
      cells,
    };
  });

  const leastPractised = skillRows.reduce(
    (lowest, row) => (row.activeDaysCount < lowest.activeDaysCount ? row : lowest),
    skillRows[0]
  );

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
    skillRows,
    rangeStartLabel: calendarDays[0]?.label || '',
    leastPractised,
  };
}
