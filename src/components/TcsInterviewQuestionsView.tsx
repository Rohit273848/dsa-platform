import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, ChevronDown, Copy } from "lucide-react";
import {
  getSectionTrackableIds,
  TCS_INTERVIEW_QA_SECTIONS,
  type TcsInlineTable,
  type TcsInterviewQaSection,
  type TcsQaItem,
} from "../data/tcsInterviewQuestions";
import { EditorialCard } from "./TopicCard";
import { PageHeader, ProgressBar } from "./ui";

type TcsInterviewQuestionsViewProps = {
  dark: boolean;
  reviewed: Record<string, boolean>;
  onToggleReviewed: (id: string) => void;
  onBack: () => void;
};

function SqlCodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="nqt-io-block">
      <div className="nqt-io-head">
        <span>SQL</span>
        <button
          type="button"
          className={`nqt-copy-btn${copied ? " is-copied" : ""}`}
          onClick={handleCopy}
          aria-label="Copy SQL query"
          title={copied ? "Copied" : "Copy SQL query"}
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
        <code>{code}</code>
      </pre>
    </div>
  );
}

function InlineTable({ table }: { table: TcsInlineTable }) {
  return (
    <div className="nqt-process-table-wrap">
      <table className="nqt-process-table">
        <thead>
          <tr>
            {table.headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, idx) => (
            <tr key={idx}>
              {row.map((cell, cellIdx) => (
                <td key={cellIdx} className={cellIdx === 0 ? "nqt-pt-sec" : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TcsInterviewQuestionsView({
  dark,
  reviewed,
  onToggleReviewed,
  onBack,
}: TcsInterviewQuestionsViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const selectedSection = selectedId
    ? TCS_INTERVIEW_QA_SECTIONS.find((s) => s.id === selectedId) ?? null
    : null;

  const openSection = (section: TcsInterviewQaSection) => {
    setSelectedId(section.id);
    const firstQa = section.qaItems?.[0] ?? section.sqlQaItems?.[0];
    setOpenIds(firstQa ? { [firstQa.id]: true } : {});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderQaAccordion = (item: TcsQaItem) => {
    const isDone = Boolean(reviewed[item.id]);
    const isOpen = Boolean(openIds[item.id]);
    const panelId = `nqt-qa-panel-${item.id}`;
    const triggerId = `nqt-qa-trigger-${item.id}`;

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
                : `Mark "${item.question}" as reviewed`
            }
            className={`tick-btn${isDone ? " is-done" : ""}`}
            onClick={() => onToggleReviewed(item.id)}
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
                {item.paragraphs && item.paragraphs.length > 0 && (
                  <div className="nqt-prose">
                    {item.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                )}

                {item.list && item.list.length > 0 && (
                  <div className="nqt-block">
                    {item.listTitle && (
                      <div className="nqt-label">{item.listTitle}</div>
                    )}
                    {item.orderedList ? (
                      <ol className="nqt-ordered-list">
                        {item.list.map((entry, idx) => (
                          <li key={idx}>{entry}</li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="nqt-rules">
                        {item.list.map((entry, idx) => (
                          <li key={idx}>{entry}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {item.table && <InlineTable table={item.table} />}

                {item.sql && <SqlCodeBlock code={item.sql} />}

                {item.example && (
                  <div className="nqt-process-tip">
                    <span className="nqt-process-tip-label">Example</span>
                    <p>{item.example}</p>
                  </div>
                )}

                {item.note && <p className="nqt-note">{item.note}</p>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    );
  };

  const renderCheckList = (
    items: Array<{ id: string; text: string }>,
    ariaLabel: string
  ) => (
    <section className="nqt-list" aria-label={ariaLabel}>
      {items.map((item) => {
        const isDone = Boolean(reviewed[item.id]);
        return (
          <article key={item.id} className={`nqt-item${isDone ? " is-done" : ""}`}>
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
                      transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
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
  );

  const renderDetail = (section: TcsInterviewQaSection) => {
    const ids = getSectionTrackableIds(section);
    const total = ids.length;
    const done = ids.filter((id) => reviewed[id]).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    return (
      <div className="nqt-page">
        <button
          type="button"
          className="iq-back-btn"
          onClick={() => setSelectedId(null)}
        >
          <ArrowLeft size={16} strokeWidth={2} />
          <span>Most Important Interview Questions</span>
        </button>

        <div className="library-header-row nqt-header-row">
          <div className="page-header-copy">
            <div className="page-eyebrow">
              {section.number} · {section.priority}
            </div>
            <h1>{section.title}</h1>
            <p className="nqt-subtitle">
              {section.intro || section.description}
            </p>
          </div>

          <div
            className="sql-overall-progress"
            aria-label={`${section.title} progress`}
          >
            <div className="sql-overall-top">
              <span className="tabular">
                {done}/{total} reviewed
              </span>
              <strong className="tabular">{pct}%</strong>
            </div>
            <ProgressBar value={pct} variant="thin" />
          </div>
        </div>

        {/* Standard Q&A accordions */}
        {section.qaItems && section.qaItems.length > 0 && (
          <section
            className="nqt-list nqt-qa-list"
            aria-label={`${section.title} questions and answers`}
          >
            {section.qaItems.map(renderQaAccordion)}
          </section>
        )}

        {/* SQL coding questions block (3.3) */}
        {section.sqlQaItems && section.sqlQaItems.length > 0 && (
          <div className="nqt-qa-subsection">
            <h2 className="nqt-qa-subheading">SQL coding questions</h2>
            {(section.sqlIntro || section.sqlSchema) && (
              <div className="nqt-schema-banner">
                {section.sqlIntro && <span>{section.sqlIntro}</span>}
                {section.sqlSchema && (
                  <code className="nqt-constraint-chip">{section.sqlSchema}</code>
                )}
              </div>
            )}
            <section
              className="nqt-list nqt-qa-list"
              aria-label="SQL coding questions"
            >
              {section.sqlQaItems.map(renderQaAccordion)}
            </section>
          </div>
        )}

        {/* Coding problems table (3.2) */}
        {section.codingProblems && section.codingProblems.length > 0 && (
          <div className="nqt-process-table-wrap">
            <table className="nqt-process-table nqt-coding-table">
              <thead>
                <tr>
                  <th className="nqt-ct-check">Done</th>
                  <th>No.</th>
                  <th>Coding problem</th>
                  <th className="is-right">Priority</th>
                </tr>
              </thead>
              <tbody>
                {section.codingProblems.map((row) => {
                  const isDone = Boolean(reviewed[row.id]);
                  return (
                    <tr
                      key={row.id}
                      className={isDone ? "is-done" : undefined}
                    >
                      <td className="nqt-ct-check">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={isDone}
                          aria-label={`Mark ${row.problem} as ${isDone ? "unread" : "reviewed"}`}
                          className={`tick-btn${isDone ? " is-done" : ""}`}
                          onClick={() => onToggleReviewed(row.id)}
                        >
                          {isDone && <Check size={13} strokeWidth={3} />}
                        </button>
                      </td>
                      <td className="tabular nqt-pt-part">{row.no}</td>
                      <td className="nqt-pt-sec nqt-ct-problem">{row.problem}</td>
                      <td className="is-right nqt-priority-stars">
                        {row.priority}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* How to prepare coding questions (3.2) */}
        {section.prepareGuide && section.prepareGuide.length > 0 && (
          <div className="nqt-qa-sample-card">
            {section.prepareGuideTitle && (
              <h3>{section.prepareGuideTitle}</h3>
            )}
            <p className="nqt-note" style={{ marginBottom: 4 }}>
              For every problem, prepare these four things:
            </p>
            <ol className="nqt-ordered-list">
              {section.prepareGuide.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </div>
        )}

        {/* Extra reported questions */}
        {section.extraList && section.extraList.length > 0 && (
          <div className="nqt-qa-subsection">
            {section.extraListTitle && (
              <h2 className="nqt-qa-subheading">{section.extraListTitle}</h2>
            )}
            {renderCheckList(section.extraList, section.extraListTitle || "More questions")}
          </div>
        )}

        {/* Grouped reported questions (3.4 – 3.7) */}
        {section.questionGroups &&
          section.questionGroups.map((group) => (
            <div key={group.title} className="nqt-qa-subsection">
              <h2 className="nqt-qa-subheading">{group.title}</h2>
              {renderCheckList(group.items, group.title)}
            </div>
          ))}

        {/* Sample answers */}
        {section.sampleAnswers &&
          section.sampleAnswers.map((sample) => (
            <div key={sample.title} className="nqt-qa-sample-card">
              <h3>{sample.title}</h3>
              {sample.paragraphs &&
                sample.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
              {sample.list && sample.list.length > 0 && (
                <div className="nqt-block">
                  {sample.listTitle && (
                    <div className="nqt-label">{sample.listTitle}</div>
                  )}
                  <ul className="nqt-rules">
                    {sample.list.map((entry, idx) => (
                      <li key={idx}>{entry}</li>
                    ))}
                  </ul>
                </div>
              )}
              {sample.table && <InlineTable table={sample.table} />}
              {sample.example && (
                <div className="nqt-process-tip">
                  <span className="nqt-process-tip-label">Example</span>
                  <p>{sample.example}</p>
                </div>
              )}
            </div>
          ))}
      </div>
    );
  };

  return (
    <AnimatePresence mode="wait">
      {selectedSection ? (
        <motion.div
          key={`iq-sec-${selectedSection.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {renderDetail(selectedSection)}
        </motion.div>
      ) : (
        <motion.div
          key="iq-hub"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <button type="button" className="iq-back-btn" onClick={onBack}>
            <ArrowLeft size={16} strokeWidth={2} />
            <span>All TCS NQT sections</span>
          </button>

          <PageHeader
            eyebrow="Part 3"
            title="Most Important Interview Questions with Answers"
            description="Questions from uploaded experiences grouped by subject, with interview-friendly answers."
          />

          <div
            className="editorial-topic-grid"
            aria-label="Interview question bank subsections"
          >
            {TCS_INTERVIEW_QA_SECTIONS.map((section, idx) => {
              const ids = getSectionTrackableIds(section);
              const total = ids.length;
              const done = ids.filter((id) => reviewed[id]).length;
              return (
                <EditorialCard
                  key={section.id}
                  number={section.number}
                  eyebrow={section.priority}
                  title={section.title}
                  description={section.description}
                  icon={section.icon}
                  variant={section.variant}
                  palette={dark ? section.dark : section.light}
                  total={total}
                  solved={done}
                  index={idx}
                  unitLabel="reviewed"
                  exploreLabel="Open Questions"
                  continueLabel="Continue Review"
                  completedLabel="Reviewed"
                  onClick={() => openSection(section)}
                />
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
