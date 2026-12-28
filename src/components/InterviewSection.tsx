import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, type MotionStyle } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Atom,
  Bookmark,
  Boxes,
  Braces,
  Check,
  Cloud,
  Coffee,
  Container,
  Database,
  Layers,
  Layout,
  Leaf,
  Network,
  Route,
  Search,
  Server,
  Sparkles,
  X,
} from "lucide-react";
import {
  INTERVIEW_SUBJECTS,
  type InterviewIconKey,
  type InterviewLevel,
  type InterviewSubject,
} from "../data/interviewSubjects";
import { readStore } from "../utils";
import { PageHeader } from "./ui";

const ICON_MAP: Record<InterviewIconKey, typeof Boxes> = {
  boxes: Boxes,
  coffee: Coffee,
  braces: Braces,
  atom: Atom,
  layout: Layout,
  server: Server,
  route: Route,
  layers: Layers,
  leaf: Leaf,
  database: Database,
  network: Network,
  container: Container,
  cloud: Cloud,
};

const DONE_STORAGE_KEY = "iq-done-v1";
const REVISION_STORAGE_KEY = "iq-revision-v1";

type LevelFilter = "All" | InterviewLevel | "Revision";

type InterviewSectionProps = {
  dark: boolean;
};

type SubjectCardProps = {
  subject: InterviewSubject;
  index: number;
  dark: boolean;
  solvedCount: number;
  onSelect: (subject: InterviewSubject) => void;
};

function SubjectCard({ subject, index, dark, solvedCount, onSelect }: SubjectCardProps) {
  const Icon = ICON_MAP[subject.iconKey];
  const accent = dark ? subject.accentDark : subject.accentLight;
  const questionCount = subject.questions.length;

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const cardStyle = {
    "--iq-accent": accent,
  } as MotionStyle;

  return (
    <motion.button
      type="button"
      className="iq-card"
      style={cardStyle}
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.22, delay: Math.min(index * 0.02, 0.16), ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onClick={() => onSelect(subject)}
      aria-label={`Open ${subject.name} interview questions`}
    >
      <span className="iq-card-spotlight" aria-hidden="true" />
      <span className="iq-card-accent-bar" aria-hidden="true" />
      <span className="iq-card-watermark" aria-hidden="true">
        {subject.shortLabel}
      </span>

      <div className="iq-card-top">
        <span className="iq-card-icon" aria-hidden="true">
          <Icon size={20} strokeWidth={1.8} />
        </span>
        <span className="iq-card-arrow" aria-hidden="true">
          <ArrowUpRight size={17} strokeWidth={1.9} />
        </span>
      </div>

      <div className="iq-card-body">
        <h3 className="iq-card-title">{subject.name}</h3>
        <span className="iq-card-category tabular">
          {questionCount > 0 ? `${solvedCount}/${questionCount} solved` : subject.category}
        </span>
      </div>
    </motion.button>
  );
}

export function InterviewSection({ dark }: InterviewSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<InterviewSubject | null>(null);
  const [questionQuery, setQuestionQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("All");

  const [doneMap, setDoneMap] = useState<Record<string, boolean>>(() =>
    readStore(DONE_STORAGE_KEY, {})
  );
  const [revisionMap, setRevisionMap] = useState<Record<string, boolean>>(() =>
    readStore(REVISION_STORAGE_KEY, {})
  );

  useEffect(() => {
    localStorage.setItem(DONE_STORAGE_KEY, JSON.stringify(doneMap));
  }, [doneMap]);

  useEffect(() => {
    localStorage.setItem(REVISION_STORAGE_KEY, JSON.stringify(revisionMap));
  }, [revisionMap]);

  const filteredSubjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return INTERVIEW_SUBJECTS;
    return INTERVIEW_SUBJECTS.filter((subject) => (
      subject.name.toLowerCase().includes(q) ||
      subject.category.toLowerCase().includes(q) ||
      subject.shortLabel.toLowerCase().includes(q)
    ));
  }, [searchQuery]);

  const handleOpenSubject = (subject: InterviewSubject) => {
    setSelectedSubject(subject);
    setQuestionQuery("");
    setLevelFilter("All");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setSelectedSubject(null);
    setQuestionQuery("");
    setLevelFilter("All");
  };

  const toggleDone = (id: string) => {
    setDoneMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleRevision = (id: string) => {
    setRevisionMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const subjectQuestions = selectedSubject?.questions ?? [];

  const subjectSolvedCount = useMemo(
    () => subjectQuestions.filter((q) => doneMap[q.id]).length,
    [subjectQuestions, doneMap]
  );

  const subjectRevisionCount = useMemo(
    () => subjectQuestions.filter((q) => revisionMap[q.id]).length,
    [subjectQuestions, revisionMap]
  );

  const filteredQuestions = useMemo(() => {
    const q = questionQuery.trim().toLowerCase();
    return subjectQuestions.filter((item) => {
      if (levelFilter === "Revision" && !revisionMap[item.id]) return false;
      if (levelFilter !== "All" && levelFilter !== "Revision" && item.difficulty !== levelFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        String(item.number).includes(q) ||
        item.difficulty.toLowerCase().includes(q)
      );
    });
  }, [subjectQuestions, levelFilter, questionQuery, revisionMap]);

  return (
    <AnimatePresence mode="wait">
      {selectedSubject ? (
        <motion.div
          key={`subject-${selectedSubject.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="iq-detail-view"
          style={
            {
              "--iq-accent": dark ? selectedSubject.accentDark : selectedSubject.accentLight,
            } as MotionStyle
          }
        >
          <div className="iq-detail-topbar">
            <button
              type="button"
              className="iq-back-btn"
              onClick={handleBack}
            >
              <ArrowLeft size={16} strokeWidth={2} />
              <span>All subjects</span>
            </button>

            {subjectQuestions.length > 0 && (
              <span className="iq-progress-chip tabular">
                {subjectSolvedCount}/{subjectQuestions.length} done
              </span>
            )}
          </div>

          <div className="iq-detail-header-row">
            <div className="iq-detail-heading-group">
              <span className="iq-card-icon iq-detail-icon" aria-hidden="true">
                {(() => {
                  const Icon = ICON_MAP[selectedSubject.iconKey];
                  return <Icon size={22} strokeWidth={1.85} />;
                })()}
              </span>
              <h1 className="iq-detail-title">{selectedSubject.name}</h1>
            </div>

            {subjectQuestions.length > 0 && (
              <div className="search-pill iq-search">
                <Search size={14} />
                <input
                  type="text"
                  placeholder="Search questions..."
                  aria-label={`Search ${selectedSubject.name} questions`}
                  value={questionQuery}
                  onChange={(e) => setQuestionQuery(e.target.value)}
                />
                {questionQuery && (
                  <button
                    type="button"
                    className="search-clear"
                    aria-label="Clear question search"
                    onClick={() => setQuestionQuery("")}
                  >
                    <X size={11} strokeWidth={2.5} />
                  </button>
                )}
              </div>
            )}
          </div>

          {subjectQuestions.length === 0 ? (
            <div className="iq-empty-card">
              <div className="iq-empty-icon" aria-hidden="true">
                <Sparkles size={22} strokeWidth={1.7} />
              </div>
              <h3>No questions added yet</h3>
              <p>
                This <strong>{selectedSubject.name}</strong> collection is ready. Share your
                questions for this subject whenever you want to add them here.
              </p>
              <button
                type="button"
                className="iq-empty-btn"
                onClick={handleBack}
              >
                Browse other subjects
              </button>
            </div>
          ) : (
            <>
              {(selectedSubject.summary || (selectedSubject.topicsCovered && selectedSubject.topicsCovered.length > 0)) && (
                <div className="iq-topics-overview">
                  {selectedSubject.summary && (
                    <p className="iq-topics-summary">{selectedSubject.summary}</p>
                  )}
                  {selectedSubject.topicsCovered && selectedSubject.topicsCovered.length > 0 && (
                    <div className="iq-topics-chips" aria-label="Topics covered">
                      {selectedSubject.topicsCovered.map((topic) => (
                        <span key={topic} className="iq-topic-chip">
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="iq-table-controls" role="tablist" aria-label="Filter questions">
                {(["All", "Easy", "Medium", "Hard", "Revision"] as LevelFilter[]).map((filter) => {
                  const active = levelFilter === filter;
                  const count =
                    filter === "All"
                      ? subjectQuestions.length
                      : filter === "Revision"
                        ? subjectRevisionCount
                        : subjectQuestions.filter((q) => q.difficulty === filter).length;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`iq-level-tab${active ? " active" : ""}`}
                      onClick={() => setLevelFilter(filter)}
                    >
                      <span>{filter}</span>
                      <span className="iq-level-tab-count tabular">{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="iq-table-wrap">
                <table className="iq-table">
                  <thead>
                    <tr>
                      <th className="iq-col-status">Status</th>
                      <th className="iq-col-problem">Problem</th>
                      <th className="iq-col-revision">Revision</th>
                      <th className="iq-col-level">Level</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredQuestions.map((item) => {
                      const isDone = Boolean(doneMap[item.id]);
                      const isRevision = Boolean(revisionMap[item.id]);
                      const levelClass = item.difficulty.toLowerCase();

                      return (
                        <tr key={item.id} className={isDone ? "is-done" : undefined}>
                          <td className="iq-col-status">
                            <button
                              type="button"
                              className={`iq-check-btn${isDone ? " checked" : ""}`}
                              aria-label={isDone ? `Mark question ${item.number} as not done` : `Mark question ${item.number} as done`}
                              aria-pressed={isDone}
                              onClick={() => toggleDone(item.id)}
                            >
                              {isDone && <Check size={12} strokeWidth={3} />}
                            </button>
                          </td>
                          <td className="iq-col-problem">
                            <span className="iq-prob-num tabular">{item.number}.</span>
                            <span className="iq-prob-title">{item.question}</span>
                          </td>
                          <td className="iq-col-revision">
                            <button
                              type="button"
                              className={`iq-rev-btn${isRevision ? " active" : ""}`}
                              aria-label={isRevision ? `Remove question ${item.number} from revision` : `Mark question ${item.number} for revision`}
                              aria-pressed={isRevision}
                              onClick={() => toggleRevision(item.id)}
                            >
                              <Bookmark
                                size={15}
                                strokeWidth={1.9}
                                fill={isRevision ? "currentColor" : "none"}
                              />
                            </button>
                          </td>
                          <td className="iq-col-level">
                            <span className={`iq-level-badge ${levelClass}`}>
                              {item.difficulty}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {filteredQuestions.length === 0 && (
                  <div className="iq-table-empty">
                    No questions match your current filter.
                  </div>
                )}
              </div>
            </>
          )}
        </motion.div>
      ) : (
        <motion.div
          key="subjects-hub"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="iq-header-row">
            <PageHeader title="Interview questions" />

            <div className="search-pill iq-search">
              <Search size={14} />
              <input
                type="text"
                placeholder="Search subjects..."
                aria-label="Filter interview subjects"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="Clear subject search"
                  onClick={() => setSearchQuery("")}
                >
                  <X size={11} strokeWidth={2.5} />
                </button>
              )}
            </div>
          </div>

          {filteredSubjects.length > 0 ? (
            <div className="iq-grid" aria-label="Interview subject cards">
              <AnimatePresence mode="popLayout">
                {filteredSubjects.map((subject) => (
                  <SubjectCard
                    key={subject.id}
                    subject={subject}
                    index={INTERVIEW_SUBJECTS.findIndex((s) => s.id === subject.id)}
                    dark={dark}
                    solvedCount={subject.questions.filter((q) => doneMap[q.id]).length}
                    onSelect={handleOpenSubject}
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="iq-empty-card">
              <div className="iq-empty-icon" aria-hidden="true">
                <Search size={20} strokeWidth={1.7} />
              </div>
              <h3>No matching subjects</h3>
              <p>Try a different keyword to find your subject.</p>
              <button
                type="button"
                className="iq-empty-btn"
                onClick={() => setSearchQuery("")}
              >
                Show all subjects
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
