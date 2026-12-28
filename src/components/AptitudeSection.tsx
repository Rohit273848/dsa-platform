import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Check, ChevronRight, MessageSquareText, Puzzle } from "lucide-react";
import { APTITUDE_FORMULAS } from "../data/aptitude";
import { readStore } from "../utils";
import { AptitudeFormulaView } from "./AptitudeFormulaView";
import { SegmentedControl } from "./ui";

export type AptitudeSubsection = "quantitative" | "verbal" | "reasoning";

type AptitudeTopic = {
  name: string;
  stars?: 1 | 3;
  note?: string;
  expectedQuestions?: string;
};

const QUANT_TOPICS: AptitudeTopic[] = [
  { name: "Percentage", stars: 3, expectedQuestions: "2–3" },
  { name: "Profit Loss", stars: 1, note: "+ Discount", expectedQuestions: "2–3" },
  { name: "Average", stars: 1, expectedQuestions: "1–2" },
  { name: "SI CI", stars: 1, note: "+ Installment", expectedQuestions: "2–4" },
  { name: "Ratio Proportion", stars: 1, expectedQuestions: "2–3" },
  { name: "Mixture Alligation", stars: 1, expectedQuestions: "1–2" },
  { name: "Time & Work", stars: 1, note: "+ Pipes & Cistern", expectedQuestions: "2–3" },
  { name: "Time Speed Dist", stars: 1, note: "+ Boats & Stream", expectedQuestions: "2–3" },
  { name: "Simplification, BODMAS & Number System", note: "Foundation", expectedQuestions: "1–3" },
  { name: "Ages & Partnership", expectedQuestions: "2–3" },
  { name: "Data Interpretation & Set Theory", note: "Advance", expectedQuestions: "2–3" },
  { name: "Permutation, Combination & Probability", note: "Advance", expectedQuestions: "1" },
  { name: "Mensuration", expectedQuestions: "2–3" },
  { name: "Statistics", expectedQuestions: "1–2" },
  { name: "Quadratic Equations", expectedQuestions: "2–3" },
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
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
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
  const hasExpectedQuestions = topics.some((topic) => Boolean(topic.expectedQuestions));
  const activeSheet = selectedTopic ? APTITUDE_FORMULAS[selectedTopic] : undefined;

  const handleSubsectionChange = (next: AptitudeSubsection) => {
    setActive(next);
    setSelectedTopic(null);
  };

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
          onChange={handleSubsectionChange}
          items={SUBSECTIONS.map((item) => ({
            id: item.id,
            label: item.label,
          }))}
        />
      </div>

      <AnimatePresence mode="wait">
        {activeSheet ? (
          <motion.section
            key={`sheet-${selectedTopic}`}
            className="aptitude-panel"
            aria-label={activeSheet.topic}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <AptitudeFormulaView
              sheet={activeSheet}
              sectionLabel={current.label}
              onBack={() => setSelectedTopic(null)}
            />
          </motion.section>
        ) : (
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

            <div
              className={`aptitude-checklist${hasExpectedQuestions ? " has-expected" : ""}`}
              role="group"
              aria-label={`${current.label} important topics`}
            >
              {hasExpectedQuestions && (
                <div className="aptitude-check-header" aria-hidden="true">
                  <span>Topic</span>
                  <span>Expected Qs</span>
                </div>
              )}
              {topics.map((topic) => {
                const isDone = Boolean(checkedMap[topic.name]);
                const hasFormulas = Boolean(APTITUDE_FORMULAS[topic.name]);

                if (hasFormulas) {
                  return (
                    <div
                      key={topic.name}
                      className={`aptitude-check-row has-formulas${isDone ? " is-done" : ""}`}
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isDone}
                        aria-label={`Mark ${topic.name} complete`}
                        className={`tick-btn${isDone ? " is-done" : ""}`}
                        onClick={() => toggleTopic(topic.name)}
                      >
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
                      </button>

                      <button
                        type="button"
                        className="aptitude-topic-open"
                        onClick={() => setSelectedTopic(topic.name)}
                      >
                        <span className="aptitude-check-main">
                          <span className="aptitude-check-title-row">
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
                          </span>
                          {topic.note && <span className="aptitude-check-note">{topic.note}</span>}
                        </span>

                        <span className="aptitude-formulas-link">
                          Formulas
                          <ChevronRight size={14} strokeWidth={2} />
                        </span>

                        {topic.expectedQuestions && (
                          <span
                            className="aptitude-expected-qs"
                            title={`Expected questions: ${topic.expectedQuestions}`}
                            aria-label={`Expected questions: ${topic.expectedQuestions}`}
                          >
                            {topic.expectedQuestions}
                          </span>
                        )}
                      </button>
                    </div>
                  );
                }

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
                    <span className="aptitude-check-main">
                      <span className="aptitude-check-title-row">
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
                      </span>
                      {topic.note && <span className="aptitude-check-note">{topic.note}</span>}
                    </span>
                    {topic.expectedQuestions && (
                      <span
                        className="aptitude-expected-qs"
                        title={`Expected questions: ${topic.expectedQuestions}`}
                        aria-label={`Expected questions: ${topic.expectedQuestions}`}
                      >
                        {topic.expectedQuestions}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
