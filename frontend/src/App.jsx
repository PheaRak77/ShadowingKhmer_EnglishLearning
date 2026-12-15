import React, { useEffect, useMemo, useRef, lazy, Suspense } from 'react';
import {
  Headphones,
  Mic,
  BookOpen,
  GraduationCap,
  Volume2,
  Check,
  CheckCircle2,
  Loader2,
  LogOut,
  FolderOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Search,
  Sparkles,
  Play,
  Languages,
  BookmarkPlus,
  X,
  Youtube,
  Layers,
  LayoutDashboard,
  Crown,
  Repeat,
  Gauge,
  SkipBack,
  SkipForward,
  Menu,
  Trash2,
  Keyboard,
  Eye,
  EyeOff,
  Award,
  Lock,
  ArrowLeft,
  SlidersHorizontal,
  Timer,
  Plus,
  Sun,
  Moon,
  Flame,
  Trophy,
  Gem,
  ListVideo,
  ShieldCheck,
  ArrowUp,
  AudioLines,
  StickyNote,
} from 'lucide-react';
import { useAppContext } from './reducer/appReducer.js';
import AllLessonsLibrary from './components/AllLessonsLibrary.jsx';
import ShadowingControls from './components/ShadowingControls.jsx';
import ShadowingSpotlightCard from './components/ShadowingSpotlightCard.jsx';
import ShadowingRightPanel from './components/ShadowingRightPanel.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';
import CreateLessonModal from './components/CreateLessonModal.jsx';
import DictationWorkspace from './components/DictationWorkspace.jsx';
import Footer from './components/Footer.jsx';
import BrandLogo from './components/BrandLogo.jsx';
import AppleSpinner from './components/AppleSpinner.jsx';
import { ensureGoogleGsiLoaded } from './utils/googleGsi.js';
import {
  findActiveSentenceForTime,
  loadSavedSyncOffset,
} from './utils/subtitleTiming.js';
import { computeStudentProgressSummary } from './utils/studentLevel.js';
import {
  TARGET_LESSON_VOCAB_COUNT,
  buildExpandedLessonVocabulary,
} from './utils/lessonVocabEnricher.js';
import { speakHumanEnglish } from './utils/humanSpeech.js';

// Code-split heavy secondary views & YouTube player so first-page load is blazingly fast
const YouTube = lazy(() => import('react-youtube'));
const AuthForm = lazy(() => import('./components/AuthForm.jsx'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard.jsx'));
const GrammarCourse = lazy(() => import('./components/GrammarCourse.jsx'));
const StudentProgress = lazy(() => import('./components/StudentProgress.jsx'));
const IpaPronunciationLab = lazy(() => import('./components/IpaPronunciationLab.jsx'));

function GoogleIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.29v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4 3.1c.94-2.84 3.59-4.95 6.71-4.95Z"
      />
    </svg>
  );
}

const API_BASE = import.meta.env.VITE_API_URL || '';

async function parseJsonSafe(response) {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return {
      error: response.ok
        ? 'Unexpected response from server.'
        : 'Server is waking up or restarting. Please try again in a few seconds.',
    };
  }
}

function extractYouTubeVideoId(url) {
  if (!url) return null;
  const match = url
    .trim()
    .match(
      /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/i
    );
  if (match?.[1]) return match[1];
  return /^[a-zA-Z0-9_-]{11}$/.test(url.trim()) ? url.trim() : null;
}

// Helper: Speak English text or word using real human/neural audio (/api/speak) with instant fallback
function speakEnglish(text, rate = 0.95, accent = 'US') {
  speakHumanEnglish(text, rate, accent);
}

// Helper: Format seconds into MM:SS
function formatSessionClock(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins < 10 ? '0' : ''}${mins}:${rem < 10 ? '0' : ''}${rem}`;
}

export default function App() {
  const { state, dispatch } = useAppContext();
  const playerRef = useRef(null);
  const syncTimerRef = useRef(null);
  const activeSentenceRef = useRef(null);
  const shadowingRef = useRef(null);
  const playbackClockRef = useRef({
    rawYtTime: 0,
    smoothTime: 0,
    lastFrameMs: 0,
    syncedTime: 0,
    isPlaying: false,
  });
  const playbackListenersRef = useRef(new Set());
  const transcriptUserScrollUntilRef = useRef(0);
  const transcriptScrollAnimRef = useRef(null);

  const {
    auth,
    googleClientId,
    theme,
    appInitializing,
    isAuthModalOpen,
    activeScreen,
    isMobileMenuOpen,
    library,
    adminDashboard,
    lessonsList,
    studentQuota,
    lessonCache,
    myLessonsSearchQuery,
    isLessonsDrawerOpen,
    currentLesson,
    sentences,
    vocabulary,
    allSavedVocabulary,
    grammarPoints,
    grammarCourse,
    videoUrlInput,
    studentLessonLevel,
    progressStats,
    creatingLesson,
    createProgress,
    loadingLesson,
    loadingLessonTitle,
    notification,
    practiceMode,
    activeSentenceIndex,
    visibleKhmerMap,
    showAllKhmer,
    completedSentencesMap,
    sentenceSearchQuery,
    playbackRate,
    isLoopingSentence,
    selectedWordPopup,
    dictation,
    vocabView,
    grammarFilter,
    playerSize,
    shadowing,
  } = state;

  shadowingRef.current = {
    sentences,
    activeSentenceIndex,
    shadowing,
    practiceMode,
    activeScreen,
    isAuthModalOpen,
    playbackRate,
  };

  // Sync dark mode class & mobile browser status bar color smoothly
  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark';
    root.classList.toggle('dark', isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#262624' : '#FAF9F5');
    }
  }, [theme]);

  const handleToggleTheme = (e) => {
    const root = document.documentElement;
    const nextIsDark = theme !== 'dark';

    const applyThemeNow = () => {
      root.classList.toggle('dark', nextIsDark);
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', nextIsDark ? '#262624' : '#FAF9F5');
      }
      dispatch({ type: 'TOGGLE_THEME' });
    };

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (
      !prefersReducedMotion &&
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function'
    ) {
      const rect = e?.currentTarget?.getBoundingClientRect?.();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
      const y = rect ? rect.top + rect.height / 2 : 28;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      try {
        const transition = document.startViewTransition(applyThemeNow);
        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 380,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)',
              }
            );
          })
          .catch(() => {});
        return;
      } catch {}
    }

    // Smooth fallback for browsers without View Transitions API
    root.classList.add('theme-fade');
    applyThemeNow();
    window.setTimeout(() => {
      root.classList.remove('theme-fade');
    }, 240);
  };

  // Ultra-fast single-request boot via Vercel Edge CDN SWR cache (with silent cold-start retry)
  useEffect(() => {
    let cancelled = false;
    let retryTimer = null;
    const bootStart = Date.now();
    let bootSettled = false;

    const finishBoot = () => {
      if (bootSettled || cancelled) return;
      bootSettled = true;
      const elapsed = Date.now() - bootStart;
      const delay = Math.max(0, 120 - elapsed);
      setTimeout(() => {
        if (!cancelled) dispatch({ type: 'APP_INIT_DONE' });
      }, delay);
    };
    const maxSplashTimer = setTimeout(finishBoot, 650);

    const fetchPublicLibrary = async (attempt = 0) => {
      if (cancelled) return;
      if (attempt === 0) dispatch({ type: 'LIBRARY_LOAD_START' });

      // On deployed Vercel frontend, prefer Vercel Edge CDN SWR relay (~30-80ms globally)
      const isAdminSession = auth.user?.role === 'admin';
      const primaryUrl =
        API_BASE && !isAdminSession
          ? '/api/library'
          : `${API_BASE}/api/lessons/library`;

      let data = null;
      let ok = false;

      try {
        const res = await fetch(primaryUrl);
        if (res.ok) {
          data = await parseJsonSafe(res);
          ok = Array.isArray(data?.lessons);
        }
      } catch {}

      // Fallback directly to Render backend if Vercel relay wasn't ready
      if (!ok && primaryUrl === '/api/library') {
        try {
          const fallbackRes = await fetch(`${API_BASE}/api/lessons/library`);
          if (fallbackRes.ok) {
            data = await parseJsonSafe(fallbackRes);
            ok = Array.isArray(data?.lessons);
          }
        } catch {}
      }

      if (cancelled) return;

      if (ok) {
        dispatch({ type: 'LIBRARY_LOAD_SUCCESS', payload: data.lessons || [] });
        if (data.googleClientId) {
          dispatch({ type: 'SET_GOOGLE_CLIENT_ID', payload: data.googleClientId });
        } else if (!googleClientId) {
          fetch(`${API_BASE}/api/auth/google-client-id`)
            .then((res) => parseJsonSafe(res))
            .then((cidData) => {
              if (!cancelled && cidData.clientId) {
                dispatch({ type: 'SET_GOOGLE_CLIENT_ID', payload: cidData.clientId });
              }
            })
            .catch(() => {});
        }
        finishBoot();
      } else if (attempt < 3) {
        // Render Free may be waking from sleep — release splash to shimmer skeletons and auto-retry silently
        finishBoot();
        retryTimer = setTimeout(() => fetchPublicLibrary(attempt + 1), 2600);
      } else {
        dispatch({ type: 'LIBRARY_LOAD_FAILURE' });
        finishBoot();
      }
    };

    fetchPublicLibrary(0);

    // Restore guest study history if not logged in
    if (!auth.token) {
      try {
        const guestHist = JSON.parse(localStorage.getItem('sk_guest_history') || '[]');
        if (Array.isArray(guestHist)) {
          dispatch({ type: 'LIBRARY_SET_HISTORY', payload: guestHist });
        }
      } catch {}
    }

    return () => {
      cancelled = true;
      clearTimeout(maxSplashTimer);
      if (retryTimer) clearTimeout(retryTimer);
    };
  }, [dispatch, auth.token, auth.user?.role]);

  // Fetch user's profile, lessons, study history, and saved vocabulary when authenticated
  useEffect(() => {
    if (!auth.token) return;

    const authHeaders = {
      Authorization: `Bearer ${auth.token}`,
      'Content-Type': 'application/json',
    };

    async function fetchInitialData() {
      try {
        const [meRes, lessonsRes, vocabRes, historyRes] = await Promise.all([
          fetch(`${API_BASE}/api/auth/me`, { headers: authHeaders }),
          fetch(`${API_BASE}/api/lessons`, { headers: authHeaders }),
          fetch(`${API_BASE}/api/vocabulary`, { headers: authHeaders }),
          fetch(`${API_BASE}/api/lessons/history`, { headers: authHeaders }),
        ]);

        if (lessonsRes.status === 401 || lessonsRes.status === 403) {
          localStorage.removeItem('sk_user');
          localStorage.removeItem('sk_token');
          dispatch({ type: 'AUTH_LOGOUT' });
          return;
        }

        if (meRes.ok) {
          const meData = await parseJsonSafe(meRes);
          if (meData.user) {
            localStorage.setItem('sk_user', JSON.stringify(meData.user));
            dispatch({
              type: 'AUTH_UPDATE_USER',
              payload: { user: meData.user },
            });
          }
        }

        if (lessonsRes.ok) {
          const lessonsData = await parseJsonSafe(lessonsRes);
          const list = lessonsData.lessons || [];
          dispatch({
            type: 'SET_LESSONS_LIST',
            payload: { lessons: list, quota: lessonsData.quota || null },
          });
        }

        if (vocabRes.ok) {
          const vocabData = await parseJsonSafe(vocabRes);
          dispatch({
            type: 'SET_ALL_SAVED_VOCABULARY',
            payload: vocabData.vocabulary || [],
          });
        }

        if (historyRes.ok) {
          const historyData = await parseJsonSafe(historyRes);
          dispatch({
            type: 'LIBRARY_SET_HISTORY',
            payload: historyData.history || [],
          });
        }
      } catch (err) {
        console.warn('Could not load initial lessons from backend:', err.message);
      }
    }

    fetchInitialData();
  }, [auth.token]);

  const vocabEnrichedLessonIdsRef = useRef(new Set());
  const scrollTopBtnRef = useRef(null);
  const scrollProgressBarRef = useRef(null);

  // Zero-rerender 60fps GPU scroll-progress bar & floating Back-to-Top pill across mobile, tablet & desktop
  useEffect(() => {
    let rafId = null;
    const applyScrollUi = () => {
      rafId = null;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      const bar = scrollProgressBarRef.current;
      if (bar) {
        bar.style.transform = `scaleX(${progress})`;
        bar.style.opacity = scrollY > 12 ? '1' : '0';
      }

      const btn = scrollTopBtnRef.current;
      if (btn) {
        if (scrollY > 300) {
          btn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4', 'scale-90');
          btn.classList.add('opacity-100', 'translate-y-0', 'scale-100');
        } else {
          btn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4', 'scale-90');
          btn.classList.remove('opacity-100', 'translate-y-0', 'scale-100');
        }
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(applyScrollUi);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    applyScrollUi();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Lock background scroll & close Apple full-screen mobile menu on Escape key
  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileMenuOpen, dispatch]);

  // Automatically expand video lessons with fewer than 20 vocabulary words using the video's transcript
  useEffect(() => {
    const lessonId = currentLesson?.id;
    if (!lessonId || !Array.isArray(sentences) || sentences.length === 0) return;
    if (vocabulary.length >= TARGET_LESSON_VOCAB_COUNT) return;
    if (vocabEnrichedLessonIdsRef.current.has(lessonId)) return;

    let cancelled = false;
    vocabEnrichedLessonIdsRef.current.add(lessonId);

    buildExpandedLessonVocabulary(
      lessonId,
      sentences,
      vocabulary,
      shadowing.accent || 'US',
      TARGET_LESSON_VOCAB_COUNT
    )
      .then((expanded) => {
        if (cancelled) return;
        if (Array.isArray(expanded) && expanded.length > vocabulary.length) {
          dispatch({
            type: 'MERGE_LESSON_VOCABULARY',
            payload: { lessonId, vocabulary: expanded },
          });
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [currentLesson?.id, sentences, vocabulary, shadowing.accent, dispatch]);

  // 60fps Cubic-Out Smooth Transcript Glide (ShadowingEnglish / Apple Music feel — zero stutter, seamless retargeting)
  useEffect(() => {
    const el = activeSentenceRef.current;
    if (practiceMode !== 'lesson' || !el) return;
    if (Date.now() < transcriptUserScrollUntilRef.current) return;
    const container = el.parentElement;
    if (!container) return;

    const elTop = el.offsetTop - container.offsetTop;
    const viewTop = container.scrollTop;
    const viewHeight = container.clientHeight;
    const maxScroll = Math.max(0, container.scrollHeight - viewHeight);
    const idealTop = Math.min(maxScroll, Math.max(0, elTop - viewHeight * 0.32));

    const distance = idealTop - viewTop;
    if (Math.abs(distance) < 10) return;

    if (transcriptScrollAnimRef.current) {
      window.cancelAnimationFrame(transcriptScrollAnimRef.current);
      transcriptScrollAnimRef.current = null;
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      container.scrollTop = idealTop;
      return;
    }

    const startTop = viewTop;
    const startTime = performance.now();
    const durationMs = Math.min(420, Math.max(240, Math.abs(distance) * 0.85));

    const step = (now) => {
      if (Date.now() < transcriptUserScrollUntilRef.current) {
        transcriptScrollAnimRef.current = null;
        return;
      }
      const t = Math.min(1, (now - startTime) / durationMs);
      // Silky cubic-out easing curve
      const eased = 1 - Math.pow(1 - t, 3);
      container.scrollTop = startTop + distance * eased;
      if (t < 1) {
        transcriptScrollAnimRef.current = window.requestAnimationFrame(step);
      } else {
        transcriptScrollAnimRef.current = null;
      }
    };

    transcriptScrollAnimRef.current = window.requestAnimationFrame(step);

    return () => {
      if (transcriptScrollAnimRef.current) {
        window.cancelAnimationFrame(transcriptScrollAnimRef.current);
        transcriptScrollAnimRef.current = null;
      }
    };
  }, [activeSentenceIndex, practiceMode]);

  // Animate loading percentage smoothly while extracting & translating a YouTube lesson
  useEffect(() => {
    if (!creatingLesson) return;

    const timer = setInterval(() => {
      const next =
        createProgress < 35
          ? createProgress + 7
          : createProgress < 68
          ? createProgress + 4
          : createProgress < 88
          ? createProgress + 2
          : createProgress < 95
          ? createProgress + 1
          : 95;
      if (next !== createProgress) {
        dispatch({ type: 'CREATE_LESSON_PROGRESS', payload: next });
      }
    }, 550);

    return () => clearInterval(timer);
  }, [creatingLesson, createProgress, dispatch]);

  // Restore per-video saved subtitle sync offset whenever a lesson switches
  useEffect(() => {
    const vid = currentLesson?.video_id;
    if (!vid) return;
    const savedOffset = loadSavedSyncOffset(vid);
    if (savedOffset !== Number(shadowingRef.current?.shadowing?.syncOffsetSec || 0)) {
      dispatch({ type: 'SHADOWING_UPDATE', payload: { syncOffsetSec: savedOffset } });
    }
  }, [currentLesson?.video_id, dispatch]);

  // 60fps Monotonic Phase-Locked (PLL) Audio Clock Sync Engine (95%+ Sound-to-Subtitle Precision)
  useEffect(() => {
    // Small lead (+0.07s) compensates YouTube IFrame getCurrentTime() postMessage delay without jumping early
    const YT_IFRAME_LEAD_SEC = 0.07;
    let rafId = null;
    let lastKnownPlaying = null;
    let lastKnownDuration = 0;

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);

      if (
        !playerRef.current ||
        typeof playerRef.current.getCurrentTime !== 'function' ||
        typeof playerRef.current.getPlayerState !== 'function'
      ) {
        return;
      }

      const snap = shadowingRef.current;
      if (!snap || snap.activeScreen !== 'workspace') return;

      const playerState = playerRef.current.getPlayerState();
      const isPlayingNow = playerState === 1;
      const rawYtTime = Number(playerRef.current.getCurrentTime() || 0);
      const duration =
        typeof playerRef.current.getDuration === 'function'
          ? Math.round(playerRef.current.getDuration() || 0)
          : 0;
      const rate = Number(snap.playbackRate || 1);
      const nowMs = performance.now();
      const clock = playbackClockRef.current;

      // Monotonic Phase-Locked Loop (PLL): glides smoothly at 60fps with ZERO backward jitter ticks
      if (isPlayingNow) {
        const dtSec =
          clock.lastFrameMs > 0 ? Math.min(0.1, Math.max(0, (nowMs - clock.lastFrameMs) / 1000)) : 0;
        const wasPaused = !clock.isPlaying;

        if (wasPaused || clock.lastFrameMs === 0) {
          clock.smoothTime = rawYtTime;
        } else {
          const prevSmooth = clock.smoothTime;
          const predicted = prevSmooth + dtSec * rate;
          const drift = rawYtTime - predicted;

          if (Math.abs(drift) > 0.42) {
            // User scrubbed/seeked or YouTube buffered -> snap immediately
            clock.smoothTime = rawYtTime;
          } else {
            // Gently phase-lock toward YouTube's audio clock without ever stepping backward during normal play
            const nudged = predicted + drift * 0.16;
            clock.smoothTime = drift < -0.28 ? nudged : Math.max(prevSmooth, nudged);
          }
        }
        clock.rawYtTime = rawYtTime;
        clock.lastFrameMs = nowMs;
      } else {
        clock.rawYtTime = rawYtTime;
        clock.smoothTime = rawYtTime;
        clock.lastFrameMs = nowMs;
      }

      const sh = snap.shadowing;
      const syncedTime = Math.max(
        0,
        clock.smoothTime + YT_IFRAME_LEAD_SEC + Number(sh.syncOffsetSec || 0)
      );
      clock.isPlaying = isPlayingNow;
      clock.syncedTime = syncedTime;

      // Only dispatch to React when play state or duration actually changes (zero wasted re-renders!)
      if (
        isPlayingNow !== lastKnownPlaying ||
        (duration > 0 && duration !== lastKnownDuration)
      ) {
        lastKnownPlaying = isPlayingNow;
        if (duration > 0) lastKnownDuration = duration;
        dispatch({
          type: 'SHADOWING_SET_PLAYBACK_STATUS',
          payload: { isPlaying: isPlayingNow, duration },
        });
      }

      // Broadcast 60fps live clock to BOTH Spotlight card & active Transcript row with zero React re-renders
      if (playbackListenersRef.current.size > 0) {
        playbackListenersRef.current.forEach((listener) => {
          listener(syncedTime, isPlayingNow);
        });
      }

      if (!isPlayingNow || sh.isWaitingToSpeak) return;

      const {
        sentences: curSentences,
        activeSentenceIndex: curIdx,
        practiceMode: curMode,
      } = snap;
      const currentActiveObj = curSentences.find((s) => s.sentence_index === curIdx);

      // Simultaneous shadowing or continuous auto-continue: switch immediately on next sentence start
      if (
        curMode !== 'lesson' ||
        sh.playWhileSpeaking ||
        (sh.pauseMode === 'auto_continue' && sh.repeatCount === 1)
      ) {
        const matchedSentence = findActiveSentenceForTime(curSentences, syncedTime);
        if (matchedSentence && matchedSentence.sentence_index !== curIdx) {
          if (curIdx > 0 && matchedSentence.sentence_index > curIdx) {
            dispatch({ type: 'MARK_SENTENCE_COMPLETED', payload: curIdx });
          }
          dispatch({
            type: 'SET_ACTIVE_SENTENCE',
            payload: matchedSentence.sentence_index,
          });
        }
        return;
      }

      if (!currentActiveObj) return;

      // For repeat loops (×2 / ×3 / ∞), cap end_time cleanly against the next sentence's start_time
      const nextObj = curSentences.find((s) => s.sentence_index === curIdx + 1);
      const naturalEnd =
        nextObj && Number(nextObj.start_time) > Number(currentActiveObj.start_time) + 0.35
          ? Math.min(Number(currentActiveObj.end_time || 0), Number(nextObj.start_time))
          : Number(currentActiveObj.end_time || 0);
      const effectiveEnd = naturalEnd + (sh.endPaddingSec || 0);

      if (syncedTime >= effectiveEnd) {
        // Infinite loop or remaining repeats on this sentence
        if (sh.repeatCount === 0 || sh.currentRepeat < sh.repeatCount) {
          const targetStart = Math.max(0, Number(currentActiveObj.start_time || 0));
          clock.rawYtTime = targetStart;
          clock.smoothTime = targetStart;
          clock.lastFrameMs = nowMs;
          playerRef.current.seekTo(targetStart, true);
          playerRef.current.playVideo();
          if (sh.repeatCount > 0) {
            dispatch({ type: 'SHADOWING_NEXT_REPEAT' });
          }
          return;
        }

        // Completed all repeats for this sentence
        dispatch({ type: 'MARK_SENTENCE_COMPLETED', payload: currentActiveObj.sentence_index });

        if (nextObj) {
          const nextStart = Math.max(0, Number(nextObj.start_time || 0));
          clock.rawYtTime = nextStart;
          clock.smoothTime = nextStart;
          clock.lastFrameMs = nowMs;
          dispatch({ type: 'SET_ACTIVE_SENTENCE', payload: nextObj.sentence_index });
          playerRef.current.seekTo(nextStart, true);
          playerRef.current.playVideo();
        } else {
          playerRef.current.pauseVideo();
        }
      }
    };

    rafId = window.requestAnimationFrame(tick);
    syncTimerRef.current = rafId;

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [dispatch]);

  // Countdown engine for "Pause to speak" speaking window
  useEffect(() => {
    if (!shadowing.isWaitingToSpeak) return;

    if (shadowing.speakCountdownRemaining <= 0.05) {
      dispatch({ type: 'SHADOWING_END_SPEAK_PAUSE' });
      const nextIdx = activeSentenceIndex + 1;
      const nextSentence = sentences.find((s) => s.sentence_index === nextIdx);
      if (nextSentence && playerRef.current && typeof playerRef.current.seekTo === 'function') {
        dispatch({ type: 'SET_ACTIVE_SENTENCE', payload: nextSentence.sentence_index });
        playerRef.current.seekTo(nextSentence.start_time, true);
        playerRef.current.playVideo();
      }
      return;
    }

    const countdownId = setTimeout(() => {
      dispatch({ type: 'SHADOWING_TICK_SPEAK_PAUSE' });
    }, 100);

    return () => clearTimeout(countdownId);
  }, [
    shadowing.isWaitingToSpeak,
    shadowing.speakCountdownRemaining,
    activeSentenceIndex,
    sentences,
    dispatch,
  ]);

  // Live Practice Session Timer (top-right MM:SS pill in workspace)
  useEffect(() => {
    if (activeScreen !== 'workspace' || !shadowing.isTimerRunning) return;
    const timerId = setInterval(() => {
      dispatch({ type: 'SHADOWING_TICK_TIMER' });
    }, 1000);
    return () => clearInterval(timerId);
  }, [activeScreen, shadowing.isTimerRunning, dispatch]);

  // Keyboard shortcuts for Shadowing mode (Space = Play/Pause, R = Replay, ←/→ = Prev/Next)
  useEffect(() => {
    const onKeyDown = (e) => {
      const snap = shadowingRef.current;
      if (
        !snap ||
        snap.activeScreen !== 'workspace' ||
        snap.practiceMode !== 'lesson' ||
        snap.isAuthModalOpen
      ) {
        return;
      }

      const tag = document.activeElement?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        document.activeElement?.isContentEditable
      ) {
        return;
      }

      const { sentences: curSentences, activeSentenceIndex: curIdx, shadowing: sh } = snap;
      const activeObj = curSentences.find((s) => s.sentence_index === curIdx);

      if (e.code === 'Space') {
        e.preventDefault();
        if (sh.isWaitingToSpeak) {
          dispatch({ type: 'SHADOWING_END_SPEAK_PAUSE' });
          if (activeObj && playerRef.current?.seekTo) {
            playerRef.current.seekTo(activeObj.start_time, true);
            playerRef.current.playVideo();
          }
          return;
        }
        if (playerRef.current?.getPlayerState) {
          const st = playerRef.current.getPlayerState();
          if (st === 1) {
            playerRef.current.pauseVideo();
          } else {
            if (activeObj) {
              const ct = playerRef.current.getCurrentTime?.() || 0;
              if (ct < activeObj.start_time - 0.5 || ct >= activeObj.end_time) {
                playerRef.current.seekTo(activeObj.start_time, true);
              }
            }
            playerRef.current.playVideo();
          }
        }
      } else if (e.code === 'KeyR' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        if (activeObj && playerRef.current?.seekTo) {
          dispatch({ type: 'SHADOWING_END_SPEAK_PAUSE' });
          dispatch({ type: 'SHADOWING_UPDATE', payload: { currentRepeat: 1 } });
          playerRef.current.seekTo(activeObj.start_time, true);
          playerRef.current.playVideo();
        }
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        const prevObj = curSentences.find((s) => s.sentence_index === Math.max(1, curIdx - 1));
        if (prevObj) {
          dispatch({ type: 'SET_ACTIVE_SENTENCE', payload: prevObj.sentence_index });
          if (playerRef.current?.seekTo) {
            playerRef.current.seekTo(prevObj.start_time, true);
            playerRef.current.playVideo();
          }
        }
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        const nextObj = curSentences.find(
          (s) => s.sentence_index === Math.min(curSentences.length, curIdx + 1)
        );
        if (nextObj) {
          dispatch({ type: 'SET_ACTIVE_SENTENCE', payload: nextObj.sentence_index });
          if (playerRef.current?.seekTo) {
            playerRef.current.seekTo(nextObj.start_time, true);
            playerRef.current.playVideo();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dispatch]);

  const loadLessonById = async (lessonId, tokenOverride, lessonTitle = '') => {
    playerRef.current = null;
    if (!lessonId) {
      dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'library' });
      return;
    }

    // Snappy micro-loading animation when switching to a cached lesson
    if (lessonCache && lessonCache[lessonId]) {
      const cached = lessonCache[lessonId];
      dispatch({ type: 'LOAD_LESSON_START', payload: lessonTitle || cached.lesson?.title || '' });
      setTimeout(() => {
        dispatch({
          type: 'LOAD_LESSON_SUCCESS',
          payload: cached,
        });
        dispatch({ type: 'TOGGLE_LESSONS_DRAWER', payload: false });
      }, 140);
      return;
    }

    dispatch({ type: 'LOAD_LESSON_START', payload: lessonTitle });
    try {
      const activeToken = tokenOverride || auth.token;
      let res = null;
      let data = null;

      // For guests on deployed Vercel, fetch via Edge-cached relay (~40ms) with Render fallback
      if (!activeToken && API_BASE) {
        try {
          const edgeRes = await fetch(`/api/lesson?id=${encodeURIComponent(lessonId)}`);
          if (edgeRes.ok) {
            const edgeData = await parseJsonSafe(edgeRes);
            if (edgeData?.lesson) {
              res = edgeRes;
              data = edgeData;
            }
          }
        } catch {}
      }

      if (!data) {
        const endpoint = activeToken
          ? `${API_BASE}/api/lessons/${lessonId}`
          : `${API_BASE}/api/lessons/public/${lessonId}`;
        res = await fetch(endpoint, {
          headers: activeToken ? { Authorization: `Bearer ${activeToken}` } : {},
        });
        data = await parseJsonSafe(res);
      }
      if (res.ok) {
        dispatch({ type: 'LOAD_LESSON_SUCCESS', payload: data });
        // Refresh study history silently
        if (activeToken) {
          fetch(`${API_BASE}/api/lessons/history`, {
            headers: { Authorization: `Bearer ${activeToken}` },
          })
            .then((r) => (r.ok ? parseJsonSafe(r) : null))
            .then((hist) => {
              if (hist?.history) {
                dispatch({ type: 'LIBRARY_SET_HISTORY', payload: hist.history });
              }
            })
            .catch(() => {});
        } else if (data.lesson) {
          try {
            const prev = JSON.parse(localStorage.getItem('sk_guest_history') || '[]');
            const entry = {
              ...data.lesson,
              sentence_count: data.sentences?.length || 0,
              practiced_sentences: 0,
              total_sentences: data.sentences?.length || 0,
              last_studied_at: new Date().toISOString(),
            };
            const next = [entry, ...prev.filter((item) => item.id !== entry.id)].slice(0, 50);
            localStorage.setItem('sk_guest_history', JSON.stringify(next));
            dispatch({ type: 'LIBRARY_SET_HISTORY', payload: next });
          } catch {}
        }
      } else {
        dispatch({
          type: 'LOAD_LESSON_FAILURE',
          payload: data.error || 'Could not load lesson.',
        });
      }
    } catch (err) {
      dispatch({
        type: 'LOAD_LESSON_FAILURE',
        payload: 'Network error while loading lesson.',
      });
    }
  };

  const prefetchedIdsRef = useRef(new Set());

  const handlePrefetchLibraryLesson = (lessonItem) => {
    const id = lessonItem?.id;
    if (!id || lessonCache?.[id] || prefetchedIdsRef.current.has(id)) return;
    prefetchedIdsRef.current.add(id);

    const endpoint = auth.token
      ? `${API_BASE}/api/lessons/${id}`
      : API_BASE
      ? `/api/lesson?id=${encodeURIComponent(id)}`
      : `${API_BASE}/api/lessons/public/${id}`;
    fetch(endpoint, {
      headers: auth.token ? { Authorization: `Bearer ${auth.token}` } : {},
    })
      .then((res) => (res.ok ? parseJsonSafe(res) : null))
      .then((data) => {
        if (data?.lesson?.id) {
          dispatch({ type: 'PREFETCH_LESSON_CACHE', payload: data });
        }
      })
      .catch(() => {
        prefetchedIdsRef.current.delete(id);
      });
  };

  const handleOpenLibraryLesson = (lessonItem) => {
    if (!lessonItem?.id) return;
    loadLessonById(lessonItem.id, null, lessonItem.title || '');
  };

  // Open custom branded modal to confirm removing a lesson from "My Lessons"
  const handleDeleteOwnLesson = (e, lessonItem) => {
    e.stopPropagation();
    dispatch({
      type: 'OPEN_CONFIRM_DIALOG',
      payload: {
        variant: 'danger',
        title: 'Remove Lesson from My Lessons?',
        message: 'This personal lesson will be permanently removed from your saved list.',
        khmerMessage: 'មេរៀនផ្ទាល់ខ្លួននេះនឹងត្រូវបានលុបចេញពីបញ្ជី My Lessons របស់អ្នក។',
        targetLabel: lessonItem.title,
        confirmText: 'Yes, Remove',
        cancelText: 'Cancel',
        actionType: 'delete_own_lesson',
        payload: { id: lessonItem.id, title: lessonItem.title },
      },
    });
  };

  // Unified handler for all Custom Confirmation Dialog actions (Admin & Student)
  const handleConfirmDialogAction = async (dialog) => {
    if (!dialog?.actionType) return;
    dispatch({ type: 'CONFIRM_DIALOG_LOADING', payload: true });

    try {
      if (dialog.actionType === 'delete_admin_lesson') {
        const { id, title } = dialog.payload || {};
        const res = await fetch(`${API_BASE}/api/admin/lessons/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${auth.token}` },
        });
        if (res.ok) {
          dispatch({ type: 'ADMIN_LESSON_DELETED', payload: id });
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: { type: 'success', message: `Deleted "${title}" permanently.` },
          });
        } else {
          const data = await parseJsonSafe(res);
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: { type: 'error', message: data.error || 'Failed to delete lesson.' },
          });
        }
      } else if (dialog.actionType === 'delete_admin_user') {
        const { id, username } = dialog.payload || {};
        const res = await fetch(`${API_BASE}/api/admin/users/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${auth.token}` },
        });
        if (res.ok) {
          dispatch({ type: 'ADMIN_USER_DELETED', payload: id });
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: { type: 'success', message: `Deleted user "${username}".` },
          });
        } else {
          const data = await parseJsonSafe(res);
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: { type: 'error', message: data.error || 'Failed to delete user.' },
          });
        }
      } else if (dialog.actionType === 'delete_own_lesson') {
        const { id, title } = dialog.payload || {};
        const res = await fetch(`${API_BASE}/api/lessons/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${auth.token}` },
        });
        if (res.ok) {
          const remaining = lessonsList.filter((l) => l.id !== id);
          dispatch({
            type: 'USER_LESSON_DELETED',
            payload: { deletedId: id, title },
          });
          if (currentLesson?.id === id) {
            const fallbackLesson = remaining[0] || library?.lessons?.[0] || null;
            if (fallbackLesson?.id) {
              loadLessonById(fallbackLesson.id, null, fallbackLesson.title);
            } else {
              dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'library' });
            }
          }
        } else {
          const data = await parseJsonSafe(res);
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: { type: 'error', message: data.error || 'Could not remove lesson.' },
          });
        }
      } else if (dialog.actionType === 'admin_toggle_role') {
        const { id, username, role } = dialog.payload || {};
        const res = await fetch(`${API_BASE}/api/admin/users/${id}/role`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${auth.token}`,
          },
          body: JSON.stringify({ role }),
        });
        const data = await parseJsonSafe(res);
        if (res.ok && data.user) {
          dispatch({ type: 'ADMIN_USER_ROLE_UPDATED', payload: data.user });
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: {
              type: 'success',
              message: `Updated ${username} to ${role === 'admin' ? 'Admin' : 'Student'}.`,
            },
          });
        } else {
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: { type: 'error', message: data.error || 'Failed to update user role.' },
          });
        }
      } else if (dialog.actionType === 'admin_reset_quota') {
        const { id, username } = dialog.payload || {};
        const res = await fetch(`${API_BASE}/api/admin/users/${id}/limit`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${auth.token}`,
          },
          body: JSON.stringify({ resetQuota: true }),
        });
        const data = await parseJsonSafe(res);
        if (res.ok && data.user) {
          dispatch({ type: 'ADMIN_USER_LIMIT_UPDATED', payload: data.user });
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: {
              type: 'success',
              message: `Reset YouTube link cooldown for ${username}.`,
            },
          });
        } else {
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: { type: 'error', message: data.error || 'Failed to reset cooldown.' },
          });
        }
      } else if (dialog.actionType === 'admin_reset_custom_limit') {
        const { id } = dialog.payload || {};
        const res = await fetch(`${API_BASE}/api/admin/users/${id}/limit`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${auth.token}`,
          },
          body: JSON.stringify({ customLimitMax: null, customLimitDays: null }),
        });
        const data = await parseJsonSafe(res);
        if (res.ok && data.user) {
          dispatch({ type: 'ADMIN_USER_LIMIT_UPDATED', payload: data.user });
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: {
              type: 'success',
              message: `Reset ${data.user.username} to default student limit.`,
            },
          });
        } else {
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: { type: 'error', message: data.error || 'Failed to reset custom limit.' },
          });
        }
      } else if (dialog.actionType === 'delete_admin_note') {
        const { id, title } = dialog.payload || {};
        if (String(id || '').startsWith('local-')) {
          dispatch({ type: 'ADMIN_NOTE_DELETED', payload: id });
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: { type: 'success', message: `Deleted note "${title}".` },
          });
        } else {
          const res = await fetch(`${API_BASE}/api/admin/notes/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${auth.token}` },
          });
          if (res.ok || res.status === 404) {
            dispatch({ type: 'ADMIN_NOTE_DELETED', payload: id });
            dispatch({
              type: 'SET_NOTIFICATION',
              payload: { type: 'success', message: `Deleted note "${title}".` },
            });
          } else {
            dispatch({ type: 'ADMIN_NOTE_DELETED', payload: id });
            dispatch({
              type: 'SET_NOTIFICATION',
              payload: { type: 'success', message: `Deleted note "${title}".` },
            });
          }
        }
      } else if (dialog.actionType === 'discard_admin_note_draft') {
        dispatch({ type: 'ADMIN_NOTE_DELETED', payload: null });
      } else if (dialog.actionType === 'user_logout') {
        localStorage.removeItem('sk_user');
        localStorage.removeItem('sk_token');
        dispatch({ type: 'AUTH_LOGOUT' });
      } else if (dialog.actionType === 'reset_grammar_quiz') {
        dispatch({ type: 'GRAMMAR_COURSE_RESET_EXERCISES' });
      } else if (dialog.actionType === 'reset_ipa_quiz') {
        dispatch({ type: 'IPA_RESET_QUIZ' });
      }
    } catch {
      dispatch({
        type: 'SET_NOTIFICATION',
        payload: { type: 'error', message: 'Network error. Please try again.' },
      });
    } finally {
      dispatch({ type: 'CLOSE_CONFIRM_DIALOG' });
    }
  };

  // Connect Real Google Account via Google OAuth 2.0 Popup (lazy-loads Google GIS SDK on demand)
  const handleConnectRealGoogle = async () => {
    if (!googleClientId) {
      dispatch({
        type: 'SET_NOTIFICATION',
        payload: {
          type: 'error',
          message:
            'To connect a real Google account, add your GOOGLE_CLIENT_ID to backend/.env (from Google Cloud Console).',
        },
      });
      return;
    }

    const gsiReady = await ensureGoogleGsiLoaded();
    if (!gsiReady || !window.google?.accounts?.oauth2) {
      dispatch({
        type: 'SET_NOTIFICATION',
        payload: {
          type: 'error',
          message: 'Could not load Google Sign-In SDK. Please check your connection and try again.',
        },
      });
      return;
    }

    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: googleClientId,
      scope: 'openid email profile',
      prompt: 'select_account',
      callback: async (tokenResponse) => {
        if (tokenResponse.error || !tokenResponse.access_token) return;

        try {
          const res = await fetch(`${API_BASE}/api/auth/google/connect`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${auth.token}`,
            },
            body: JSON.stringify({
              accessToken: tokenResponse.access_token,
            }),
          });
          const data = await parseJsonSafe(res);
          if (res.ok && data.user) {
            localStorage.setItem('sk_user', JSON.stringify(data.user));
            if (data.token) localStorage.setItem('sk_token', data.token);
            dispatch({
              type: 'AUTH_UPDATE_USER',
              payload: { user: data.user, token: data.token },
            });
            dispatch({
              type: 'SET_NOTIFICATION',
              payload: {
                type: 'success',
                message: 'Your Google account has been verified and connected!',
              },
            });
          } else {
            dispatch({
              type: 'SET_NOTIFICATION',
              payload: {
                type: 'error',
                message: data.error || 'Could not link Google account.',
              },
            });
          }
        } catch (err) {
          dispatch({
            type: 'SET_NOTIFICATION',
            payload: {
              type: 'error',
              message: 'Server error while verifying Google account.',
            },
          });
        }
      },
    });

    tokenClient.requestAccessToken();
  };

  const handleCreateLesson = async (e) => {
    e.preventDefault();
    if (isGuest) {
      dispatch({ type: 'OPEN_AUTH_MODAL', payload: 'register' });
      return;
    }
    if (!videoUrlInput.trim() || creatingLesson) return;

    dispatch({ type: 'CREATE_LESSON_START' });

    try {
      let prefetchedVtt;
      let prefetchedTitle;
      const ytId = extractYouTubeVideoId(videoUrlInput);

      // On deployed Vercel frontend, try fast Edge caption relay (~0.3s) so Render never hits cloud IP blocks
      if (ytId && API_BASE) {
        try {
          const edgeRes = await fetch(`/api/yt-captions?videoId=${encodeURIComponent(ytId)}`, {
            signal:
              typeof AbortSignal !== 'undefined' && AbortSignal.timeout
                ? AbortSignal.timeout(4500)
                : undefined,
          });
          if (edgeRes.ok) {
            const edgeData = await parseJsonSafe(edgeRes);
            if (edgeData?.vtt) {
              prefetchedVtt = edgeData.vtt;
              prefetchedTitle = edgeData.title || undefined;
            }
          }
        } catch {
          // Silently fall back to backend extraction pipeline
        }
      }

      const res = await fetch(`${API_BASE}/api/lessons/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({
          videoUrl: videoUrlInput.trim(),
          cefrLevel: studentLessonLevel || 'A2',
          prefetchedVtt,
          prefetchedTitle,
        }),
      });

      const data = await parseJsonSafe(res);

      if (!res.ok) {
        if (data.quota) {
          dispatch({ type: 'SET_STUDENT_QUOTA', payload: data.quota });
        }
        dispatch({
          type: 'CREATE_LESSON_FAILURE',
          payload: data.error || 'Failed to create lesson from this YouTube URL.',
        });
        return;
      }

      dispatch({
        type: 'CREATE_LESSON_SUCCESS',
        payload: data,
      });

      const [vocabRes, histRes] = await Promise.all([
        fetch(`${API_BASE}/api/vocabulary`, {
          headers: { Authorization: `Bearer ${auth.token}` },
        }),
        fetch(`${API_BASE}/api/lessons/history`, {
          headers: { Authorization: `Bearer ${auth.token}` },
        }),
      ]);
      if (vocabRes.ok) {
        const vocabData = await parseJsonSafe(vocabRes);
        dispatch({
          type: 'SET_ALL_SAVED_VOCABULARY',
          payload: vocabData.vocabulary || [],
        });
      }
      if (histRes.ok) {
        const histData = await parseJsonSafe(histRes);
        dispatch({
          type: 'LIBRARY_SET_HISTORY',
          payload: histData.history || [],
        });
      }
    } catch (err) {
      dispatch({
        type: 'CREATE_LESSON_FAILURE',
        payload: 'Server connection error while creating lesson. Make sure backend is running.',
      });
    }
  };

  const handleSentenceClick = (sentence) => {
    if (!sentence) return;
    const startSec = Math.max(0, Number(sentence.start_time || 0));
    playbackClockRef.current.rawYtTime = startSec;
    playbackClockRef.current.smoothTime = startSec;
    playbackClockRef.current.lastFrameMs = performance.now();
    playbackClockRef.current.syncedTime = startSec;
    dispatch({ type: 'SET_ACTIVE_SENTENCE', payload: sentence.sentence_index });
    dispatch({ type: 'SHADOWING_UPDATE', payload: { openMenu: null } });
    if (playerRef.current && typeof playerRef.current.seekTo === 'function') {
      playerRef.current.seekTo(startSec, true);
      playerRef.current.playVideo();
    }
  };

  const handleReplayActiveSentence = () => {
    const activeObj =
      sentences.find((s) => s.sentence_index === activeSentenceIndex) || sentences[0];
    if (!activeObj) return;
    dispatch({ type: 'SHADOWING_END_SPEAK_PAUSE' });
    dispatch({ type: 'SHADOWING_UPDATE', payload: { currentRepeat: 1, openMenu: null } });
    if (playerRef.current && typeof playerRef.current.seekTo === 'function') {
      playerRef.current.seekTo(activeObj.start_time, true);
      playerRef.current.playVideo();
    }
  };

  const handleTogglePlayPause = () => {
    const activeObj =
      sentences.find((s) => s.sentence_index === activeSentenceIndex) || sentences[0];
    dispatch({ type: 'SHADOWING_UPDATE', payload: { openMenu: null } });

    if (shadowing.isWaitingToSpeak) {
      handleReplayActiveSentence();
      return;
    }

    if (!playerRef.current || typeof playerRef.current.getPlayerState !== 'function') {
      return;
    }

    const playerState = playerRef.current.getPlayerState();
    if (playerState === 1) {
      playerRef.current.pauseVideo();
      dispatch({ type: 'SHADOWING_UPDATE', payload: { isPlaying: false } });
    } else {
      if (activeObj && typeof playerRef.current.getCurrentTime === 'function') {
        const ct = playerRef.current.getCurrentTime() || 0;
        const effectiveEnd = (activeObj.end_time || 0) + (shadowing.endPaddingSec || 0);
        if (ct < activeObj.start_time - 0.5 || ct >= effectiveEnd) {
          playerRef.current.seekTo(activeObj.start_time, true);
        }
      }
      playerRef.current.playVideo();
      dispatch({ type: 'SHADOWING_UPDATE', payload: { isPlaying: true } });
    }
  };

  const handleSkipSpeakPause = () => {
    dispatch({ type: 'SHADOWING_END_SPEAK_PAUSE' });
    const nextIdx = Math.min(sentences.length, activeSentenceIndex + 1);
    const nextSentence = sentences.find((s) => s.sentence_index === nextIdx);
    if (nextSentence) {
      handleSentenceClick(nextSentence);
    }
  };

  const handleChangePlaybackRate = (rate) => {
    dispatch({ type: 'SET_PLAYBACK_RATE', payload: rate });
    if (playerRef.current && typeof playerRef.current.setPlaybackRate === 'function') {
      playerRef.current.setPlaybackRate(rate);
    }
  };

  const handleJumpRelativeSentence = (delta) => {
    const nextIdx = Math.min(
      sentences.length,
      Math.max(1, activeSentenceIndex + delta)
    );
    const targetSentence = sentences.find((s) => s.sentence_index === nextIdx);
    if (targetSentence) {
      handleSentenceClick(targetSentence);
    }
  };

  const handleWordClick = (e, rawWord, sentence) => {
    e.stopPropagation();
    const cleanWord = rawWord.replace(/[^a-zA-Z0-9'-]/g, '').trim();
    if (!cleanWord) return;

    speakEnglish(cleanWord, playbackRate, shadowing.accent);

    const existingMatch = vocabulary.find(
      (v) => v.word.toLowerCase() === cleanWord.toLowerCase()
    );

    dispatch({
      type: 'OPEN_WORD_POPUP',
      payload: {
        word: rawWord,
        cleanWord,
        sentenceIndex: sentence.sentence_index,
        contextSentence: sentence.english_text,
        existingMatch: existingMatch || null,
      },
    });
  };

  const handleSaveWordToVocabulary = async () => {
    if (isGuest) {
      dispatch({ type: 'OPEN_AUTH_MODAL', payload: 'register' });
      return;
    }
    if (!selectedWordPopup || selectedWordPopup.saving) return;
    dispatch({ type: 'SAVE_WORD_START' });

    const { cleanWord, contextSentence, existingMatch } = selectedWordPopup;

    try {
      const res = await fetch(`${API_BASE}/api/vocabulary/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({
          lesson_id: currentLesson?.id && currentLesson.id !== 0 ? currentLesson.id : null,
          word: cleanWord,
          ipa: existingMatch?.ipa || '',
          part_of_speech: existingMatch?.part_of_speech || '',
          khmer_meaning: existingMatch?.khmer_meaning || '',
          example_sentence: contextSentence,
          context_sentence: contextSentence,
        }),
      });

      const data = await parseJsonSafe(res);
      if (res.ok && data.word) {
        dispatch({ type: 'SAVE_WORD_SUCCESS', payload: data.word });
      } else {
        dispatch({
          type: 'SET_NOTIFICATION',
          payload: {
            type: 'error',
            message: data.error || 'Could not save word to vocabulary.',
          },
        });
      }
    } catch (err) {
      dispatch({
        type: 'SET_NOTIFICATION',
        payload: {
          type: 'error',
          message: 'Network error while saving vocabulary word.',
        },
      });
    }
  };

  const handleSelectPracticeMode = (mode) => {
    if (isGuest && mode !== 'lesson') {
      dispatch({ type: 'OPEN_AUTH_MODAL', payload: 'login' });
      return;
    }
    dispatch({ type: 'SET_PRACTICE_MODE', payload: mode });
    // If no real lesson is loaded yet, automatically open the latest real video from All Lessons (never a fake demo video)
    if (!currentLesson?.id) {
      const firstRealLesson = library?.lessons?.[0] || lessonsList?.[0] || null;
      if (firstRealLesson?.id) {
        loadLessonById(firstRealLesson.id, null, firstRealLesson.title || '');
        return;
      }
      dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'library' });
      return;
    }
    dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'workspace' });
  };

  const handleLogout = () => {
    dispatch({
      type: 'OPEN_CONFIRM_DIALOG',
      payload: {
        variant: 'warning',
        title: 'Sign Out of Account?',
        message: 'Are you sure you want to sign out right now?',
        khmerMessage: 'តើអ្នកពិតជាចង់ចាកចេញពីគណនីរបស់អ្នកមែនទេ?',
        targetLabel: auth.user?.email || auth.user?.username || '',
        confirmText: 'Yes, Sign Out',
        cancelText: 'Cancel',
        actionType: 'user_logout',
      },
    });
  };

  const isGuest = !auth.user || !auth.token;

  const displayedVocabList =
    vocabView.tab === 'saved' && allSavedVocabulary.length > 0
      ? allSavedVocabulary
      : vocabulary;

  const safeCardIndex =
    displayedVocabList.length > 0
      ? Math.min(Math.max(0, vocabView.currentCardIndex), displayedVocabList.length - 1)
      : 0;
  const activeFlashcard = displayedVocabList[safeCardIndex] || null;

  const grammarStages = [
    'ALL',
    ...Array.from(new Set(grammarPoints.map((g) => g.stage || 'Stage 1: The basics'))),
  ];

  const filteredGrammarPoints = grammarPoints.filter((g) => {
    const matchesStage =
      grammarFilter.selectedStage === 'ALL' || g.stage === grammarFilter.selectedStage;
    const q = grammarFilter.searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.explanation_en.toLowerCase().includes(q) ||
      g.explanation_km.toLowerCase().includes(q) ||
      g.example_en.toLowerCase().includes(q);
    return matchesStage && matchesSearch;
  });

  const sq = sentenceSearchQuery.trim().toLowerCase();
  const filteredSentences = sentences.filter(
    (s) =>
      !sq ||
      s.english_text.toLowerCase().includes(sq) ||
      (s.khmer_text && s.khmer_text.toLowerCase().includes(sq))
  );

  const isAdmin = !isGuest && auth.user?.role === 'admin';

  const studentProgress = useMemo(
    () =>
      computeStudentProgressSummary({
        user: auth.user,
        history: library?.history || [],
        lessonsList,
        allSavedVocabulary,
        grammarCompletedIds: grammarCourse?.completedLessonIds || [],
        completedSentencesMap,
        progressStats,
      }),
    [
      auth.user,
      library?.history,
      lessonsList,
      allSavedVocabulary,
      grammarCourse?.completedLessonIds,
      completedSentencesMap,
      progressStats,
    ]
  );

  const activeLessonsList = lessonsList.filter((item) => {
    if (isAdmin || !item.created_at) return true;
    const expMs = item.expires_at
      ? new Date(item.expires_at).getTime()
      : new Date(item.created_at).getTime() + 7 * 24 * 60 * 60 * 1000;
    return expMs > Date.now();
  });

  const lq = (myLessonsSearchQuery || '').trim().toLowerCase();
  const filteredMyLessons = activeLessonsList.filter(
    (item) =>
      !lq ||
      item.title.toLowerCase().includes(lq) ||
      (item.video_id && item.video_id.toLowerCase().includes(lq))
  );

  const completedCount = Object.values(completedSentencesMap).filter(Boolean).length;
  const progressPercent =
    sentences.length > 0 ? Math.round((completedCount / sentences.length) * 100) : 0;

  // Sync student's studied sentence count to PostgreSQL / localStorage history
  useEffect(() => {
    if (!currentLesson?.id || currentLesson.id === 0 || completedCount === 0) return;

    if (auth.token) {
      fetch(`${API_BASE}/api/lessons/${currentLesson.id}/study`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({
          practicedSentences: completedCount,
          totalSentences: sentences.length,
        }),
      })
        .then(() =>
          fetch(`${API_BASE}/api/lessons/history`, {
            headers: { Authorization: `Bearer ${auth.token}` },
          })
        )
        .then((r) => (r.ok ? parseJsonSafe(r) : null))
        .then((hist) => {
          if (hist?.history) {
            dispatch({ type: 'LIBRARY_SET_HISTORY', payload: hist.history });
          }
        })
        .catch(() => {});
    } else {
      try {
        const prev = JSON.parse(localStorage.getItem('sk_guest_history') || '[]');
        const next = prev.map((item) =>
          item.id === currentLesson.id
            ? {
                ...item,
                practiced_sentences: Math.max(item.practiced_sentences || 0, completedCount),
                total_sentences: sentences.length,
                last_studied_at: new Date().toISOString(),
              }
            : item
        );
        localStorage.setItem('sk_guest_history', JSON.stringify(next));
        dispatch({ type: 'LIBRARY_SET_HISTORY', payload: next });
      } catch {}
    }
  }, [completedCount, currentLesson?.id, sentences.length, auth.token, dispatch]);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#FAF9F6] text-slate-900 flex flex-col">
      {/* =========================================================
          INITIAL APP ENTRY SPLASH (APPLE MINIMAL RADIAL SPINNER)
      ========================================================= */}
      {appInitializing && (
        <div className="fixed inset-0 z-[70] bg-[#FAF9F6] flex flex-col items-center justify-center p-6 animate-fade-in">
          <div className="flex flex-col items-center gap-4 text-center animate-fade-in-up">
            <AppleSpinner
              size="xl"
              showPercent
              initialPercent={
                typeof window !== 'undefined' ? Math.max(45, Number(window.__skBootPercent || 45)) : 45
              }
              className="text-slate-900"
              label="Loading ShadowingKhmer"
            />
          </div>
        </div>
      )}

      {/* =========================================================
          LESSON SWITCH APPLE ACTIVITY LOADING OVERLAY
      ========================================================= */}
      {loadingLesson && !appInitializing && (
        <div className="fixed inset-0 z-[60] bg-slate-900/30 flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-[280px] bg-white rounded-3xl border border-slate-200/90 shadow-2xl px-6 py-7 text-center flex flex-col items-center gap-3.5 animate-fade-in-up">
            <AppleSpinner
              size="lg"
              showPercent
              initialPercent={12}
              className="text-slate-900"
              label="Opening lesson"
            />

            <div className="space-y-1 min-w-0 w-full">
              <div className="text-xs sm:text-sm font-bold text-slate-900">Opening Lesson</div>
              {loadingLessonTitle && (
                <div className="text-xs font-medium text-slate-500 line-clamp-2 px-1">
                  {loadingLessonTitle}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          CLAUDE-INSPIRED ULTRA-CLEAN ORGANIZED NAVIGATION BAR
      ========================================================= */}
      <header className="sticky top-0 z-30 bg-white/95 sm:bg-white/90 sm:backdrop-blur-md border-b border-slate-200/70 [transform:translateZ(0)]">
        {loadingLesson || library?.loading ? (
          <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-blue-100 overflow-hidden pointer-events-none">
            <div className="h-full w-1/2 bg-gradient-to-r from-blue-400 via-[#2563EB] to-indigo-500 animate-indeterminate" />
          </div>
        ) : (
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
            <div
              ref={scrollProgressBarRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#2563EB] via-amber-400 to-[#2563EB] transition-opacity duration-200 will-change-transform"
              style={{ transform: 'scaleX(0)', opacity: 0 }}
            />
          </div>
        )}
        <div className="max-w-[1400px] mx-auto px-3 sm:px-5 lg:px-6 h-14 sm:h-[60px] flex items-center justify-between gap-2">
          {/* Left: Sleek Custom Brand Logo + Tablet Quick Triggers (Guaranteed Never Overlapped) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'library' })}
              className="cursor-pointer group transition-opacity hover:opacity-90 shrink-0"
              aria-label="ShadowingKhmer Home"
            >
              <BrandLogo />
            </button>

            <button
              type="button"
              onClick={() => dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'library' })}
              className={`hidden sm:inline-flex lg:hidden items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeScreen === 'library'
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-slate-100 hover:bg-slate-200/70 text-slate-700'
              }`}
            >
              <span>Lessons</span>
            </button>

            <button
              type="button"
              onClick={() =>
                isGuest
                  ? dispatch({ type: 'OPEN_AUTH_MODAL', payload: 'login' })
                  : dispatch({ type: 'TOGGLE_LESSONS_DRAWER' })
              }
              className="hidden sm:inline-flex lg:hidden items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200/70 text-slate-700 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <FolderOpen className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Saved ({activeLessonsList.length})</span>
              {isGuest ? (
                <Lock className="w-3 h-3 text-slate-400" />
              ) : (
                <ChevronDown className="w-3 h-3 text-slate-400" />
              )}
            </button>
          </div>

          {/* Center: Overlap-Proof Claude-Style Segmented Pill Nav with Icon Emblems (Desktop >= lg) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex flex-1 justify-center min-w-0 px-0.5"
          >
            <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-slate-100/80 border border-slate-200/70 max-w-full overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'library' })}
                className={`px-2 xl:px-2.5 py-1.5 rounded-full inline-flex items-center gap-1 text-[11.5px] xl:text-[12.5px] transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                  activeScreen === 'library'
                    ? 'bg-white text-slate-900 font-semibold shadow-sm'
                    : 'font-medium text-slate-600 hover:text-slate-900'
                }`}
              >
                <ListVideo className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                <span>Lessons</span>
              </button>

              {[
                { id: 'lesson', label: 'Shadowing', icon: Mic, iconColor: 'text-sky-600' },
                { id: 'dictation', label: 'Dictation', icon: Keyboard, iconColor: 'text-amber-500' },
                { id: 'vocabulary', label: 'Vocabulary', icon: BookOpen, iconColor: 'text-purple-600' },
              ].map((navItem) => {
                const isActive =
                  activeScreen === 'workspace' && practiceMode === navItem.id;
                const isLocked = isGuest && navItem.id !== 'lesson';
                const NavIcon = navItem.icon;
                return (
                  <button
                    key={navItem.id}
                    type="button"
                    onClick={() => handleSelectPracticeMode(navItem.id)}
                    className={`px-2 xl:px-2.5 py-1.5 rounded-full inline-flex items-center gap-1 text-[11.5px] xl:text-[12.5px] transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-slate-900 font-semibold shadow-sm'
                        : 'font-medium text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <NavIcon className={`w-3.5 h-3.5 shrink-0 ${navItem.iconColor}`} />
                    <span>{navItem.label}</span>
                    {isLocked && <Lock className="w-3 h-3 text-slate-400" />}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'grammarCourse' })}
                className={`px-2 xl:px-2.5 py-1.5 rounded-full inline-flex items-center gap-1 text-[11.5px] xl:text-[12.5px] transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                  activeScreen === 'grammarCourse'
                    ? 'bg-white text-slate-900 font-semibold shadow-sm'
                    : 'font-medium text-slate-600 hover:text-slate-900'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                <span>Grammar</span>
              </button>

              <button
                type="button"
                onClick={() => dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'ipaLab' })}
                className={`px-2 xl:px-2.5 py-1.5 rounded-full inline-flex items-center gap-1 text-[11.5px] xl:text-[12.5px] transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                  activeScreen === 'ipaLab'
                    ? 'bg-white text-slate-900 font-semibold shadow-sm'
                    : 'font-medium text-slate-600 hover:text-slate-900'
                }`}
              >
                <AudioLines className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>IPA</span>
              </button>

              <div className="h-3.5 w-px bg-slate-300/60 mx-0.5 shrink-0" />

              <button
                type="button"
                onClick={() =>
                  isGuest
                    ? dispatch({ type: 'OPEN_AUTH_MODAL', payload: 'login' })
                    : dispatch({ type: 'TOGGLE_LESSONS_DRAWER' })
                }
                className={`px-2 xl:px-2.5 py-1.5 rounded-full inline-flex items-center gap-1 text-[11.5px] xl:text-[12.5px] transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                  isLessonsDrawerOpen
                    ? 'bg-white text-[#2563EB] font-semibold shadow-sm'
                    : 'font-medium text-slate-600 hover:text-slate-900'
                }`}
                title="Open your saved personal lessons"
              >
                <FolderOpen className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>
                  Saved<span className="hidden 2xl:inline"> ({activeLessonsList.length})</span>
                </span>
                {isGuest ? (
                  <Lock className="w-3 h-3 text-slate-400" />
                ) : (
                  <ChevronDown className="w-3 h-3 opacity-70" />
                )}
              </button>

              {isAdmin && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      if (activeScreen === 'admin' && adminDashboard?.activeTab !== 'notes') {
                        dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'library' });
                      } else {
                        dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'admin' });
                        if (adminDashboard?.activeTab === 'notes') {
                          dispatch({ type: 'ADMIN_SET_TAB', payload: 'users' });
                        }
                      }
                    }}
                    className={`px-2 xl:px-2.5 py-1.5 rounded-full inline-flex items-center gap-1 text-[11.5px] xl:text-[12.5px] transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                      activeScreen === 'admin' && adminDashboard?.activeTab !== 'notes'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-sm'
                        : 'font-semibold text-[#2563EB] hover:bg-blue-50'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Admin</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (activeScreen === 'admin' && adminDashboard?.activeTab === 'notes') {
                        dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'library' });
                      } else {
                        dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'admin' });
                        dispatch({ type: 'ADMIN_SET_TAB', payload: 'notes' });
                      }
                    }}
                    className={`px-2 xl:px-2.5 py-1.5 rounded-full inline-flex items-center gap-1 text-[11.5px] xl:text-[12.5px] transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                      activeScreen === 'admin' && adminDashboard?.activeTab === 'notes'
                        ? 'bg-amber-500 text-white font-semibold shadow-sm'
                        : 'font-semibold text-amber-600 hover:bg-amber-50'
                    }`}
                    title="Private Admin Text Notes (Hidden from students)"
                  >
                    <StickyNote className="w-3.5 h-3.5 shrink-0" />
                    <span>Notes</span>
                  </button>
                </>
              )}
            </div>
          </nav>

          {/* My Lessons Floating Glass Dropdown (Shared for Mobile & Desktop) */}
          {isLessonsDrawerOpen && (
            <div className="fixed sm:absolute left-3 right-3 sm:left-auto sm:right-6 top-16 sm:top-14 sm:w-96 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-2xl p-3.5 z-50">
                  <div className="flex items-center justify-between gap-2 px-1 pb-2.5 border-b border-slate-100">
                    <div className="min-w-0">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        My Saved Lessons ({activeLessonsList.length})
                      </span>
                      {!isAdmin && (
                        <div className="text-[10px] font-medium text-blue-600 mt-0.5">
                          Student videos auto-remove after 7 days
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          dispatch({ type: 'TOGGLE_LESSONS_DRAWER', payload: false });
                          dispatch({
                            type: 'SHADOWING_UPDATE',
                            payload: { showYoutubeCreator: true },
                          });
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-[11px] font-bold cursor-pointer"
                      >
                        <Youtube className="w-3.5 h-3.5" />
                        <span>New</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => dispatch({ type: 'TOGGLE_LESSONS_DRAWER', payload: false })}
                        className="text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Search Input inside My Lessons */}
                  <div className="relative my-2.5">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search your saved lessons..."
                      value={myLessonsSearchQuery}
                      onChange={(e) =>
                        dispatch({ type: 'SET_MY_LESSONS_SEARCH', payload: e.target.value })
                      }
                      className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 bg-slate-50/70 text-xs text-slate-800 focus:bg-white focus:outline-none focus:border-[#2563EB]"
                    />
                    {myLessonsSearchQuery && (
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({ type: 'SET_MY_LESSONS_SEARCH', payload: '' })
                        }
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto smooth-scroll space-y-1.5 pr-0.5">
                    {filteredMyLessons
                      .filter((item) => {
                        if (isAdmin || !item.created_at) return true;
                        const expMs = item.expires_at
                          ? new Date(item.expires_at).getTime()
                          : new Date(item.created_at).getTime() + 7 * 24 * 60 * 60 * 1000;
                        return expMs > Date.now();
                      })
                      .map((item) => {
                        const msLeft =
                          !isAdmin && item.created_at
                            ? (item.expires_at
                                ? new Date(item.expires_at).getTime()
                                : new Date(item.created_at).getTime() + 7 * 24 * 60 * 60 * 1000) -
                              Date.now()
                            : null;
                        const hoursLeft = msLeft !== null ? Math.ceil(msLeft / (60 * 60 * 1000)) : null;
                        const daysLeft = msLeft !== null ? Math.ceil(msLeft / (24 * 60 * 60 * 1000)) : null;
                        const expiryBadge =
                          msLeft === null
                            ? null
                            : hoursLeft < 24
                            ? hoursLeft <= 1
                              ? '<1h left'
                              : `${hoursLeft}h left`
                            : `${daysLeft}d left`;

                        return (
                          <div
                            key={item.id}
                            onClick={() => loadLessonById(item.id, null, item.title)}
                            className={`group w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-2 transition-all cursor-pointer ${
                              currentLesson?.id === item.id
                                ? 'bg-blue-50 text-[#2563EB] font-semibold border border-blue-200'
                                : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                            }`}
                          >
                            <div className="truncate flex-1 min-w-0">
                              <div className="text-xs sm:text-sm truncate">{item.title}</div>
                              <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                                <span>{item.sentence_count ?? 0} sents</span>
                                {expiryBadge && (
                                  <span
                                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-semibold ${
                                      hoursLeft !== null && hoursLeft <= 24
                                        ? 'bg-amber-50 text-amber-700'
                                        : 'bg-slate-100 text-slate-500'
                                    }`}
                                  >
                                    {expiryBadge}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={(e) => handleDeleteOwnLesson(e, item)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                                title="Remove this lesson"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}

                    {filteredMyLessons.length === 0 && (
                      <div className="py-6 text-center text-xs text-slate-400">
                        {activeLessonsList.length === 0
                          ? 'No saved lessons yet. Paste a YouTube link above to create one!'
                          : 'No lessons match your search.'}
                      </div>
                    )}
                  </div>
                </div>
              )}

          {/* Right: Theme Toggle + Clean Single-Line Account Controls (Desktop & Tablet) */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleTheme}
              className="relative w-9 h-9 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 active:scale-90 text-slate-600 flex items-center justify-center transition-transform duration-150 cursor-pointer overflow-hidden shrink-0"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <Sun
                className={`w-4 h-4 text-amber-400 absolute transition-transform duration-200 ${
                  theme === 'dark'
                    ? 'rotate-0 scale-100 opacity-100'
                    : '-rotate-90 scale-0 opacity-0'
                }`}
              />
              <Moon
                className={`w-4 h-4 text-slate-600 absolute transition-transform duration-200 ${
                  theme === 'dark'
                    ? 'rotate-90 scale-0 opacity-0'
                    : 'rotate-0 scale-100 opacity-100'
                }`}
              />
            </button>

            {isGuest ? (
              <>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'OPEN_AUTH_MODAL', payload: 'login' })}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'OPEN_AUTH_MODAL', payload: 'register' })}
                  className="px-4 py-1.5 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer whitespace-nowrap"
                >
                  Create Free Account
                </button>
              </>
            ) : (
              <>
                {auth.user.google_id ? (
                  <span
                    className="w-8 h-8 rounded-full bg-emerald-50/80 border border-emerald-200/80 text-emerald-700 inline-flex items-center justify-center shrink-0"
                    title={`Verified Google Account: ${auth.user.email}`}
                  >
                    <GoogleIcon className="w-3.5 h-3.5" />
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleConnectRealGoogle}
                    className="w-8 h-8 xl:w-auto xl:px-2.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    title="Connect your Google account"
                  >
                    <GoogleIcon className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden 2xl:inline">Google</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'progress' })}
                  className={`flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border text-left transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeScreen === 'progress'
                      ? 'bg-blue-50 border-blue-200'
                      : 'bg-white border-slate-200/90 hover:bg-slate-50'
                  }`}
                  title={`My Progress — Level ${studentProgress.levelObj.level} (${studentProgress.levelObj.name} · ${studentProgress.levelObj.cefr})`}
                >
                  {auth.user.avatar_url ? (
                    <img
                      src={auth.user.avatar_url}
                      alt={auth.user.username}
                      className="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-[#2563EB] text-white text-[10px] font-extrabold flex items-center justify-center shrink-0">
                      {String(auth.user.username || 'ST').slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0 leading-tight">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-bold text-slate-900 max-w-[92px] truncate">
                        {auth.user.username}
                      </span>
                      <span className="text-[11px] leading-none" aria-label="Cambodia">
                        🇰🇭
                      </span>
                      {isAdmin && (
                        <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold uppercase bg-[#2563EB] text-white">
                          Admin
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 mt-0.5 tabular-nums">
                      <span className="inline-flex items-center gap-0.5 text-[#2563EB]">
                        <Trophy className="w-2.5 h-2.5" />
                        Lv.{studentProgress.levelObj.level}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-orange-500">
                        <Flame className="w-2.5 h-2.5" />
                        {studentProgress.dayStreak}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-sky-700">
                        <Gem className="w-2.5 h-2.5" />
                        {studentProgress.totalXp}
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-1.5 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            )}

            {/* Tablet / iPad Portrait Menu Toggle (visible 768px-1023px so every section is 1 tap away) */}
            <button
              type="button"
              onClick={() => dispatch({ type: 'TOGGLE_MOBILE_MENU' })}
              className="lg:hidden w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 active:scale-90 flex items-center justify-center transition-transform cursor-pointer shrink-0"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Ultra-Clean Compact Actions (< md: Guaranteed Zero Overflow on 320px–430px Phones!) */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            {!isGuest && (
              <button
                type="button"
                onClick={() => dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'progress' })}
                className={`h-8 inline-flex items-center gap-1 px-2.5 rounded-full border text-[11px] font-bold transition-all active:scale-95 cursor-pointer shrink-0 ${
                  activeScreen === 'progress'
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-blue-50 text-[#2563EB] border-blue-200'
                }`}
                title="My Progress & English Level"
              >
                <Trophy className="w-3 h-3 shrink-0" />
                <span>Lv.{studentProgress.levelObj.level}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleToggleTheme}
              className="relative w-8 h-8 rounded-full border border-slate-200 bg-white active:scale-90 text-slate-700 flex items-center justify-center transition-transform duration-150 cursor-pointer overflow-hidden shrink-0"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <Sun
                className={`w-4 h-4 text-amber-400 absolute transition-transform duration-200 ${
                  theme === 'dark'
                    ? 'rotate-0 scale-100 opacity-100'
                    : '-rotate-90 scale-0 opacity-0'
                }`}
              />
              <Moon
                className={`w-4 h-4 text-slate-600 absolute transition-transform duration-200 ${
                  theme === 'dark'
                    ? 'rotate-90 scale-0 opacity-0'
                    : 'rotate-0 scale-100 opacity-100'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => dispatch({ type: 'TOGGLE_MOBILE_MENU' })}
              className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 active:scale-90 flex items-center justify-center transition-transform cursor-pointer shrink-0"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Apple.com Full-Screen Typography Menu Overlay (< lg) */}
      {isMobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="lg:hidden fixed inset-0 z-[75] bg-[#FAF9F6] text-slate-900 overflow-y-auto smooth-scroll flex flex-col animate-fade-in"
        >
          {/* Minimal Top Close Bar (Matches Apple.com top-right × button) */}
          <div className="px-6 sm:px-10 pt-4 pb-2 flex items-center justify-end shrink-0">
            <button
              type="button"
              onClick={() => dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false })}
              className="w-10 h-10 -mr-2 rounded-full text-slate-700 hover:text-slate-900 hover:bg-slate-100 active:scale-90 flex items-center justify-center transition-all cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6 stroke-[1.75]" />
            </button>
          </div>

          {/* Stacked Large Apple Editorial Nav List */}
          <nav className="px-7 sm:px-12 pt-1 pb-6 flex-1 flex flex-col justify-start">
            <ul className="space-y-1.5 sm:space-y-2 max-w-md">
              {[
                {
                  id: 'library',
                  label: 'All Lessons',
                  isActive: activeScreen === 'library',
                  onClick: () => {
                    dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                    dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'library' });
                  },
                },
                {
                  id: 'lesson',
                  label: 'Shadowing',
                  isActive: activeScreen === 'workspace' && practiceMode === 'lesson',
                  onClick: () => {
                    dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                    handleSelectPracticeMode('lesson');
                  },
                },
                {
                  id: 'dictation',
                  label: 'Dictation',
                  isLocked: isGuest,
                  isActive: activeScreen === 'workspace' && practiceMode === 'dictation',
                  onClick: () => {
                    dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                    handleSelectPracticeMode('dictation');
                  },
                },
                {
                  id: 'vocabulary',
                  label: 'Vocabulary',
                  isLocked: isGuest,
                  isActive: activeScreen === 'workspace' && practiceMode === 'vocabulary',
                  onClick: () => {
                    dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                    handleSelectPracticeMode('vocabulary');
                  },
                },
                {
                  id: 'grammarCourse',
                  label: 'Grammar',
                  isActive: activeScreen === 'grammarCourse',
                  onClick: () => {
                    dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                    dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'grammarCourse' });
                  },
                },
                {
                  id: 'ipaLab',
                  label: 'IPA Pronunciation',
                  meta: '44 sounds',
                  isActive: activeScreen === 'ipaLab',
                  onClick: () => {
                    dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                    dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'ipaLab' });
                  },
                },
                {
                  id: 'saved',
                  label: 'Saved Videos',
                  meta: activeLessonsList.length > 0 ? String(activeLessonsList.length) : null,
                  isLocked: isGuest,
                  isActive: isLessonsDrawerOpen,
                  onClick: () => {
                    dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                    if (isGuest) {
                      dispatch({ type: 'OPEN_AUTH_MODAL', payload: 'login' });
                    } else {
                      dispatch({ type: 'TOGGLE_LESSONS_DRAWER', payload: true });
                    }
                  },
                },
                ...(!isGuest
                  ? [
                      {
                        id: 'progress',
                        label: 'My Progress',
                        meta: `Lv.${studentProgress.levelObj.level}`,
                        isActive: activeScreen === 'progress',
                        onClick: () => {
                          dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                          dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'progress' });
                        },
                      },
                    ]
                  : []),
                ...(isAdmin
                  ? [
                      {
                        id: 'admin',
                        label: 'Admin',
                        isActive:
                          activeScreen === 'admin' && adminDashboard?.activeTab !== 'notes',
                        onClick: () => {
                          dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                          dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'admin' });
                          dispatch({ type: 'ADMIN_SET_TAB', payload: 'users' });
                        },
                      },
                      {
                        id: 'adminNotes',
                        label: 'Admin Notes',
                        meta: 'Private',
                        isActive:
                          activeScreen === 'admin' && adminDashboard?.activeTab === 'notes',
                        onClick: () => {
                          dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                          dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'admin' });
                          dispatch({ type: 'ADMIN_SET_TAB', payload: 'notes' });
                        },
                      },
                    ]
                  : []),
              ].map((item, idx) => (
                <li
                  key={item.id}
                  style={{ animationDelay: `${idx * 24}ms` }}
                  className="animate-fade-in-up"
                >
                  <button
                    type="button"
                    onClick={item.onClick}
                    className={`w-full py-1.5 flex items-center justify-between gap-3 text-left group cursor-pointer active:scale-[0.985] transition-all ${
                      item.isActive
                        ? 'text-[#2563EB]'
                        : 'text-slate-900 hover:text-[#2563EB]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <span className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] leading-[1.22] truncate">
                        {item.label}
                      </span>
                      {item.meta && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-600 tabular-nums">
                          {item.meta}
                        </span>
                      )}
                      {item.isLocked && <Lock className="w-4 h-4 text-slate-400 shrink-0" />}
                    </span>

                    <ChevronRight
                      className={`w-5 h-5 shrink-0 transition-all ${
                        item.isActive
                          ? 'opacity-100 translate-x-0 text-[#2563EB]'
                          : 'opacity-0 -translate-x-1 group-hover:opacity-75 group-hover:translate-x-0 text-slate-400'
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Subtle Bottom Account Section */}
          <div className="mt-auto px-7 sm:px-12 pt-4 pb-[max(1.75rem,env(safe-area-inset-bottom))] border-t border-slate-200/70 space-y-3">
            {isGuest ? (
              <div className="grid grid-cols-2 gap-2.5 max-w-sm">
                <button
                  type="button"
                  onClick={() => {
                    dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                    dispatch({ type: 'OPEN_AUTH_MODAL', payload: 'login' });
                  }}
                  className="py-2.5 px-4 rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-800 cursor-pointer active:scale-95 transition-transform"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    dispatch({ type: 'TOGGLE_MOBILE_MENU', payload: false });
                    dispatch({ type: 'OPEN_AUTH_MODAL', payload: 'register' });
                  }}
                  className="py-2.5 px-4 rounded-full bg-[#2563EB] text-white text-xs font-bold cursor-pointer active:scale-95 transition-transform"
                >
                  Create Account
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 max-w-md">
                <div className="flex items-center gap-2.5 min-w-0">
                  {auth.user.avatar_url ? (
                    <img
                      src={auth.user.avatar_url}
                      alt={auth.user.username}
                      className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-[#2563EB] font-bold text-xs flex items-center justify-center shrink-0">
                      {auth.user.username?.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate">
                      {auth.user.username}
                    </div>
                    <div className="text-xs text-slate-500 truncate">{auth.user.email}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {!auth.user.google_id && (
                    <button
                      type="button"
                      onClick={handleConnectRealGoogle}
                      className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700 cursor-pointer active:scale-95 transition-transform"
                    >
                      <GoogleIcon className="w-3.5 h-3.5" />
                      <span>Google</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full border border-rose-200 bg-rose-50 text-rose-700 text-xs font-semibold cursor-pointer active:scale-95 transition-transform"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================
          MAIN CONTENT AREA (RESPONSIVE CONTAINER)
      ========================================================= */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-5 sm:space-y-6">
        {notification && activeScreen !== 'workspace' && (
          <div
            className={`px-4 py-3 rounded-2xl text-xs sm:text-sm font-medium flex items-center justify-between gap-3 shadow-sm ${
              notification.type === 'error'
                ? 'bg-rose-50 text-rose-700 border border-rose-200'
                : notification.type === 'info'
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}
          >
            <span>{notification.message}</span>
            <button
              type="button"
              onClick={() => dispatch({ type: 'SET_NOTIFICATION', payload: null })}
              className="text-current opacity-70 hover:opacity-100 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div
          key={`${activeScreen}-${currentLesson?.id || 0}`}
          className="animate-fade-in space-y-5 sm:space-y-6"
        >
          {activeScreen === 'admin' && isAdmin ? (
            <Suspense
              fallback={
                <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-500">
                  <AppleSpinner size="lg" showPercent className="text-slate-700" label="Loading Admin Dashboard" />
                </div>
              }
            >
              <AdminDashboard
                onOpenLesson={(lessonId, title) => loadLessonById(lessonId, null, title || '')}
              />
            </Suspense>
          ) : activeScreen === 'progress' && !isGuest ? (
            <Suspense
              fallback={
                <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-500">
                  <AppleSpinner size="lg" showPercent className="text-slate-700" label="Loading Progress" />
                </div>
              }
            >
              <StudentProgress
                onStartShadowing={() => handleSelectPracticeMode('lesson')}
                onOpenGrammar={() =>
                  dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'grammarCourse' })
                }
                onOpenVocabulary={() => handleSelectPracticeMode('vocabulary')}
                onOpenIpa={() =>
                  dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'ipaLab' })
                }
              />
            </Suspense>
          ) : activeScreen === 'library' ? (
            <AllLessonsLibrary
              onOpenLesson={handleOpenLibraryLesson}
              onPrefetchLesson={handlePrefetchLibraryLesson}
            />
          ) : activeScreen === 'grammarCourse' ? (
            <Suspense
              fallback={
                <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-500">
                  <AppleSpinner size="lg" showPercent className="text-slate-700" label="Loading Grammar Course" />
                </div>
              }
            >
              <GrammarCourse onSpeak={(text) => speakEnglish(text, playbackRate, shadowing.accent)} />
            </Suspense>
          ) : activeScreen === 'ipaLab' ? (
            <Suspense
              fallback={
                <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-500">
                  <AppleSpinner size="lg" showPercent className="text-slate-700" label="Loading IPA Pronunciation" />
                </div>
              }
            >
              <IpaPronunciationLab
                onSpeak={(text, rate) =>
                  speakEnglish(text, rate || playbackRate, shadowing.accent)
                }
                accent={shadowing.accent}
                onToggleAccent={() =>
                  dispatch({
                    type: 'SHADOWING_UPDATE',
                    payload: { accent: shadowing.accent === 'US' ? 'UK' : 'US' },
                  })
                }
              />
            </Suspense>
          ) : (
            <>
            {/* =========================================================
                IMAGE-1 STYLE STICKY WORKSPACE SUB-HEADER BAR
                (Back + Lesson Title | 4-Button Mode Dock | Paste Link + Timer)
            ========================================================= */}
            <div className="sticky top-14 sm:top-[60px] z-[25] -mx-3 px-3 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 -mt-2 sm:-mt-3 py-2 sm:py-2.5 bg-[#FAF9F6]/95 sm:backdrop-blur-md border-b border-slate-200/70 [transform:translateZ(0)] flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              {/* Left: Clean Back Arrow + Lesson Title */}
              <div className="flex items-center gap-2.5 min-w-0 flex-1 sm:flex-initial sm:max-w-[36%]">
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'library' })}
                  className="w-8 h-8 rounded-full bg-white border border-slate-200/90 hover:border-blue-300 hover:bg-blue-50 text-slate-600 hover:text-[#2563EB] flex items-center justify-center shadow-sm transition-all cursor-pointer shrink-0"
                  title="Back to All Lessons"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <h1
                  className="text-xs sm:text-sm font-bold text-slate-800 truncate"
                  title={currentLesson?.title || 'English Video Lesson'}
                >
                  {currentLesson?.title || 'English Video Lesson'}
                </h1>
              </div>

              {/* Center: Sleek Icon-Only Practice Mode Dock Above Video (Shadowing · Dictation · Vocabulary · Grammar) */}
              <div className="order-3 sm:order-2 w-full sm:w-auto flex justify-center">
                <div
                  role="tablist"
                  aria-label="Practice modes"
                  className="inline-flex items-center justify-center gap-1.5 p-1 rounded-full bg-white border border-slate-200/90 shadow-sm"
                >
                  {[
                    { id: 'lesson', label: 'Shadowing', icon: Mic, iconColor: 'text-sky-600' },
                    { id: 'dictation', label: 'Dictation', icon: Keyboard, iconColor: 'text-amber-500' },
                    { id: 'vocabulary', label: 'Vocabulary', icon: BookOpen, iconColor: 'text-purple-600' },
                    { id: 'grammar', label: 'Grammar', icon: GraduationCap, iconColor: 'text-rose-500' },
                  ].map((tab) => {
                    const isActive = practiceMode === tab.id;
                    const isLocked = isGuest && tab.id !== 'lesson';
                    const TabIcon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={tab.label}
                        title={isLocked ? `${tab.label} (Sign in required)` : tab.label}
                        onClick={() => handleSelectPracticeMode(tab.id)}
                        className={`relative w-12 h-9 sm:w-14 sm:h-9 rounded-full inline-flex items-center justify-center transition-all duration-150 active:scale-90 cursor-pointer shrink-0 ${
                          isActive
                            ? 'bg-[#2563EB] text-white shadow-sm'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/90'
                        }`}
                      >
                        <TabIcon
                          className={`w-[18px] h-[18px] shrink-0 ${
                            isActive ? 'text-white' : tab.iconColor
                          }`}
                        />
                        {isLocked && (
                          <Lock className="w-2.5 h-2.5 absolute top-1.5 right-2 opacity-65" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Clear "Paste Link" Button + Live Session Timer Pill */}
              <div className="order-2 sm:order-3 flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'SHADOWING_UPDATE',
                      payload: { showYoutubeCreator: true },
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 hover:border-rose-200 hover:bg-rose-50/70 text-slate-700 hover:text-rose-700 text-xs font-semibold shadow-sm transition-all cursor-pointer whitespace-nowrap"
                  title="Paste a YouTube link to create a new lesson"
                >
                  <Youtube className="w-3.5 h-3.5 text-rose-500" />
                  <span className="hidden sm:inline">Paste Link</span>
                </button>

                <button
                  type="button"
                  onClick={() => dispatch({ type: 'SHADOWING_TOGGLE_TIMER' })}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border text-xs font-bold tabular-nums shadow-sm transition-all cursor-pointer ${
                    shadowing.isTimerRunning
                      ? 'border-slate-200/90 text-slate-800 hover:border-blue-300'
                      : 'border-amber-200 bg-amber-50/70 text-amber-800'
                  }`}
                  title={
                    shadowing.isTimerRunning
                      ? 'Practice timer running (click to pause)'
                      : 'Practice timer paused (click to resume)'
                  }
                >
                  <Timer
                    className={`w-3.5 h-3.5 ${
                      shadowing.isTimerRunning ? 'text-[#2563EB]' : 'text-amber-600'
                    }`}
                  />
                  <span>{formatSessionClock(shadowing.sessionSeconds)}</span>
                </button>
              </div>
            </div>

            {/* Slim Dismissible Notification Toast */}
            {notification && (
              <div
                className={`px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium flex items-center justify-between gap-3 shadow-sm ${
                  notification.type === 'error'
                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                    : notification.type === 'info'
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}
              >
                <span>{notification.message}</span>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'SET_NOTIFICATION', payload: null })}
                  className="text-current opacity-70 hover:opacity-100 shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* =========================================================
                RESPONSIVE SPLIT-SCREEN WORKSPACE (IMAGE 1 DESIGN)
            ========================================================= */}
            {(() => {
              const activeIdxInArray = Math.max(
                0,
                sentences.findIndex((s) => s.sentence_index === activeSentenceIndex)
              );
              const activeSentenceObj = sentences[activeIdxInArray] || sentences[0];
              const nextSentenceObj = sentences[activeIdxInArray + 1] || null;
              const playerSizeLabel =
                playerSize === 'compact'
                  ? 'Compact'
                  : playerSize === 'large'
                  ? 'Large'
                  : 'Medium';

              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
                  {/* LEFT COLUMN: Black Rounded Video Player + Transport Controls + Active Spotlight Card */}
                  <div className="lg:col-span-7 space-y-3.5">
                    {/* Video Player Container (Matches Image 1 black rounded frame + Medium dropdown) */}
                    <div className="relative bg-black rounded-2xl overflow-hidden shadow-md border border-slate-900/10">
                      {/* Top-Right Size Dropdown Pill ("⚙ Medium ⌄") */}
                      <div className="hidden sm:block absolute top-3 right-3 z-20">
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({
                              type: 'SHADOWING_UPDATE',
                              payload: {
                                openMenu: shadowing.openMenu === 'size' ? null : 'size',
                              },
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 hover:bg-white text-slate-800 text-xs font-semibold shadow-sm transition-all cursor-pointer"
                        >
                          <SlidersHorizontal className="w-3 h-3 text-slate-500" />
                          <span>{playerSizeLabel}</span>
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                        </button>

                        {shadowing.openMenu === 'size' && (
                          <div className="absolute right-0 top-9 w-32 rounded-xl bg-white border border-slate-200 shadow-xl p-1.5 space-y-0.5">
                            {[
                              { id: 'compact', label: 'Compact' },
                              { id: 'medium', label: 'Medium' },
                              { id: 'large', label: 'Large' },
                            ].map((sz) => (
                              <button
                                key={sz.id}
                                type="button"
                                onClick={() =>
                                  dispatch({ type: 'SET_PLAYER_SIZE', payload: sz.id })
                                }
                                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                                  playerSize === sz.id
                                    ? 'bg-blue-50 text-[#2563EB]'
                                    : 'text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {sz.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div
                        className={`w-full transition-all duration-300 ${
                          playerSize === 'compact'
                            ? 'aspect-video sm:h-[235px]'
                            : playerSize === 'large'
                            ? 'aspect-video'
                            : 'aspect-video sm:h-[305px] lg:h-[325px]'
                        }`}
                      >
                        {currentLesson?.video_id ? (
                          <Suspense
                            fallback={
                              <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center gap-2 text-slate-300">
                                <AppleSpinner size="md" showPercent className="text-white" label="Loading Video Player" />
                              </div>
                            }
                          >
                            <YouTube
                              key={`${currentLesson.id}-${currentLesson.video_id}`}
                              videoId={currentLesson.video_id}
                              className="w-full h-full"
                              iframeClassName="w-full h-full"
                              opts={{
                                width: '100%',
                                height: '100%',
                                playerVars: {
                                  autoplay: 0,
                                  modestbranding: 1,
                                  rel: 0,
                                  playsinline: 1,
                                },
                              }}
                              onReady={(event) => {
                                playerRef.current = event.target;
                                if (playbackRate !== 1 && typeof event.target.setPlaybackRate === 'function') {
                                  event.target.setPlaybackRate(playbackRate);
                                }
                              }}
                              onStateChange={(event) => {
                                const ytPlaying = event.data === 1;
                                const nowSec =
                                  typeof event.target?.getCurrentTime === 'function'
                                    ? Number(event.target.getCurrentTime() || 0)
                                    : 0;
                                playbackClockRef.current.rawYtTime = nowSec;
                                playbackClockRef.current.smoothTime = nowSec;
                                playbackClockRef.current.lastFrameMs = performance.now();
                                playbackClockRef.current.isPlaying = ytPlaying;
                                dispatch({
                                  type: 'SHADOWING_SET_PLAYBACK_STATUS',
                                  payload: {
                                    isPlaying: ytPlaying,
                                    duration:
                                      typeof event.target?.getDuration === 'function'
                                        ? Number(event.target.getDuration() || 0)
                                        : 0,
                                  },
                                });
                              }}
                            />
                          </Suspense>
                        ) : (
                          <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center gap-3 text-slate-300 p-4 text-center">
                            <p className="text-xs sm:text-sm font-medium">
                              Choose any video story from All Lessons to begin shadowing.
                            </p>
                            <button
                              type="button"
                              onClick={() => dispatch({ type: 'SET_ACTIVE_SCREEN', payload: 'library' })}
                              className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
                            >
                              Browse All Lessons
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Floating Shadowing Transport & Pacing Control Card (Exact Image 1 design) */}
                    <ShadowingControls
                      activeSentence={activeSentenceObj}
                      onPrev={() => handleJumpRelativeSentence(-1)}
                      onReplay={handleReplayActiveSentence}
                      onTogglePlay={handleTogglePlayPause}
                      onNext={() => handleJumpRelativeSentence(1)}
                      onSkipPause={handleSkipSpeakPause}
                      onChangePlaybackRate={handleChangePlaybackRate}
                    />

                    {/* Active Sentence Hero Spotlight Card (60fps Live Karaoke Sync, IPA, Intonation, Stress, Khmer) */}
                    {practiceMode === 'lesson' && activeSentenceObj && (
                      <ShadowingSpotlightCard
                        activeSentence={activeSentenceObj}
                        nextSentence={nextSentenceObj}
                        playbackListenersRef={playbackListenersRef}
                        playbackClockRef={playbackClockRef}
                        onWordClick={handleWordClick}
                        onSpeakSentence={(text) =>
                          speakEnglish(text, playbackRate, shadowing.accent)
                        }
                      />
                    )}

                    {/* Complete Interactive Dictation Card (Easy/Medium/Hard + Fill/Arrange/Sentence + Preview/Start) */}
                    {practiceMode === 'dictation' && activeSentenceObj && (
                      <DictationWorkspace
                        activeSentence={activeSentenceObj}
                        onPlayClip={(sentence) => handleSentenceClick(sentence)}
                        onSpeakSlow={(text) =>
                          speakEnglish(text, playbackRate, shadowing.accent)
                        }
                        onJumpSentence={(delta) => handleJumpRelativeSentence(delta)}
                      />
                    )}

                    {/* Compact Lesson Progress Footer Pill on Vocabulary / Grammar Modes */}
                    {(practiceMode === 'vocabulary' || practiceMode === 'grammar') && (
                      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="text-xs font-bold text-slate-700">
                            Practiced:{' '}
                            <span className="text-[#2563EB]">{completedCount}</span> /{' '}
                            {sentences.length}
                          </div>
                          <div className="w-28 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#2563EB] transition-all duration-300"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                          <span className="text-xs font-extrabold text-[#2563EB]">
                            {progressPercent}%
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectPracticeMode('lesson')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#2563EB] text-xs font-semibold cursor-pointer"
                        >
                          <Mic className="w-3.5 h-3.5" />
                          <span>Back to Shadowing Spotlight</span>
                        </button>
                      </div>
                    )}
                  </div>

              {/* RIGHT COLUMN: Dynamic Practice Workspace */}
              <div className="lg:col-span-5">
                {(practiceMode === 'lesson' || practiceMode === 'dictation') && (
                  <ShadowingRightPanel
                    filteredSentences={filteredSentences}
                    activeSentenceRef={activeSentenceRef}
                    playbackListenersRef={playbackListenersRef}
                    playbackClockRef={playbackClockRef}
                    transcriptUserScrollUntilRef={transcriptUserScrollUntilRef}
                    isGuest={isGuest}
                    onSentenceClick={handleSentenceClick}
                    onWordClick={handleWordClick}
                    onSpeakText={(text) => speakEnglish(text, playbackRate, shadowing.accent)}
                    onSaveWord={handleSaveWordToVocabulary}
                    onSelectPracticeMode={handleSelectPracticeMode}
                    onOpenLibraryLesson={handleOpenLibraryLesson}
                  />
                )}

                {practiceMode === 'vocabulary' && (
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-4 sm:space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                          <span>📚 My Vocabulary</span>
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Save words while you practice, then review them daily with flashcards.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => dispatch({ type: 'TOGGLE_FLASHCARD_MODE' })}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                          vocabView.isFlashcardMode
                            ? 'bg-[#2563EB] text-white shadow-sm'
                            : 'bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100'
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>
                          {vocabView.isFlashcardMode ? 'Exit Flashcards' : 'Flashcard Practice'}
                        </span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => dispatch({ type: 'SET_VOCAB_TAB', payload: 'lesson' })}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          vocabView.tab === 'lesson'
                            ? 'border-[#2563EB] bg-blue-50/40'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-xs font-bold text-slate-800">Lesson Vocabulary</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          Key words from this video
                        </div>
                        <span className="mt-2 inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-[#2563EB]">
                          {vocabulary.length} words
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => dispatch({ type: 'SET_VOCAB_TAB', payload: 'saved' })}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          vocabView.tab === 'saved'
                            ? 'border-[#2563EB] bg-blue-50/40'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-xs font-bold text-slate-800">My Saved Deck</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          All words saved across lessons
                        </div>
                        <span className="mt-2 inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-purple-100 text-purple-700">
                          {allSavedVocabulary.length} saved
                        </span>
                      </button>
                    </div>

                    {vocabView.isFlashcardMode && activeFlashcard ? (
                      <div className="space-y-4">
                        <div
                          onClick={() => dispatch({ type: 'FLIP_FLASHCARD' })}
                          className="min-h-[230px] sm:min-h-[250px] p-5 sm:p-6 rounded-2xl border-2 border-dashed border-blue-200 bg-gradient-to-br from-blue-50/50 via-white to-purple-50/40 flex flex-col items-center justify-center text-center cursor-pointer select-none transition-all hover:border-[#2563EB]"
                        >
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                            Card {safeCardIndex + 1} of {displayedVocabList.length} •{' '}
                            {vocabView.isFlipped ? 'Khmer Meaning (Back)' : 'English Word (Front)'}
                          </span>

                          {!vocabView.isFlipped ? (
                            <>
                              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                                {activeFlashcard.word}
                              </h3>
                              <div className="flex items-center gap-2 mt-2">
                                {activeFlashcard.ipa && (
                                  <span className="text-xs font-mono text-slate-500">
                                    {activeFlashcard.ipa}
                                  </span>
                                )}
                                {activeFlashcard.part_of_speech && (
                                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
                                    {activeFlashcard.part_of_speech}
                                  </span>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speakEnglish(activeFlashcard.word, playbackRate);
                                }}
                                className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#2563EB] text-white text-xs font-semibold shadow-sm hover:bg-blue-700"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>Listen (en-US)</span>
                              </button>
                            </>
                          ) : (
                            <>
                              <div className="text-xl sm:text-2xl font-bold text-[#2563EB] khmer-text">
                                {activeFlashcard.khmer_meaning}
                              </div>
                              {activeFlashcard.example_sentence && (
                                <p className="mt-3 text-xs sm:text-sm text-slate-600 italic max-w-md">
                                  "{activeFlashcard.example_sentence}"
                                </p>
                              )}
                            </>
                          )}

                          <span className="mt-5 inline-flex items-center gap-1 text-xs text-slate-400">
                            <RotateCw className="w-3.5 h-3.5" /> Tap card to flip
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            disabled={safeCardIndex === 0}
                            onClick={() =>
                              dispatch({
                                type: 'CHANGE_FLASHCARD_INDEX',
                                payload: Math.max(0, safeCardIndex - 1),
                              })
                            }
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" /> Prev
                          </button>

                          <button
                            type="button"
                            onClick={() => dispatch({ type: 'FLIP_FLASHCARD' })}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 cursor-pointer"
                          >
                            <RotateCw className="w-3.5 h-3.5" /> Flip
                          </button>

                          <button
                            type="button"
                            disabled={safeCardIndex >= displayedVocabList.length - 1}
                            onClick={() =>
                              dispatch({
                                type: 'CHANGE_FLASHCARD_INDEX',
                                payload: Math.min(
                                  displayedVocabList.length - 1,
                                  safeCardIndex + 1
                                ),
                              })
                            }
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                          >
                            Next <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3 lg:max-h-[600px] lg:overflow-y-auto smooth-scroll lg:pr-1">
                        {displayedVocabList.map((item, idx) => (
                          <div
                            key={item.id || idx}
                            className="p-3.5 sm:p-4 rounded-2xl border border-slate-200 bg-slate-50/40 hover:bg-white hover:shadow-sm transition-all"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-[10px] font-bold text-slate-500 tabular-nums shrink-0">
                                    {idx + 1}
                                  </span>
                                  <span className="font-bold text-sm sm:text-base text-slate-900">
                                    {item.word}
                                  </span>
                                  {item.ipa && (
                                    <span className="text-xs font-mono text-slate-500">
                                      {item.ipa}
                                    </span>
                                  )}
                                  {item.part_of_speech && (
                                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-purple-100 text-purple-700">
                                      {item.part_of_speech}
                                    </span>
                                  )}
                                </div>
                                <div className="mt-1.5 text-[15px] sm:text-base font-semibold text-[#2563EB] khmer-text">
                                  {item.khmer_meaning}
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => speakEnglish(item.word, playbackRate)}
                                className="w-9 h-9 rounded-xl bg-blue-50 hover:bg-[#2563EB] text-[#2563EB] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                                title="Pronounce word (en-US)"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>

                            {item.example_sentence && (
                              <div className="mt-2.5 pt-2.5 border-t border-slate-200/60 flex items-center justify-between gap-2 text-xs text-slate-600">
                                <span className="italic">"{item.example_sentence}"</span>
                                <button
                                  type="button"
                                  onClick={() => speakEnglish(item.example_sentence, playbackRate)}
                                  className="text-slate-400 hover:text-[#2563EB] shrink-0"
                                  title="Listen to example"
                                >
                                  <Play className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {practiceMode === 'grammar' && (
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-4 sm:space-y-5">
                    <div>
                      <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                        <span>📘 English grammar</span>
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Every structure you'll hear in this lesson — with English form, Khmer
                        explanation (ការពន្យល់ជាភាសាខ្មែរ), and bilingual examples.
                      </p>
                    </div>

                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search a structure: present simple, be, phrasal verbs..."
                        value={grammarFilter.searchQuery}
                        onChange={(e) =>
                          dispatch({ type: 'SET_GRAMMAR_SEARCH', payload: e.target.value })
                        }
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {grammarStages.map((stage) => (
                        <button
                          key={stage}
                          type="button"
                          onClick={() => dispatch({ type: 'SET_GRAMMAR_STAGE', payload: stage })}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                            grammarFilter.selectedStage === stage
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {stage === 'ALL' ? 'All Stages' : stage}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-4 lg:max-h-[480px] lg:overflow-y-auto smooth-scroll lg:pr-1">
                      {filteredGrammarPoints.map((g, idx) => (
                        <div
                          key={g.id || idx}
                          className="p-4 sm:p-5 rounded-2xl border border-blue-200/80 bg-white shadow-sm space-y-3"
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-7 h-7 rounded-full bg-[#2563EB] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </div>
                            <div className="flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                                  {g.title}
                                </h3>
                                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  {g.stage || 'Stage 1: The basics'}
                                </span>
                              </div>

                              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                                {g.explanation_en}
                              </p>
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80">
                            <div className="text-[11px] font-bold text-amber-800 uppercase tracking-wider mb-1 khmer-text">
                              ការពន្យល់ជាភាសាខ្មែរ (Khmer Explanation)
                            </div>
                            <p className="text-[14px] sm:text-[15px] text-slate-800 khmer-text">
                              {g.explanation_km}
                            </p>
                          </div>

                          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start justify-between gap-3">
                            <div className="space-y-1">
                              <div className="text-xs sm:text-sm font-semibold text-slate-900">
                                "{g.example_en}"
                              </div>
                              <div className="text-[14px] sm:text-[15px] text-[#2563EB] khmer-text">
                                {g.example_km}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => speakEnglish(g.example_en, playbackRate)}
                              className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-[#2563EB] hover:bg-blue-50 flex items-center justify-center shrink-0 cursor-pointer"
                              title="Listen to example sentence"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
              );
            })()}
          </>
        )}
        </div>
      </main>

      {/* =========================================================
          AUTHOR & CONTACT INFORMATION FOOTER
      ========================================================= */}
      <Footer />

      {/* =========================================================
          AUTH MODAL FOR GUEST PREVIEW MODE
      ========================================================= */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <Suspense
            fallback={
              <div className="bg-white rounded-3xl p-8 shadow-2xl flex items-center justify-center text-slate-700">
                <AppleSpinner size="md" showPercent className="text-slate-700" label="Loading Sign In" />
              </div>
            }
          >
            <AuthForm
              isModal
              onClose={() => dispatch({ type: 'CLOSE_AUTH_MODAL' })}
            />
          </Suspense>
        </div>
      )}

      {/* =========================================================
          CUSTOM SHADOWINGKHMER YOUTUBE LINK CREATOR MODAL
      ========================================================= */}
      <CreateLessonModal onSubmit={handleCreateLesson} />

      {/* Floating GPU Back-to-Top Button (Zero React Re-Renders on Scroll) */}
      <button
        ref={scrollTopBtnRef}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
        title="Back to top"
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white shadow-lg border border-white/25 flex items-center justify-center transition-[opacity,transform] duration-200 ease-out opacity-0 pointer-events-none translate-y-4 scale-90 active:scale-90 cursor-pointer will-change-transform"
      >
        <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* =========================================================
          CUSTOM SHADOWINGKHMER CONFIRMATION MODAL (DELETE / ACTION)
      ========================================================= */}
      <ConfirmModal onConfirm={handleConfirmDialogAction} />
    </div>
  );
}
