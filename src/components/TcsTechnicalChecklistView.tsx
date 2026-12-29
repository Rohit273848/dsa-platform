import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import {
  TCS_TECHNICAL_TOPICS,
  type TcsTechnicalTopic,
} from "../data/tcsTechnicalChecklist";
import { EditorialCard } from "./TopicCard";
import { PageHeader, ProgressBar } from "./ui";

type TcsTechnicalChecklistViewProps = {
  dark: boolean;
  checked: Record<string, boolean>;
  onToggleChecked: (itemId: string) => void;
  onBack: () => void;
};

export function TcsTechnicalChecklistView({
  dark,
  checked,
  onToggleChecked,
  onBack,
}: TcsTechnicalChecklistViewProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  const selectedTopic: TcsTechnicalTopic | null = selectedTopicId
    ? TCS_TECHNICAL_TOPICS.find((t) => t.id === selectedTopicId) ?? null
    : null;

  const openTopic = (id: string) => {
    setSelectedTopicId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderTopicDetail = (topic: TcsTechnicalTopic) => {
    const total = topic.items.length;
    const done = topic.items.filter((item) => checked[item.id]).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    return (
      <div className="nqt-page">
        <button
          type="button"
          className="iq-back-btn"
          onClick={() => setSelectedTopicId(null)}
        >
          <ArrowLeft size={16} strokeWidth={2} />
          <span>Master Technical Priority Checklist</span>
        </button>

        <div className="library-header-row nqt-header-row">
          <div className="page-header-copy">
            <div className="page-eyebrow">
              {topic.number} · {topic.priorityStars} {topic.priorityLabel}
            </div>
            <h1>{topic.title}</h1>
            <p className="nqt-subtitle">{topic.description}</p>
          </div>

          <div
            className="sql-overall-progress"
            aria-label={`${topic.title} preparation tracker`}
          >
            <div className="sql-overall-top">
              <span className="tabular">
                {done}/{total} checked
              </span>
              <strong className="tabular">{pct}%</strong>
            </div>
            <ProgressBar value={pct} variant="thin" />
          </div>
        </div>

        <section
          className="nqt-list"
          aria-label={`${topic.title} checklist`}
        >
          {topic.items.map((item, idx) => {
            const isDone = Boolean(checked[item.id]);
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
                    onClick={() => onToggleChecked(item.id)}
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

                    <span className="nqt-item-num tabular">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <span className="nqt-item-main">
                      <span className="nqt-item-title">{item.title}</span>
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    );
  };

  return (
    <AnimatePresence mode="wait">
      {selectedTopic ? (
        <motion.div
          key={`tech-topic-${selectedTopic.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {renderTopicDetail(selectedTopic)}
        </motion.div>
      ) : (
        <motion.div
          key="tech-checklist-hub"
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
            eyebrow="TCS NQT"
            title="Master Technical Priority Checklist"
            description="Key technical subsections to prioritize before your interview."
          />

          <div
            className="editorial-topic-grid"
            aria-label="Technical priority checklist subsections"
          >
            {TCS_TECHNICAL_TOPICS.map((topic, idx) => {
              const total = topic.items.length;
              const done = topic.items.filter((item) => checked[item.id]).length;
              return (
                <EditorialCard
                  key={topic.id}
                  number={topic.number}
                  eyebrow={`${topic.priorityStars} ${topic.priorityLabel}`}
                  title={topic.title}
                  description={topic.description}
                  icon={topic.icon}
                  variant={topic.variant}
                  palette={dark ? topic.dark : topic.light}
                  total={total}
                  solved={done}
                  index={idx}
                  unitLabel="checked"
                  exploreLabel="Open Tracker"
                  continueLabel="Continue Tracker"
                  completedLabel="Completed"
                  onClick={() => openTopic(topic.id)}
                />
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
