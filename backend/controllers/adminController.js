import { AdminModel } from '../models/adminModel.js';
import { UserModel } from '../models/userModel.js';
import { LessonModel } from '../models/lessonModel.js';
import { LimitModel } from '../models/limitModel.js';
import { invalidateAllLessonCaches } from '../utils/responseCache.js';

export const AdminController = {
  // GET /api/admin/overview
  async getDashboardOverview(req, res) {
    try {
      await LessonModel.purgeExpiredStudentLessonsIfDue();
      const [stats, rawUsers, lessons, studentLimit, notes] = await Promise.all([
        AdminModel.getPlatformStats(),
        AdminModel.getAllUsersWithActivity(),
        AdminModel.getAllLessonsWithCreator(),
        LimitModel.getGlobalStudentLimit(),
        AdminModel.getAdminNotes(),
      ]);

      const users = await Promise.all(
        rawUsers.map(async (u) => ({
          ...u,
          quota: await LimitModel.getUserQuotaStatus(u.id, u.role),
        }))
      );

      return res.json({
        stats,
        users,
        lessons,
        studentLimit,
        notes,
      });
    } catch (err) {
      console.error('Admin overview error:', err);
      return res.status(500).json({ error: 'Failed to load admin dashboard data.' });
    }
  },

  // PATCH /api/admin/settings/student-limit
  async updateStudentLimit(req, res) {
    try {
      const maxLessons = parseInt(req.body?.maxLessons, 10);
      const windowDays = parseInt(req.body?.windowDays, 10);

      if (Number.isNaN(maxLessons) || maxLessons < 1 || maxLessons > 100) {
        return res.status(400).json({ error: 'Max videos must be between 1 and 100.' });
      }
      if (Number.isNaN(windowDays) || windowDays < 1 || windowDays > 365) {
        return res.status(400).json({ error: 'Days window must be between 1 and 365.' });
      }

      const studentLimit = await LimitModel.updateGlobalStudentLimit(maxLessons, windowDays);
      const rawUsers = await AdminModel.getAllUsersWithActivity();
      const users = await Promise.all(
        rawUsers.map(async (u) => ({
          ...u,
          quota: await LimitModel.getUserQuotaStatus(u.id, u.role),
        }))
      );

      return res.json({ studentLimit, users });
    } catch (err) {
      console.error('Admin update student limit error:', err);
      return res.status(500).json({ error: 'Failed to update student limit.' });
    }
  },

  // PATCH /api/admin/users/:id/limit
  async updateUserLimit(req, res) {
    try {
      const targetUserId = parseInt(req.params.id, 10);
      if (Number.isNaN(targetUserId)) {
        return res.status(400).json({ error: 'Invalid user ID.' });
      }

      const targetUser = await UserModel.findById(targetUserId);
      if (!targetUser) {
        return res.status(404).json({ error: 'User not found.' });
      }

      if (req.body?.resetQuota) {
        await LimitModel.resetUserUsage(targetUserId);
      }

      if ('customLimitMax' in req.body || 'customLimitDays' in req.body) {
        await LimitModel.updateUserCustomLimit(
          targetUserId,
          req.body.customLimitMax,
          req.body.customLimitDays
        );
      }

      const quota = await LimitModel.getUserQuotaStatus(targetUser.id, targetUser.role);
      return res.json({
        user: {
          ...targetUser,
          quota,
        },
      });
    } catch (err) {
      console.error('Admin update user limit error:', err);
      return res.status(500).json({ error: 'Failed to update student limit.' });
    }
  },

  // PATCH /api/admin/users/:id/role
  async updateUserRole(req, res) {
    try {
      const targetUserId = parseInt(req.params.id, 10);
      const { role } = req.body;

      if (!['student', 'admin'].includes(role)) {
        return res.status(400).json({ error: 'Role must be either "student" or "admin".' });
      }

      const updatedUser = await UserModel.updateRole(targetUserId, role);
      if (!updatedUser) {
        return res.status(404).json({ error: 'User not found.' });
      }

      return res.json({ user: updatedUser });
    } catch (err) {
      console.error('Admin update role error:', err);
      return res.status(500).json({ error: 'Failed to update user role.' });
    }
  },

  // DELETE /api/admin/users/:id
  async deleteUser(req, res) {
    try {
      const targetUserId = parseInt(req.params.id, 10);
      if (targetUserId === req.user.id) {
        return res.status(400).json({ error: 'You cannot delete your own active admin account.' });
      }

      const deleted = await UserModel.deleteById(targetUserId);
      if (!deleted) {
        return res.status(404).json({ error: 'User not found.' });
      }

      invalidateAllLessonCaches();
      return res.json({ deletedUserId: deleted.id });
    } catch (err) {
      console.error('Admin delete user error:', err);
      return res.status(500).json({ error: 'Failed to delete user.' });
    }
  },

  // PATCH /api/admin/lessons/:id
  async updateLessonMeta(req, res) {
    try {
      const lessonId = parseInt(req.params.id, 10);
      if (Number.isNaN(lessonId)) {
        return res.status(400).json({ error: 'Invalid lesson ID.' });
      }

      const updated = await LessonModel.updateLessonLibraryMeta(lessonId, {
        isPublic: typeof req.body?.isPublic === 'boolean' ? req.body.isPublic : undefined,
        cefrLevel: req.body?.cefrLevel,
        tags: req.body?.tags,
        title: req.body?.title,
      });

      if (!updated) {
        return res.status(404).json({ error: 'Lesson not found or no valid fields provided.' });
      }

      invalidateAllLessonCaches(lessonId);
      return res.json({ lesson: updated });
    } catch (err) {
      console.error('Admin update lesson meta error:', err);
      return res.status(500).json({ error: 'Failed to update lesson library settings.' });
    }
  },

  // DELETE /api/admin/lessons/:id
  async deleteLesson(req, res) {
    try {
      const lessonId = parseInt(req.params.id, 10);
      const deleted = await LessonModel.deleteById(lessonId, req.user.id, true);
      if (!deleted) {
        return res.status(404).json({ error: 'Lesson not found.' });
      }

      invalidateAllLessonCaches(lessonId);
      return res.json({ deletedLessonId: deleted.id });
    } catch (err) {
      console.error('Admin delete lesson error:', err);
      return res.status(500).json({ error: 'Failed to delete lesson.' });
    }
  },

  // GET /api/admin/notes
  async getNotes(req, res) {
    try {
      const notes = await AdminModel.getAdminNotes();
      return res.json({ notes });
    } catch (err) {
      console.error('Admin get notes error:', err);
      return res.status(500).json({ error: 'Failed to load admin notes.' });
    }
  },

  // POST /api/admin/notes
  async createNote(req, res) {
    try {
      const note = await AdminModel.createAdminNote({
        userId: req.user.id,
        title: req.body?.title || '',
        content: req.body?.content || '',
        color: req.body?.color || 'default',
        pinned: Boolean(req.body?.pinned),
      });
      return res.status(201).json({ note });
    } catch (err) {
      console.error('Admin create note error:', err);
      return res.status(500).json({ error: 'Failed to create admin note.' });
    }
  },

  // PATCH /api/admin/notes/:id
  async updateNote(req, res) {
    try {
      const noteId = parseInt(req.params.id, 10);
      if (Number.isNaN(noteId)) {
        return res.status(400).json({ error: 'Invalid note ID.' });
      }
      const note = await AdminModel.updateAdminNote(noteId, {
        title: req.body?.title,
        content: req.body?.content,
        color: req.body?.color,
        pinned: req.body?.pinned,
      });
      if (!note) {
        return res.status(404).json({ error: 'Note not found or no fields provided.' });
      }
      return res.json({ note });
    } catch (err) {
      console.error('Admin update note error:', err);
      return res.status(500).json({ error: 'Failed to update admin note.' });
    }
  },

  // DELETE /api/admin/notes/:id
  async deleteNote(req, res) {
    try {
      const noteId = parseInt(req.params.id, 10);
      if (Number.isNaN(noteId)) {
        return res.status(400).json({ error: 'Invalid note ID.' });
      }
      const deleted = await AdminModel.deleteAdminNote(noteId);
      if (!deleted) {
        return res.status(404).json({ error: 'Note not found.' });
      }
      return res.json({ deletedNoteId: deleted.id });
    } catch (err) {
      console.error('Admin delete note error:', err);
      return res.status(500).json({ error: 'Failed to delete admin note.' });
    }
  },
};
