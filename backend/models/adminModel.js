import { pool } from '../config/db.js';

export const AdminModel = {
  async getPlatformStats() {
    const [
      usersRes,
      googleUsersRes,
      lessonsRes,
      sentencesRes,
      vocabRes,
      grammarRes,
    ] = await Promise.all([
      pool.query('SELECT COUNT(*)::int AS count FROM users'),
      pool.query('SELECT COUNT(*)::int AS count FROM users WHERE google_id IS NOT NULL'),
      pool.query('SELECT COUNT(*)::int AS count FROM lessons'),
      pool.query('SELECT COUNT(*)::int AS count FROM sentences'),
      pool.query('SELECT COUNT(*)::int AS count FROM vocabulary'),
      pool.query('SELECT COUNT(*)::int AS count FROM grammar_points'),
    ]);

    return {
      totalUsers: usersRes.rows[0].count,
      googleConnectedUsers: googleUsersRes.rows[0].count,
      totalLessons: lessonsRes.rows[0].count,
      totalSentences: sentencesRes.rows[0].count,
      totalVocabulary: vocabRes.rows[0].count,
      totalGrammarPoints: grammarRes.rows[0].count,
    };
  },

  async getAllUsersWithActivity() {
    const result = await pool.query(`
      SELECT u.id, u.username, u.email, u.role, u.google_id, u.avatar_url, u.created_at,
             u.custom_limit_max, u.custom_limit_days,
             COUNT(DISTINCT l.id)::int AS lesson_count,
             COUNT(DISTINCT v.id)::int AS vocab_count
      FROM users u
      LEFT JOIN lessons l ON l.user_id = u.id
      LEFT JOIN vocabulary v ON v.user_id = u.id
      GROUP BY u.id
      ORDER BY u.created_at DESC
    `);
    return result.rows;
  },

  async getAllLessonsWithCreator() {
    const result = await pool.query(`
      SELECT l.id, l.user_id, l.video_url, l.video_id, l.title, l.created_at,
             l.is_public, l.cefr_level, l.tags, l.view_count,
             u.username AS creator_name, u.email AS creator_email, u.role AS creator_role,
             COUNT(DISTINCT s.id)::int AS sentence_count,
             COUNT(DISTINCT v.id)::int AS vocab_count,
             COUNT(DISTINCT g.id)::int AS grammar_count
      FROM lessons l
      LEFT JOIN users u ON u.id = l.user_id
      LEFT JOIN sentences s ON s.lesson_id = l.id
      LEFT JOIN vocabulary v ON v.lesson_id = l.id
      LEFT JOIN grammar_points g ON g.lesson_id = l.id
      GROUP BY l.id, u.username, u.email, u.role
      ORDER BY l.created_at DESC
    `);
    return result.rows;
  },

  async getAdminNotes() {
    const result = await pool.query(`
      SELECT id, user_id, title, content, color, pinned, created_at, updated_at
      FROM admin_notes
      ORDER BY pinned DESC, updated_at DESC, id DESC
    `);
    return result.rows;
  },

  async createAdminNote({ userId, title = '', content = '', color = 'default', pinned = false }) {
    const safeColor = ['default', 'amber', 'sky', 'emerald', 'rose'].includes(color)
      ? color
      : 'default';
    const result = await pool.query(
      `
        INSERT INTO admin_notes (user_id, title, content, color, pinned)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, user_id, title, content, color, pinned, created_at, updated_at
      `,
      [userId, String(title || '').slice(0, 200), String(content || '').slice(0, 30000), safeColor, Boolean(pinned)]
    );
    return result.rows[0];
  },

  async updateAdminNote(noteId, { title, content, color, pinned }) {
    const fields = [];
    const values = [];
    let idx = 1;

    if (title !== undefined) {
      fields.push(`title = $${idx++}`);
      values.push(String(title || '').slice(0, 200));
    }
    if (content !== undefined) {
      fields.push(`content = $${idx++}`);
      values.push(String(content || '').slice(0, 30000));
    }
    if (color !== undefined) {
      const safeColor = ['default', 'amber', 'sky', 'emerald', 'rose'].includes(color)
        ? color
        : 'default';
      fields.push(`color = $${idx++}`);
      values.push(safeColor);
    }
    if (pinned !== undefined) {
      fields.push(`pinned = $${idx++}`);
      values.push(Boolean(pinned));
    }

    if (fields.length === 0) return null;
    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(noteId);

    const result = await pool.query(
      `
        UPDATE admin_notes
        SET ${fields.join(', ')}
        WHERE id = $${idx}
        RETURNING id, user_id, title, content, color, pinned, created_at, updated_at
      `,
      values
    );
    return result.rows[0] || null;
  },

  async deleteAdminNote(noteId) {
    const result = await pool.query(
      'DELETE FROM admin_notes WHERE id = $1 RETURNING id',
      [noteId]
    );
    return result.rows[0] || null;
  },
};

