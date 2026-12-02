import { pool } from '../config/db.js';

export const STUDENT_LESSON_RETENTION_DAYS = 7;

let lastStudentPurgeAt = 0;

export const LessonModel = {
  // Auto-remove personal video lessons older than 7 days — STRICTLY for 'student' role only (never Admin lessons)
  async purgeExpiredStudentLessons(retentionDays = STUDENT_LESSON_RETENTION_DAYS) {
    const safeDays = Math.max(1, parseInt(retentionDays, 10) || STUDENT_LESSON_RETENTION_DAYS);
    const res = await pool.query(
      `DELETE FROM lessons
       WHERE user_id IN (SELECT id FROM users WHERE role = 'student')
         AND created_at <= NOW() - ($1::int * INTERVAL '1 day')
       RETURNING id`,
      [safeDays]
    );
    return res.rowCount || 0;
  },

  // Immediate per-student cleanup (zero throttle) — runs every time a student loads or opens their lessons
  async purgeExpiredForStudent(userId, retentionDays = STUDENT_LESSON_RETENTION_DAYS) {
    if (!userId) return 0;
    const safeDays = Math.max(1, parseInt(retentionDays, 10) || STUDENT_LESSON_RETENTION_DAYS);
    try {
      const res = await pool.query(
        `DELETE FROM lessons
         WHERE user_id = $1
           AND user_id IN (SELECT id FROM users WHERE role = 'student')
           AND created_at <= NOW() - ($2::int * INTERVAL '1 day')
         RETURNING id`,
        [userId, safeDays]
      );
      if ((res.rowCount || 0) > 0) {
        console.log(`🧹 Deleted ${res.rowCount} expired lesson(s) for student #${userId}.`);
      }
      return res.rowCount || 0;
    } catch (err) {
      console.warn('Per-student expiry cleanup warning:', err.message);
      return 0;
    }
  },

  // Throttled helper (runs at most once every 10 minutes on traffic so Render Free stays clean even across sleeps)
  async purgeExpiredStudentLessonsIfDue() {
    const now = Date.now();
    if (now - lastStudentPurgeAt < 10 * 60 * 1000) return 0;
    lastStudentPurgeAt = now;
    try {
      const deletedCount = await this.purgeExpiredStudentLessons(STUDENT_LESSON_RETENTION_DAYS);
      if (deletedCount > 0) {
        console.log(`🧹 Auto-removed ${deletedCount} expired student lesson(s) older than ${STUDENT_LESSON_RETENTION_DAYS} days.`);
      }
      return deletedCount;
    } catch (err) {
      console.warn('Student 7-day cleanup warning:', err.message);
      return 0;
    }
  },

  async findExistingByVideoId(videoId, userId) {
    const res = await pool.query(
      'SELECT id FROM lessons WHERE video_id = $1 AND user_id = $2 ORDER BY id DESC LIMIT 1',
      [videoId, userId]
    );
    if (res.rows.length === 0) return null;
    return await this.findByIdWithDetails(res.rows[0].id, userId, true);
  },

  async findAllByUserId(userId, role = 'student') {
    const expiryFilter =
      role === 'student'
        ? `AND l.created_at > NOW() - (${STUDENT_LESSON_RETENTION_DAYS} * INTERVAL '1 day')`
        : '';
    const result = await pool.query(
      `SELECT l.id, l.user_id, l.video_url, l.video_id, l.title, l.created_at,
              l.is_public, l.cefr_level, l.tags, l.view_count,
              (l.created_at + INTERVAL '${STUDENT_LESSON_RETENTION_DAYS} days') AS expires_at,
              COUNT(DISTINCT s.id)::int AS sentence_count
       FROM lessons l
       LEFT JOIN sentences s ON s.lesson_id = l.id
       WHERE l.user_id = $1 ${expiryFilter}
       GROUP BY l.id
       ORDER BY l.created_at DESC`,
      [userId]
    );
    return result.rows;
  },

  async findPublicLibraryLessons() {
    // Strictly return only Admin-created published lessons — never student personal videos
    const result = await pool.query(
      `SELECT l.id, l.user_id, l.video_url, l.video_id, l.title, l.created_at,
              l.is_public, l.cefr_level, l.tags, l.view_count,
              u.username AS creator_name,
              COUNT(DISTINCT s.id)::int AS sentence_count
       FROM lessons l
       JOIN users u ON u.id = l.user_id
       LEFT JOIN sentences s ON s.lesson_id = l.id
       WHERE l.is_public = TRUE AND u.role = 'admin'
       GROUP BY l.id, u.username
       ORDER BY l.created_at DESC`
    );
    return result.rows;
  },

  async findByIdWithDetails(lessonId, userId, isAdmin = false, allowPublic = false) {
    let lessonQuery;
    let lessonParams;
    if (isAdmin) {
      lessonQuery = 'SELECT * FROM lessons WHERE id = $1';
      lessonParams = [lessonId];
    } else if (allowPublic && !userId) {
      lessonQuery = `
        SELECT l.* FROM lessons l
        JOIN users u ON u.id = l.user_id
        WHERE l.id = $1 AND l.is_public = TRUE AND u.role = 'admin'
      `;
      lessonParams = [lessonId];
    } else if (allowPublic && userId) {
      lessonQuery = `
        SELECT l.* FROM lessons l
        LEFT JOIN users u ON u.id = l.user_id
        WHERE l.id = $1 AND (l.user_id = $2 OR (l.is_public = TRUE AND u.role = 'admin'))
      `;
      lessonParams = [lessonId, userId];
    } else {
      lessonQuery = 'SELECT * FROM lessons WHERE id = $1 AND user_id = $2';
      lessonParams = [lessonId, userId];
    }

    const lessonResult = await pool.query(lessonQuery, lessonParams);
    if (lessonResult.rows.length === 0) return null;

    const lesson = lessonResult.rows[0];

    const [sentencesRes, vocabRes, grammarRes] = await Promise.all([
      pool.query('SELECT * FROM sentences WHERE lesson_id = $1 ORDER BY sentence_index ASC', [
        lessonId,
      ]),
      pool.query('SELECT * FROM vocabulary WHERE lesson_id = $1 ORDER BY id ASC', [lessonId]),
      pool.query('SELECT * FROM grammar_points WHERE lesson_id = $1 ORDER BY id ASC', [lessonId]),
    ]);

    return {
      lesson,
      sentences: sentencesRes.rows,
      vocabulary: vocabRes.rows,
      grammar_points: grammarRes.rows,
    };
  },

  async incrementViewCount(lessonId) {
    await pool.query(
      'UPDATE lessons SET view_count = COALESCE(view_count, 0) + 1 WHERE id = $1',
      [lessonId]
    );
  },

  async upsertStudyHistory(userId, lessonId, practicedSentences = 0, totalSentences = 0) {
    const safePracticed = Math.max(0, parseInt(practicedSentences, 10) || 0);
    const safeTotal = Math.max(0, parseInt(totalSentences, 10) || 0);
    const res = await pool.query(
      `INSERT INTO student_study_history (user_id, lesson_id, practiced_sentences, total_sentences, last_studied_at)
       VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
       ON CONFLICT (user_id, lesson_id) DO UPDATE
       SET practiced_sentences = GREATEST(student_study_history.practiced_sentences, EXCLUDED.practiced_sentences),
           total_sentences = GREATEST(student_study_history.total_sentences, EXCLUDED.total_sentences),
           last_studied_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [userId, lessonId, safePracticed, safeTotal]
    );
    return res.rows[0];
  },

  async getUserStudyHistory(userId) {
    // Only show official Admin-curated All Lessons stories the student has opened/studied
    const result = await pool.query(
      `SELECT l.id, l.user_id, l.video_url, l.video_id, l.title, l.created_at,
              l.is_public, l.cefr_level, l.tags, l.view_count,
              h.practiced_sentences, h.total_sentences, h.last_studied_at,
              COUNT(DISTINCT s.id)::int AS sentence_count
       FROM student_study_history h
       JOIN lessons l ON l.id = h.lesson_id
       JOIN users creator ON creator.id = l.user_id
       LEFT JOIN sentences s ON s.lesson_id = l.id
       WHERE h.user_id = $1 AND l.is_public = TRUE AND creator.role = 'admin'
       GROUP BY l.id, h.practiced_sentences, h.total_sentences, h.last_studied_at
       ORDER BY h.last_studied_at DESC`,
      [userId]
    );
    return result.rows;
  },

  async updateLessonLibraryMeta(lessonId, { isPublic, cefrLevel, tags, title }) {
    const validLevels = new Set(['A1', 'A2', 'B1', 'B2', 'C1']);
    const updates = [];
    const params = [];
    let idx = 1;

    if (typeof isPublic === 'boolean') {
      updates.push(`is_public = $${idx++}`);
      params.push(isPublic);
    }
    if (typeof cefrLevel === 'string' && validLevels.has(cefrLevel.trim().toUpperCase())) {
      updates.push(`cefr_level = $${idx++}`);
      params.push(cefrLevel.trim().toUpperCase());
    }
    if (typeof tags === 'string') {
      updates.push(`tags = $${idx++}`);
      params.push(tags.trim() || 'Daily Conversation');
    }
    if (typeof title === 'string' && title.trim()) {
      updates.push(`title = $${idx++}`);
      params.push(title.trim());
    }

    if (updates.length === 0) return null;
    params.push(lessonId);

    const res = await pool.query(
      `UPDATE lessons
       SET ${updates.join(', ')}
       WHERE id = $${idx}
         AND user_id IN (SELECT id FROM users WHERE role = 'admin')
       RETURNING id, user_id, video_url, video_id, title, created_at, is_public, cefr_level, tags, view_count`,
      params
    );
    return res.rows[0] || null;
  },

  async createLessonWithTransaction({
    userId,
    videoUrl,
    videoId,
    extractedSentences,
    aiData,
    isPublic = false,
    cefrLevel = 'A2',
    tags = 'Daily Conversation',
  }) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const validLevels = new Set(['A1', 'A2', 'B1', 'B2', 'C1']);
      const safeLevel = validLevels.has(String(cefrLevel || '').toUpperCase())
        ? String(cefrLevel).toUpperCase()
        : 'A2';
      const safeTags = String(tags || '').trim() || 'Daily Conversation';
      const lessonTitle = aiData.title || `Shadowing Lesson (${videoId})`;
      const lessonInsert = await client.query(
        `INSERT INTO lessons (user_id, video_url, video_id, title, is_public, cefr_level, tags)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [userId, videoUrl.trim(), videoId, lessonTitle, Boolean(isPublic), safeLevel, safeTags]
      );
      const lesson = lessonInsert.rows[0];

      // Batch multi-row INSERT for sentences (1 DB round-trip instead of N sequential inserts)
      let insertedSentences = [];
      if (extractedSentences.length > 0) {
        const sValues = [];
        const sPlaceholders = extractedSentences.map((s, idx) => {
          const khmerTranslation =
            (Array.isArray(aiData.translations) && aiData.translations[idx]) ||
            'មិនទាន់មានការបកប្រែ';
          const base = idx * 6;
          sValues.push(lesson.id, idx + 1, s.english_text, khmerTranslation, s.start_time, s.end_time);
          return `($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4}, $${base + 5}, $${base + 6})`;
        });
        const sentenceRes = await client.query(
          `INSERT INTO sentences (lesson_id, sentence_index, english_text, khmer_text, start_time, end_time)
           VALUES ${sPlaceholders.join(', ')}
           RETURNING *`,
          sValues
        );
        insertedSentences = sentenceRes.rows;
      }

      // Batch multi-row INSERT for vocabulary
      let insertedVocabulary = [];
      const validVocab = (Array.isArray(aiData.vocabulary) ? aiData.vocabulary : []).filter(
        (v) => v && v.word && v.khmer
      );
      if (validVocab.length > 0) {
        const vValues = [];
        const vPlaceholders = validVocab.map((v, idx) => {
          const base = idx * 7;
          vValues.push(
            userId,
            lesson.id,
            String(v.word || '').trim().slice(0, 100),
            String(v.ipa || '').trim().slice(0, 100),
            String(v.pos || 'word').trim().slice(0, 50),
            String(v.khmer || '').trim() || 'ពាក្យគន្លឹះ',
            String(v.example || '').trim()
          );
          return `($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4}, $${base + 5}, $${base + 6}, $${base + 7})`;
        });
        const vocabRes = await client.query(
          `INSERT INTO vocabulary (user_id, lesson_id, word, ipa, part_of_speech, khmer_meaning, example_sentence)
           VALUES ${vPlaceholders.join(', ')}
           RETURNING *`,
          vValues
        );
        insertedVocabulary = vocabRes.rows;
      }

      // Batch multi-row INSERT for grammar points
      let insertedGrammar = [];
      const validGrammar = (Array.isArray(aiData.grammar) ? aiData.grammar : []).filter(
        (g) => g && g.title
      );
      if (validGrammar.length > 0) {
        const gValues = [];
        const gPlaceholders = validGrammar.map((g, idx) => {
          const base = idx * 7;
          gValues.push(
            lesson.id,
            g.stage || 'Stage 1: The basics',
            g.title,
            g.explanation_en || '',
            g.explanation_km || '',
            g.example_en || '',
            g.example_km || ''
          );
          return `($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4}, $${base + 5}, $${base + 6}, $${base + 7})`;
        });
        const grammarRes = await client.query(
          `INSERT INTO grammar_points (lesson_id, stage, title, explanation_en, explanation_km, example_en, example_km)
           VALUES ${gPlaceholders.join(', ')}
           RETURNING *`,
          gValues
        );
        insertedGrammar = grammarRes.rows;
      }

      await client.query('COMMIT');

      return {
        lesson,
        sentences: insertedSentences,
        vocabulary: insertedVocabulary,
        grammar_points: insertedGrammar,
      };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  async deleteById(lessonId, userId, isAdmin = false) {
    const query = isAdmin
      ? 'DELETE FROM lessons WHERE id = $1 RETURNING id'
      : 'DELETE FROM lessons WHERE id = $1 AND user_id = $2 RETURNING id';
    const params = isAdmin ? [lessonId] : [lessonId, userId];
    const result = await pool.query(query, params);
    return result.rows[0] || null;
  },
};

