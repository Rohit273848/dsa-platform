import { BookmarkButton, CompletionButton, DifficultyLabel, PlatformLinks } from "./ui";
import { formatCategory, MUST_DO, type Question, type Status } from "../utils";

type QuestionListProps = {
  rows: Question[];
  getStatus: (q: Question) => Status;
  bookmarks: Record<string, boolean>;
  onToggleDone: (q: Question) => void;
  onBookmark: (id: number) => void;
  onOpen: (q: Question) => void;
};

export function QuestionList({
  rows,
  getStatus,
  bookmarks,
  onToggleDone,
  onBookmark,
  onOpen,
}: QuestionListProps) {
  return (
    <>
      {/* Desktop open horizontal rows */}
      <div className="q-list-desktop" role="table" aria-label="Question library">
        <div className="q-header-row" role="row">
          <span role="columnheader" aria-label="Complete" />
          <span role="columnheader">#</span>
          <span role="columnheader">Question</span>
          <span role="columnheader">Topic</span>
          <span role="columnheader" className="q-col-pattern">Pattern</span>
          <span role="columnheader">Level</span>
          <span role="columnheader" aria-label="Links and bookmark" />
        </div>

        {rows.map((q) => {
          const status = getStatus(q);
          const isDone = status === "Done";
          const isSaved = !!bookmarks[String(q.id)];
          const isMustDo = q.priority === MUST_DO;

          return (
            <div
              key={q.id}
              role="row"
              className={`q-row${isDone ? " is-done" : ""}`}
            >
              <div role="cell">
                <CompletionButton
                  status={status}
                  title={q.title}
                  onToggle={() => onToggleDone(q)}
                />
              </div>

              <span role="cell" className="q-num">
                {q.id}
              </span>

              <div role="cell" style={{ minWidth: 0 }}>
                <button
                  type="button"
                  className="q-title-btn"
                  onClick={() => onOpen(q)}
                >
                  <span className="q-title-text">{q.title}</span>
                  {isMustDo && (
                    <span className="q-star" title="Must Do" aria-label="Must Do">
                      ★
                    </span>
                  )}
                  {status === "In Progress" && (
                    <span
                      className="q-inprogress-dot"
                      title="In Progress"
                      aria-label="In Progress"
                    />
                  )}
                </button>
              </div>

              <span role="cell" className="q-topic" title={formatCategory(q.category)}>
                {formatCategory(q.category)}
              </span>

              <span role="cell" className="q-pattern q-col-pattern" title={q.pattern}>
                {q.pattern}
              </span>

              <div role="cell">
                <DifficultyLabel value={q.difficulty} />
              </div>

              <div role="cell" className="q-row-actions">
                <PlatformLinks question={q} />
                <BookmarkButton
                  saved={isSaved}
                  title={q.title}
                  onToggle={() => onBookmark(q.id)}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Native Mobile Reminders-style inset-separator vertical list */}
      <div className="q-list-mobile" role="list" aria-label="Questions">
        {rows.map((q) => {
          const status = getStatus(q);
          const isDone = status === "Done";
          const isSaved = !!bookmarks[String(q.id)];
          const isMustDo = q.priority === MUST_DO;

          return (
            <div
              key={q.id}
              role="listitem"
              className={`q-mobile-row${isDone ? " is-done" : ""}`}
            >
              <div className="q-mobile-tick-hit">
                <CompletionButton
                  status={status}
                  title={q.title}
                  onToggle={() => onToggleDone(q)}
                />
              </div>

              <div className="q-mobile-body-wrap">
                <button
                  type="button"
                  className="q-mobile-body"
                  onClick={() => onOpen(q)}
                >
                  <span className="q-mobile-title">
                    {q.title}
                    {isMustDo && (
                      <span className="q-star" style={{ marginLeft: 5 }} aria-label="Must Do">
                        ★
                      </span>
                    )}
                  </span>
                  <span className="q-mobile-meta">
                    <span className="tabular">#{q.id}</span>
                    <span className="q-mobile-meta-sep">·</span>
                    <span>{formatCategory(q.category)}</span>
                    <span className="q-mobile-meta-sep">·</span>
                    <span>{q.pattern}</span>
                    <span className="q-mobile-meta-sep">·</span>
                    <DifficultyLabel value={q.difficulty} />
                  </span>
                </button>
                {(q.leetcodeUrl || q.gfgUrl) && (
                  <div className="q-mobile-links">
                    <PlatformLinks question={q} />
                  </div>
                )}
              </div>

              <div className="q-mobile-bookmark-hit">
                <BookmarkButton
                  saved={isSaved}
                  title={q.title}
                  onToggle={() => onBookmark(q.id)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
