import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export const TCS_READINESS_STORAGE_KEY = "tcs-nqt-readiness-progress";

export const TCS_READINESS_AREAS: Array<{ id: string; label: string }> = [
  { id: "core-java-oop", label: "Core Java and OOP" },
  { id: "dsa-coding", label: "DSA and Coding" },
  { id: "dbms-sql", label: "DBMS and SQL" },
  { id: "operating-system", label: "Operating System" },
  { id: "computer-networks", label: "Computer Networks" },
  { id: "web-development", label: "Web Development" },
  { id: "cloud-devops", label: "Cloud and DevOps" },
  { id: "ai-ml", label: "AI and ML" },
  { id: "project-preparation", label: "Project Preparation" },
  { id: "managerial-round", label: "Managerial Round" },
  { id: "hr-round", label: "HR Round" },
  { id: "mock-interviews", label: "Mock Interviews" },
];

type TcsReadinessHeroProps = {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
};

const RING_SIZE = 104;
const RING_STROKE = 8;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function getReadinessStatus(done: number, total: number): string {
  if (done === 0) return "Ready to begin";
  if (done === total) return "Interview ready";
  const pct = done / total;
  if (pct >= 0.75) return "Almost there";
  if (pct >= 0.4) return "Strong momentum";
  return "Building base";
}

export function TcsReadinessHero({
  checked,
  onToggle,
}: TcsReadinessHeroProps) {
  // Always open by default whenever TCS NQT section is opened
  const [isOpen, setIsOpen] = useState(true);

  const total = TCS_READINESS_AREAS.length;
  const done = TCS_READINESS_AREAS.filter((area) => checked[area.id]).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const dashOffset = RING_CIRCUMFERENCE * (1 - pct / 100);
  const statusLabel = getReadinessStatus(done, total);

  return (
    <section
      className={`nqt-readiness-hero${isOpen ? " is-open" : ""}${done === total ? " is-complete" : ""}`}
      aria-label="Digital + Prime readiness tracker"
    >
      {/* Subtle ambient background glows */}
      <span className="nqt-rh-glow nqt-rh-glow-a" aria-hidden="true" />
      <span className="nqt-rh-glow nqt-rh-glow-b" aria-hidden="true" />

      <div className="nqt-rh-top">
        <div className="nqt-rh-summary">
          {/* Vector progress ring */}
          <div
            className="nqt-rh-ring-wrap"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Digital + Prime readiness: ${pct}%`}
          >
            <svg
              width={RING_SIZE}
              height={RING_SIZE}
              viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
              className="nqt-rh-ring"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="nqtReadinessGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                fill="none"
                strokeWidth={RING_STROKE}
                className="nqt-rh-ring-track"
              />
              <motion.circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                fill="none"
                strokeWidth={RING_STROKE}
                stroke="url(#nqtReadinessGrad)"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                initial={false}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="nqt-rh-ring-progress"
              />
            </svg>
            <div className="nqt-rh-ring-center">
              <strong className="tabular">{pct}%</strong>
              <span>ready</span>
            </div>
          </div>

          <div className="nqt-rh-copy">
            <div className="nqt-rh-badges">
              <span className="nqt-rh-eyebrow">
                <i className="nqt-rh-dot" aria-hidden="true" />
                Core Readiness
              </span>
              <span
                className={`nqt-rh-status${done === total ? " is-complete" : ""}`}
              >
                {statusLabel}
              </span>
            </div>

            <h2 className="nqt-rh-title">Digital + Prime readiness</h2>
          </div>
        </div>

        <button
          type="button"
          className="nqt-rh-toggle"
          aria-expanded={isOpen}
          aria-controls="nqt-readiness-panel"
          aria-label={isOpen ? "Hide checklist" : "Open checklist"}
          title={isOpen ? "Hide checklist" : "Open checklist"}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <ChevronDown
            size={18}
            strokeWidth={2.2}
            className="nqt-rh-chevron"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* 12-segment micro progress strip */}
      <div className="nqt-rh-segments" aria-hidden="true">
        {TCS_READINESS_AREAS.map((area) => (
          <span
            key={area.id}
            className={`nqt-rh-segment${checked[area.id] ? " is-done" : ""}`}
          />
        ))}
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="nqt-readiness-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="nqt-rh-body">
              <div
                className="nqt-rh-grid"
                role="group"
                aria-label="12 preparation areas"
              >
                {TCS_READINESS_AREAS.map((area, idx) => {
                  const isDone = Boolean(checked[area.id]);
                  return (
                    <motion.button
                      key={area.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isDone}
                      className={`nqt-rh-tile${isDone ? " is-done" : ""}`}
                      onClick={() => onToggle(area.id)}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span
                        className={`nqt-rh-check${isDone ? " is-done" : ""}`}
                        aria-hidden="true"
                      >
                        {isDone && (
                          <motion.span
                            initial={{ scale: 0.4, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{
                              duration: 0.16,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{ display: "grid", placeItems: "center" }}
                          >
                            <Check size={12} strokeWidth={3} />
                          </motion.span>
                        )}
                      </span>
                      <span className="nqt-rh-tile-label">{area.label}</span>
                      <span className="nqt-rh-tile-num tabular" aria-hidden="true">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
