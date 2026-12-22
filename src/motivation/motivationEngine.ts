export type QuestionStatus = "Not Started" | "In Progress" | "Done";

export type QuestionSummary = {
  id: number;
  priority: string | null;
  initialStatus: string | null;
};

export type ActivityEventType = "done" | "in_progress" | "reset";

export type ActivityEvent = {
  questionId: number;
  date: string; // Local calendar date: YYYY-MM-DD
  timestamp: number; // Epoch ms
  type: ActivityEventType;
};

export type MotivationState =
  | "highly_consistent"
  | "strong_progress"
  | "consistent"
  | "inconsistent"
  | "inactive"
  | "just_started";

export type MotivationThresholds = {
  /** Below this total solved count, a learner without long history is treated as Just Started. */
  justStartedMaxDone: number;
  /** Minimum days since last tracked activity before marking a learner Inactive. */
  inactiveDays: number;
  /** Slightly longer pause threshold when a beginner has only solved 1-4 problems. */
  inactiveEarlyDays: number;
  /** Minimum completed problems in the last 7 days to qualify as Highly Consistent. */
  highlyConsistentMinLast7: number;
  /** Minimum active days in the last 7 days to qualify as Highly Consistent. */
  highlyConsistentMinActiveDaysLast7: number;
  /** Minimum consecutive day streak to qualify as Highly Consistent. */
  highlyConsistentMinStreak: number;
  /** Higher completion % eases the last-7-day volume requirement for Highly Consistent. */
  highCompletionPct: number;
  /** Minimum solved problems in the last 7 days to trigger Strong Progress Recently. */
  strongProgressMinLast7: number;
  /** Relative growth multiplier vs previous 7 days (e.g. 1.4 = 40% increase). */
  strongProgressRatio: number;
  /** Minimum net increase over previous 7 days for Strong Progress Recently. */
  strongProgressMinDelta: number;
  /** If previous week had at least this many solves and current week drops sharply, flag Inconsistent. */
  inconsistentPrevWeekBaseline: number;
  /** Fraction of previous week's solved count below which activity counts as slowed down. */
  inconsistentDropRatio: number;
  /** Minimum tracked span (days) before evaluating weekly regularity as Inconsistent. */
  inconsistentMinTrackedSpanDays: number;
  /** Minimum active days in the last 7 days to qualify as steady Consistent. */
  consistentMinActiveDaysLast7: number;
  /** Minimum consecutive streak to qualify as steady Consistent. */
  consistentMinStreak: number;
};

export const DEFAULT_MOTIVATION_THRESHOLDS: MotivationThresholds = {
  justStartedMaxDone: 10,
  inactiveDays: 4,
  inactiveEarlyDays: 5,
  highlyConsistentMinLast7: 5,
  highlyConsistentMinActiveDaysLast7: 5,
  highlyConsistentMinStreak: 5,
  highCompletionPct: 60,
  strongProgressMinLast7: 4,
  strongProgressRatio: 1.4,
  strongProgressMinDelta: 2,
  inconsistentPrevWeekBaseline: 3,
  inconsistentDropRatio: 0.5,
  inconsistentMinTrackedSpanDays: 7,
  consistentMinActiveDaysLast7: 3,
  consistentMinStreak: 2,
};

export const ACTIVITY_LOG_STORAGE_KEY = "dsa-activity-log";
export const MUST_DO_PRIORITY = "⭐ Must Do";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Formats a Date into local YYYY-MM-DD so streaks follow the student's timezone. */
export function toLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Converts YYYY-MM-DD to a UTC day index for DST-safe day difference math. */
function dateKeyToDayIndex(dateKey: string): number {
  const [y, m, d] = dateKey.split("-").map(Number);
  return Math.floor(Date.UTC(y, (m || 1) - 1, d || 1) / MS_PER_DAY);
}

/** Safe reader for localStorage activity log. Never fabricates entries. */
export function readActivityLog(): ActivityEvent[] {
  try {
    const raw = localStorage.getItem(ACTIVITY_LOG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (e): e is ActivityEvent =>
        typeof e === "object" &&
        e !== null &&
        typeof e.questionId === "number" &&
        typeof e.date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(e.date) &&
        typeof e.timestamp === "number" &&
        (e.type === "done" || e.type === "in_progress" || e.type === "reset")
    );
  } catch {
    return [];
  }
}

export function saveActivityLog(log: ActivityEvent[]): void {
  try {
    localStorage.setItem(ACTIVITY_LOG_STORAGE_KEY, JSON.stringify(log));
  } catch {
    // Ignore storage quota errors gracefully.
  }
}

export function createActivityEvent(
  questionId: number,
  nextStatus: QuestionStatus,
  now: Date = new Date()
): ActivityEvent {
  const type: ActivityEventType =
    nextStatus === "Done"
      ? "done"
      : nextStatus === "In Progress"
        ? "in_progress"
        : "reset";
  return {
    questionId,
    date: toLocalDateKey(now),
    timestamp: now.getTime(),
    type,
  };
}

export type PerformanceMetrics = {
  totalQuestions: number;
  doneCount: number;
  inProgressCount: number;
  unfinishedCount: number;
  completionPct: number;
  mustDoTotal: number;
  mustDoDone: number;
  mustDoCompletionPct: number;
  hasActivityHistory: boolean;
  /** Number of calendar days since the first recorded activity event (inclusive). */
  trackedSpanDays: number;
  activeDaysTotal: number;
  activeDaysLast7: number;
  daysSinceLastActivity: number | null;
  completedLast7Days: number;
  completedPrev7Days: number;
  inProgressLast7Days: number;
  currentStreak: number;
  longestStreak: number;
  /** Real delta between last 7 days and previous 7 days when history exists. */
  weeklyDelta: number;
  /** True when the student has completed pre-existing workbook rows but has no logged timestamps yet. */
  isLegacyProgressOnly: boolean;
};

export function analyzePerformance(
  questions: QuestionSummary[],
  getStatus: (q: QuestionSummary) => QuestionStatus,
  activityLog: ActivityEvent[],
  now: Date = new Date()
): PerformanceMetrics {
  const totalQuestions = questions.length;
  let doneCount = 0;
  let inProgressCount = 0;
  let mustDoTotal = 0;
  let mustDoDone = 0;

  const doneIds = new Set<number>();
  for (const q of questions) {
    const status = getStatus(q);
    if (status === "Done") {
      doneCount += 1;
      doneIds.add(q.id);
    } else if (status === "In Progress") {
      inProgressCount += 1;
    }
    if (q.priority === MUST_DO_PRIORITY) {
      mustDoTotal += 1;
      if (status === "Done") mustDoDone += 1;
    }
  }

  const unfinishedCount = Math.max(0, totalQuestions - doneCount);
  const completionPct = totalQuestions > 0 ? Math.round((doneCount / totalQuestions) * 100) : 0;
  const mustDoCompletionPct = mustDoTotal > 0 ? Math.round((mustDoDone / mustDoTotal) * 100) : 0;

  const todayKey = toLocalDateKey(now);
  const todayIdx = dateKeyToDayIndex(todayKey);

  // Only meaningful study actions ("done" or "in_progress") count toward streaks and active days.
  const studyEvents = activityLog.filter((e) => e.type === "done" || e.type === "in_progress");
  const hasActivityHistory = studyEvents.length > 0;

  if (!hasActivityHistory) {
    return {
      totalQuestions,
      doneCount,
      inProgressCount,
      unfinishedCount,
      completionPct,
      mustDoTotal,
      mustDoDone,
      mustDoCompletionPct,
      hasActivityHistory: false,
      trackedSpanDays: 0,
      activeDaysTotal: 0,
      activeDaysLast7: 0,
      daysSinceLastActivity: null,
      completedLast7Days: 0,
      completedPrev7Days: 0,
      inProgressLast7Days: 0,
      currentStreak: 0,
      longestStreak: 0,
      weeklyDelta: 0,
      isLegacyProgressOnly: doneCount > 0,
    };
  }

  // Unique active day indices (sorted ascending).
  const daySet = new Set<number>();
  for (const event of studyEvents) {
    const idx = dateKeyToDayIndex(event.date);
    if (idx <= todayIdx) daySet.add(idx);
  }
  const sortedDays = Array.from(daySet).sort((a, b) => a - b);

  const firstDayIdx = sortedDays.length > 0 ? sortedDays[0] : todayIdx;
  const lastDayIdx = sortedDays.length > 0 ? sortedDays[sortedDays.length - 1] : todayIdx;
  const trackedSpanDays = Math.max(1, todayIdx - firstDayIdx + 1);
  const daysSinceLastActivity = sortedDays.length > 0 ? Math.max(0, todayIdx - lastDayIdx) : null;

  // Compute longest consecutive streak.
  let longestStreak = 0;
  let running = 0;
  let prev: number | null = null;
  for (const dayIdx of sortedDays) {
    if (prev !== null && dayIdx === prev + 1) {
      running += 1;
    } else {
      running = 1;
    }
    if (running > longestStreak) longestStreak = running;
    prev = dayIdx;
  }

  // Current streak counts consecutive days ending today or yesterday (grace window before today's session).
  let currentStreak = 0;
  if (daySet.has(todayIdx) || daySet.has(todayIdx - 1)) {
    let cursor = daySet.has(todayIdx) ? todayIdx : todayIdx - 1;
    while (daySet.has(cursor)) {
      currentStreak += 1;
      cursor -= 1;
    }
  }

  // Active days in rolling last 7 days: [today - 6, today].
  const activeDaysLast7 = sortedDays.filter((d) => d >= todayIdx - 6 && d <= todayIdx).length;

  // Track latest done event timestamp per question so toggling Done -> Not Started doesn't inflate counts.
  const doneInLast7 = new Set<number>();
  const doneInPrev7 = new Set<number>();
  const inProgressInLast7 = new Set<number>();

  // Sort ascending so latest event per question wins if inspected.
  const chronological = [...activityLog].sort((a, b) => a.timestamp - b.timestamp);
  const latestDoneDayByQuestion = new Map<number, number>();
  for (const event of chronological) {
    const idx = dateKeyToDayIndex(event.date);
    if (idx > todayIdx) continue;
    if (event.type === "done") {
      latestDoneDayByQuestion.set(event.questionId, idx);
    } else if (event.type === "reset") {
      latestDoneDayByQuestion.delete(event.questionId);
    } else if (event.type === "in_progress" && idx >= todayIdx - 6 && idx <= todayIdx) {
      inProgressInLast7.add(event.questionId);
    }
  }

  for (const [questionId, dayIdx] of latestDoneDayByQuestion.entries()) {
    if (!doneIds.has(questionId)) continue;
    if (dayIdx >= todayIdx - 6 && dayIdx <= todayIdx) {
      doneInLast7.add(questionId);
    } else if (dayIdx >= todayIdx - 13 && dayIdx <= todayIdx - 7) {
      doneInPrev7.add(questionId);
    }
  }

  const completedLast7Days = doneInLast7.size;
  const completedPrev7Days = doneInPrev7.size;

  return {
    totalQuestions,
    doneCount,
    inProgressCount,
    unfinishedCount,
    completionPct,
    mustDoTotal,
    mustDoDone,
    mustDoCompletionPct,
    hasActivityHistory: true,
    trackedSpanDays,
    activeDaysTotal: sortedDays.length,
    activeDaysLast7,
    daysSinceLastActivity,
    completedLast7Days,
    completedPrev7Days,
    inProgressLast7Days: inProgressInLast7.size,
    currentStreak,
    longestStreak,
    weeklyDelta: completedLast7Days - completedPrev7Days,
    isLegacyProgressOnly: false,
  };
}

export function determineMotivationState(
  metrics: PerformanceMetrics,
  thresholds: MotivationThresholds = DEFAULT_MOTIVATION_THRESHOLDS
): MotivationState {
  const {
    doneCount,
    completionPct,
    hasActivityHistory,
    trackedSpanDays,
    activeDaysTotal,
    activeDaysLast7,
    daysSinceLastActivity,
    completedLast7Days,
    completedPrev7Days,
    currentStreak,
  } = metrics;

  // 1. No timestamped activity log yet:
  //    Distinguish a brand-new beginner from someone who already has Excel-imported solved progress.
  if (!hasActivityHistory) {
    return doneCount < thresholds.justStartedMaxDone ? "just_started" : "consistent";
  }

  // 2. Inactive Student: genuine break after starting practice.
  if (daysSinceLastActivity !== null) {
    const pauseLimit =
      doneCount < 5 && activeDaysTotal < 2
        ? thresholds.inactiveEarlyDays
        : thresholds.inactiveDays;
    if (daysSinceLastActivity >= pauseLimit) {
      return "inactive";
    }
  }

  // 3. Just Started: very few completed problems & still early in the journey.
  //    Never label a new learner inconsistent simply because their count is low.
  if (doneCount < thresholds.justStartedMaxDone && trackedSpanDays < 7) {
    return "just_started";
  }

  // 4. Strong Progress Recently: clear, measurable jump compared to the previous 7 days.
  const hasPreviousBaseline = completedPrev7Days > 0 || trackedSpanDays >= 7;
  const jumpedOverPrevWeek =
    completedPrev7Days > 0
      ? completedLast7Days >= thresholds.strongProgressMinLast7 &&
        completedLast7Days >= Math.ceil(completedPrev7Days * thresholds.strongProgressRatio) &&
        completedLast7Days - completedPrev7Days >= thresholds.strongProgressMinDelta
      : hasPreviousBaseline && completedLast7Days >= thresholds.strongProgressMinLast7 + 1;

  if (jumpedOverPrevWeek && completedLast7Days > completedPrev7Days) {
    // Wait: if they're already on a strong multi-week high streak AND surging, celebrate Strong Progress
    // so sudden improvement always feels recognized.
    return "strong_progress";
  }

  // 5. Highly Consistent Student: steady high-frequency activity, healthy streak, strong momentum.
  const strongVolume =
    completedLast7Days >= thresholds.highlyConsistentMinLast7 ||
    (completionPct >= thresholds.highCompletionPct && completedLast7Days >= 3);
  const strongHabit =
    currentStreak >= thresholds.highlyConsistentMinStreak ||
    activeDaysLast7 >= thresholds.highlyConsistentMinActiveDaysLast7;

  if (strongVolume && strongHabit) {
    return "highly_consistent";
  }

  // Also reward an exceptional streak even with slightly fewer hard problems.
  if (currentStreak >= thresholds.highlyConsistentMinStreak + 2 && completedLast7Days >= 3) {
    return "highly_consistent";
  }

  // 6. Inconsistent Student: irregular gaps or meaningful slowdown after an active baseline.
  const sharpSlowdown =
    completedPrev7Days >= thresholds.inconsistentPrevWeekBaseline &&
    completedLast7Days <= Math.floor(completedPrev7Days * thresholds.inconsistentDropRatio) &&
    trackedSpanDays >= 10;

  const sparseAfterStarting =
    trackedSpanDays >= thresholds.inconsistentMinTrackedSpanDays &&
    activeDaysLast7 <= 2 &&
    completedLast7Days <= 2 &&
    doneCount >= thresholds.justStartedMaxDone;

  const multiDayGapWithLowActivity =
    daysSinceLastActivity !== null &&
    daysSinceLastActivity >= 2 &&
    activeDaysLast7 <= 2 &&
    completedLast7Days <= 1 &&
    doneCount >= 6;

  if (sharpSlowdown || sparseAfterStarting || multiDayGapWithLowActivity) {
    return "inconsistent";
  }

  // 7. Beginner with fewer than 10 problems and no concerning slowdown still feels welcomed.
  if (doneCount < thresholds.justStartedMaxDone && currentStreak < 3) {
    return "just_started";
  }

  // 8. Consistent Student: making steady progress with occasional missed days.
  if (
    activeDaysLast7 >= thresholds.consistentMinActiveDaysLast7 ||
    currentStreak >= thresholds.consistentMinStreak ||
    completedLast7Days >= 2
  ) {
    return "consistent";
  }

  return doneCount < thresholds.justStartedMaxDone ? "just_started" : "consistent";
}

export type MotivationAssessment = {
  state: MotivationState;
  metrics: PerformanceMetrics;
};

export function assessMotivation(
  questions: QuestionSummary[],
  getStatus: (q: QuestionSummary) => QuestionStatus,
  activityLog: ActivityEvent[],
  thresholds: MotivationThresholds = DEFAULT_MOTIVATION_THRESHOLDS,
  now: Date = new Date()
): MotivationAssessment {
  const metrics = analyzePerformance(questions, getStatus, activityLog, now);
  const state = determineMotivationState(metrics, thresholds);
  return { state, metrics };
}
