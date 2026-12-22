import {
  type MotivationAssessment,
  type MotivationState,
  type PerformanceMetrics,
  toLocalDateKey,
} from "./motivationEngine";

export type MotivationIconKey =
  | "flame"
  | "trending"
  | "target"
  | "alert"
  | "rotate"
  | "sparkles";

export type MotivationTone = "green" | "violet" | "blue" | "amber" | "slate";

export type MessageTemplate = {
  id: string;
  heading: string;
  description: (metrics: PerformanceMetrics) => string;
  quote: string;
};

export type StateConfig = {
  label: string;
  iconKey: MotivationIconKey;
  tone: MotivationTone;
  messages: MessageTemplate[];
};

export const MOTIVATION_HISTORY_KEY = "dsa-motivation-history";
const MAX_RECENT_QUOTES = 8;

const formatMustDoNote = (m: PerformanceMetrics) =>
  m.mustDoDone > 0 ? ` (${m.mustDoDone}/${m.mustDoTotal} Must Do solved)` : "";

export const MOTIVATION_MESSAGES: Record<MotivationState, StateConfig> = {
  highly_consistent: {
    label: "High Consistency",
    iconKey: "flame",
    tone: "green",
    messages: [
      {
        id: "hc-1",
        heading: "You're building something powerful.",
        description: (m) =>
          `${m.currentStreak > 0 ? `${m.currentStreak}-day streak and ` : ""}${m.completedLast7Days} solved this week. Your consistency is showing in your progress. Keep pushing your limits.`,
        quote: "Discipline is becoming your competitive advantage.",
      },
      {
        id: "hc-2",
        heading: "Momentum looks good on you.",
        description: (m) =>
          `${m.activeDaysLast7} active day${m.activeDaysLast7 === 1 ? "" : "s"} in the last week${formatMustDoNote(m)}. You're turning daily effort into real problem-solving instincts.`,
        quote: "Results compound fastest when you stop breaking the chain.",
      },
      {
        id: "hc-3",
        heading: "Top-tier study rhythm.",
        description: (m) =>
          `${m.doneCount} of ${m.totalQuestions} problems completed with a ${m.longestStreak}-day best streak. Protect the habit that got you here.`,
        quote: "Hard problems feel familiar to the mind that shows up every day.",
      },
      {
        id: "hc-4",
        heading: "Consistency is separating you.",
        description: (m) =>
          `${m.completedLast7Days} completions in 7 days and ${m.completionPct}% overall progress. Stay deliberate and challenge yourself with tougher patterns.`,
        quote: "Mastery is built in ordinary sessions repeated relentlessly.",
      },
    ],
  },

  strong_progress: {
    label: "Strong Progress",
    iconKey: "trending",
    tone: "violet",
    messages: [
      {
        id: "sp-1",
        heading: "Look at your progress!",
        description: (m) =>
          m.completedPrev7Days > 0
            ? `${m.completedLast7Days} solved this week vs ${m.completedPrev7Days} last week. Your effort is turning into measurable progress.`
            : `${m.completedLast7Days} solved in the last 7 days. You're solving more problems than before, and it shows.`,
        quote: "The best proof of improvement is the person you were yesterday.",
      },
      {
        id: "sp-2",
        heading: "You just leveled up your pace.",
        description: (m) =>
          m.weeklyDelta > 0
            ? `Up +${m.weeklyDelta} problem${m.weeklyDelta === 1 ? "" : "s"} from the previous week${formatMustDoNote(m)}. Lock in this pace without burning out.`
            : `${m.completedLast7Days} completions this week brought you to ${m.doneCount} solved. Keep riding this surge.`,
        quote: "When effort rises, confidence follows close behind.",
      },
      {
        id: "sp-3",
        heading: "Real momentum right now.",
        description: (m) =>
          `You're at ${m.completionPct}% overall with ${m.completedLast7Days} recent completions. This is the exact stretch where patterns start clicking.`,
        quote: "Breakthroughs rarely look sudden — they're earned one session earlier.",
      },
      {
        id: "sp-4",
        heading: "Your curve is bending upward.",
        description: (m) =>
          `${m.activeDaysLast7} active day${m.activeDaysLast7 === 1 ? "" : "s"} and ${m.completedLast7Days} solved this week. Review one tricky pattern today while your recall is sharp.`,
        quote: "Outworking last week is the clearest metric you can own.",
      },
    ],
  },

  consistent: {
    label: "Steady Pace",
    iconKey: "target",
    tone: "blue",
    messages: [
      {
        id: "co-1",
        heading: "You're moving in the right direction.",
        description: (m) =>
          m.isLegacyProgressOnly
            ? `You already have ${m.doneCount} of ${m.totalQuestions} problems done${formatMustDoNote(m)}. Update your next problem to start live streak tracking.`
            : `Every problem you solve makes the next one easier. ${m.completedLast7Days > 0 ? `${m.completedLast7Days} solved in the last 7 days. ` : ""}Keep showing up.`,
        quote: "Small improvements today create extraordinary results tomorrow.",
      },
      {
        id: "co-2",
        heading: "Steady beats frantic.",
        description: (m) =>
          m.isLegacyProgressOnly
            ? `${m.completionPct}% complete with ${m.inProgressCount} in progress. Pick one unfinished problem today and keep the sheet moving.`
            : `${m.activeDaysLast7} active day${m.activeDaysLast7 === 1 ? "" : "s"} this week and ${m.doneCount} total solved. A couple of focused problems a day builds lasting skill.`,
        quote: "Progress isn't about one marathon night; it's about returning tomorrow.",
      },
      {
        id: "co-3",
        heading: "Solid foundation taking shape.",
        description: (m) =>
          m.mustDoDone > 0
            ? `You've cleared ${m.mustDoDone} of ${m.mustDoTotal} Must Do problems (${m.mustDoCompletionPct}%). Keep prioritizing quality understanding over speed.`
            : `${m.doneCount} completed and ${m.inProgressCount} in progress. Turn one in-progress problem into a Done today.`,
        quote: "Clarity comes from solving carefully, not rushing the counter.",
      },
      {
        id: "co-4",
        heading: "Right track — stay sharp.",
        description: (m) =>
          m.isLegacyProgressOnly
            ? `${m.unfinishedCount} problems remain in your library. Complete one session today to unlock weekly trend insights.`
            : `${m.currentStreak > 0 ? `Holding a ${m.currentStreak}-day streak. ` : ""}You're building reliable instincts. Keep the gap between sessions short.`,
        quote: "Quiet consistency outperforms bursts of motivation every time.",
      },
    ],
  },

  inconsistent: {
    label: "Needs Focus",
    iconKey: "alert",
    tone: "amber",
    messages: [
      {
        id: "ic-1",
        heading: "Your potential deserves more effort.",
        description: (m) =>
          m.completedPrev7Days > m.completedLast7Days
            ? `Down to ${m.completedLast7Days} solved this week from ${m.completedPrev7Days} before. Stop waiting for motivation. Start solving.`
            : "You have started this journey, but your recent activity isn't matching your goals. Stop waiting for motivation. Start solving.",
        quote: "Your goals won't care about the days you decided to skip.",
      },
      {
        id: "ic-2",
        heading: "Time to tighten the rhythm.",
        description: (m) =>
          `Only ${m.activeDaysLast7} active day${m.activeDaysLast7 === 1 ? "" : "s"} in the past week. You don't need a 4-hour grind — you need one honest session today.`,
        quote: "Inconsistency makes easy concepts feel new every single time.",
      },
      {
        id: "ic-3",
        heading: "Don't let the pace fade.",
        description: (m) =>
          `You've already earned ${m.doneCount} solved problems. Protect that work with one focused problem right now before gaps become rust.`,
        quote: "Momentum is harder to rebuild than it is to maintain.",
      },
      {
        id: "ic-4",
        heading: "Reset your standard today.",
        description: (m) =>
          `${m.inProgressCount > 0 ? `${m.inProgressCount} problem${m.inProgressCount === 1 ? " is" : "s are"} sitting in progress. ` : ""}Pick one manageable question, finish it cleanly, and restore your streak.`,
        quote: "Action creates motivation far more reliably than waiting does.",
      },
    ],
  },

  inactive: {
    label: "Time to Restart",
    iconKey: "rotate",
    tone: "amber",
    messages: [
      {
        id: "in-1",
        heading: "Your progress is waiting for you.",
        description: (m) =>
          `${m.daysSinceLastActivity !== null ? `It's been ${m.daysSinceLastActivity} days since your last session. ` : ""}The concepts you learned need revision, and your skills need regular exercise. Open one problem and restart today.`,
        quote: "Every day you postpone practice is another day between you and your goal.",
      },
      {
        id: "in-2",
        heading: "One problem breaks the pause.",
        description: (m) =>
          `You're at ${m.doneCount} solved with ${m.unfinishedCount} waiting. Skip the guilt about missed days — just close the tab gap and solve one easy problem.`,
        quote: "The hardest part of restarting is opening the very first question.",
      },
      {
        id: "in-3",
        heading: "Keep what you've earned sharp.",
        description: (m) =>
          `Your last tracked activity was ${m.daysSinceLastActivity} days ago. Revisit one familiar pattern today to wake up your problem-solving recall.`,
        quote: "Skill fades in silence and returns the moment you begin again.",
      },
      {
        id: "in-4",
        heading: "Come back to the reps.",
        description: (m) =>
          m.inProgressCount > 0
            ? `You left ${m.inProgressCount} problem${m.inProgressCount === 1 ? "" : "s"} in progress. Finish one today and give yourself a clean win.`
            : "A break doesn't end your journey unless you let it. Start small — one focused attempt puts you back on the board.",
        quote: "Today's single rep matters more than last week's missed ones.",
      },
    ],
  },

  just_started: {
    label: "Getting Started",
    iconKey: "sparkles",
    tone: "slate",
    messages: [
      {
        id: "js-1",
        heading: "Every expert starts somewhere.",
        description: (m) =>
          m.doneCount > 0
            ? `${m.doneCount} problem${m.doneCount === 1 ? "" : "s"} down. Don't worry about the total count — focus on understanding your first few problems.`
            : "Don't worry about the number of questions. Focus on understanding your first few problems.",
        quote: "You don't need to be great to start. You need to start to become great.",
      },
      {
        id: "js-2",
        heading: "Start small, think deeply.",
        description: (m) =>
          m.doneCount > 0
            ? `You're already ${m.doneCount} problem${m.doneCount === 1 ? "" : "s"} ahead of day zero. Build the habit of explaining your approach before moving on.`
            : "Open your first problem in Foundations or Arrays. One clear understanding beats ten rushed solutions.",
        quote: "Every strong problem solver once stared blankly at question one.",
      },
      {
        id: "js-3",
        heading: "Early reps build real clarity.",
        description: (m) =>
          `${m.doneCount === 0 ? "Your library is ready." : `${m.doneCount} solved so far.`} Early progress is about curiosity and rhythm, not speed.`,
        quote: "Begin with patience; speed arrives naturally with repetition.",
      },
      {
        id: "js-4",
        heading: "Your first milestone is close.",
        description: () =>
          "Work toward your first 10 solved problems one day at a time. Each clean attempt trains how you read constraints.",
        quote: "Small beginnings hold the blueprint for lasting confidence.",
      },
    ],
  },
};

export type MotivationHistory = {
  lastState: MotivationState | null;
  lastMessageId: string | null;
  lastDate: string | null;
  lastMilestone: number;
  recentQuoteIds: string[];
};

export function readMotivationHistory(): MotivationHistory {
  try {
    const raw = localStorage.getItem(MOTIVATION_HISTORY_KEY);
    if (!raw) {
      return {
        lastState: null,
        lastMessageId: null,
        lastDate: null,
        lastMilestone: 0,
        recentQuoteIds: [],
      };
    }
    const parsed = JSON.parse(raw);
    return {
      lastState: parsed.lastState || null,
      lastMessageId: parsed.lastMessageId || null,
      lastDate: parsed.lastDate || null,
      lastMilestone: typeof parsed.lastMilestone === "number" ? parsed.lastMilestone : 0,
      recentQuoteIds: Array.isArray(parsed.recentQuoteIds) ? parsed.recentQuoteIds : [],
    };
  } catch {
    return {
      lastState: null,
      lastMessageId: null,
      lastDate: null,
      lastMilestone: 0,
      recentQuoteIds: [],
    };
  }
}

export function saveMotivationHistory(history: MotivationHistory): void {
  try {
    localStorage.setItem(MOTIVATION_HISTORY_KEY, JSON.stringify(history));
  } catch {
    // Ignore storage quota errors gracefully.
  }
}

export type ResolvedMotivation = {
  id: string;
  state: MotivationState;
  label: string;
  heading: string;
  description: string;
  quote: string;
  iconKey: MotivationIconKey;
  tone: MotivationTone;
};

/**
 * Picks a state-appropriate message without frequently repeating quotes.
 * Rotates automatically on state change, a new calendar day, or every 5 newly solved questions.
 */
export function resolveMotivationMessage(
  assessment: MotivationAssessment,
  history: MotivationHistory,
  now: Date = new Date()
): { message: ResolvedMotivation; nextHistory: MotivationHistory } {
  const { state, metrics } = assessment;
  const config = MOTIVATION_MESSAGES[state];
  const today = toLocalDateKey(now);
  const currentMilestone = Math.floor(metrics.doneCount / 5);

  const existing =
    history.lastState === state
      ? config.messages.find((m) => m.id === history.lastMessageId)
      : undefined;

  const shouldRotate =
    !existing ||
    history.lastState !== state ||
    history.lastDate !== today ||
    currentMilestone !== history.lastMilestone;

  let chosen = existing;
  let nextRecent = history.recentQuoteIds;

  if (shouldRotate || !chosen) {
    // Prefer messages not recently shown; fall back to any message except the immediately previous one.
    const freshPool = config.messages.filter((m) => !history.recentQuoteIds.includes(m.id));
    const fallbackPool = config.messages.filter((m) => m.id !== history.lastMessageId);
    const pool = freshPool.length > 0 ? freshPool : fallbackPool.length > 0 ? fallbackPool : config.messages;

    // Deterministic-friendly pick using date + solved count so re-renders stay stable.
    const seed =
      today.split("-").reduce((acc, n) => acc + Number(n), 0) +
      metrics.doneCount +
      history.recentQuoteIds.length;
    chosen = pool[Math.abs(seed) % pool.length];
    nextRecent = [chosen.id, ...history.recentQuoteIds.filter((id) => id !== chosen!.id)].slice(
      0,
      MAX_RECENT_QUOTES
    );
  }

  return {
    message: {
      id: chosen.id,
      state,
      label: config.label,
      heading: chosen.heading,
      description: chosen.description(metrics),
      quote: chosen.quote,
      iconKey: config.iconKey,
      tone: config.tone,
    },
    nextHistory: {
      lastState: state,
      lastMessageId: chosen.id,
      lastDate: today,
      lastMilestone: currentMilestone,
      recentQuoteIds: nextRecent,
    },
  };
}
