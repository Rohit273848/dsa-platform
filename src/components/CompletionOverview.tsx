import { useState } from "react";
import { getTopicConfig, getTopicDisplayTitle } from "../data/topicConfig";

export type TopicStat = {
  key: string;
  label: string;
  total: number;
  solved: number;
  pct: number;
};

type CompletionOverviewProps = {
  totalQuestions: number;
  doneCount: number;
  inProgressCount: number;
  completionPct: number;
  topics: TopicStat[];
  dark: boolean;
  onSelectTopic: (topicKey: string) => void;
};

export function CompletionOverview({
  totalQuestions,
  doneCount,
  inProgressCount,
  completionPct,
  topics,
  dark,
  onSelectTopic,
}: CompletionOverviewProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const solvedTopics = topics
    .filter((t) => t.solved > 0)
    .sort((a, b) => b.solved - a.solved)
    .map((t) => {
      const cfg = getTopicConfig(t.key);
      const palette = dark ? cfg.dark : cfg.light;
      // Use vibrant legible accent ink for featured/light bars so segments stay distinct
      const color = cfg.variant === "featured" ? (dark ? palette.fillColor : palette.bg) : palette.fillColor;
      const overallShare = totalQuestions > 0 ? (t.solved / totalQuestions) * 100 : 0;
      return {
        ...t,
        displayTitle: getTopicDisplayTitle(t.key),
        color,
        overallShare,
      };
    });

  const remainingCount = Math.max(0, totalQuestions - doneCount);

  return (
    <section className="completion-overview" aria-label="Overall completion by topic">
      {/* Top headline row */}
      <div className="co-head">
        <div className="co-head-left">
          <span className="co-eyebrow">Completion</span>
          <div className="co-pct-line">
            <strong className="co-pct tabular">{completionPct}%</strong>
            <span className="co-summary tabular">
              {doneCount} of {totalQuestions} solved
              {inProgressCount > 0 && ` · ${inProgressCount} in revision`}
            </span>
          </div>
        </div>
        <span className="co-remaining tabular">{remainingCount} remaining</span>
      </div>

      {/* Clean per-topic solved breakdown (only topics with progress) */}
      {solvedTopics.length > 0 ? (
        <div className="co-topic-list" aria-label="Solved questions by topic">
          {solvedTopics.map((t) => {
            const isActive = hoveredKey === t.key;
            const isDimmed = hoveredKey !== null && !isActive;

            return (
              <button
                key={t.key}
                type="button"
                className={`co-topic-item${isActive ? " is-active" : ""}${isDimmed ? " is-dimmed" : ""}`}
                onMouseEnter={() => setHoveredKey(t.key)}
                onMouseLeave={() => setHoveredKey(null)}
                onFocus={() => setHoveredKey(t.key)}
                onBlur={() => setHoveredKey(null)}
                onClick={() => onSelectTopic(t.key)}
                title={`View ${t.displayTitle} questions`}
              >
                <span
                  className="co-dot"
                  style={{ background: t.color }}
                  aria-hidden="true"
                />
                <span className="co-topic-name">{t.displayTitle}</span>
                <span className="co-topic-nums tabular">
                  {t.solved}/{t.total}
                  <span className="co-topic-pct">{t.pct}%</span>
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <p className="co-empty">Start solving questions to see your topic breakdown here.</p>
      )}

      {/* Single full-width horizontal proportional progress bar */}
      <div
        className="co-bar-track"
        role="progressbar"
        aria-valuenow={completionPct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${completionPct}% of all ${totalQuestions} questions solved`}
      >
        {solvedTopics.map((t) => {
          const isActive = hoveredKey === t.key;
          const isDimmed = hoveredKey !== null && !isActive;
          return (
            <button
              key={t.key}
              type="button"
              tabIndex={-1}
              className={`co-bar-segment${isActive ? " is-active" : ""}${isDimmed ? " is-dimmed" : ""}`}
              style={{
                width: `${t.overallShare}%`,
                background: t.color,
              }}
              title={`${t.displayTitle}: ${t.solved} solved (${t.pct}% of topic · ${t.overallShare.toFixed(1)}% of total)`}
              onMouseEnter={() => setHoveredKey(t.key)}
              onMouseLeave={() => setHoveredKey(null)}
              onClick={() => onSelectTopic(t.key)}
            />
          );
        })}
      </div>

      <div className="co-bar-caption">
        <span className="tabular">
          {solvedTopics.length > 0
            ? `${solvedTopics.length} active ${solvedTopics.length === 1 ? "topic" : "topics"} across ${totalQuestions} questions`
            : `0 of ${totalQuestions} questions completed`}
        </span>
        <span className="tabular">{completionPct}% overall</span>
      </div>
    </section>
  );
}
