import { motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import {
  TCS_PROJECT_IMPORTANT_NOTE,
  TCS_PROJECT_QUESTIONS,
  TCS_PROJECT_TEMPLATE,
} from "../data/tcsProjectPrep";
import { ProgressBar } from "./ui";

type TcsProjectPrepViewProps = {
  reviewed: Record<string, boolean>;
  onToggleReviewed: (id: string) => void;
  onBack: () => void;
};

export function TcsProjectPrepView({
  reviewed,
  onToggleReviewed,
  onBack,
}: TcsProjectPrepViewProps) {
  const total = TCS_PROJECT_QUESTIONS.length;
  const done = TCS_PROJECT_QUESTIONS.filter((q) => reviewed[q.id]).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="nqt-page">
      <button type="button" className="iq-back-btn" onClick={onBack}>
        <ArrowLeft size={16} strokeWidth={2} />
        <span>All TCS NQT sections</span>
      </button>

      <div className="library-header-row nqt-header-row">
        <div className="page-header-copy">
          <div className="page-eyebrow">Extremely important</div>
          <h1>Project-Based Interview Preparation</h1>
          <p className="nqt-subtitle">
            Your uploaded experiences repeatedly show that interviewers investigate
            projects deeply.
          </p>
        </div>

        <div
          className="sql-overall-progress"
          aria-label="Project preparation progress"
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

      <div className="nqt-qa-subsection" style={{ marginTop: 0 }}>
        <h2 className="nqt-qa-subheading">Questions reported</h2>
        <section className="nqt-list" aria-label="Reported project questions">
          {TCS_PROJECT_QUESTIONS.map((item) => {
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

      <div className="nqt-qa-subsection">
        <h2 className="nqt-qa-subheading">Project preparation template</h2>
        <p className="nqt-note">For each project, prepare the following:</p>
        <div className="nqt-process-table-wrap">
          <table className="nqt-process-table">
            <thead>
              <tr>
                <th>Section</th>
                <th>What you should explain</th>
              </tr>
            </thead>
            <tbody>
              {TCS_PROJECT_TEMPLATE.map((row) => (
                <tr key={row.section}>
                  <td className="nqt-pt-sec">{row.section}</td>
                  <td>{row.explain}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="nqt-process-tip" style={{ marginTop: 22 }}>
        <span className="nqt-process-tip-label">Important</span>
        <p>{TCS_PROJECT_IMPORTANT_NOTE}</p>
      </div>
    </div>
  );
}
