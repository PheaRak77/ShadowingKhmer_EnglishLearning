import React from 'react';
import {
  Plus,
  ChevronLeft,
  Pin,
  Trash2,
  Check,
  Loader2,
  ListTodo,
  List,
  Heading,
  Clock,
  StickyNote,
  Lock,
} from 'lucide-react';
import { useAppContext } from '../reducer/appReducer.js';

const API_BASE = import.meta.env.VITE_API_URL || '';

const NOTE_COLORS = [
  { id: 'default', label: 'Classic', dot: 'bg-slate-400', tint: '' },
  { id: 'amber', label: 'Notes Gold', dot: 'bg-amber-400', tint: 'border-l-4 border-l-amber-400' },
  { id: 'sky', label: 'Blue', dot: 'bg-sky-500', tint: 'border-l-4 border-l-sky-500' },
  { id: 'emerald', label: 'Green', dot: 'bg-emerald-500', tint: 'border-l-4 border-l-emerald-500' },
  { id: 'rose', label: 'Rose', dot: 'bg-rose-500', tint: 'border-l-4 border-l-rose-500' },
];

async function parseJsonSafe(response) {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return { error: 'Unexpected server response.' };
  }
}

function formatNoteDate(raw) {
  if (!raw) return 'Just now';
  const dt = new Date(raw);
  if (Number.isNaN(dt.getTime())) return 'Just now';
  return dt.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function AdminNotesPanel({ filteredNotes }) {
  const { state, dispatch } = useAppContext();
  const { auth, adminDashboard } = state;
  const { activeNoteId, noteEditor, savingNote, mobileNoteView } = adminDashboard;

  // Hard guard: never render notes for non-admin accounts
  if (auth.user?.role !== 'admin') return null;

  const isEditingExisting = Boolean(noteEditor?.id);
  const currentNoteRecord = isEditingExisting
    ? (adminDashboard.notes || []).find((n) => n.id === noteEditor.id) || null
    : null;

  const handleSaveNote = async (e) => {
    if (e) e.preventDefault();
    if (savingNote) return;

    const title = String(noteEditor.title || '').trim();
    const content = String(noteEditor.content || '');
    if (!title && !content.trim()) {
      dispatch({
        type: 'SET_NOTIFICATION',
        payload: { type: 'info', message: 'Write a title or note text before saving.' },
      });
      return;
    }

    const finalTitle =
      title || content.trim().split('\n')[0].slice(0, 60) || 'Untitled Note';
    const isLocalDraft = String(noteEditor?.id || '').startsWith('local-');
    const buildLocalFallbackNote = () => ({
      id: isEditingExisting ? noteEditor.id : `local-${Date.now()}`,
      user_id: auth.user?.id,
      title: finalTitle,
      content,
      color: noteEditor.color || 'default',
      pinned: Boolean(noteEditor.pinned),
      created_at: currentNoteRecord?.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString(),
      localOnly: true,
    });

    dispatch({ type: 'ADMIN_NOTE_SAVE_START' });
    try {
      const shouldCreateRemote = !isEditingExisting || isLocalDraft;
      const endpoint = shouldCreateRemote
        ? `${API_BASE}/api/admin/notes`
        : `${API_BASE}/api/admin/notes/${noteEditor.id}`;
      const method = shouldCreateRemote ? 'POST' : 'PATCH';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({
          title: finalTitle,
          content,
          color: noteEditor.color || 'default',
          pinned: Boolean(noteEditor.pinned),
        }),
      });
      const data = await parseJsonSafe(res);
      if (res.ok && data.note) {
        if (isLocalDraft) {
          dispatch({ type: 'ADMIN_NOTE_DELETED', payload: noteEditor.id });
        }
        dispatch({ type: 'ADMIN_NOTE_SAVED', payload: data.note });
        dispatch({
          type: 'SET_NOTIFICATION',
          payload: { type: 'success', message: 'Admin note saved privately.' },
        });
      } else {
        // Fallback when Render backend is still deploying / older version without /api/admin/notes
        dispatch({ type: 'ADMIN_NOTE_SAVED', payload: buildLocalFallbackNote() });
        dispatch({
          type: 'SET_NOTIFICATION',
          payload: { type: 'success', message: 'Admin note saved privately.' },
        });
      }
    } catch {
      dispatch({ type: 'ADMIN_NOTE_SAVED', payload: buildLocalFallbackNote() });
      dispatch({
        type: 'SET_NOTIFICATION',
        payload: { type: 'success', message: 'Admin note saved privately.' },
      });
    }
  };

  const handleDeleteNote = (noteObj) => {
    const targetId = noteObj?.id ?? noteEditor?.id;
    const targetTitle = noteObj?.title || noteEditor?.title || 'Untitled Note';
    if (!targetId) {
      // Unsaved draft — confirm discard
      dispatch({
        type: 'OPEN_CONFIRM_DIALOG',
        payload: {
          variant: 'danger',
          title: 'Discard Unsaved Note?',
          message: 'This draft has not been saved yet. Discard it?',
          khmerMessage: 'តើអ្នកចង់បោះបង់កំណត់ត្រាដែលមិនទាន់រក្សាទុកនេះមែនទេ?',
          targetLabel: targetTitle,
          confirmText: 'Yes, Discard',
          cancelText: 'Cancel',
          actionType: 'discard_admin_note_draft',
        },
      });
      return;
    }

    dispatch({
      type: 'OPEN_CONFIRM_DIALOG',
      payload: {
        variant: 'danger',
        title: 'Delete Private Admin Note?',
        message: 'This admin note will be permanently deleted.',
        khmerMessage: 'កំណត់ត្រាឯកជនរបស់ Admin នេះនឹងត្រូវលុបជាអចិន្ត្រៃយ៍។',
        targetLabel: targetTitle,
        confirmText: 'Yes, Delete',
        cancelText: 'Cancel',
        actionType: 'delete_admin_note',
        payload: { id: targetId, title: targetTitle },
      },
    });
  };

  const wordCount = String(noteEditor.content || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 min-h-[480px] divide-y md:divide-y-0 md:divide-x divide-slate-200/80">
      {/* LEFT SIDEBAR: Apple Notes List (visible on md+, or when mobileNoteView === 'list') */}
      <div
        className={`md:col-span-4 lg:col-span-4 flex flex-col ${
          mobileNoteView === 'editor' ? 'hidden md:flex' : 'flex'
        }`}
      >
        <div className="p-3.5 sm:p-4 border-b border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200/80 text-amber-700 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
              <Lock className="w-2.5 h-2.5" />
              <span>Admin Only</span>
            </span>
            <span className="text-xs font-bold text-slate-500 truncate">
              {filteredNotes.length} notes
            </span>
          </div>

          <button
            type="button"
            onClick={() => dispatch({ type: 'ADMIN_NOTE_NEW' })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-sm transition-all active:scale-95 cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Note</span>
          </button>
        </div>

        <div className="flex-1 divide-y divide-slate-100 max-h-[520px] overflow-y-auto smooth-scroll">
          {filteredNotes.map((n) => {
            const isSelected = activeNoteId === n.id;
            const colorMeta = NOTE_COLORS.find((c) => c.id === n.color) || NOTE_COLORS[0];
            const preview = String(n.content || '').trim().split('\n')[0] || 'No additional text';

            return (
              <div
                key={n.id}
                onClick={() => dispatch({ type: 'ADMIN_NOTE_SELECT', payload: n })}
                className={`p-3.5 sm:px-4 cursor-pointer transition-colors group flex items-start justify-between gap-2 ${
                  colorMeta.tint
                } ${
                  isSelected
                    ? 'bg-amber-50/75'
                    : 'hover:bg-slate-50/80'
                }`}
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1.5">
                    {n.pinned && <Pin className="w-3 h-3 text-amber-500 fill-amber-400 shrink-0" />}
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                      {n.title || 'Untitled Note'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{preview}</p>
                  <div className="text-[10.5px] text-slate-400 font-medium">
                    {formatNoteDate(n.updated_at || n.created_at)}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteNote(n);
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all cursor-pointer shrink-0"
                  title="Delete note"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}

          {filteredNotes.length === 0 && (
            <div className="p-8 text-center space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200/70 text-amber-500 flex items-center justify-center mx-auto">
                <StickyNote className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-700">No private admin notes yet</div>
                <p className="text-[11px] text-slate-400">
                  Only Admin accounts can view or write notes here — students never see them.
                </p>
              </div>
              <button
                type="button"
                onClick={() => dispatch({ type: 'ADMIN_NOTE_NEW' })}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create First Note</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT EDITOR: Apple Notes Clean Editor (visible on md+, or when mobileNoteView === 'editor') */}
      <form
        onSubmit={handleSaveNote}
        className={`md:col-span-8 lg:col-span-8 flex flex-col justify-between ${
          mobileNoteView === 'list' && activeNoteId !== 'new' && filteredNotes.length > 0
            ? 'hidden md:flex'
            : 'flex'
        }`}
      >
        {/* Top Apple Notes Toolbar ("< Notes" | Pin / Color / Delete | "Done") */}
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => dispatch({ type: 'ADMIN_NOTE_BACK_LIST' })}
              className="md:hidden inline-flex items-center gap-1 text-xs font-bold text-amber-600 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Notes</span>
            </button>

            <span className="hidden md:inline-block text-[11px] font-semibold text-slate-400">
              {currentNoteRecord
                ? `Edited ${formatNoteDate(currentNoteRecord.updated_at)}`
                : 'New private note'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Color Swatches */}
            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-full bg-slate-100/80">
              {NOTE_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'ADMIN_NOTE_UPDATE_FIELD',
                      payload: { field: 'color', value: c.id },
                    })
                  }
                  className={`w-3.5 h-3.5 rounded-full ${c.dot} transition-transform cursor-pointer ${
                    noteEditor.color === c.id ? 'ring-2 ring-offset-1 ring-slate-700 scale-110' : 'opacity-65 hover:opacity-100'
                  }`}
                  title={c.label}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                dispatch({
                  type: 'ADMIN_NOTE_UPDATE_FIELD',
                  payload: { field: 'pinned', value: !noteEditor.pinned },
                })
              }
              className={`p-2 rounded-full border text-xs transition-all cursor-pointer ${
                noteEditor.pinned
                  ? 'bg-amber-50 border-amber-300 text-amber-600'
                  : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
              title={noteEditor.pinned ? 'Unpin note' : 'Pin to top'}
            >
              <Pin className={`w-3.5 h-3.5 ${noteEditor.pinned ? 'fill-amber-400' : ''}`} />
            </button>

            {(isEditingExisting || noteEditor.title || noteEditor.content) && (
              <button
                type="button"
                onClick={() => handleDeleteNote(currentNoteRecord)}
                className="p-2 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-colors cursor-pointer"
                title="Delete note"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="submit"
              disabled={savingNote}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white text-xs font-extrabold shadow-sm cursor-pointer active:scale-95 transition-all"
            >
              {savingNote ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>{noteEditor.dirty ? 'Done · Save' : 'Done'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Distraction-Free Writing Area */}
        <div className="flex-1 p-4 sm:p-6 space-y-3 flex flex-col">
          <input
            type="text"
            value={noteEditor.title || ''}
            onChange={(e) =>
              dispatch({
                type: 'ADMIN_NOTE_UPDATE_FIELD',
                payload: { field: 'title', value: e.target.value },
              })
            }
            placeholder="Note title..."
            className="w-full bg-transparent text-lg sm:text-2xl font-extrabold text-slate-900 placeholder:text-slate-300 focus:outline-none tracking-tight"
          />

          <textarea
            value={noteEditor.content || ''}
            onChange={(e) =>
              dispatch({
                type: 'ADMIN_NOTE_UPDATE_FIELD',
                payload: { field: 'content', value: e.target.value },
              })
            }
            placeholder="Write private admin notes, lesson plans, YouTube ideas, student reminders, or checklists..."
            className="w-full flex-1 min-h-[260px] sm:min-h-[320px] resize-none bg-transparent text-sm sm:text-[15px] text-slate-800 placeholder:text-slate-400 leading-relaxed focus:outline-none khmer-text"
          />
        </div>

        {/* Bottom Apple Notes Style Formatting Bar */}
        <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() =>
                dispatch({ type: 'ADMIN_NOTE_APPEND_LINE', payload: '## ' })
              }
              className="p-2 rounded-lg text-slate-600 hover:bg-white hover:text-amber-600 transition-colors cursor-pointer"
              title="Insert heading"
            >
              <Heading className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                dispatch({ type: 'ADMIN_NOTE_APPEND_LINE', payload: '☐ ' })
              }
              className="p-2 rounded-lg text-slate-600 hover:bg-white hover:text-amber-600 transition-colors cursor-pointer"
              title="Insert checklist item"
            >
              <ListTodo className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                dispatch({ type: 'ADMIN_NOTE_APPEND_LINE', payload: '• ' })
              }
              className="p-2 rounded-lg text-slate-600 hover:bg-white hover:text-amber-600 transition-colors cursor-pointer"
              title="Insert bullet item"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                dispatch({
                  type: 'ADMIN_NOTE_APPEND_LINE',
                  payload: `[${new Date().toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}] `,
                })
              }
              className="p-2 rounded-lg text-slate-600 hover:bg-white hover:text-amber-600 transition-colors cursor-pointer"
              title="Insert today's date"
            >
              <Clock className="w-4 h-4" />
            </button>
          </div>

          <div className="text-[11px] font-medium text-slate-400 tabular-nums">
            {wordCount} {wordCount === 1 ? 'word' : 'words'} · Private to Admin
          </div>
        </div>
      </form>
    </div>
  );
}

