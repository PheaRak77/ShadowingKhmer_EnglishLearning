import React, { createContext, useContext, useReducer } from 'react';
import { loadStoredProgress, addActivityXp } from '../utils/studentLevel.js';

const storedUser = (() => {
  try {
    const raw = localStorage.getItem('sk_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
})();

const storedToken = (() => {
  try {
    return localStorage.getItem('sk_token') || null;
  } catch {
    return null;
  }
})();

function loadLocalAdminNotes(userId) {
  if (!userId) return [];
  try {
    const raw = JSON.parse(localStorage.getItem(`sk_admin_notes_v1_${userId}`) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveLocalAdminNotes(userId, notes) {
  if (!userId || !Array.isArray(notes)) return;
  try {
    localStorage.setItem(`sk_admin_notes_v1_${userId}`, JSON.stringify(notes));
  } catch {}
}

export const initialState = {
  auth: {
    user: storedUser,
    token: storedToken,
    isLoginMode: true,
    form: {
      username: '',
      email: '',
      password: '',
      role: 'student',
    },
    loading: false,
    error: null,
    forgotPassword: {
      isForgotMode: false,
      step: 'request', // 'request' | 'reset'
      email: '',
      code: '',
      newPassword: '',
      issuedCode: '',
      successMessage: null,
    },
    registerVerify: {
      isVerifyStep: false,
      email: '',
      code: '',
      infoMessage: null,
    },
  },
  googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
  theme: (() => {
    try {
      const saved = localStorage.getItem('sk_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {}
    return 'light';
  })(),
  appInitializing: true,
  isAuthModalOpen: false,
  confirmDialog: {
    isOpen: false,
    variant: 'danger',
    title: '',
    message: '',
    khmerMessage: '',
    targetLabel: '',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    actionType: null,
    payload: null,
    loading: false,
  },
  activeScreen: 'library', // 'library' (first page) | 'workspace' | 'admin'
  isMobileMenuOpen: false,
  library: {
    loading: false,
    lessons: (() => {
      try {
        const cached = JSON.parse(localStorage.getItem('sk_library_cache_v1') || '[]');
        return Array.isArray(cached) ? cached : [];
      } catch {
        return [];
      }
    })(),
    history: [],
    activeTab: 'all', // 'all' | 'history'
    selectedLevel: 'ALL',
    searchQuery: '',
    currentPage: 1,
  },
  adminDashboard: {
    loading: false,
    stats: {
      totalUsers: 0,
      googleConnectedUsers: 0,
      totalLessons: 0,
      totalSentences: 0,
      totalVocabulary: 0,
      totalGrammarPoints: 0,
    },
    users: [],
    lessons: [],
    activeTab: 'users',
    searchQuery: '',
    studentLimit: { maxLessons: 1, windowDays: 2 },
    limitForm: { maxLessons: '1', windowDays: '2' },
    savingLimit: false,
    editingUserLimitId: null,
    userLimitForm: { maxLessons: '', windowDays: '' },
    createLibraryForm: {
      videoUrl: '',
      cefrLevel: 'A2',
      tags: 'Daily Conversation, Story',
      isPublic: true,
      creating: false,
      createProgress: 0,
    },
    editingLessonId: null,
    lessonEditForm: {
      title: '',
      cefrLevel: 'A2',
      tags: '',
      isPublic: true,
    },
    notes: [],
    notesLoaded: false,
    savingNote: false,
    activeNoteId: null,
    mobileNoteView: 'list', // 'list' | 'editor'
    noteEditor: {
      id: null,
      title: '',
      content: '',
      color: 'default',
      pinned: false,
      dirty: false,
    },
  },
  lessonsList: [],
  studentQuota: null,
  lessonCache: {},
  myLessonsSearchQuery: '',
  isLessonsDrawerOpen: false,
  currentLesson: null,
  sentences: [],
  vocabulary: [],
  allSavedVocabulary: [],
  grammarPoints: [],
  videoUrlInput: '',
  studentLessonLevel: 'A2', // 'A1' | 'A2' | 'B1' | 'B2'
  progressStats: loadStoredProgress(null),
  creatingLesson: false,
  createProgress: 0,
  loadingLesson: false,
  loadingLessonTitle: '',
  notification: null,
  practiceMode: 'lesson', // 'lesson' | 'dictation' | 'vocabulary' | 'grammar'
  activeSentenceIndex: 1,
  visibleKhmerMap: {},
  showAllKhmer: false,
  completedSentencesMap: {},
  sentenceSearchQuery: '',
  playbackRate: 1,
  isLoopingSentence: false,
  selectedWordPopup: null,
  dictation: {
    difficulty: 'easy', // 'easy' | 'medium' | 'hard'
    mode: 'fill', // 'fill' | 'arrange' | 'sentence'
    started: false,
    blankInputs: {}, // { [wordIdx]: value }
    arrangePicked: [], // [{ bankIdx, word }]
    userInput: '',
    isChecked: false,
    accuracy: 0,
    showHint: false,
    revealTranscript: false,
  },
  vocabView: {
    tab: 'lesson',
    isFlashcardMode: false,
    currentCardIndex: 0,
    isFlipped: false,
  },
  grammarFilter: {
    searchQuery: '',
    selectedStage: 'ALL',
  },
  grammarCourse: {
    activeLessonId: null,
    selectedStageId: 'ALL',
    searchQuery: '',
    langMode: 'bilingual', // 'bilingual' | 'en' | 'km'
    answers: {}, // { [exerciseIdx]: selectedOptionIdx }
    basicsCheck: {
      isOpen: false,
      currentIndex: 0,
      answers: {}, // { [questionIdx]: selectedOptionIdx }
      submitted: false,
    },
    completedLessonIds: (() => {
      try {
        const saved = JSON.parse(localStorage.getItem('sk_grammar_completed') || '[]');
        return Array.isArray(saved) ? saved : [];
      } catch {
        return [];
      }
    })(),
  },
  ipaLab: {
    activeCategory: 'all', // 'all' | 'vowels' | 'diphthongs' | 'consonants'
    selectedSoundId: 'i-long',
    slowMode: false,
    practicedSoundIds: (() => {
      try {
        const saved = JSON.parse(localStorage.getItem('sk_ipa_practiced') || '[]');
        return Array.isArray(saved) ? saved : [];
      } catch {
        return [];
      }
    })(),
    isQuizMode: false,
    quizIndex: 0,
    quizAnswers: {},
  },
  playerSize: 'medium', // 'compact' | 'medium' | 'large'
  shadowing: {
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    repeatCount: 1, // 1 | 2 | 3 | 0 (0 = infinite loop)
    currentRepeat: 1,
    pauseMode: 'auto_continue', // Always auto-continue smoothly
    pauseExtraPercent: 0,
    isWaitingToSpeak: false,
    speakCountdownRemaining: 0,
    speakCountdownTotal: 0,
    playWhileSpeaking: false,
    endPaddingSec: 0, // 0 | 0.4 | 0.8 ("Last word cut?")
    syncOffsetSec: 0, // 0 | 0.3 | 0.6 | -0.3 (fine-tune subtitle lead/lag)
    accent: 'US', // 'US' | 'UK'
    showIPA: true,
    showIntonation: true,
    showIntonationHelp: false,
    showSpotlightKhmer: true,
    rightTab: 'transcript', // 'transcript' | 'same_lesson' | 'more_videos'
    openMenu: null, // null | 'size' | 'speed' | 'repeat' | 'mode' | 'pausePct'
    showYoutubeCreator: false,
    sessionSeconds: 0,
    isTimerRunning: true,
    showShortcutsHint: false,
  },
};

export function appReducer(state, action) {
  switch (action.type) {
    case 'SET_GOOGLE_CLIENT_ID':
      return {
        ...state,
        googleClientId: action.payload,
      };

    case 'TOGGLE_THEME': {
      const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('sk_theme', nextTheme);
      } catch {}
      return {
        ...state,
        theme: nextTheme,
      };
    }

    case 'APP_INIT_DONE':
      return {
        ...state,
        appInitializing: false,
      };

    case 'TOGGLE_MOBILE_MENU':
      return {
        ...state,
        isMobileMenuOpen:
          typeof action.payload === 'boolean' ? action.payload : !state.isMobileMenuOpen,
      };

    // --- AUTH ACTIONS ---
    case 'AUTH_TOGGLE_MODE':
      return {
        ...state,
        auth: {
          ...state.auth,
          isLoginMode: !state.auth.isLoginMode,
          error: null,
          registerVerify: { ...initialState.auth.registerVerify },
        },
      };

    case 'REGISTER_CODE_SENT':
      return {
        ...state,
        auth: {
          ...state.auth,
          loading: false,
          error: null,
          registerVerify: {
            isVerifyStep: true,
            email: action.payload.email || state.auth.form.email,
            code: '',
            infoMessage: action.payload.message || null,
          },
        },
      };

    case 'REGISTER_UPDATE_CODE':
      return {
        ...state,
        auth: {
          ...state.auth,
          error: null,
          registerVerify: {
            ...(state.auth.registerVerify || initialState.auth.registerVerify),
            code: action.payload,
          },
        },
      };

    case 'REGISTER_BACK_TO_FORM':
      return {
        ...state,
        auth: {
          ...state.auth,
          loading: false,
          error: null,
          registerVerify: {
            ...initialState.auth.registerVerify,
          },
        },
      };

    case 'AUTH_UPDATE_FIELD':
      return {
        ...state,
        auth: {
          ...state.auth,
          form: {
            ...state.auth.form,
            [action.payload.field]: action.payload.value,
          },
          error: null,
        },
      };

    case 'AUTH_START':
      return {
        ...state,
        auth: {
          ...state.auth,
          loading: true,
          error: null,
        },
      };

    case 'AUTH_SUCCESS':
      return {
        ...state,
        isAuthModalOpen: false,
        progressStats: loadStoredProgress(action.payload.user?.id),
        auth: {
          ...state.auth,
          user: action.payload.user,
          token: action.payload.token,
          loading: false,
          error: null,
          form: { username: '', email: '', password: '', role: 'student' },
          registerVerify: { ...initialState.auth.registerVerify },
        },
      };

    case 'OPEN_AUTH_MODAL':
      return {
        ...state,
        isAuthModalOpen: true,
        auth: {
          ...state.auth,
          isLoginMode: action.payload === 'register' ? false : true,
          error: null,
          forgotPassword: {
            ...(state.auth.forgotPassword || initialState.auth.forgotPassword),
            isForgotMode: false,
            step: 'request',
          },
          registerVerify: { ...initialState.auth.registerVerify },
        },
      };

    case 'CLOSE_AUTH_MODAL':
      return {
        ...state,
        isAuthModalOpen: false,
        auth: {
          ...state.auth,
          error: null,
        },
      };

    case 'AUTH_UPDATE_USER':
      return {
        ...state,
        auth: {
          ...state.auth,
          user: action.payload.user,
          token: action.payload.token || state.auth.token,
        },
      };

    case 'AUTH_FAILURE':
      return {
        ...state,
        auth: {
          ...state.auth,
          loading: false,
          error: action.payload,
        },
      };

    case 'FORGOT_OPEN':
      return {
        ...state,
        auth: {
          ...state.auth,
          error: null,
          forgotPassword: {
            isForgotMode: true,
            step: 'request',
            email: state.auth.form.email || '',
            code: '',
            newPassword: '',
            issuedCode: '',
            successMessage: null,
          },
        },
      };

    case 'FORGOT_CLOSE':
      return {
        ...state,
        auth: {
          ...state.auth,
          error: null,
          loading: false,
          forgotPassword: {
            ...state.auth.forgotPassword,
            isForgotMode: false,
            step: 'request',
            issuedCode: '',
          },
        },
      };

    case 'FORGOT_UPDATE_FIELD':
      return {
        ...state,
        auth: {
          ...state.auth,
          error: null,
          forgotPassword: {
            ...state.auth.forgotPassword,
            [action.payload.field]: action.payload.value,
          },
        },
      };

    case 'FORGOT_CODE_SENT':
      return {
        ...state,
        auth: {
          ...state.auth,
          loading: false,
          error: null,
          forgotPassword: {
            ...state.auth.forgotPassword,
            step: 'reset',
            issuedCode: action.payload.resetCode || '',
            successMessage: action.payload.message,
          },
        },
      };

    case 'FORGOT_RESET_SUCCESS':
      return {
        ...state,
        auth: {
          ...state.auth,
          loading: false,
          error: null,
          isLoginMode: true,
          form: {
            ...state.auth.form,
            email: state.auth.forgotPassword.email,
            password: '',
          },
          forgotPassword: {
            isForgotMode: false,
            step: 'request',
            email: '',
            code: '',
            newPassword: '',
            issuedCode: '',
            successMessage: action.payload,
          },
        },
      };

    case 'AUTH_LOGOUT':
      return {
        ...initialState,
        appInitializing: false,
        googleClientId: state.googleClientId,
        library: {
          ...initialState.library,
          lessons: state.library.lessons || [],
        },
        auth: {
          ...initialState.auth,
          user: null,
          token: null,
          isLoginMode: true,
          form: { username: '', email: '', password: '', role: 'student' },
          loading: false,
          error: null,
          forgotPassword: { ...initialState.auth.forgotPassword },
          registerVerify: { ...initialState.auth.registerVerify },
        },
      };

    // --- SCREEN & ADMIN DASHBOARD ACTIONS ---
    case 'SET_ACTIVE_SCREEN':
      if (action.payload === 'admin' && state.auth.user?.role !== 'admin') {
        return state;
      }
      return {
        ...state,
        activeScreen: action.payload,
        isLessonsDrawerOpen: false,
        isMobileMenuOpen: false,
      };

    case 'ADMIN_LOAD_START':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          loading: true,
        },
      };

    case 'ADMIN_LOAD_SUCCESS': {
      const sl = action.payload.studentLimit || state.adminDashboard.studentLimit;
      const serverNotes = Array.isArray(action.payload.notes) ? action.payload.notes : null;
      const localNotes = loadLocalAdminNotes(state.auth.user?.id);
      const mergedMap = new Map();
      [...(serverNotes || []), ...localNotes].forEach((n) => {
        if (!n || n.id === undefined || n.id === null) return;
        const prev = mergedMap.get(String(n.id));
        if (!prev) {
          mergedMap.set(String(n.id), n);
        } else {
          const prevTime = new Date(prev.updated_at || prev.created_at || 0).getTime();
          const curTime = new Date(n.updated_at || n.created_at || 0).getTime();
          if (curTime > prevTime) mergedMap.set(String(n.id), n);
        }
      });
      const incomingNotes = Array.from(mergedMap.values()).sort((a, b) => {
        if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
        return new Date(b.updated_at || b.created_at || 0) - new Date(a.updated_at || a.created_at || 0);
      });
      if (incomingNotes.length > 0) {
        saveLocalAdminNotes(state.auth.user?.id, incomingNotes);
      }
      const firstNote = incomingNotes[0] || null;
      const hasExistingSelection =
        state.adminDashboard.activeNoteId === 'new' ||
        incomingNotes.some((n) => n.id === state.adminDashboard.activeNoteId);
      const nextActiveNote = hasExistingSelection
        ? incomingNotes.find((n) => n.id === state.adminDashboard.activeNoteId) || null
        : firstNote;
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          loading: false,
          stats: action.payload.stats,
          users: action.payload.users || [],
          lessons: action.payload.lessons || [],
          notes: incomingNotes,
          notesLoaded: true,
          activeNoteId:
            state.adminDashboard.activeNoteId === 'new'
              ? 'new'
              : nextActiveNote?.id || null,
          noteEditor:
            state.adminDashboard.activeNoteId === 'new' || state.adminDashboard.noteEditor?.dirty
              ? state.adminDashboard.noteEditor
              : nextActiveNote
              ? {
                  id: nextActiveNote.id,
                  title: nextActiveNote.title || '',
                  content: nextActiveNote.content || '',
                  color: nextActiveNote.color || 'default',
                  pinned: Boolean(nextActiveNote.pinned),
                  dirty: false,
                }
              : {
                  id: null,
                  title: '',
                  content: '',
                  color: 'default',
                  pinned: false,
                  dirty: false,
                },
          studentLimit: sl,
          limitForm: {
            maxLessons: String(sl.maxLessons ?? 1),
            windowDays: String(sl.windowDays ?? 2),
          },
        },
      };
    }

    case 'ADMIN_UPDATE_LIMIT_FIELD':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          limitForm: {
            ...state.adminDashboard.limitForm,
            [action.payload.field]: action.payload.value,
          },
        },
      };

    case 'ADMIN_LIMIT_SAVE_START':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          savingLimit: true,
        },
      };

    case 'ADMIN_LIMIT_SAVE_DONE': {
      const sl = action.payload?.studentLimit || state.adminDashboard.studentLimit;
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          savingLimit: false,
          studentLimit: sl,
          limitForm: {
            maxLessons: String(sl.maxLessons ?? 1),
            windowDays: String(sl.windowDays ?? 2),
          },
          users: action.payload?.users || state.adminDashboard.users,
        },
      };
    }

    case 'ADMIN_OPEN_USER_LIMIT_EDIT':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          editingUserLimitId: action.payload ? action.payload.id : null,
          userLimitForm: action.payload
            ? {
                maxLessons:
                  action.payload.custom_limit_max !== null &&
                  action.payload.custom_limit_max !== undefined
                    ? String(action.payload.custom_limit_max)
                    : '',
                windowDays:
                  action.payload.custom_limit_days !== null &&
                  action.payload.custom_limit_days !== undefined
                    ? String(action.payload.custom_limit_days)
                    : '',
              }
            : { maxLessons: '', windowDays: '' },
        },
      };

    case 'ADMIN_UPDATE_USER_LIMIT_FIELD':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          userLimitForm: {
            ...state.adminDashboard.userLimitForm,
            [action.payload.field]: action.payload.value,
          },
        },
      };

    case 'ADMIN_USER_LIMIT_UPDATED': {
      const updatedUser = action.payload;
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          editingUserLimitId: null,
          users: state.adminDashboard.users.map((u) =>
            u.id === updatedUser.id
              ? {
                  ...u,
                  custom_limit_max: updatedUser.custom_limit_max,
                  custom_limit_days: updatedUser.custom_limit_days,
                  quota: updatedUser.quota,
                }
              : u
          ),
        },
      };
    }

    case 'ADMIN_LOAD_FAILURE':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          loading: false,
        },
        notification: {
          type: 'error',
          message: action.payload || 'Failed to load admin overview.',
        },
      };

    case 'ADMIN_SET_TAB':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          activeTab: action.payload,
        },
      };

    case 'ADMIN_SET_SEARCH':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          searchQuery: action.payload,
        },
      };

    // --- ADMIN NOTES (STRICTLY ADMIN-ONLY TEXT NOTES) ---
    case 'ADMIN_NOTE_SELECT': {
      const note = action.payload;
      if (!note) return state;
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          activeNoteId: note.id,
          mobileNoteView: 'editor',
          noteEditor: {
            id: note.id,
            title: note.title || '',
            content: note.content || '',
            color: note.color || 'default',
            pinned: Boolean(note.pinned),
            dirty: false,
          },
        },
      };
    }

    case 'ADMIN_NOTE_NEW':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          activeNoteId: 'new',
          mobileNoteView: 'editor',
          noteEditor: {
            id: null,
            title: '',
            content: '',
            color: 'amber',
            pinned: false,
            dirty: false,
          },
        },
      };

    case 'ADMIN_NOTE_BACK_LIST':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          mobileNoteView: 'list',
        },
      };

    case 'ADMIN_NOTE_UPDATE_FIELD':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          noteEditor: {
            ...state.adminDashboard.noteEditor,
            [action.payload.field]: action.payload.value,
            dirty: true,
          },
        },
      };

    case 'ADMIN_NOTE_APPEND_LINE': {
      const prefix = String(action.payload || '');
      const cur = state.adminDashboard.noteEditor?.content || '';
      const sep = cur && !cur.endsWith('\n') ? '\n' : '';
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          noteEditor: {
            ...state.adminDashboard.noteEditor,
            content: `${cur}${sep}${prefix}`,
            dirty: true,
          },
        },
      };
    }

    case 'ADMIN_NOTE_SAVE_START':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          savingNote: true,
        },
      };

    case 'ADMIN_NOTE_SAVED': {
      const saved = action.payload;
      if (!saved) {
        return {
          ...state,
          adminDashboard: { ...state.adminDashboard, savingNote: false },
        };
      }
      const existing = state.adminDashboard.notes || [];
      const merged = [saved, ...existing.filter((n) => String(n.id) !== String(saved.id))].sort((a, b) => {
        if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
        return new Date(b.updated_at || b.created_at || 0) - new Date(a.updated_at || a.created_at || 0);
      });
      saveLocalAdminNotes(state.auth.user?.id, merged);
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          savingNote: false,
          notes: merged,
          activeNoteId: saved.id,
          noteEditor: {
            id: saved.id,
            title: saved.title || '',
            content: saved.content || '',
            color: saved.color || 'default',
            pinned: Boolean(saved.pinned),
            dirty: false,
          },
        },
      };
    }

    case 'ADMIN_NOTE_SAVE_END':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          savingNote: false,
        },
      };

    case 'ADMIN_NOTE_DELETED': {
      const deletedId = action.payload;
      const remaining = (state.adminDashboard.notes || []).filter(
        (n) => String(n.id) !== String(deletedId)
      );
      saveLocalAdminNotes(state.auth.user?.id, remaining);
      const nextNote = remaining[0] || null;
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          notes: remaining,
          mobileNoteView: 'list',
          activeNoteId: nextNote?.id || null,
          noteEditor: nextNote
            ? {
                id: nextNote.id,
                title: nextNote.title || '',
                content: nextNote.content || '',
                color: nextNote.color || 'default',
                pinned: Boolean(nextNote.pinned),
                dirty: false,
              }
            : {
                id: null,
                title: '',
                content: '',
                color: 'default',
                pinned: false,
                dirty: false,
              },
        },
      };
    }

    case 'ADMIN_USER_ROLE_UPDATED': {
      const updatedUser = action.payload;
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          users: state.adminDashboard.users.map((u) =>
            u.id === updatedUser.id ? { ...u, role: updatedUser.role } : u
          ),
        },
      };
    }

    case 'ADMIN_USER_DELETED': {
      const deletedId = action.payload;
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          users: state.adminDashboard.users.filter((u) => u.id !== deletedId),
          stats: {
            ...state.adminDashboard.stats,
            totalUsers: Math.max(0, state.adminDashboard.stats.totalUsers - 1),
          },
        },
      };
    }

    case 'ADMIN_LESSON_DELETED': {
      const deletedLessonId = action.payload;
      const nextLibraryLessons = state.library.lessons.filter((l) => l.id !== deletedLessonId);
      const nextCache = { ...state.lessonCache };
      delete nextCache[deletedLessonId];
      try {
        localStorage.setItem('sk_library_cache_v1', JSON.stringify(nextLibraryLessons));
      } catch {}
      return {
        ...state,
        lessonCache: nextCache,
        lessonsList: state.lessonsList.filter((l) => l.id !== deletedLessonId),
        library: {
          ...state.library,
          lessons: nextLibraryLessons,
          history: state.library.history.filter((l) => l.id !== deletedLessonId),
        },
        adminDashboard: {
          ...state.adminDashboard,
          lessons: state.adminDashboard.lessons.filter((l) => l.id !== deletedLessonId),
          stats: {
            ...state.adminDashboard.stats,
            totalLessons: Math.max(0, state.adminDashboard.stats.totalLessons - 1),
          },
        },
      };
    }

    case 'ADMIN_UPDATE_CREATE_LIBRARY_FORM':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          createLibraryForm: {
            ...state.adminDashboard.createLibraryForm,
            [action.payload.field]: action.payload.value,
          },
        },
      };

    case 'ADMIN_CREATE_LIBRARY_START':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          createLibraryForm: {
            ...state.adminDashboard.createLibraryForm,
            creating: true,
            createProgress: 8,
          },
        },
      };

    case 'ADMIN_CREATE_LIBRARY_PROGRESS':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          createLibraryForm: {
            ...state.adminDashboard.createLibraryForm,
            createProgress: Math.min(98, Math.max(0, Number(action.payload) || 0)),
          },
        },
      };

    case 'ADMIN_CREATE_LIBRARY_DONE': {
      const createdLesson = action.payload?.lesson;
      const sentenceCount = action.payload?.sentences?.length || 0;
      const enriched = createdLesson
        ? {
            ...createdLesson,
            sentence_count: sentenceCount,
            vocab_count: action.payload?.vocabulary?.length || 0,
            grammar_count: action.payload?.grammar_points?.length || 0,
            creator_name: state.auth.user?.username || 'Admin',
            creator_email: state.auth.user?.email || '',
          }
        : null;

      return {
        ...state,
        library: {
          ...state.library,
          lessons:
            enriched && enriched.is_public
              ? [enriched, ...state.library.lessons.filter((l) => l.id !== enriched.id)]
              : state.library.lessons,
        },
        adminDashboard: {
          ...state.adminDashboard,
          createLibraryForm: enriched
            ? {
                ...state.adminDashboard.createLibraryForm,
                videoUrl: '',
                creating: false,
                createProgress: 100,
              }
            : {
                ...state.adminDashboard.createLibraryForm,
                creating: false,
                createProgress: 0,
              },
          lessons: enriched
            ? [enriched, ...state.adminDashboard.lessons.filter((l) => l.id !== enriched.id)]
            : state.adminDashboard.lessons,
        },
      };
    }

    case 'ADMIN_OPEN_LESSON_EDIT':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          editingLessonId: action.payload ? action.payload.id : null,
          lessonEditForm: action.payload
            ? {
                title: action.payload.title || '',
                cefrLevel: action.payload.cefr_level || 'A2',
                tags: action.payload.tags || 'Daily Conversation',
                isPublic: Boolean(action.payload.is_public),
              }
            : { title: '', cefrLevel: 'A2', tags: '', isPublic: true },
        },
      };

    case 'ADMIN_UPDATE_LESSON_EDIT_FIELD':
      return {
        ...state,
        adminDashboard: {
          ...state.adminDashboard,
          lessonEditForm: {
            ...state.adminDashboard.lessonEditForm,
            [action.payload.field]: action.payload.value,
          },
        },
      };

    case 'ADMIN_LESSON_UPDATED': {
      const updated = action.payload;
      const existingAdminLesson = state.adminDashboard.lessons.find((l) => l.id === updated.id);
      const mergedLesson = { ...(existingAdminLesson || {}), ...updated };
      const nextLibraryLessons = updated.is_public
        ? [
            mergedLesson,
            ...state.library.lessons.filter((l) => l.id !== updated.id),
          ]
        : state.library.lessons.filter((l) => l.id !== updated.id);

      try {
        localStorage.setItem('sk_library_cache_v1', JSON.stringify(nextLibraryLessons));
      } catch {}

      return {
        ...state,
        library: {
          ...state.library,
          lessons: nextLibraryLessons,
        },
        adminDashboard: {
          ...state.adminDashboard,
          editingLessonId: null,
          lessons: state.adminDashboard.lessons.map((l) =>
            l.id === updated.id ? { ...l, ...updated } : l
          ),
        },
      };
    }

    // --- CUSTOM CONFIRMATION MODAL ---
    case 'OPEN_CONFIRM_DIALOG':
      return {
        ...state,
        confirmDialog: {
          ...initialState.confirmDialog,
          ...action.payload,
          isOpen: true,
          loading: false,
        },
      };

    case 'CONFIRM_DIALOG_LOADING':
      return {
        ...state,
        confirmDialog: {
          ...state.confirmDialog,
          loading: Boolean(action.payload),
        },
      };

    case 'CLOSE_CONFIRM_DIALOG':
      return {
        ...state,
        confirmDialog: {
          ...initialState.confirmDialog,
        },
      };

    case 'PREFETCH_LESSON_CACHE': {
      const data = action.payload;
      if (!data?.lesson?.id) return state;
      return {
        ...state,
        lessonCache: {
          ...state.lessonCache,
          [data.lesson.id]: data,
        },
      };
    }

    // --- ALL LESSONS LIBRARY & STUDY HISTORY ---
    case 'LIBRARY_LOAD_START':
      return {
        ...state,
        library: {
          ...state.library,
          loading: true,
        },
      };

    case 'LIBRARY_LOAD_SUCCESS': {
      const freshLessons = action.payload || [];
      try {
        localStorage.setItem('sk_library_cache_v1', JSON.stringify(freshLessons));
      } catch {}
      return {
        ...state,
        library: {
          ...state.library,
          loading: false,
          lessons: freshLessons,
        },
      };
    }

    case 'LIBRARY_LOAD_FAILURE':
      return {
        ...state,
        library: {
          ...state.library,
          loading: false,
        },
      };

    case 'LIBRARY_SET_HISTORY':
      return {
        ...state,
        library: {
          ...state.library,
          history: action.payload || [],
        },
      };

    case 'LIBRARY_SET_TAB':
      return {
        ...state,
        library: {
          ...state.library,
          activeTab: action.payload,
          currentPage: 1,
        },
      };

    case 'LIBRARY_SET_LEVEL':
      return {
        ...state,
        library: {
          ...state.library,
          selectedLevel: action.payload,
          currentPage: 1,
        },
      };

    case 'LIBRARY_SET_SEARCH':
      return {
        ...state,
        library: {
          ...state.library,
          searchQuery: action.payload,
          currentPage: 1,
        },
      };

    case 'LIBRARY_SET_PAGE':
      return {
        ...state,
        library: {
          ...state.library,
          currentPage: Math.max(1, Number(action.payload) || 1),
        },
      };

    // --- NAVIGATION & LESSONS LIST ---
    case 'TOGGLE_LESSONS_DRAWER':
      return {
        ...state,
        isLessonsDrawerOpen:
          typeof action.payload === 'boolean' ? action.payload : !state.isLessonsDrawerOpen,
      };

    case 'SET_LESSONS_LIST':
      return {
        ...state,
        lessonsList: Array.isArray(action.payload)
          ? action.payload
          : action.payload.lessons || [],
        studentQuota:
          !Array.isArray(action.payload) && action.payload.quota
            ? action.payload.quota
            : state.studentQuota,
      };

    case 'SET_STUDENT_QUOTA':
      return {
        ...state,
        studentQuota: action.payload,
      };

    case 'SET_MY_LESSONS_SEARCH':
      return {
        ...state,
        myLessonsSearchQuery: action.payload,
      };

    case 'USER_LESSON_DELETED': {
      const deletedId = action.payload.deletedId;
      const updatedLessons = state.lessonsList.filter((l) => l.id !== deletedId);
      return {
        ...state,
        lessonsList: updatedLessons,
        notification: {
          type: 'success',
          message: `Removed lesson "${action.payload.title}" from My Lessons.`,
        },
      };
    }

    case 'SET_VIDEO_URL_INPUT':
      return {
        ...state,
        videoUrlInput: action.payload,
      };

    case 'SET_STUDENT_LESSON_LEVEL':
      return {
        ...state,
        studentLessonLevel: action.payload,
      };

    case 'CREATE_LESSON_START':
      return {
        ...state,
        creatingLesson: true,
        createProgress: 6,
        notification: null,
      };

    case 'CREATE_LESSON_PROGRESS':
      return {
        ...state,
        createProgress: action.payload,
      };

    case 'CREATE_LESSON_SUCCESS': {
      const { lesson, sentences, vocabulary, grammar_points, quota } = action.payload;
      const updatedList = [
        { ...lesson, sentence_count: sentences.length },
        ...state.lessonsList.filter((l) => l.id !== lesson.id),
      ];
      return {
        ...state,
        creatingLesson: false,
        createProgress: 100,
        activeScreen: 'workspace',
        videoUrlInput: '',
        currentLesson: lesson,
        sentences,
        vocabulary,
        grammarPoints: grammar_points,
        lessonsList: updatedList,
        studentQuota: quota || state.studentQuota,
        lessonCache: {
          ...state.lessonCache,
          [lesson.id]: { lesson, sentences, vocabulary, grammar_points },
        },
        practiceMode: 'lesson',
        activeSentenceIndex: 1,
        visibleKhmerMap: {},
        showAllKhmer: false,
        completedSentencesMap: {},
        sentenceSearchQuery: '',
        selectedWordPopup: null,
        vocabView: { ...state.vocabView, currentCardIndex: 0, isFlipped: false },
        dictation: {
          ...initialState.dictation,
          difficulty: state.dictation?.difficulty || 'easy',
          mode: state.dictation?.mode || 'fill',
        },
        shadowing: {
          ...state.shadowing,
          isPlaying: false,
          currentTime: 0,
          currentRepeat: 1,
          isWaitingToSpeak: false,
          speakCountdownRemaining: 0,
          speakCountdownTotal: 0,
          showYoutubeCreator: false,
          rightTab: 'transcript',
          openMenu: null,
        },
        notification: {
          type: 'success',
          message: `Lesson "${lesson.title}" ready with ${sentences.length} sentences!`,
        },
      };
    }

    case 'CREATE_LESSON_FAILURE':
      return {
        ...state,
        creatingLesson: false,
        createProgress: 0,
        notification: {
          type: 'error',
          message: action.payload,
        },
      };

    case 'LOAD_LESSON_START':
      return {
        ...state,
        loadingLesson: true,
        loadingLessonTitle: typeof action.payload === 'string' ? action.payload : '',
        isLessonsDrawerOpen: false,
        isMobileMenuOpen: false,
      };

    case 'LOAD_LESSON_SUCCESS': {
      const { lesson, sentences, vocabulary, grammar_points } = action.payload;
      return {
        ...state,
        loadingLesson: false,
        loadingLessonTitle: '',
        activeScreen: 'workspace',
        currentLesson: lesson,
        sentences: sentences || [],
        vocabulary: vocabulary || [],
        grammarPoints: grammar_points || [],
        lessonCache: {
          ...state.lessonCache,
          ...(lesson?.id !== undefined
            ? { [lesson.id]: { lesson, sentences, vocabulary, grammar_points } }
            : {}),
        },
        activeSentenceIndex: 1,
        visibleKhmerMap: {},
        showAllKhmer: false,
        completedSentencesMap: {},
        sentenceSearchQuery: '',
        selectedWordPopup: null,
        vocabView: { ...state.vocabView, currentCardIndex: 0, isFlipped: false },
        shadowing: {
          ...state.shadowing,
          isPlaying: false,
          currentTime: 0,
          duration: 0,
          currentRepeat: 1,
          isWaitingToSpeak: false,
          speakCountdownRemaining: 0,
          speakCountdownTotal: 0,
          rightTab: 'transcript',
          openMenu: null,
        },
      };
    }

    case 'LOAD_LESSON_FAILURE':
      return {
        ...state,
        loadingLesson: false,
        loadingLessonTitle: '',
        notification: {
          type: 'error',
          message: action.payload || 'Could not load lesson.',
        },
      };

    case 'MERGE_LESSON_VOCABULARY': {
      const { lessonId, vocabulary } = action.payload || {};
      if (!lessonId || !Array.isArray(vocabulary)) return state;
      const isCurrent = state.currentLesson?.id === lessonId;
      const cached = state.lessonCache[lessonId];
      return {
        ...state,
        ...(isCurrent ? { vocabulary } : {}),
        lessonCache: cached
          ? {
              ...state.lessonCache,
              [lessonId]: {
                ...cached,
                vocabulary,
              },
            }
          : state.lessonCache,
      };
    }

    case 'SET_NOTIFICATION':
      return {
        ...state,
        notification: action.payload,
      };

    // --- PRACTICE MODE, PLAYBACK CONTROLS & SENTENCE SHADOWING ---
    case 'SET_PRACTICE_MODE':
      return {
        ...state,
        practiceMode: action.payload,
        selectedWordPopup: null,
      };

    case 'SET_ACTIVE_SENTENCE':
      return {
        ...state,
        activeSentenceIndex: action.payload,
        dictation: {
          ...initialState.dictation,
          difficulty: state.dictation?.difficulty || 'easy',
          mode: state.dictation?.mode || 'fill',
          started: state.dictation?.started || false,
        },
        shadowing: {
          ...state.shadowing,
          currentRepeat: 1,
          isWaitingToSpeak: false,
          speakCountdownRemaining: 0,
          speakCountdownTotal: 0,
        },
      };

    case 'DICTATION_SET_DIFFICULTY':
      return {
        ...state,
        dictation: {
          ...state.dictation,
          difficulty: action.payload,
          blankInputs: {},
          arrangePicked: [],
          userInput: '',
          isChecked: false,
          accuracy: 0,
        },
      };

    case 'DICTATION_SET_MODE':
      return {
        ...state,
        dictation: {
          ...state.dictation,
          mode: action.payload,
          blankInputs: {},
          arrangePicked: [],
          userInput: '',
          isChecked: false,
          accuracy: 0,
        },
      };

    case 'DICTATION_START':
      return {
        ...state,
        dictation: {
          ...state.dictation,
          started: true,
          blankInputs: {},
          arrangePicked: [],
          isChecked: false,
          accuracy: 0,
        },
      };

    case 'DICTATION_UPDATE_BLANK':
      return {
        ...state,
        dictation: {
          ...state.dictation,
          blankInputs: {
            ...(state.dictation.blankInputs || {}),
            [action.payload.index]: action.payload.value,
          },
          isChecked: false,
        },
      };

    case 'DICTATION_ARRANGE_PICK':
      return {
        ...state,
        dictation: {
          ...state.dictation,
          arrangePicked: [...(state.dictation.arrangePicked || []), action.payload],
          isChecked: false,
        },
      };

    case 'DICTATION_ARRANGE_UNPICK':
      return {
        ...state,
        dictation: {
          ...state.dictation,
          arrangePicked: (state.dictation.arrangePicked || []).filter(
            (item) => item.bankIdx !== action.payload
          ),
          isChecked: false,
        },
      };

    case 'DICTATION_TOGGLE_TRANSCRIPT_REVEAL':
      return {
        ...state,
        dictation: {
          ...state.dictation,
          revealTranscript: !state.dictation.revealTranscript,
        },
      };

    case 'DICTATION_UPDATE_INPUT':
      return {
        ...state,
        dictation: {
          ...state.dictation,
          userInput: action.payload,
          isChecked: false,
        },
      };

    case 'DICTATION_CHECK': {
      const score = Number(action.payload || 0);
      const earnedXp = score >= 80 ? 15 : 5;
      return {
        ...state,
        progressStats: addActivityXp(state.progressStats, state.auth.user?.id, earnedXp, 'dictation'),
        dictation: {
          ...state.dictation,
          isChecked: true,
          accuracy: score,
        },
      };
    }

    case 'DICTATION_TOGGLE_HINT':
      return {
        ...state,
        dictation: {
          ...state.dictation,
          showHint: !state.dictation.showHint,
        },
      };

    case 'DICTATION_RESET':
      return {
        ...state,
        dictation: {
          ...state.dictation,
          blankInputs: {},
          arrangePicked: [],
          userInput: '',
          isChecked: false,
          accuracy: 0,
        },
      };

    case 'SET_PLAYBACK_RATE':
      return {
        ...state,
        playbackRate: action.payload,
      };

    case 'TOGGLE_LOOP_SENTENCE':
      return {
        ...state,
        isLoopingSentence: !state.isLoopingSentence,
      };

    case 'TOGGLE_COMPLETE_SENTENCE': {
      const idx = action.payload;
      const markingDone = !state.completedSentencesMap[idx];
      return {
        ...state,
        completedSentencesMap: {
          ...state.completedSentencesMap,
          [idx]: markingDone,
        },
        progressStats: markingDone
          ? addActivityXp(state.progressStats, state.auth.user?.id, 10, 'shadowing')
          : state.progressStats,
      };
    }

    case 'SET_SENTENCE_SEARCH':
      return {
        ...state,
        sentenceSearchQuery: action.payload,
      };

    case 'TOGGLE_SENTENCE_KHMER': {
      const idx = action.payload;
      return {
        ...state,
        visibleKhmerMap: {
          ...state.visibleKhmerMap,
          [idx]: !state.visibleKhmerMap[idx],
        },
      };
    }

    case 'TOGGLE_ALL_KHMER': {
      const nextShowAll = !state.showAllKhmer;
      const newMap = {};
      if (nextShowAll) {
        state.sentences.forEach((s) => {
          newMap[s.sentence_index] = true;
        });
      }
      return {
        ...state,
        showAllKhmer: nextShowAll,
        visibleKhmerMap: newMap,
      };
    }

    case 'OPEN_WORD_POPUP':
      return {
        ...state,
        selectedWordPopup: {
          ...action.payload,
          saving: false,
          saved: false,
        },
      };

    case 'CLOSE_WORD_POPUP':
      return {
        ...state,
        selectedWordPopup: null,
      };

    case 'SAVE_WORD_START':
      return {
        ...state,
        selectedWordPopup: state.selectedWordPopup
          ? { ...state.selectedWordPopup, saving: true }
          : null,
      };

    case 'SAVE_WORD_SUCCESS': {
      const newWord = action.payload;
      return {
        ...state,
        progressStats: addActivityXp(state.progressStats, state.auth.user?.id, 15, 'vocabulary'),
        vocabulary: [newWord, ...state.vocabulary.filter((w) => w.id !== newWord.id)],
        allSavedVocabulary: [
          newWord,
          ...state.allSavedVocabulary.filter((w) => w.id !== newWord.id),
        ],
        selectedWordPopup: state.selectedWordPopup
          ? {
              ...state.selectedWordPopup,
              saving: false,
              saved: true,
              savedWordData: newWord,
            }
          : null,
        notification: {
          type: 'success',
          message: `Saved "${newWord.word}" (${newWord.khmer_meaning}) to your Vocabulary!`,
        },
      };
    }

    case 'SET_ALL_SAVED_VOCABULARY':
      return {
        ...state,
        allSavedVocabulary: action.payload,
      };

    // --- VOCABULARY & FLASHCARDS ---
    case 'SET_VOCAB_TAB':
      return {
        ...state,
        vocabView: {
          ...state.vocabView,
          tab: action.payload,
          currentCardIndex: 0,
          isFlipped: false,
        },
      };

    case 'TOGGLE_FLASHCARD_MODE':
      return {
        ...state,
        vocabView: {
          ...state.vocabView,
          isFlashcardMode:
            typeof action.payload === 'boolean'
              ? action.payload
              : !state.vocabView.isFlashcardMode,
          currentCardIndex: 0,
          isFlipped: false,
        },
      };

    case 'FLIP_FLASHCARD':
      return {
        ...state,
        vocabView: {
          ...state.vocabView,
          isFlipped: !state.vocabView.isFlipped,
        },
      };

    case 'CHANGE_FLASHCARD_INDEX':
      return {
        ...state,
        vocabView: {
          ...state.vocabView,
          currentCardIndex: action.payload,
          isFlipped: false,
        },
      };

    // --- GRAMMAR FILTERS ---
    case 'SET_GRAMMAR_SEARCH':
      return {
        ...state,
        grammarFilter: {
          ...state.grammarFilter,
          searchQuery: action.payload,
        },
      };

    case 'SET_GRAMMAR_STAGE':
      return {
        ...state,
        grammarFilter: {
          ...state.grammarFilter,
          selectedStage: action.payload,
        },
      };

    case 'TOGGLE_PLAYER_SIZE':
      return {
        ...state,
        playerSize:
          state.playerSize === 'compact'
            ? 'medium'
            : state.playerSize === 'medium'
            ? 'large'
            : 'compact',
      };

    case 'SET_PLAYER_SIZE':
      return {
        ...state,
        playerSize: action.payload,
        shadowing: {
          ...state.shadowing,
          openMenu: null,
        },
      };

    case 'MARK_SENTENCE_COMPLETED': {
      const idx = action.payload;
      if (state.completedSentencesMap[idx]) return state;
      return {
        ...state,
        completedSentencesMap: {
          ...state.completedSentencesMap,
          [idx]: true,
        },
        progressStats: addActivityXp(state.progressStats, state.auth.user?.id, 10, 'shadowing'),
      };
    }

    // --- SHADOWING WORKSPACE CONTROLS ---
    case 'SHADOWING_UPDATE':
      return {
        ...state,
        shadowing: {
          ...state.shadowing,
          ...action.payload,
        },
      };

    case 'SHADOWING_SET_PLAYBACK_STATUS': {
      const { isPlaying, duration } = action.payload;
      const roundedDur = Math.round(duration || 0);
      const nextDuration = roundedDur > 0 ? roundedDur : state.shadowing.duration;
      if (
        state.shadowing.isPlaying === isPlaying &&
        state.shadowing.duration === nextDuration
      ) {
        return state;
      }
      return {
        ...state,
        shadowing: {
          ...state.shadowing,
          isPlaying,
          duration: nextDuration,
        },
      };
    }

    case 'SHADOWING_NEXT_REPEAT':
      return {
        ...state,
        shadowing: {
          ...state.shadowing,
          currentRepeat: (state.shadowing.currentRepeat || 1) + 1,
        },
      };

    case 'SHADOWING_START_SPEAK_PAUSE':
      return {
        ...state,
        shadowing: {
          ...state.shadowing,
          isPlaying: false,
          isWaitingToSpeak: true,
          speakCountdownTotal: action.payload.total,
          speakCountdownRemaining: action.payload.total,
          currentRepeat: 1,
        },
      };

    case 'SHADOWING_TICK_SPEAK_PAUSE': {
      const nextRem = Math.max(
        0,
        Number(((state.shadowing.speakCountdownRemaining || 0) - 0.1).toFixed(1))
      );
      return {
        ...state,
        shadowing: {
          ...state.shadowing,
          speakCountdownRemaining: nextRem,
        },
      };
    }

    case 'SHADOWING_END_SPEAK_PAUSE':
      return {
        ...state,
        shadowing: {
          ...state.shadowing,
          isWaitingToSpeak: false,
          speakCountdownRemaining: 0,
          speakCountdownTotal: 0,
        },
      };

    case 'SHADOWING_TICK_TIMER':
      return {
        ...state,
        shadowing: {
          ...state.shadowing,
          sessionSeconds: (state.shadowing.sessionSeconds || 0) + 1,
        },
      };

    case 'SHADOWING_TOGGLE_TIMER':
      return {
        ...state,
        shadowing: {
          ...state.shadowing,
          isTimerRunning: !state.shadowing.isTimerRunning,
        },
      };

    case 'SHADOWING_RESET_TIMER':
      return {
        ...state,
        shadowing: {
          ...state.shadowing,
          sessionSeconds: 0,
        },
      };

    // --- STEP-BY-STEP GRAMMAR COURSE ---
    case 'GRAMMAR_COURSE_OPEN_LESSON':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          activeLessonId: action.payload,
          answers: {},
          basicsCheck: {
            ...state.grammarCourse.basicsCheck,
            isOpen: false,
          },
        },
      };

    case 'GRAMMAR_COURSE_BACK_TO_LIST':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          activeLessonId: null,
          answers: {},
          basicsCheck: {
            ...state.grammarCourse.basicsCheck,
            isOpen: false,
          },
        },
      };

    case 'GRAMMAR_COURSE_OPEN_BASICS_CHECK':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          activeLessonId: null,
          basicsCheck: {
            isOpen: true,
            currentIndex: 0,
            answers: {},
            submitted: false,
          },
        },
      };

    case 'GRAMMAR_COURSE_CLOSE_BASICS_CHECK':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          basicsCheck: {
            ...state.grammarCourse.basicsCheck,
            isOpen: false,
          },
        },
      };

    case 'GRAMMAR_COURSE_ANSWER_BASICS_CHECK':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          basicsCheck: {
            ...state.grammarCourse.basicsCheck,
            answers: {
              ...state.grammarCourse.basicsCheck.answers,
              [action.payload.questionIndex]: action.payload.optionIndex,
            },
          },
        },
      };

    case 'GRAMMAR_COURSE_BASICS_CHECK_STEP':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          basicsCheck: {
            ...state.grammarCourse.basicsCheck,
            currentIndex: action.payload,
          },
        },
      };

    case 'GRAMMAR_COURSE_FINISH_BASICS_CHECK':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          basicsCheck: {
            ...state.grammarCourse.basicsCheck,
            submitted: true,
          },
        },
      };

    case 'GRAMMAR_COURSE_SET_SEARCH':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          searchQuery: action.payload,
        },
      };

    case 'GRAMMAR_COURSE_SET_STAGE':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          selectedStageId: action.payload,
        },
      };

    case 'GRAMMAR_COURSE_SET_LANG':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          langMode: action.payload,
        },
      };

    case 'GRAMMAR_COURSE_ANSWER_EXERCISE':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          answers: {
            ...state.grammarCourse.answers,
            [action.payload.exerciseIndex]: action.payload.optionIndex,
          },
        },
      };

    case 'GRAMMAR_COURSE_RESET_EXERCISES':
      return {
        ...state,
        grammarCourse: {
          ...state.grammarCourse,
          answers: {},
        },
      };

    case 'GRAMMAR_COURSE_MARK_COMPLETE': {
      const lessonId = action.payload;
      const existing = state.grammarCourse.completedLessonIds || [];
      const isNewCompletion = !existing.includes(lessonId);
      const updated = isNewCompletion ? [...existing, lessonId] : existing;
      try {
        localStorage.setItem('sk_grammar_completed', JSON.stringify(updated));
      } catch {}
      return {
        ...state,
        progressStats: isNewCompletion
          ? addActivityXp(state.progressStats, state.auth.user?.id, 50, 'grammar')
          : state.progressStats,
        grammarCourse: {
          ...state.grammarCourse,
          completedLessonIds: updated,
        },
      };
    }

    case 'GRAMMAR_COURSE_MARK_MANY_COMPLETE': {
      const incoming = Array.isArray(action.payload?.lessonIds)
        ? action.payload.lessonIds
        : Array.isArray(action.payload)
        ? action.payload
        : [];
      const existing = state.grammarCourse.completedLessonIds || [];
      const newlyCompleted = incoming.filter((id) => id && !existing.includes(id));
      const updated = newlyCompleted.length > 0 ? [...existing, ...newlyCompleted] : existing;
      try {
        localStorage.setItem('sk_grammar_completed', JSON.stringify(updated));
      } catch {}
      const xpGain = Math.min(newlyCompleted.length * 30, 250);
      return {
        ...state,
        progressStats:
          xpGain > 0
            ? addActivityXp(state.progressStats, state.auth.user?.id, xpGain, 'grammar')
            : state.progressStats,
        grammarCourse: {
          ...state.grammarCourse,
          selectedStageId:
            action.payload?.nextStageId !== undefined
              ? action.payload.nextStageId
              : state.grammarCourse.selectedStageId,
          completedLessonIds: updated,
          basicsCheck: {
            isOpen: false,
            currentIndex: 0,
            answers: {},
            submitted: false,
          },
        },
      };
    }

    // --- IPA PRONUNCIATION SKILL LAB ACTIONS ---
    case 'IPA_SET_CATEGORY':
      return {
        ...state,
        ipaLab: {
          ...state.ipaLab,
          activeCategory: action.payload || 'all',
        },
      };

    case 'IPA_SELECT_SOUND':
      return {
        ...state,
        ipaLab: {
          ...state.ipaLab,
          selectedSoundId: action.payload,
          isQuizMode: false,
        },
      };

    case 'IPA_TOGGLE_SLOW':
      return {
        ...state,
        ipaLab: {
          ...state.ipaLab,
          slowMode: !state.ipaLab.slowMode,
        },
      };

    case 'IPA_PRACTICE_SOUND': {
      const soundId = action.payload;
      const existing = state.ipaLab.practicedSoundIds || [];
      const isNew = soundId && !existing.includes(soundId);
      const updated = isNew ? [...existing, soundId] : existing;
      if (isNew) {
        try {
          localStorage.setItem('sk_ipa_practiced', JSON.stringify(updated));
        } catch {}
      }
      return {
        ...state,
        progressStats: addActivityXp(state.progressStats, state.auth.user?.id, isNew ? 10 : 2, 'ipa'),
        ipaLab: {
          ...state.ipaLab,
          practicedSoundIds: updated,
        },
      };
    }

    case 'IPA_TOGGLE_QUIZ':
      return {
        ...state,
        ipaLab: {
          ...state.ipaLab,
          isQuizMode:
            typeof action.payload === 'boolean' ? action.payload : !state.ipaLab.isQuizMode,
        },
      };

    case 'IPA_ANSWER_QUIZ': {
      const { index, optionIndex, isCorrect } = action.payload || {};
      const alreadyAnswered = state.ipaLab.quizAnswers?.[index] !== undefined;
      return {
        ...state,
        progressStats:
          !alreadyAnswered && isCorrect
            ? addActivityXp(state.progressStats, state.auth.user?.id, 15, 'ipa')
            : !alreadyAnswered
            ? addActivityXp(state.progressStats, state.auth.user?.id, 3, 'ipa')
            : state.progressStats,
        ipaLab: {
          ...state.ipaLab,
          quizAnswers: {
            ...state.ipaLab.quizAnswers,
            [index]: optionIndex,
          },
        },
      };
    }

    case 'IPA_SET_QUIZ_INDEX':
      return {
        ...state,
        ipaLab: {
          ...state.ipaLab,
          quizIndex: Math.max(0, Number(action.payload || 0)),
        },
      };

    case 'IPA_RESET_QUIZ':
      return {
        ...state,
        ipaLab: {
          ...state.ipaLab,
          quizIndex: 0,
          quizAnswers: {},
        },
      };

    default:
      return state;
  }
}

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return React.createElement(AppContext.Provider, { value: { state, dispatch } }, children);
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used inside an AppProvider');
  }
  return context;
}
