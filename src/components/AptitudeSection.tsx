import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Check, MessageSquareText, Puzzle } from "lucide-react";
import { readStore } from "../utils";
import { SegmentedControl } from "./ui";

export type AptitudeSubsection = "quantitative" | "verbal" | "reasoning";

type AptitudeTopic = { name: string; stars?: 1 | 3 };

const QUANT_TOPICS: AptitudeTopic[] = [
  { name: "Percentage", stars: 3 },
  { name: "Profit Loss", stars: 1 },
  { name: "Average", stars: 1 },
  { name: "SI CI", stars: 1 },
  { name: "Ratio Proportion", stars: 1 },
  { name: "Mixture Alligation", stars: 1 },
  { name: "Time & Work", stars: 1 },
  { name: "Time Speed Dist", stars: 1 },
];

const VERBAL_TOPICS: AptitudeTopic[] = [
  { name: "Articles", stars: 1 },
  { name: "Preposition", stars: 1 },
  { name: "Sentence Corrections", stars: 1 },
  { name: "Reading Comprehension", stars: 1 },
  { name: "Vocabulary", stars: 1 },
  { name: "Grammar", stars: 1 },
];

const REASONING_TOPICS: AptitudeTopic[] = [
  { name: "Coding Decoding", stars: 1 },
  { name: "Syllogism", stars: 3 },
  { name: "Directions", stars: 1 },
  { name: "Venn Diagram", stars: 3 },
  { name: "Blood Relation", stars: 1 },
  { name: "Decision Making", stars: 1 },
  { name: "Puzzles", stars: 1 },
  { name: "Calendar", stars: 1 },
];

const STORAGE_KEYS: Record<AptitudeSubsection, string> = {
  quantitative: "aptitude-quant-topics",
  verbal: "aptitude-verbal-topics",
  reasoning: "aptitude-reasoning-topics",
};

const TOPICS_BY_SUBSECTION: Record<AptitudeSubsection, AptitudeTopic[]> = {
  quantitative: QUANT_TOPICS,
  verbal: VERBAL_TOPICS,
  reasoning: REASONING_TOPICS,
};

type AptitudeBadge = { label: string; tone: "hard" | "important" };

const SUBSECTIONS: Array<{
  id: AptitudeSubsection;
  label: string;
  icon: typeof Calculator;
  badges?: AptitudeBadge[];
}> = [
  {
    id: "quantitative",
    label: "Quantitative",
    icon: Calculator,
    badges: [
      { label: "Hard", tone: "hard" },
      { label: "Important", tone: "important" },
    ],
  },
  {
    id: "verbal",
    label: "Verbal",
    icon: MessageSquareText,
  },
  {
    id: "reasoning",
    label: "Reasoning",
    icon: Puzzle,
  },
];

export function AptitudeSection() {
  const [active, setActive] = useState<AptitudeSubsection>("quantitative");
  const [checkedBySection, setCheckedBySection] = useState<
    Record<AptitudeSubsection, Record<string, boolean>>
  >(() => ({
    quantitative: readStore(STORAGE_KEYS.quantitative, {}),
    verbal: readStore(STORAGE_KEYS.verbal, {}),
    reasoning: readStore(STORAGE_KEYS.reasoning, {}),
  }));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.quantitative, JSON.stringify(checkedBySection.quantitative));
    localStorage.setItem(STORAGE_KEYS.verbal, JSON.stringify(checkedBySection.verbal));
    localStorage.setItem(STORAGE_KEYS.reasoning, JSON.stringify(checkedBySection.reasoning));
  }, [checkedBySection]);

  const current = SUBSECTIONS.find((item) => item.id === active) ?? SUBSECTIONS[0];
  const Icon = current.icon;
  const topics = TOPICS_BY_SUBSECTION[current.id];
  const checkedMap = checkedBySection[current.id];

  const toggleTopic = (topicName: string) => {
    setCheckedBySection((prev) => ({
      ...prev,
      [current.id]: {
        ...prev[current.id],
        [topicName]: !prev[current.id][topicName],
      },
    }));
  };

  return (
    <>
      <div className="library-header-row aptitude-header-row">
        <div className="page-header-copy">
          <h1>Aptitude</h1>
        </div>

        <SegmentedControl<AptitudeSubsection>
          ariaLabel="Aptitude subsections"
          layoutId="aptitude-subsection-thumb"
          value={active}
          onChange={setActive}
          items={SUBSECTIONS.map((item) => ({
            id: item.id,
            label: item.label,
          }))}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.section
          key={current.id}
          className="aptitude-panel"
          aria-label={current.label}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="aptitude-icon" aria-hidden="true">
            <Icon size={20} strokeWidth={1.7} />
          </div>
          <div className="aptitude-heading-row">
            <h2>{current.label}</h2>
            {current.badges && (
              <div className="aptitude-badges">
                {current.badges.map((badge) => (
                  <span key={badge.label} className={`aptitude-badge is-${badge.tone}`}>
                    {badge.label}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="aptitude-checklist" role="group" aria-label={`${current.label} important topics`}>
            {topics.map((topic) => {
              const isDone = Boolean(checkedMap[topic.name]);
              return (
                <button
                  key={topic.name}
                  type="button"
                  role="checkbox"
                  aria-checked={isDone}
                  className={`aptitude-check-row${isDone ? " is-done" : ""}`}
                  onClick={() => toggleTopic(topic.name)}
                >
                  <span className={`tick-btn${isDone ? " is-done" : ""}`} aria-hidden="true">
                    {isDone && (
                      <motion.span
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                        style={{ display: "grid", placeItems: "center" }}
                      >
                        <Check size={13} strokeWidth={3} />
                      </motion.span>
                    )}
                  </span>
                  <span className="aptitude-check-label">{topic.name}</span>
                  {topic.stars && (
                    <span
                      className="aptitude-stars"
                      title={topic.stars === 3 ? "Most important topic" : "Important topic"}
                      aria-label={topic.stars === 3 ? "Most important topic" : "Important topic"}
                    >
                      {"★".repeat(topic.stars)}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </motion.section>
      </AnimatePresence>
    </>
  );
}
