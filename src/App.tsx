import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  CircleHelp,
  Moon,
  Search,
  Sun,
  User,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import questionsData from "./data/Last_DSA_Sheet_with_links.json";
import meta from "./data/meta.json";
import { Sidebar } from "./components/Sidebar";
import { MobileTabBar, MobileTopBar } from "./components/MobileNav";
import { MonthlyStreakCard } from "./components/MonthlyStreakCard";
import { QuestionList } from "./components/QuestionList";
import { FilterBar } from "./components/FilterBar";
import { DetailSheet } from "./components/DetailSheet";
import { AuthModal } from "./components/AuthModal";
import { ServerStatusPill } from "./components/ServerStatusPill";
import { TopicCard } from "./components/TopicCard";
import { CompletionOverview } from "./components/CompletionOverview";
import { AptitudeSection } from "./components/AptitudeSection";
import { SqlSection } from "./components/SqlSection";
import { TcsNqtSection } from "./components/TcsNqtSection";
import { InterviewSection } from "./components/InterviewSection";
import { LearningProgressContext } from "./context/LearningProgressContext";
import { MotivationCard } from "./motivation/MotivationCard";
import {
  analyzePerformance,
  createActivityEvent,
  readActivityLog,
  saveActivityLog,
  toLocalDateKey,
  type ActivityEvent,
} from "./motivation/motivationEngine";
import {
  PageHeader,
  ProgressBar,
  SegmentedControl,
} from "./components/ui";
import {
  getCurrentUser,
  logoutStudent,
  type AuthUser,
} from "./services/authService";
import {
  fetchAllProgress,
  markQuestionAttempted,
  markQuestionSolved,
  resetQuestionProgress,
  toFrontendStatus,
} from "./services/progressService";
import {
  clearLocalLearningState,
  createEmptyLearningState,
  fetchLearningProgress,
  readLocalLearningState,
  remoteToLearningState,
  saveLearningBatch,
  saveLearningItem,
  saveLocalLearningState,
  type CheckedMap,
  type LearningGroupMap,
  type LearningSection,
  type LearningState,
} from "./services/learningService";
import {
  fetchActivities,
  recordActivity,
  type BackendActivity,
} from "./services/activityService";
import {
  addBookmark as addRemoteBookmark,
  fetchBookmarks as fetchRemoteBookmarks,
  removeBookmark as removeRemoteBookmark,
} from "./services/bookmarkService";
import {
  fetchDashboard,
  type DashboardStats,
} from "./services/dashboardService";
import {
  getApiErrorMessage,
  getStoredAuthToken,
  parseApiError,
} from "./services/api";
import {
  getBackendStatus,
  subscribeBackendStatus,
  wakeUpBackend,
  type BackendStatus,
} from "./services/healthService";
import {
  DIFFICULTY_RANK,
  formatCategory,
  formatRelativeTime,
  getInitialStatus,
  MUST_DO,
  readStore,
  type PageId,
  type Question,
  type Status,
} from "./utils";

const ALL_QUESTIONS = questionsData as unknown as Question[];
const PAGE_STEP = 120;

export default function App() {
  const [page, setPage] = useState<PageId>("Overview");
  const [query, setQuery] = useState("");
  const [patternSearch, setPatternSearch] = useState("");
  const [category, setCategory] = useState("All topics");
  const [pattern, setPattern] = useState("All patterns");
  const [difficulty, setDifficulty] = useState("All levels");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [priorityOnly, setPriorityOnly] = useState(false);
  const [sort, setSort] = useState("number");
  const [visibleLimit, setVisibleLimit] = useState(PAGE_STEP);

  const [dark, setDark] = useState(() => localStorage.getItem("dsa-theme") !== "light");
  const [progress, setProgress] = useState<Record<string, Status>>(() =>
    readStore("dsa-progress", {})
  );
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>(() =>
    readStore("dsa-bookmarks", {})
  );
  const [activityLog, setActivityLog] = useState<ActivityEvent[]>(() => readActivityLog());
  const [learningState, setLearningState] = useState<LearningState>(() =>
    readLocalLearningState()
  );
  const [selected, setSelected] = useState<Question | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showAllTopicBars, setShowAllTopicBars] = useState(false);
  const [showAllPatternBars, setShowAllPatternBars] = useState(false);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [backendStatus, setBackendStatus] = useState<BackendStatus>(() =>
    getBackendStatus()
  );

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem("dsa-progress", JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    saveActivityLog(activityLog);
  }, [activityLog]);

  useEffect(() => {
    localStorage.setItem("dsa-bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    saveLocalLearningState(learningState);
  }, [learningState]);

  useEffect(() => {
    localStorage.setItem("dsa-theme", dark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", dark);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#0b0b0d" : "#ecece8");
  }, [dark]);

  // Global Cmd/Ctrl + K shortcut for search & Escape to collapse
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
        requestAnimationFrame(() => searchInputRef.current?.focus());
      } else if (e.key === "Escape" && searchOpen && !selected) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, selected]);

  // Collapse empty search bar when clicking outside
  useEffect(() => {
    if (!searchOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!searchWrapRef.current?.contains(e.target as Node) && !query.trim()) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [searchOpen, query]);

  // Reset pagination when filter set changes
  useEffect(() => {
    setVisibleLimit(PAGE_STEP);
  }, [page, category, pattern, difficulty, statusFilter, priorityOnly, query, sort]);

  const mapBackendActivity = (items: BackendActivity[]): ActivityEvent[] => {
    const mapped: ActivityEvent[] = [];
    for (const item of items) {
      const qId = Number(item.resourceId);
      if (!Number.isFinite(qId)) continue;
      if (item.type !== "question_solved" && item.type !== "question_attempted" && item.type !== "question_failed") {
        continue;
      }
      const dateObj = new Date(item.createdAt);
      mapped.push({
        questionId: qId,
        date: toLocalDateKey(dateObj),
        timestamp: dateObj.getTime(),
        type: item.type === "question_solved" ? "done" : "in_progress",
      });
    }
    return mapped;
  };

  const loadUserCloudData = async () => {
    try {
      setSyncError(null);
      const [
        remoteProgress,
        remoteBookmarks,
        remoteActivities,
        remoteDashboard,
        remoteLearning,
      ] = await Promise.all([
        fetchAllProgress(),
        fetchRemoteBookmarks(),
        fetchActivities({ limit: 100 }),
        fetchDashboard(ALL_QUESTIONS.length),
        fetchLearningProgress(),
      ]);

      const nextProgress: Record<string, Status> = {};
      for (const item of remoteProgress) {
        nextProgress[item.questionId] = toFrontendStatus(item.status);
      }

      const nextBookmarks: Record<string, boolean> = {};
      for (const item of remoteBookmarks) {
        nextBookmarks[item.questionId] = true;
      }

      setProgress(nextProgress);
      setBookmarks(nextBookmarks);
      setActivityLog(mapBackendActivity(remoteActivities));
      setDashboardStats(remoteDashboard);
      setLearningState(remoteToLearningState(remoteLearning));
    } catch (err) {
      const info = parseApiError(err, "Could not sync data from the server.");
      if (info.status === 401) {
        setAuthUser(null);
        setDashboardStats(null);
        setSyncError("Your session could not be verified. Please sign in again.");
      } else {
        setSyncError(info.message);
      }
    }
  };

  const restoreSession = async (isActive = () => true) => {
    try {
      const user = await getCurrentUser();
      if (!isActive()) return;
      setAuthUser(user);
      await loadUserCloudData();
    } catch {
      // Not signed in: keep local mode working smoothly
    }
  };

  // Wake backend on initial load (Render cold start) and restore session in parallel when a token exists
  useEffect(() => {
    let active = true;
    const unsubscribe = subscribeBackendStatus(setBackendStatus);
    const hasStoredToken = Boolean(getStoredAuthToken());

    if (hasStoredToken) {
      void restoreSession(() => active);
    }

    wakeUpBackend().then((isReady) => {
      if (!active || !isReady || hasStoredToken) return;
      void restoreSession(() => active);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const handleRetryConnection = () => {
    void wakeUpBackend().then((isReady) => {
      if (isReady && !authUser) {
        void restoreSession();
      }
    });
  };

  const handleAuthenticated = (user: AuthUser) => {
    setAuthUser(user);
    void loadUserCloudData();
  };

  const handleLogout = async () => {
    await logoutStudent();
    setAuthUser(null);
    setDashboardStats(null);
    setSyncError(null);
    setProgress({});
    setBookmarks({});
    setActivityLog([]);
    setLearningState(createEmptyLearningState());
    localStorage.removeItem("dsa-progress");
    localStorage.removeItem("dsa-bookmarks");
    clearLocalLearningState();
    saveActivityLog([]);
  };

    const refreshDashboardSilently = useCallback(() => {
      if (!authUser) return;
      fetchDashboard(ALL_QUESTIONS.length)
        .then(setDashboardStats)
        .catch(() => { });
  }, [authUser]);

  const getLearningGroupMap = useCallback(
    <S extends LearningSection>(section: S, group: LearningGroupMap[S]): CheckedMap => {
      const sectionData = learningState[section] as Record<string, CheckedMap>;
      return sectionData[group] ?? {};
    },
    [learningState]
  );

  const toggleLearningItem = useCallback(
    <S extends LearningSection>(
      section: S,
      group: LearningGroupMap[S],
      itemId: string
    ) => {
      const sectionData = learningState[section] as Record<string, CheckedMap>;
      const nextDone = !sectionData[group]?.[itemId];

      setLearningState((prev) => {
        const prevSection = prev[section] as Record<string, CheckedMap>;
        const prevGroup = { ...(prevSection[group] ?? {}) };
        if (nextDone) {
          prevGroup[itemId] = true;
        } else {
          delete prevGroup[itemId];
        }
        return {
          ...prev,
          [section]: {
            ...prevSection,
            [group]: prevGroup,
          },
        };
      });

      if (authUser) {
        saveLearningItem({ section, group, itemId, done: nextDone })
          .then(refreshDashboardSilently)
          .catch((err) =>
            setSyncError(getApiErrorMessage(err, "Failed to save learning progress."))
          );
      }
    },
    [learningState, authUser, refreshDashboardSilently]
  );

  const setManyLearningItems = useCallback(
    <S extends LearningSection>(
      section: S,
      group: LearningGroupMap[S],
      itemIds: string[],
      done: boolean
    ) => {
      if (!itemIds.length) return;

      setLearningState((prev) => {
        const prevSection = prev[section] as Record<string, CheckedMap>;
        const prevGroup = { ...(prevSection[group] ?? {}) };
        for (const id of itemIds) {
          if (done) {
            prevGroup[id] = true;
          } else {
            delete prevGroup[id];
          }
        }
        return {
          ...prev,
          [section]: {
            ...prevSection,
            [group]: prevGroup,
          },
        };
      });

      if (authUser) {
        saveLearningBatch(
          itemIds.map((itemId) => ({ section, group, itemId, done }))
        )
          .then(refreshDashboardSilently)
          .catch((err) =>
            setSyncError(getApiErrorMessage(err, "Failed to save learning progress."))
          );
      }
    },
    [authUser, refreshDashboardSilently]
  );

  const learningContextValue = useMemo(
    () => ({
      state: learningState,
      getGroupMap: getLearningGroupMap,
      toggleItem: toggleLearningItem,
      setManyItems: setManyLearningItems,
    }),
    [learningState, getLearningGroupMap, toggleLearningItem, setManyLearningItems]
  );

  const getStatus = (q: { id: number; initialStatus: string | null }): Status =>
    progress[String(q.id)] || getInitialStatus(q as Question);

  const setQStatus = (id: number, next: Status) => {
    const q = ALL_QUESTIONS.find((item) => item.id === id);
    if (!q || getStatus(q) === next) return;
    setProgress((prev) => ({ ...prev, [String(id)]: next }));
    setActivityLog((prev) => [...prev, createActivityEvent(id, next)]);

    if (authUser) {
      if (next === "Done") {
        markQuestionSolved({
          questionId: id,
          topic: q.category,
          difficulty: q.difficulty,
        })
          .then(refreshDashboardSilently)
          .catch((err) => setSyncError(getApiErrorMessage(err, "Failed to save progress.")));
      } else if (next === "In Progress") {
        markQuestionAttempted({
          questionId: id,
          topic: q.category,
          difficulty: q.difficulty,
        })
          .then(refreshDashboardSilently)
          .catch((err) => setSyncError(getApiErrorMessage(err, "Failed to save attempt.")));
      } else {
        resetQuestionProgress(id)
          .then(refreshDashboardSilently)
          .catch((err) => setSyncError(getApiErrorMessage(err, "Failed to reset question.")));
      }
    }
  };

  const toggleDone = (q: Question) => {
    const isDone = getStatus(q) === "Done";
    setQStatus(q.id, isDone ? "Not Started" : "Done");
  };

  const toggleBookmark = (id: number) => {
    const key = String(id);
    const willSave = !bookmarks[key];
    setBookmarks((prev) => ({ ...prev, [key]: willSave }));

    if (authUser) {
      const request = willSave ? addRemoteBookmark(id) : removeRemoteBookmark(id);
      request
        .then(refreshDashboardSilently)
        .catch((err) => setSyncError(getApiErrorMessage(err, "Failed to update bookmark.")));
    }
  };

  const resetFilters = () => {
    setCategory("All topics");
    setPattern("All patterns");
    setDifficulty("All levels");
    setStatusFilter("All statuses");
    setPriorityOnly(false);
    setQuery("");
  };

  const navigate = (nextPage: PageId) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Core statistics
  const metrics = useMemo(
    () => analyzePerformance(ALL_QUESTIONS, getStatus, activityLog),
    [progress, activityLog]
  );

  const savedCount = useMemo(
    () => ALL_QUESTIONS.filter((q) => bookmarks[String(q.id)]).length,
    [bookmarks]
  );

  // Topic progress stats
  const topicStats = useMemo(() => {
    return meta.categories.map((cat) => {
      const items = ALL_QUESTIONS.filter((q) => q.category === cat);
      const solved = items.filter((q) => getStatus(q) === "Done").length;
      return {
        key: cat,
        label: formatCategory(cat),
        total: items.length,
        solved,
        pct: items.length ? Math.round((solved / items.length) * 100) : 0,
      };
    });
  }, [progress]);

  // Topic progress stats sorted by completion percentage for Overview bars
  const rankedTopicStats = useMemo(() => {
    return [...topicStats].sort((a, b) => {
      if (b.pct !== a.pct) return b.pct - a.pct;
      if (b.solved !== a.solved) return b.solved - a.solved;
      return b.total - a.total;
    });
  }, [topicStats]);

  // Pattern progress stats
  const patternStats = useMemo(() => {
    return meta.patterns.map((pat) => {
      const items = ALL_QUESTIONS.filter((q) => q.pattern === pat);
      const solved = items.filter((q) => getStatus(q) === "Done").length;
      return {
        key: pat,
        label: pat,
        total: items.length,
        solved,
        pct: items.length ? Math.round((solved / items.length) * 100) : 0,
      };
    });
  }, [progress]);

  const rankedPatternStats = useMemo(() => {
    return [...patternStats].sort((a, b) => {
      if (b.pct !== a.pct) return b.pct - a.pct;
      if (b.solved !== a.solved) return b.solved - a.solved;
      return b.total - a.total;
    });
  }, [patternStats]);

  const filteredPatterns = useMemo(() => {
    const s = patternSearch.trim().toLowerCase();
    if (!s) return patternStats;
    return patternStats.filter((p) => p.label.toLowerCase().includes(s));
  }, [patternStats, patternSearch]);

  // Last 7 days activity chart computed from real activityLog
  const weeklyChartData = useMemo(() => {
    const counts = new Map<string, number>();
    for (const event of activityLog) {
      if (event.type !== "done") continue;
      counts.set(event.date, (counts.get(event.date) || 0) + 1);
    }
    const result: Array<{ day: string; solved: number }> = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const key = toLocalDateKey(d);
      result.push({
        day: d.toLocaleDateString(undefined, { weekday: "short" }),
        solved: counts.get(key) || 0,
      });
    }
    return result;
  }, [activityLog]);

  const hasChartActivity = weeklyChartData.some((d) => d.solved > 0);

  // Unique recently solved questions (latest completion per question, currently Done)
  const lastSolved = useMemo(() => {
    const byId = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
    const seen = new Set<number>();
    const results: Array<{ event: ActivityEvent; question: Question }> = [];

    const sorted = [...activityLog].sort((a, b) => b.timestamp - a.timestamp);
    for (const event of sorted) {
      if (event.type !== "done") continue;
      if (seen.has(event.questionId)) continue;
      const question = byId.get(event.questionId);
      if (!question || getStatus(question) !== "Done") continue;
      seen.add(event.questionId);
      results.push({ event, question });
      if (results.length >= 5) break;
    }

    return results;
  }, [activityLog, progress]);

  // Pick up preview questions for Overview
  const previewQuestions = useMemo(() => {
    const inProg = ALL_QUESTIONS.filter((q) => getStatus(q) === "In Progress");
    const nextTodo = ALL_QUESTIONS.filter((q) => getStatus(q) === "Not Started");
    return [...inProg, ...nextTodo].slice(0, 5);
  }, [progress]);

  // Filtered library rows
  const filteredQuestions = useMemo(() => {
    let list = [...ALL_QUESTIONS];
    if (page === "Bookmarks") list = list.filter((q) => bookmarks[String(q.id)]);
    if (page === "Revision") list = list.filter((q) => getStatus(q) === "In Progress");
    if (category !== "All topics") list = list.filter((q) => q.category === category);
    if (pattern !== "All patterns") list = list.filter((q) => q.pattern === pattern);
    if (difficulty !== "All levels") list = list.filter((q) => q.difficulty === difficulty);
    if (statusFilter !== "All statuses") list = list.filter((q) => getStatus(q) === statusFilter);
    if (priorityOnly) list = list.filter((q) => q.priority === MUST_DO);

    if (query.trim()) {
      const s = query.trim().toLowerCase();
      list = list.filter((q) =>
        [q.title, q.category, q.pattern, q.source, String(q.id)].some((val) =>
          (val || "").toLowerCase().includes(s)
        )
      );
    }

    if (sort === "title") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "difficulty") {
      list.sort((a, b) => (DIFFICULTY_RANK[a.difficulty] ?? 9) - (DIFFICULTY_RANK[b.difficulty] ?? 9));
    } else {
      list.sort((a, b) => a.id - b.id);
    }

    return list;
  }, [page, category, pattern, difficulty, statusFilter, priorityOnly, query, sort, progress, bookmarks]);

  const isLibraryView =
    page === "All questions" || page === "Bookmarks" || page === "Revision";

  const chartAccent = dark ? "#2997ff" : "#0071e3";

  return (
    <MotionConfig reducedMotion="user">
        <LearningProgressContext.Provider value={learningContextValue}>
          <div className={dark ? "app dark" : "app"}>
            {/* Desktop Sidebar */}
            <Sidebar
              page={page}
              onNavigate={navigate}
              savedCount={savedCount}
              revisionCount={metrics.inProgressCount}
              questions={ALL_QUESTIONS}
              getStatus={getStatus}
              activityLog={activityLog}
            />

            {/* Mobile Native Top Bar */}
            <MobileTopBar
              page={page}
              onNavigate={navigate}
              query={query}
              onQueryChange={setQuery}
              dark={dark}
              onToggleTheme={() => setDark((d) => !d)}
              isSignedIn={Boolean(authUser)}
              onOpenAuth={() => setAuthOpen(true)}
            />

            <div className="main">
              {/* Minimal Floating Actions (no nav bar, no borders) */}
              <div className="floating-actions" ref={searchWrapRef}>
                <AnimatePresence initial={false}>
                  {(searchOpen || query.trim().length > 0) && (
                    <motion.div
                      className="floating-search-field"
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 240, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <input
                        ref={searchInputRef}
                        type="text"
                        placeholder="Search questions..."
                        aria-label="Search questions"
                        value={query}
                        onChange={(e) => {
                          const value = e.target.value;
                          setQuery(value);
                          if (
                            value.trim() &&
                            page !== "All questions" &&
                            page !== "Bookmarks" &&
                            page !== "Revision"
                          ) {
                            setPage("All questions");
                          }
                        }}
                      />
                      {query && (
                        <button
                          type="button"
                          className="search-clear"
                          aria-label="Clear search"
                          onClick={() => {
                            setQuery("");
                            searchInputRef.current?.focus();
                          }}
                        >
                          <X size={11} strokeWidth={2.5} />
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  className="floating-icon-btn"
                  aria-label={searchOpen ? "Close search" : "Search questions"}
                  title="Search (⌘K)"
                  onClick={() => {
                    if (searchOpen && !query.trim()) {
                      setSearchOpen(false);
                    } else {
                      setSearchOpen(true);
                      requestAnimationFrame(() => searchInputRef.current?.focus());
                    }
                  }}
                >
                  <Search size={18} strokeWidth={1.85} />
                </button>

                <button
                  type="button"
                  className="floating-icon-btn"
                  aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                  title={dark ? "Light mode" : "Dark mode"}
                  onClick={() => setDark((d) => !d)}
                >
                  {dark ? <Sun size={18} strokeWidth={1.85} /> : <Moon size={18} strokeWidth={1.85} />}
                </button>

                <button
                  type="button"
                  className={`floating-icon-btn${authUser ? " is-signed-in" : ""}`}
                  aria-label={authUser ? `Account (${authUser.name})` : "Sign in"}
                  title={authUser ? `Signed in as ${authUser.name}` : "Sign in to sync"}
                  onClick={() => setAuthOpen(true)}
                >
                  <User size={18} strokeWidth={1.85} />
                  {authUser && <span className="account-dot" aria-hidden="true" />}
                </button>
              </div>

              {/* Main Content Canvas */}
              <main className="content">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={page}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* ================= OVERVIEW ================= */}
                    {page === "Overview" && (
                      <>
                        {/* Clean Topic Completion Breakdown + Full-Width Progress Bar */}
                        <CompletionOverview
                          totalQuestions={ALL_QUESTIONS.length}
                          doneCount={metrics.doneCount}
                          inProgressCount={metrics.inProgressCount}
                          completionPct={metrics.completionPct}
                          topics={topicStats}
                          dark={dark}
                          onSelectTopic={(topicKey) => {
                            if (authUser) {
                              recordActivity({
                                type: "topic_visited",
                                resourceId: topicKey,
                                topic: topicKey,
                              }).catch(() => { });
                            }
                            setCategory(topicKey);
                            setPattern("All patterns");
                            navigate("All questions");
                          }}
                        />

                        {/* Mobile-only calm motivation insight */}
                        <div className="mobile-motivation">
                          <MotivationCard
                            questions={ALL_QUESTIONS}
                            getStatus={getStatus}
                            activityLog={activityLog}
                          />
                        </div>

                        {/* Two-column Open Activity & Calendar Split */}
                        <section className="overview-split">
                          <div className="overview-col">
                            <div className="section-head">
                              <div>
                                <h2>Activity</h2>
                                <p>Your recent pace and question updates.</p>
                              </div>
                              {metrics.inProgressCount > 0 && (
                                <button
                                  type="button"
                                  className="link-action"
                                  onClick={() => navigate("Revision")}
                                >
                                  {metrics.inProgressCount} to revisit
                                  <ArrowUpRight size={14} />
                                </button>
                              )}
                            </div>

                            <div className="progress-legend">
                              <span>
                                <i className="legend-dot green" />
                                {metrics.doneCount} completed
                              </span>
                              <span>
                                <i className="legend-dot amber" />
                                {metrics.inProgressCount} in progress
                              </span>
                              <span>
                                <i className="legend-dot" />
                                {ALL_QUESTIONS.length - metrics.doneCount - metrics.inProgressCount} remaining
                              </span>
                            </div>

                            <div className="chart-block">
                              <div className="chart-caption">
                                <span>Last 7 days</span>
                                <small className="tabular">
                                  {hasChartActivity
                                    ? `${metrics.completedLast7Days} solved`
                                    : "Updates live as you solve"}
                                </small>
                              </div>
                              <ResponsiveContainer width="100%" height={148}>
                                <AreaChart
                                  data={weeklyChartData}
                                  margin={{ top: 8, right: 6, left: 6, bottom: 0 }}
                                >
                                  <defs>
                                    <linearGradient id="appleFill" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="0%" stopColor={chartAccent} stopOpacity={dark ? 0.28 : 0.2} />
                                      <stop offset="100%" stopColor={chartAccent} stopOpacity={0} />
                                    </linearGradient>
                                  </defs>
                                  <XAxis
                                    dataKey="day"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: dark ? "#6e6e73" : "#8e8e93", fontSize: 12 }}
                                  />
                                  <YAxis hide allowDecimals={false} domain={[0, (max: number) => Math.max(4, max + 1)]} />
                                  <Tooltip
                                    cursor={{ stroke: dark ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.14)", strokeDasharray: "3 3" }}
                                    contentStyle={{
                                      background: dark ? "#1c1c1f" : "#f2f2ee",
                                      border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(24,24,22,0.12)"}`,
                                      borderRadius: 10,
                                      color: dark ? "#f5f5f7" : "#1c1c1a",
                                      fontSize: 13,
                                      boxShadow: "0 6px 24px rgba(0,0,0,0.12)",
                                    }}
                                    labelStyle={{ color: dark ? "#9d9da4" : "#5c5c57", fontWeight: 500, marginBottom: 2 }}
                                    itemStyle={{ color: chartAccent, fontWeight: 600 }}
                                  />
                                  <Area
                                    type="monotone"
                                    dataKey="solved"
                                    name="Solved"
                                    stroke={chartAccent}
                                    strokeWidth={2}
                                    fill="url(#appleFill)"
                                    activeDot={{ r: 4, strokeWidth: 0, fill: chartAccent }}
                                  />
                                </AreaChart>
                              </ResponsiveContainer>
                            </div>

                            {lastSolved.length > 0 && (
                              <div className="recent-activity-block" aria-label="Recently solved questions">
                                <div className="recent-activity-label">Last solved</div>
                                <div className="recent-activity-list">
                                  {lastSolved.map(({ event, question }) => (
                                    <button
                                      key={question.id}
                                      type="button"
                                      className="activity-row"
                                      onClick={() => setSelected(question)}
                                    >
                                      <span className="activity-dot done" aria-hidden="true" />
                                      <span className="activity-main">
                                        <span className="activity-title">{question.title}</span>
                                        <span className="activity-topic">{formatCategory(question.category)}</span>
                                      </span>
                                      <span className="activity-meta">
                                        {formatRelativeTime(event.timestamp)}
                                      </span>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="overview-col">
                            <MonthlyStreakCard
                              activityLog={activityLog}
                              currentStreak={metrics.currentStreak}
                              longestStreak={metrics.longestStreak}
                            />
                          </div>
                        </section>

                        {/* Topic Progress — Minimal Graduated Progress Bars */}
                        <section className="open-section">
                          <div className="section-head">
                            <div>
                              <h2>Topic progress</h2>
                              <p>{meta.categories.length} core categories from your workbook.</p>
                            </div>
                            <button
                              type="button"
                              className="link-action"
                              onClick={() => navigate("Topics")}
                            >
                              All topics
                              <ArrowUpRight size={14} />
                            </button>
                          </div>

                          <div className="tp-bar-list" aria-label="Topic progress bars">
                            {(showAllTopicBars ? rankedTopicStats : rankedTopicStats.slice(0, 6)).map((t, idx) => {
                              const tier =
                                t.solved === 0
                                  ? "tier-0"
                                  : idx === 0
                                    ? "tier-1"
                                    : idx <= 2 || t.pct >= 35
                                      ? "tier-2"
                                      : "tier-3";

                              return (
                                <button
                                  key={t.key}
                                  type="button"
                                  className={`tp-bar-row ${tier}`}
                                  title={`${t.label}: ${t.solved} of ${t.total} solved (${t.pct}%)`}
                                  onClick={() => {
                                    setCategory(t.key);
                                    setPattern("All patterns");
                                    navigate("All questions");
                                  }}
                                >
                                  <div className="tp-bar-head">
                                    <span className="tp-bar-label">
                                      <span className="tp-bar-dot" aria-hidden="true" />
                                      <span className="tp-bar-name">{t.label}</span>
                                    </span>
                                    <span className="tp-bar-pct tabular">{t.pct}%</span>
                                  </div>
                                  <div
                                    className="tp-bar-track"
                                    role="progressbar"
                                    aria-valuenow={t.pct}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-label={`${t.label} progress`}
                                  >
                                    <span
                                      className="tp-bar-fill"
                                      style={{ width: `${t.pct}%` }}
                                    />
                                  </div>
                                </button>
                              );
                            })}
                          </div>

                          {rankedTopicStats.length > 6 && (
                            <button
                              type="button"
                              className="tp-expand-btn"
                              onClick={() => setShowAllTopicBars((prev) => !prev)}
                            >
                              {showAllTopicBars
                                ? "Show less"
                                : `Show all ${rankedTopicStats.length} topics`}
                            </button>
                          )}
                        </section>

                        {/* Pattern Progress — Minimal Graduated Progress Bars */}
                        <section className="open-section">
                          <div className="section-head">
                            <div>
                              <h2>Pattern progress</h2>
                              <p>Problem-solving techniques with the strongest coverage.</p>
                            </div>
                            <button
                              type="button"
                              className="link-action"
                              onClick={() => navigate("Patterns")}
                            >
                              All {meta.patterns.length} patterns
                              <ArrowUpRight size={14} />
                            </button>
                          </div>

                          <div className="tp-bar-list" aria-label="Pattern progress bars">
                            {(showAllPatternBars ? rankedPatternStats : rankedPatternStats.slice(0, 6)).map((p, idx) => {
                              const tier =
                                p.solved === 0
                                  ? "tier-0"
                                  : idx === 0
                                    ? "tier-1"
                                    : idx <= 2 || p.pct >= 35
                                      ? "tier-2"
                                      : "tier-3";

                              return (
                                <button
                                  key={p.key}
                                  type="button"
                                  className={`tp-bar-row ${tier}`}
                                  title={`${p.label}: ${p.solved} of ${p.total} solved (${p.pct}%)`}
                                  onClick={() => {
                                    setPattern(p.key);
                                    setCategory("All topics");
                                    navigate("All questions");
                                  }}
                                >
                                  <div className="tp-bar-head">
                                    <span className="tp-bar-label">
                                      <span className="tp-bar-dot" aria-hidden="true" />
                                      <span className="tp-bar-name">{p.label}</span>
                                    </span>
                                    <span className="tp-bar-pct tabular">{p.pct}%</span>
                                  </div>
                                  <div
                                    className="tp-bar-track"
                                    role="progressbar"
                                    aria-valuenow={p.pct}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-label={`${p.label} progress`}
                                  >
                                    <span
                                      className="tp-bar-fill"
                                      style={{ width: `${p.pct}%` }}
                                    />
                                  </div>
                                </button>
                              );
                            })}
                          </div>

                          {rankedPatternStats.length > 6 && (
                            <button
                              type="button"
                              className="tp-expand-btn"
                              onClick={() => setShowAllPatternBars((prev) => !prev)}
                            >
                              {showAllPatternBars
                                ? "Show less"
                                : `Show all ${rankedPatternStats.length} patterns`}
                            </button>
                          )}
                        </section>

                        {/* Up Next / Continue Practicing */}
                        <section className="open-section">
                          <div className="section-head">
                            <div>
                              <h2>Continue practicing</h2>
                              <p>
                                {metrics.inProgressCount > 0
                                  ? "Start with items marked for revision, then move forward."
                                  : "Pick up with the next unsolved questions in your sheet."}
                              </p>
                            </div>
                            <button
                              type="button"
                              className="link-action"
                              onClick={() => navigate("All questions")}
                            >
                              Open library
                              <ArrowUpRight size={14} />
                            </button>
                          </div>

                          <QuestionList
                            rows={previewQuestions}
                            getStatus={getStatus}
                            bookmarks={bookmarks}
                            onToggleDone={toggleDone}
                            onBookmark={toggleBookmark}
                            onOpen={setSelected}
                          />
                        </section>
                      </>
                    )}

                    {/* ================= TOPICS ================= */}
                    {page === "Topics" && (
                      <>
                        <PageHeader
                          eyebrow="Learning Paths"
                          title="Explore topics"
                          description={`${meta.categories.length} curated editorial paths covering all ${ALL_QUESTIONS.length} questions — ${metrics.doneCount} solved (${metrics.completionPct}%).`}
                        />

                        <div className="editorial-topic-grid" aria-label="DSA topic paths">
                          {topicStats.map((t, idx) => (
                            <TopicCard
                              key={t.key}
                              categoryKey={t.key}
                              index={idx}
                              total={t.total}
                              solved={t.solved}
                              dark={dark}
                              onClick={() => {
                                setCategory(t.key);
                                setPattern("All patterns");
                                navigate("All questions");
                              }}
                            />
                          ))}
                        </div>
                      </>
                    )}

                    {/* ================= PATTERNS ================= */}
                    {page === "Patterns" && (
                      <>
                        <PageHeader
                          eyebrow="Techniques"
                          title="Patterns"
                          description={`${meta.patterns.length} reusable problem-solving patterns grouped from your sheet.`}
                        />

                        <div className="pattern-search-row">
                          <div className="search-pill">
                            <Search size={14} />
                            <input
                              type="text"
                              placeholder="Filter patterns..."
                              aria-label="Filter patterns"
                              value={patternSearch}
                              onChange={(e) => setPatternSearch(e.target.value)}
                            />
                            {patternSearch && (
                              <button
                                type="button"
                                className="search-clear"
                                aria-label="Clear pattern search"
                                onClick={() => setPatternSearch("")}
                              >
                                <X size={11} strokeWidth={2.5} />
                              </button>
                            )}
                          </div>
                          <span className="subtle-link tabular" style={{ cursor: "default" }}>
                            {filteredPatterns.length} patterns
                          </span>
                        </div>

                        <div className="pattern-grid">
                          {filteredPatterns.map((p) => (
                            <button
                              key={p.key}
                              type="button"
                              className="pattern-row"
                              onClick={() => {
                                setPattern(p.key);
                                setCategory("All topics");
                                navigate("All questions");
                              }}
                            >
                              <div className="pattern-row-top">
                                <span className="pattern-row-name">{p.label}</span>
                                <span className="pattern-row-right">
                                  {p.solved}/{p.total}
                                  <ArrowUpRight size={14} className="pattern-row-arrow" />
                                </span>
                              </div>
                              <ProgressBar value={p.pct} variant="thin" />
                            </button>
                          ))}
                        </div>
                      </>
                    )}

                    {/* ================= APTITUDE ================= */}
                    {page === "Aptitude" && <AptitudeSection />}

                    {/* ================= SQL ================= */}
                    {page === "SQL" && <SqlSection />}

                    {/* ================= TCS NQT ================= */}
                    {page === "TCS NQT" && <TcsNqtSection dark={dark} />}

                    {/* ================= INTERVIEWS ================= */}
                    {page === "Interviews" && <InterviewSection dark={dark} />}

                    {/* ================= LIBRARY / BOOKMARKS / REVISION ================= */}
                    {isLibraryView && (
                      <>
                        <div className="library-header-row">
                          <div className="page-header-copy">
                            <div className="page-eyebrow">Question Library</div>
                            <h1
                              style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "var(--fs-h1)",
                                fontWeight: 600,
                                lineHeight: 1.1,
                                letterSpacing: "-0.032em",
                                margin: 0,
                              }}
                            >
                              {page === "All questions" ? "Library" : page}
                            </h1>
                          </div>

                          <SegmentedControl<PageId>
                            ariaLabel="Library view"
                            layoutId="library-view-thumb"
                            value={page}
                            onChange={(next) => navigate(next)}
                            items={[
                              { id: "All questions", label: "All", count: ALL_QUESTIONS.length },
                              { id: "Bookmarks", label: "Saved", count: savedCount },
                              { id: "Revision", label: "Revision", count: metrics.inProgressCount },
                            ]}
                          />
                        </div>

                        <FilterBar
                          categories={meta.categories}
                          patterns={meta.patterns}
                          category={category}
                          onCategoryChange={setCategory}
                          pattern={pattern}
                          onPatternChange={setPattern}
                          difficulty={difficulty}
                          onDifficultyChange={setDifficulty}
                          statusFilter={statusFilter}
                          onStatusFilterChange={setStatusFilter}
                          priorityOnly={priorityOnly}
                          onPriorityOnlyChange={setPriorityOnly}
                          sort={sort}
                          onSortChange={setSort}
                          query={query}
                          onQueryChange={setQuery}
                          onReset={resetFilters}
                          totalFiltered={filteredQuestions.length}
                        />

                        {filteredQuestions.length > 0 ? (
                          <>
                            <QuestionList
                              rows={filteredQuestions.slice(0, visibleLimit)}
                              getStatus={getStatus}
                              bookmarks={bookmarks}
                              onToggleDone={toggleDone}
                              onBookmark={toggleBookmark}
                              onOpen={setSelected}
                            />

                            {filteredQuestions.length > visibleLimit && (
                              <div className="load-more-row">
                                <button
                                  type="button"
                                  className="load-more-btn"
                                  onClick={() => setVisibleLimit((prev) => prev + PAGE_STEP)}
                                >
                                  Show more ({filteredQuestions.length - visibleLimit} remaining)
                                </button>
                                <button
                                  type="button"
                                  className="subtle-link"
                                  onClick={() => setVisibleLimit(filteredQuestions.length)}
                                >
                                  Show all
                                </button>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="empty-state">
                            <CircleHelp size={30} strokeWidth={1.5} />
                            <h3>
                              {page === "Bookmarks"
                                ? "No bookmarks yet"
                                : page === "Revision"
                                  ? "Nothing queued for revision"
                                  : "No matching questions"}
                            </h3>
                            <p>
                              {page === "Bookmarks"
                                ? "Bookmark questions from the library to keep them handy here."
                                : page === "Revision"
                                  ? "Mark any question as Revisit in its details sheet to track it here."
                                  : "Try broadening your search or clearing active filters."}
                            </p>
                            {(category !== "All topics" ||
                              pattern !== "All patterns" ||
                              difficulty !== "All levels" ||
                              statusFilter !== "All statuses" ||
                              priorityOnly ||
                              query.trim()) && (
                                <button type="button" className="link-action" onClick={resetFilters}>
                                  Reset filters
                                </button>
                              )}
                          </div>
                        )}
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </main>
            </div>

            {/* Native Mobile Bottom Tab Bar */}
            <MobileTabBar
              page={page}
              onNavigate={navigate}
              savedCount={savedCount}
              revisionCount={metrics.inProgressCount}
            />

            {/* Slide-over Question Detail Sheet */}
            <DetailSheet
              question={selected}
              status={selected ? getStatus(selected) : "Not Started"}
              isBookmarked={selected ? !!bookmarks[String(selected.id)] : false}
              onStatusChange={setQStatus}
              onToggleBookmark={toggleBookmark}
              onClose={() => setSelected(null)}
            />

            {/* Slide-over Account & Sync Sheet */}
            <AuthModal
              open={authOpen}
              user={authUser}
              dashboard={dashboardStats}
              syncError={syncError}
              onClose={() => setAuthOpen(false)}
              onAuthenticated={handleAuthenticated}
              onLogout={handleLogout}
            />

            {/* Minimal Floating Backend Connection Pill */}
            <ServerStatusPill
              status={backendStatus}
              onRetry={handleRetryConnection}
            />
      </div>
    </LearningProgressContext.Provider>
    </MotionConfig >
  );
}
