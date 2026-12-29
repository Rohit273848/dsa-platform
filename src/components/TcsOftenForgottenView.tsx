import { motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import {
  getForgottenTrackableIds,
  TCS_FORGOTTEN_GROUPS,
  TCS_FORGOTTEN_NOTE,
} from "../data/tcsOftenForgotten";
import { ProgressBar } from "./ui";

type TcsOftenForgottenViewProps = {
  reviewed: Record<string, boolean>;
  onToggleReviewed: (id: string) => void;
  onBack: () => void;
};

export function TcsOftenForgottenView({
  reviewed,
  onToggleReviewed,
  onBack,
}: TcsOftenForgottenViewProps) {
  const allIds = getForgottenTrackableIds();
  const total = allIds.length;
  const done = allIds.filter((id) => reviewed[id]).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="nqt-page">
      <button type="button" className="iq-back-btn" onClick={onBack}>
        <ArrowLeft size={16} strokeWidth={2} />
        <span>All TCS NQT sections</span>
      </button>

      <div className="library-header-row nqt-header-row">
        <div className="page-header-copy">
          <div className="page-eyebrow">Often Overlooked</div>
          <h1>Questions Candidates Often Forget</h1>
          <p className="nqt-subtitle">
            These questions are easy to overlook but appeared in the uploaded
            experiences.
          </p>
        </div>

        <div
          className="sql-overall-progress"
          aria-label="Often forgotten questions progress"
        >
          <div className="sql-overall-top">
            <span className="tabular">
              {done}/{total} prepared
            </span>
            <strong className="tabular">{pct}%</strong>
          </div>
          <ProgressBar value={pct} variant="thin" />
        </div>
      </div>

      {TCS_FORGOTTEN_GROUPS.map((group, groupIdx) => (
        <div
          key={group.id}
          className="nqt-qa-subsection"
          style={groupIdx === 0 ? { marginTop: 0 } : undefined}
        >
          <h2 className="nqt-qa-subheading">{group.heading}</h2>
          <section className="nqt-list" aria-label={group.heading}>
            {group.questions.map((item) => {
              const isDone = Boolean(reviewed[item.id]);
              return (
                <article
                  key={item.id}
                  className={`nqt-item${isDone ? " is-done" : ""}`}
                >
                  <div className="nqt-item-head">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isDone}
                      className="nqt-check-row-btn"
                      onClick={() => onToggleReviewed(item.id)}
                    >
                      <span
                        className={`tick-btn${isDone ? " is-done" : ""}`}
                        aria-hidden="true"
                      >
                        {isDone && (
                          <motion.span
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{
                              duration: 0.14,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{ display: "grid", placeItems: "center" }}
                          >
                            <Check size={13} strokeWidth={3} />
                          </motion.span>
                        )}
                      </span>
                      <span className="nqt-item-main">
                        <span className="nqt-item-title">{item.text}</span>
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      ))}

      <div className="nqt-process-tip" style={{ marginTop: 22 }}>
        <span className="nqt-process-tip-label">Note</span>
        <p>{TCS_FORGOTTEN_NOTE}</p>
      </div>
    </div>
  );
}
