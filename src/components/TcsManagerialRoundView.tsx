import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, ChevronDown } from "lucide-react";
import {
  TCS_MR_LEADERSHIP_QUESTIONS,
  TCS_MR_SCENARIOS,
} from "../data/tcsManagerialRound";
import { ProgressBar } from "./ui";

type TcsManagerialRoundViewProps = {
  reviewed: Record<string, boolean>;
  onToggleReviewed: (id: string) => void;
  onBack: () => void;
};

export function TcsManagerialRoundView({
  reviewed,
  onToggleReviewed,
  onBack,
}: TcsManagerialRoundViewProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const first = TCS_MR_SCENARIOS[0];
    return first ? { [first.id]: true } : {};
  });

  const total = TCS_MR_LEADERSHIP_QUESTIONS.length + TCS_MR_SCENARIOS.length;
  const done =
    TCS_MR_LEADERSHIP_QUESTIONS.filter((q) => reviewed[q.id]).length +
    TCS_MR_SCENARIOS.filter((s) => reviewed[s.id]).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="nqt-page">
      <button type="button" className="iq-back-btn" onClick={onBack}>
        <ArrowLeft size={16} strokeWidth={2} />
        <span>All TCS NQT sections</span>
      </button>

      <div className="library-header-row nqt-header-row">
        <div className="page-header-copy">
          <div className="page-eyebrow">High priority</div>
          <h1>Managerial Round (MR)</h1>
          <p className="nqt-subtitle">
            This round evaluates how you behave in professional situations, make
            decisions and work with others.
          </p>
        </div>

        <div className="sql-overall-progress" aria-label="Managerial round progress">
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
        <h2 className="nqt-qa-subheading">5.1 Leadership and teamwork</h2>
        <p className="nqt-note">Prepare these questions:</p>
        <section className="nqt-list" aria-label="Leadership and teamwork questions">
          {TCS_MR_LEADERSHIP_QUESTIONS.map((item) => {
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
        <h2 className="nqt-qa-subheading">5.2 Scenario-based questions</h2>
        <section
          className="nqt-list nqt-qa-list"
          aria-label="Scenario-based questions"
        >
          {TCS_MR_SCENARIOS.map((item) => {
            const isDone = Boolean(reviewed[item.id]);
            const isOpen = Boolean(openIds[item.id]);
            const panelId = `nqt-mr-panel-${item.id}`;
            const triggerId = `nqt-mr-trigger-${item.id}`;

            return (
              <article
                key={item.id}
                className={`nqt-item${isOpen ? " is-open" : ""}${isDone ? " is-done" : ""}`}
              >
                <div className="nqt-item-head">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isDone}
                    aria-label={
                      isDone
                        ? `Mark "${item.question}" as unread`
                        : `Mark "${item.question}" as prepared`
                    }
                    className={`tick-btn${isDone ? " is-done" : ""}`}
                    onClick={() => onToggleReviewed(item.id)}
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
                  </button>

                  <button
                    id={triggerId}
                    type="button"
                    className="nqt-item-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleOpen(item.id)}
                  >
                    <span className="nqt-item-num tabular">{item.label}</span>
                    <span className="nqt-item-main">
                      <span className="nqt-item-title">{item.question}</span>
                    </span>
                    <span className="nqt-item-right">
                      <span className="nqt-item-chevron" aria-hidden="true">
                        <ChevronDown size={17} strokeWidth={2} />
                      </span>
                    </span>
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="nqt-item-body">
                        {item.bullets && item.bullets.length > 0 && (
                          <div className="nqt-block">
                            {item.answerTitle && (
                              <div className="nqt-label">{item.answerTitle}</div>
                            )}
                            <ul className="nqt-rules">
                              {item.bullets.map((bullet, idx) => (
                                <li key={idx}>{bullet}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {item.answer && (
                          <div className="nqt-prose">
                            <p>{item.answer}</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
