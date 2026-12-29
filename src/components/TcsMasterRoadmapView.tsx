import { motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import { TCS_ROADMAP_PHASES } from "../data/tcsMasterRoadmap";
import { ProgressBar } from "./ui";

type TcsMasterRoadmapViewProps = {
  completed: Record<string, boolean>;
  onToggleCompleted: (id: string) => void;
  onBack: () => void;
};

export function TcsMasterRoadmapView({
  completed,
  onToggleCompleted,
  onBack,
}: TcsMasterRoadmapViewProps) {
  const total = TCS_ROADMAP_PHASES.length;
  const done = TCS_ROADMAP_PHASES.filter((p) => completed[p.id]).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="nqt-page">
      <button type="button" className="iq-back-btn" onClick={onBack}>
        <ArrowLeft size={16} strokeWidth={2} />
        <span>All TCS NQT sections</span>
      </button>

      <div className="library-header-row nqt-header-row">
        <div className="page-header-copy">
          <div className="page-eyebrow">Digital + Prime</div>
          <h1>Final Master Preparation Roadmap</h1>
          <p className="nqt-subtitle">
            This is the order I recommend following. It combines the topics from
            the document into a practical sequence.
          </p>
        </div>

        <div className="sql-overall-progress" aria-label="Roadmap progress">
          <div className="sql-overall-top">
            <span className="tabular">
              {done}/{total} phases
            </span>
            <strong className="tabular">{pct}%</strong>
          </div>
          <ProgressBar value={pct} variant="thin" />
        </div>
      </div>

      <div className="nqt-qa-subsection" style={{ marginTop: 0 }}>
        <h2 className="nqt-qa-subheading">Digital + Prime preparation roadmap</h2>
        <section className="nqt-list" aria-label="Preparation roadmap phases">
          {TCS_ROADMAP_PHASES.map((phase) => {
            const isDone = Boolean(completed[phase.id]);
            const isHighest = phase.priority === "Highest priority";

            return (
              <article
                key={phase.id}
                className={`nqt-item${isDone ? " is-done" : ""}`}
              >
                <div className="nqt-item-head">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isDone}
                    className="nqt-check-row-btn nqt-roadmap-row"
                    onClick={() => onToggleCompleted(phase.id)}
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

                    <span className="nqt-item-num tabular">{phase.number}</span>

                    <span className="nqt-item-main">
                      <span className="nqt-roadmap-title-row">
                        <span className="nqt-item-title">{phase.title}</span>
                        <span
                          className={`nqt-phase-priority${isHighest ? " is-highest" : ""}`}
                        >
                          {phase.priority}
                        </span>
                      </span>
                      <span className="nqt-roadmap-desc">
                        {phase.description}
                      </span>
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
