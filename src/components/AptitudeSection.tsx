import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Check, ChevronRight, MessageSquareText, Puzzle } from "lucide-react";
import { APTITUDE_FORMULAS } from "../data/aptitude";
import { readStore } from "../utils";
import { AptitudeFormulaView } from "./AptitudeFormulaView";
import { SegmentedControl } from "./ui";

export type AptitudeSubsection = "quantitative" | "verbal" | "reasoning";

type AptitudeTopic = {
  no?: string;
  name: string;
  stars?: 1 | 2 | 3;
  note?: string;
  expectedQuestions?: string;
};

  type AptitudePhase = {
    title: string;
    topics: AptitudeTopic[];
  };

const QUANT_PHASES: AptitudePhase[] = [
  {
    title: "Phase 1 · Foundation",
    topics: [
      { no: "01", name: "Simplification & Number System", stars: 3, expectedQuestions: "1–3" },
      { no: "02", name: "Percentage", stars: 3, expectedQuestions: "2–3" },
      { no: "03", name: "Ratio & Proportion", stars: 3, expectedQuestions: "2–3" },
    ],
  },
  {
    title: "Phase 2 · Arithmetic",
    topics: [
      { no: "04", name: "Average", stars: 3, expectedQuestions: "1–2" },
      { no: "05", name: "Profit, Loss & Discount", stars: 3, expectedQuestions: "2–3" },
      { no: "06", name: "Mixtures & Alligation", stars: 2, expectedQuestions: "1–2" },
      { no: "07", name: "Ages & Partnership", stars: 2, expectedQuestions: "2–3" },
    ],
  },
  {
    title: "Phase 3 · Time-Based",
    topics: [
      { no: "08", name: "Time & Work", stars: 3, expectedQuestions: "2–3" },
      { no: "09", name: "Pipes & Cisterns", stars: 2 },
      { no: "10", name: "Time, Speed & Distance", stars: 3, expectedQuestions: "2–3" },
      { no: "11", name: "Boats & Streams", stars: 1 },
    ],
  },
  {
    title: "Phase 4 · Financial",
    topics: [
      { no: "12", name: "SI & CI", stars: 3, expectedQuestions: "2–4" },
      { no: "13", name: "Installments", stars: 1 },
    ],
  },
  {
    title: "Phase 5 · Advanced",
    topics: [
      { no: "14", name: "Quadratic Equations", stars: 2, expectedQuestions: "2–3" },
      { no: "15", name: "Mensuration", stars: 2, expectedQuestions: "2–3" },
      { no: "16", name: "Statistics", stars: 2, expectedQuestions: "1–2" },
      { no: "17", name: "Permutation & Combination", stars: 1 },
      { no: "18", name: "Probability", stars: 2 },
    ],
  },
  {
    title: "Phase 6 · Data Analysis",
    topics: [
      { no: "19", name: "Data Interpretation & Set Theory", stars: 3, expectedQuestions: "2–3" },
    ],
  },
];

const QUANT_TOPICS: AptitudeTopic[] = QUANT_PHASES.flatMap((phase) => phase.topics);

const LEGACY_QUANT_NAME_MAP: Record<string, string> = {
  "Simplification, BODMAS & Number System": "Simplification & Number System",
  "Ratio Proportion": "Ratio & Proportion",
  "Profit Loss": "Profit, Loss & Discount",
  "Mixture Alligation": "Mixtures & Alligation",
  "Time Speed Dist": "Time, Speed & Distance",
  "SI CI": "SI & CI",
};

const STAR_LABELS: Record<1 | 2 | 3, string> = {
  3: "Most important topic",
  2: "Important topic",
  1: "Lower priority topic",
};

function migrateQuantChecks(raw: Record<string, boolean>): Record<string, boolean> {
  const next: Record<string, boolean> = {};
  for (const [key, value] of Object.entries(raw)) {
    const mapped = LEGACY_QUANT_NAME_MAP[key] ?? key;
    next[mapped] = Boolean(next[mapped] || value);
  }
  return next;
}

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
    quantitative: migrateQuantChecks(readStore(STORAGE_KEYS.quantitative, {})),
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
  const phases = current.id === "quantitative" ? QUANT_PHASES : null;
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

  const renderTopicRow = (topic: AptitudeTopic) => {
    const isDone = Boolean(checkedMap[topic.name]);
    const hasFormulas = Boolean(APTITUDE_FORMULAS[topic.name]);
    const starLabel = topic.stars ? STAR_LABELS[topic.stars] : undefined;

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
                {topic.no && (
                  <span className="aptitude-check-num" aria-hidden="true">
                    {topic.no}
                  </span>
                )}
                <span className="aptitude-check-label">{topic.name}</span>
                {topic.stars && (
                  <span
                    className="aptitude-stars"
                    title={starLabel}
                    aria-label={starLabel}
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
            {topic.no && (
              <span className="aptitude-check-num" aria-hidden="true">
                {topic.no}
              </span>
            )}
            <span className="aptitude-check-label">{topic.name}</span>
            {topic.stars && (
              <span
                className="aptitude-stars"
                title={starLabel}
                aria-label={starLabel}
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
                      {phases
                        ? phases.map((phase) => (
                          <div key={phase.title} className="aptitude-phase">
                            <div className="aptitude-phase-label">{phase.title}</div>
                            <div className="aptitude-phase-list">
                              {phase.topics.map(renderTopicRow)}
                            </div>
                          </div>
                      ))
                : topics.map(renderTopicRow)}
                    </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
