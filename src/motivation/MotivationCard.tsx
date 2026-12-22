import { useEffect, useMemo, useRef } from "react";
import {
  AlertCircle,
  Flame,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  assessMotivation,
  DEFAULT_MOTIVATION_THRESHOLDS,
  type ActivityEvent,
  type MotivationThresholds,
  type QuestionStatus,
  type QuestionSummary,
} from "./motivationEngine";
import {
  readMotivationHistory,
  resolveMotivationMessage,
  saveMotivationHistory,
  type MotivationHistory,
  type MotivationIconKey,
} from "./motivationMessages";

type MotivationCardProps = {
  questions: QuestionSummary[];
  getStatus: (q: QuestionSummary) => QuestionStatus;
  activityLog: ActivityEvent[];
  thresholds?: MotivationThresholds;
};

function renderStateIcon(iconKey: MotivationIconKey) {
  const size = 14;
  switch (iconKey) {
    case "flame":
      return <Flame size={size} />;
    case "trending":
      return <TrendingUp size={size} />;
    case "target":
      return <Target size={size} />;
    case "alert":
      return <AlertCircle size={size} />;
    case "rotate":
      return <RotateCcw size={size} />;
    case "sparkles":
      return <Sparkles size={size} />;
  }
}

export function MotivationCard({
  questions,
  getStatus,
  activityLog,
  thresholds = DEFAULT_MOTIVATION_THRESHOLDS,
}: MotivationCardProps) {
  const historyRef = useRef<MotivationHistory | null>(null);
  if (historyRef.current === null) {
    historyRef.current = readMotivationHistory();
  }

  const assessment = useMemo(
    () => assessMotivation(questions, getStatus, activityLog, thresholds),
    [questions, getStatus, activityLog, thresholds]
  );

  const { message, nextHistory } = useMemo(
    () => resolveMotivationMessage(assessment, historyRef.current!),
    [assessment]
  );

  useEffect(() => {
    const prev = historyRef.current;
    const changed =
      !prev ||
      prev.lastState !== nextHistory.lastState ||
      prev.lastMessageId !== nextHistory.lastMessageId ||
      prev.lastDate !== nextHistory.lastDate ||
      prev.lastMilestone !== nextHistory.lastMilestone;

    if (changed) {
      historyRef.current = nextHistory;
      saveMotivationHistory(nextHistory);
    }
  }, [nextHistory]);

  const { metrics } = assessment;

  return (
    <div className={`insight-note tone-${message.tone}`} aria-live="polite">
      <div className="insight-top">
        {renderStateIcon(message.iconKey)}
        <span>{message.label}</span>
      </div>
      <div className="insight-heading">{message.heading}</div>
      <p className="insight-desc">{message.description}</p>
      <div className="insight-meta">
        <span>
          {metrics.currentStreak > 0 ? (
            <>
              <Flame size={12} /> {metrics.currentStreak}d streak
            </>
          ) : (
            `${metrics.doneCount} / ${metrics.totalQuestions} done`
          )}
        </span>
        <span>{metrics.completionPct}%</span>
      </div>
    </div>
  );
}
