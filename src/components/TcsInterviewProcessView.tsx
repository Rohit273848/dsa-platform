import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, ChevronDown } from "lucide-react";
import {
  TCS_PROCESS_STEPS,
  type TcsProcessStep,
} from "../data/tcsNqtProcess";
import { ProgressBar } from "./ui";

type TcsInterviewProcessViewProps = {
  reviewed: Record<string, boolean>;
  onToggleReviewed: (id: string) => void;
  onBack: () => void;
};

export function TcsInterviewProcessView({
  reviewed,
  onToggleReviewed,
  onBack,
}: TcsInterviewProcessViewProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(TCS_PROCESS_STEPS.map((step) => [step.id, true]))
  );

  const total = TCS_PROCESS_STEPS.length;
  const done = TCS_PROCESS_STEPS.filter((step) => reviewed[step.id]).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderStep = (step: TcsProcessStep) => {
    const isDone = Boolean(reviewed[step.id]);
    const isOpen = Boolean(openIds[step.id]);
    const panelId = `nqt-process-panel-${step.id}`;
    const triggerId = `nqt-process-trigger-${step.id}`;

    return (
      <article
        key={step.id}
        className={`nqt-item${isOpen ? " is-open" : ""}${isDone ? " is-done" : ""}`}
      >
        <div className="nqt-item-head">
          <button
            type="button"
            role="checkbox"
            aria-checked={isDone}
            aria-label={
              isDone
                ? `Mark "${step.title}" as unread`
                : `Mark "${step.title}" as reviewed`
            }
            title={isDone ? "Mark as unread" : "Mark as reviewed"}
            className={`tick-btn${isDone ? " is-done" : ""}`}
            onClick={() => onToggleReviewed(step.id)}
          >
            {isDone && (
              <motion.span
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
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
            onClick={() => toggleOpen(step.id)}
          >
            <span className="nqt-item-num tabular">{step.number}</span>

            <span className="nqt-item-main">
              <span className="nqt-item-title">{step.title}</span>
              <span className="nqt-item-meta">
                <span>{step.tag}</span>
              </span>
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
                {step.intro && (
                  <div className="nqt-prose">
                    <p>{step.intro}</p>
                  </div>
                )}

                {step.rounds && step.rounds.length > 0 && (
                  <div className="nqt-process-tracks">
                    {step.rounds.map((round) => (
                      <div key={round.name} className="nqt-track-card">
                        <div className="nqt-track-head">
                          <strong>{round.name}</strong>
                          <span className="nqt-track-tier tabular">
                            {round.number}
                          </span>
                        </div>
                        <p className="nqt-track-focus">{round.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {step.expectations && step.expectations.length > 0 && (
                  <div className="nqt-process-table-wrap">
                    <table className="nqt-process-table">
                      <thead>
                        <tr>
                          <th>Area</th>
                          <th>Digital</th>
                          <th>Prime</th>
                        </tr>
                      </thead>
                      <tbody>
                        {step.expectations.map((row) => (
                          <tr key={row.area}>
                            <td className="nqt-pt-sec">{row.area}</td>
                            <td>{row.digital}</td>
                            <td>{row.prime}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {step.bullets && step.bullets.length > 0 && (
                  <ul className="nqt-rules">
                    {step.bullets.map((item) => (
                      <li key={item.label}>
                        <strong className="nqt-bullet-label">
                          {item.label}:
                        </strong>{" "}
                        {item.text}
                      </li>
                    ))}
                  </ul>
                )}

                {step.note && <p className="nqt-note">{step.note}</p>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    );
  };

  return (
    <div className="nqt-page">
      <button type="button" className="iq-back-btn" onClick={onBack}>
        <ArrowLeft size={16} strokeWidth={2} />
        <span>All TCS NQT sections</span>
      </button>

      <div className="library-header-row nqt-header-row">
        <div className="page-header-copy">
          <div className="page-eyebrow">TCS NQT</div>
          <h1>Understanding the TCS Interview Process</h1>
          <p className="nqt-subtitle">
            Interview rounds, role-wise expectations, and reported durations.
          </p>
        </div>

        <div
          className="sql-overall-progress"
          aria-label="Interview process progress"
        >
          <div className="sql-overall-top">
            <span className="tabular">
              {done} of {total} reviewed
            </span>
            <strong className="tabular">{pct}%</strong>
          </div>
          <ProgressBar value={pct} variant="thin" />
        </div>
      </div>

      <section
        className="nqt-list nqt-process-list"
        aria-label="Understanding the TCS Interview Process"
      >
        {TCS_PROCESS_STEPS.map(renderStep)}
      </section>
    </div>
  );
}
