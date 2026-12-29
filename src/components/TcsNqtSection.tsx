import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleHelp,
  Copy,
  PlayCircle,
  Search,
  X,
} from "lucide-react";
import {
  TCS_NQT_QUESTIONS,
  type TcsNqtQuestion,
} from "../data/tcsNqtQuestions";
import {
  TCS_PROCESS_STEPS,
  TCS_PROCESS_STORAGE_KEY,
} from "../data/tcsNqtProcess";
import {
  TCS_NQT_SUBSECTIONS,
  type TcsNqtSubsectionId,
} from "../data/tcsNqtSections";
import {
  getSectionTrackableIds,
  TCS_IQ_STORAGE_KEY,
  TCS_INTERVIEW_QA_SECTIONS,
} from "../data/tcsInterviewQuestions";
import {
  TCS_ROADMAP_PHASES,
  TCS_ROADMAP_STORAGE_KEY,
} from "../data/tcsMasterRoadmap";
import {
  getInterviewDayTrackableIds,
  TCS_INTERVIEW_DAY_STORAGE_KEY,
} from "../data/tcsInterviewDay";
import {
  getForgottenTrackableIds,
  TCS_FORGOTTEN_STORAGE_KEY,
} from "../data/tcsOftenForgotten";
import { getHrTrackableIds, TCS_HR_STORAGE_KEY } from "../data/tcsHrRound";
import {
  TCS_MR_LEADERSHIP_QUESTIONS,
  TCS_MR_SCENARIOS,
  TCS_MR_STORAGE_KEY,
} from "../data/tcsManagerialRound";
import {
  TCS_PROJECT_PREP_STORAGE_KEY,
  TCS_PROJECT_QUESTIONS,
} from "../data/tcsProjectPrep";
import {
  TCS_TECH_CHECKLIST_STORAGE_KEY,
  TCS_TECHNICAL_TOPICS,
} from "../data/tcsTechnicalChecklist";
import { readStore } from "../utils";
import { TcsHrRoundView } from "./TcsHrRoundView";
import { TcsInterviewDayView } from "./TcsInterviewDayView";
import { TcsInterviewProcessView } from "./TcsInterviewProcessView";
import { TcsInterviewQuestionsView } from "./TcsInterviewQuestionsView";
import { TcsManagerialRoundView } from "./TcsManagerialRoundView";
import { TcsMasterRoadmapView } from "./TcsMasterRoadmapView";
import { TcsOftenForgottenView } from "./TcsOftenForgottenView";
import { TcsProjectPrepView } from "./TcsProjectPrepView";
import {
  TCS_READINESS_STORAGE_KEY,
  TcsReadinessHero,
} from "./TcsReadinessHero";
import { TcsTechnicalChecklistView } from "./TcsTechnicalChecklistView";
import { EditorialCard } from "./TopicCard";
import {
  DifficultyLabel,
  LeetCodeLogo,
  PageHeader,
  ProgressBar,
  SegmentedControl,
} from "./ui";

const STORAGE_KEY = "tcs-nqt-progress";

type StatusFilter = "all" | "todo" | "done";

function IoBlock({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="nqt-io-block">
      <div className="nqt-io-head">
        <span>{label}</span>
        <button
          type="button"
          className={`nqt-copy-btn${copied ? " is-copied" : ""}`}
          onClick={handleCopy}
          aria-label={`Copy ${label.toLowerCase()}`}
          title={copied ? "Copied" : `Copy ${label.toLowerCase()}`}
        >
          {copied ? (
            <>
              <Check size={12} strokeWidth={2.6} />
              <span>Copied</span>
            </>
          ) : (
            <Copy size={12} strokeWidth={2} />
          )}
        </button>
      </div>
      <pre className="nqt-io-pre">
        <code>{value}</code>
      </pre>
    </div>
  );
}

export function TcsNqtSection({ dark }: { dark: boolean }) {
  const [activeSection, setActiveSection] = useState<TcsNqtSubsectionId | null>(null);
  const [completed, setCompleted] = useState<Record<string, boolean>>(() =>
    readStore(STORAGE_KEY, {})
  );
  const [processReviewed, setProcessReviewed] = useState<Record<string, boolean>>(() =>
    readStore(TCS_PROCESS_STORAGE_KEY, {})
  );
  const [techChecked, setTechChecked] = useState<Record<string, boolean>>(() =>
    readStore(TCS_TECH_CHECKLIST_STORAGE_KEY, {})
  );
  const [iqReviewed, setIqReviewed] = useState<Record<string, boolean>>(() =>
    readStore(TCS_IQ_STORAGE_KEY, {})
  );
  const [projectReviewed, setProjectReviewed] = useState<Record<string, boolean>>(() =>
    readStore(TCS_PROJECT_PREP_STORAGE_KEY, {})
  );
  const [mrReviewed, setMrReviewed] = useState<Record<string, boolean>>(() =>
    readStore(TCS_MR_STORAGE_KEY, {})
  );
  const [hrReviewed, setHrReviewed] = useState<Record<string, boolean>>(() =>
    readStore(TCS_HR_STORAGE_KEY, {})
  );
  const [forgottenReviewed, setForgottenReviewed] = useState<Record<string, boolean>>(() =>
    readStore(TCS_FORGOTTEN_STORAGE_KEY, {})
  );
  const [dayReviewed, setDayReviewed] = useState<Record<string, boolean>>(() =>
    readStore(TCS_INTERVIEW_DAY_STORAGE_KEY, {})
  );
  const [roadmapDone, setRoadmapDone] = useState<Record<string, boolean>>(() =>
    readStore(TCS_ROADMAP_STORAGE_KEY, {})
  );
  const [readinessChecked, setReadinessChecked] = useState<Record<string, boolean>>(() =>
    readStore(TCS_READINESS_STORAGE_KEY, {})
  );
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const first = TCS_NQT_QUESTIONS[0];
    return first ? { [first.id]: true } : {};
  });
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem(TCS_PROCESS_STORAGE_KEY, JSON.stringify(processReviewed));
  }, [processReviewed]);

  useEffect(() => {
    localStorage.setItem(TCS_TECH_CHECKLIST_STORAGE_KEY, JSON.stringify(techChecked));
  }, [techChecked]);

  useEffect(() => {
    localStorage.setItem(TCS_IQ_STORAGE_KEY, JSON.stringify(iqReviewed));
  }, [iqReviewed]);

  useEffect(() => {
    localStorage.setItem(TCS_PROJECT_PREP_STORAGE_KEY, JSON.stringify(projectReviewed));
  }, [projectReviewed]);

  useEffect(() => {
    localStorage.setItem(TCS_MR_STORAGE_KEY, JSON.stringify(mrReviewed));
  }, [mrReviewed]);

  useEffect(() => {
    localStorage.setItem(TCS_HR_STORAGE_KEY, JSON.stringify(hrReviewed));
  }, [hrReviewed]);

  useEffect(() => {
    localStorage.setItem(TCS_FORGOTTEN_STORAGE_KEY, JSON.stringify(forgottenReviewed));
  }, [forgottenReviewed]);

  useEffect(() => {
    localStorage.setItem(TCS_INTERVIEW_DAY_STORAGE_KEY, JSON.stringify(dayReviewed));
  }, [dayReviewed]);

  useEffect(() => {
    localStorage.setItem(TCS_ROADMAP_STORAGE_KEY, JSON.stringify(roadmapDone));
  }, [roadmapDone]);

  useEffect(() => {
    localStorage.setItem(
      TCS_READINESS_STORAGE_KEY,
      JSON.stringify(readinessChecked)
    );
  }, [readinessChecked]);

  const processStats = useMemo(() => {
    const total = TCS_PROCESS_STEPS.length;
    const done = TCS_PROCESS_STEPS.filter((s) => processReviewed[s.id]).length;
    return { total, done };
  }, [processReviewed]);

  const techStats = useMemo(() => {
    const items = TCS_TECHNICAL_TOPICS.flatMap((topic) => topic.items);
    const total = items.length;
    const done = items.filter((item) => techChecked[item.id]).length;
    return { total, done };
  }, [techChecked]);

  const iqStats = useMemo(() => {
    const ids = TCS_INTERVIEW_QA_SECTIONS.flatMap(getSectionTrackableIds);
    const total = ids.length;
    const done = ids.filter((id) => iqReviewed[id]).length;
    return { total, done };
  }, [iqReviewed]);

  const projectStats = useMemo(() => {
    const total = TCS_PROJECT_QUESTIONS.length;
    const done = TCS_PROJECT_QUESTIONS.filter((q) => projectReviewed[q.id]).length;
    return { total, done };
  }, [projectReviewed]);

  const mrStats = useMemo(() => {
    const total = TCS_MR_LEADERSHIP_QUESTIONS.length + TCS_MR_SCENARIOS.length;
    const done =
      TCS_MR_LEADERSHIP_QUESTIONS.filter((q) => mrReviewed[q.id]).length +
      TCS_MR_SCENARIOS.filter((s) => mrReviewed[s.id]).length;
    return { total, done };
  }, [mrReviewed]);

  const hrStats = useMemo(() => {
    const ids = getHrTrackableIds();
    const total = ids.length;
    const done = ids.filter((id) => hrReviewed[id]).length;
    return { total, done };
  }, [hrReviewed]);

  const forgottenStats = useMemo(() => {
    const ids = getForgottenTrackableIds();
    const total = ids.length;
    const done = ids.filter((id) => forgottenReviewed[id]).length;
    return { total, done };
  }, [forgottenReviewed]);

  const dayStats = useMemo(() => {
    const ids = getInterviewDayTrackableIds();
    const total = ids.length;
    const done = ids.filter((id) => dayReviewed[id]).length;
    return { total, done };
  }, [dayReviewed]);

  const roadmapStats = useMemo(() => {
    const total = TCS_ROADMAP_PHASES.length;
    const done = TCS_ROADMAP_PHASES.filter((p) => roadmapDone[p.id]).length;
    return { total, done };
  }, [roadmapDone]);

  const stats = useMemo(() => {
    const total = TCS_NQT_QUESTIONS.length;
    const done = TCS_NQT_QUESTIONS.filter((q) => completed[q.id]).length;
    const todo = total - done;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { total, done, todo, pct };
  }, [completed]);

  const filteredQuestions = useMemo(() => {
    const term = query.trim().toLowerCase();
    return TCS_NQT_QUESTIONS.filter((q) => {
      const isDone = Boolean(completed[q.id]);
      if (statusFilter === "done" && !isDone) return false;
      if (statusFilter === "todo" && isDone) return false;
      if (!term) return true;
      return [
        q.title,
        q.topic,
        q.difficulty,
        String(q.number),
        ...q.statement,
        ...(q.rules ?? []),
        q.approach ?? "",
        q.reported ?? "",
      ].some((text) => text.toLowerCase().includes(term));
    });
  }, [query, statusFilter, completed]);

  const toggleDone = (id: string) => {
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderQuestion = (q: TcsNqtQuestion) => {
    const isDone = Boolean(completed[q.id]);
    const isOpen = Boolean(openIds[q.id]);
    const panelId = `nqt-panel-${q.id}`;
    const triggerId = `nqt-trigger-${q.id}`;
    const examples = q.examples ?? [];
    const hasMultipleExamples = examples.length > 1;

    return (
      <article
        key={q.id}
        className={`nqt-item${isOpen ? " is-open" : ""}${isDone ? " is-done" : ""}`}
      >
        <div className="nqt-item-head">
          <button
            type="button"
            role="checkbox"
            aria-checked={isDone}
            aria-label={
              isDone
                ? `Mark "${q.title}" as unsolved`
                : `Mark "${q.title}" as solved`
            }
            title={isDone ? "Mark as unsolved" : "Mark as solved"}
            className={`tick-btn${isDone ? " is-done" : ""}`}
            onClick={() => toggleDone(q.id)}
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
            onClick={() => toggleOpen(q.id)}
          >
            <span className="nqt-item-num tabular">
              {String(q.number).padStart(2, "0")}
            </span>

            <span className="nqt-item-main">
              <span className="nqt-item-title">{q.title}</span>
              <span className="nqt-item-meta">
                <span>{q.topic}</span>
                <span className="nqt-meta-sep" aria-hidden="true">·</span>
                <DifficultyLabel value={q.difficulty} />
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
                <div className="nqt-block">
                  <div className="nqt-label">Problem Statement</div>
                  <div className="nqt-prose">
                    {q.statement.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {q.rules && q.rules.length > 0 && (
                  <div className="nqt-block">
                    <div className="nqt-label">{q.rulesTitle || "Criteria"}</div>
                    <ul className="nqt-rules">
                      {q.rules.map((rule, idx) => (
                        <li key={idx}>{rule}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {q.constraints && q.constraints.length > 0 && (
                  <div className="nqt-block">
                    <div className="nqt-label">Constraints</div>
                    <div className="nqt-constraints">
                      {q.constraints.map((c, idx) => (
                        <code key={idx} className="nqt-constraint-chip">
                          {c}
                        </code>
                      ))}
                    </div>
                  </div>
                )}

                {examples.length > 0 && (
                  <div className="nqt-block">
                    <div className="nqt-examples">
                      {examples.map((ex, idx) => {
                        const prefix = hasMultipleExamples
                          ? ex.label || `Sample ${idx + 1}`
                          : "Sample";
                        return (
                          <div key={idx} className="nqt-example">
                            {hasMultipleExamples && (
                              <div className="nqt-label">{prefix}</div>
                            )}
                            <div className="nqt-io-grid">
                              <IoBlock
                                label={hasMultipleExamples ? "Input" : "Sample Input"}
                                value={ex.input}
                              />
                              <IoBlock
                                label={hasMultipleExamples ? "Output" : "Sample Output"}
                                value={ex.output}
                              />
                            </div>
                            {ex.explanation && (
                              <p className="nqt-explanation">{ex.explanation}</p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {q.approach && (
                  <div className="nqt-block">
                    <div className="nqt-label">Approach</div>
                    <p className="nqt-approach">{q.approach}</p>
                  </div>
                )}

                {q.complexity && (
                  <div className="nqt-block">
                    <div className="nqt-label">Complexity</div>
                    <div>
                      <code className="nqt-constraint-chip">{q.complexity}</code>
                    </div>
                  </div>
                )}

                {(q.note || q.videoUrl || q.leetcodeUrl || q.reported) && (
                  <div className="nqt-footer-row">
                    {q.note && <p className="nqt-note">{q.note}</p>}
                    {(q.videoUrl || q.leetcodeUrl) && (
                      <div className="nqt-links">
                        {q.videoUrl && (
                          <a
                            href={q.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nqt-video-link"
                          >
                            <PlayCircle size={14} strokeWidth={2} />
                            <span>Video solution</span>
                            <ArrowUpRight size={13} strokeWidth={2} />
                          </a>
                        )}
                        {q.leetcodeUrl && (
                          <a
                            href={q.leetcodeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nqt-video-link"
                          >
                            <LeetCodeLogo size={13} />
                            <span>{q.leetcodeLabel || "LeetCode"}</span>
                            <ArrowUpRight size={13} strokeWidth={2} />
                          </a>
                        )}
                      </div>
                    )}
                    {q.reported && <p className="nqt-reported">{q.reported}</p>}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    );
  };

  const openSubsection = (id: TcsNqtSubsectionId) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence mode="wait">
      {activeSection === null ? (
        <motion.div
          key="nqt-hub"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <PageHeader
            eyebrow="Placement Prep"
            title="TCS NQT"
            description="Focused practice for your placement round."
          />

          <TcsReadinessHero
            checked={readinessChecked}
            onToggle={(id) =>
              setReadinessChecked((prev) => ({ ...prev, [id]: !prev[id] }))
            }
          />

          <div className="editorial-topic-grid" aria-label="TCS NQT subsections">
            {TCS_NQT_SUBSECTIONS.map((section, idx) => {
              const cardCounts =
                section.id === "interview-process"
                  ? processStats
                  : section.id === "technical-checklist"
                    ? techStats
                    : section.id === "interview-qa"
                      ? iqStats
                      : section.id === "project-prep"
                        ? projectStats
                        : section.id === "managerial-round"
                          ? mrStats
                          : section.id === "hr-round"
                            ? hrStats
                            : section.id === "often-forgotten"
                              ? forgottenStats
                              : section.id === "interview-day"
                                ? dayStats
                                : section.id === "master-roadmap"
                                  ? roadmapStats
                                  : section.id === "pyq"
                                    ? { total: stats.total, done: stats.done }
                                    : { total: 0, done: 0 };

              return (
                <EditorialCard
                  key={section.id}
                  number={section.number}
                  eyebrow={section.eyebrow}
                  title={section.title}
                  description={section.description}
                  icon={section.icon}
                  variant={section.variant}
                  palette={dark ? section.dark : section.light}
                  total={cardCounts.total}
                  solved={cardCounts.done}
                  index={idx}
                  unitLabel={section.unitLabel}
                  exploreLabel={section.exploreLabel}
                  continueLabel={section.continueLabel}
                  completedLabel={section.completedLabel}
                  onClick={() => openSubsection(section.id)}
                />
              );
            })}
          </div>
        </motion.div>
      ) : activeSection === "interview-process" ? (
        <motion.div
          key="nqt-section-interview-process"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <TcsInterviewProcessView
            reviewed={processReviewed}
            onToggleReviewed={(id) =>
              setProcessReviewed((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onBack={() => setActiveSection(null)}
          />
        </motion.div>
      ) : activeSection === "technical-checklist" ? (
        <motion.div
          key="nqt-section-technical-checklist"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <TcsTechnicalChecklistView
            dark={dark}
            checked={techChecked}
            onToggleChecked={(id) =>
              setTechChecked((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onBack={() => setActiveSection(null)}
          />
        </motion.div>
      ) : activeSection === "interview-qa" ? (
        <motion.div
          key="nqt-section-interview-qa"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <TcsInterviewQuestionsView
            dark={dark}
            reviewed={iqReviewed}
            onToggleReviewed={(id) =>
              setIqReviewed((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onBack={() => setActiveSection(null)}
          />
        </motion.div>
      ) : activeSection === "project-prep" ? (
        <motion.div
          key="nqt-section-project-prep"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <TcsProjectPrepView
            reviewed={projectReviewed}
            onToggleReviewed={(id) =>
              setProjectReviewed((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onBack={() => setActiveSection(null)}
          />
        </motion.div>
      ) : activeSection === "managerial-round" ? (
        <motion.div
          key="nqt-section-managerial-round"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <TcsManagerialRoundView
            reviewed={mrReviewed}
            onToggleReviewed={(id) =>
              setMrReviewed((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onBack={() => setActiveSection(null)}
          />
        </motion.div>
      ) : activeSection === "hr-round" ? (
        <motion.div
          key="nqt-section-hr-round"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <TcsHrRoundView
            reviewed={hrReviewed}
            onToggleReviewed={(id) =>
              setHrReviewed((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onBack={() => setActiveSection(null)}
          />
        </motion.div>
      ) : activeSection === "often-forgotten" ? (
        <motion.div
          key="nqt-section-often-forgotten"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <TcsOftenForgottenView
            reviewed={forgottenReviewed}
            onToggleReviewed={(id) =>
              setForgottenReviewed((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onBack={() => setActiveSection(null)}
          />
        </motion.div>
      ) : activeSection === "interview-day" ? (
        <motion.div
          key="nqt-section-interview-day"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <TcsInterviewDayView
            reviewed={dayReviewed}
            onToggleReviewed={(id) =>
              setDayReviewed((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onBack={() => setActiveSection(null)}
          />
        </motion.div>
      ) : activeSection === "master-roadmap" ? (
        <motion.div
          key="nqt-section-master-roadmap"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <TcsMasterRoadmapView
            completed={roadmapDone}
            onToggleCompleted={(id) =>
              setRoadmapDone((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onBack={() => setActiveSection(null)}
          />
        </motion.div>
      ) : (
        <motion.div
          key={`nqt-section-${activeSection}`}
          className="nqt-page"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className="iq-back-btn"
            onClick={() => setActiveSection(null)}
          >
            <ArrowLeft size={16} strokeWidth={2} />
            <span>All TCS NQT sections</span>
          </button>

          <div className="library-header-row nqt-header-row">
            <div className="page-header-copy">
              <div className="page-eyebrow">TCS NQT</div>
              <h1>Previous Year Questions</h1>
              <p className="nqt-subtitle">
                Frequently asked coding questions with clean problem statements and sample cases.
              </p>
            </div>

            <div className="sql-overall-progress" aria-label="Previous year questions progress">
              <div className="sql-overall-top">
                <span className="tabular">
                  {stats.done} of {stats.total} solved
                </span>
                <strong className="tabular">{stats.pct}%</strong>
              </div>
              <ProgressBar value={stats.pct} variant="thin" />
            </div>
          </div>

          <div className="nqt-toolbar">
            <div className="search-pill nqt-search">
              <Search size={14} />
              <input
                type="text"
                placeholder="Search questions..."
                aria-label="Search TCS NQT questions"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                >
                  <X size={11} strokeWidth={2.5} />
                </button>
              )}
            </div>

            <SegmentedControl<StatusFilter>
              ariaLabel="Filter TCS NQT questions by status"
              layoutId="nqt-status-thumb"
              value={statusFilter}
              onChange={setStatusFilter}
              items={[
                { id: "all", label: "All", count: stats.total },
                { id: "todo", label: "Todo", count: stats.todo },
                { id: "done", label: "Solved", count: stats.done },
              ]}
            />
          </div>

          {filteredQuestions.length > 0 ? (
            <section className="nqt-list" aria-label="TCS NQT coding questions">
              {filteredQuestions.map(renderQuestion)}
            </section>
          ) : (
            <div className="empty-state">
              <CircleHelp size={30} strokeWidth={1.5} />
              <h3>No matching questions</h3>
              <p>
                {statusFilter === "done" && stats.done === 0
                  ? "Check off a question once you solve it to track it here."
                  : "Try clearing your search or switching the status filter."}
              </p>
              {(query.trim() || statusFilter !== "all") && (
                <button
                  type="button"
                  className="link-action"
                  onClick={() => {
                    setQuery("");
                    setStatusFilter("all");
                  }}
                >
                  Reset filters
                </button>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
