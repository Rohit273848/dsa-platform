import { api } from "./api";
import { readStore } from "../utils";
import { TCS_HR_STORAGE_KEY } from "../data/tcsHrRound";
import { TCS_INTERVIEW_DAY_STORAGE_KEY } from "../data/tcsInterviewDay";
import { TCS_IQ_STORAGE_KEY } from "../data/tcsInterviewQuestions";
import { TCS_MR_STORAGE_KEY } from "../data/tcsManagerialRound";
import { TCS_ROADMAP_STORAGE_KEY } from "../data/tcsMasterRoadmap";
import { TCS_PROCESS_STORAGE_KEY } from "../data/tcsNqtProcess";
import { TCS_FORGOTTEN_STORAGE_KEY } from "../data/tcsOftenForgotten";
import { TCS_PROJECT_PREP_STORAGE_KEY } from "../data/tcsProjectPrep";
import { TCS_TECH_CHECKLIST_STORAGE_KEY } from "../data/tcsTechnicalChecklist";
import { TCS_READINESS_STORAGE_KEY } from "../components/TcsReadinessHero";

export type LearningSection = "aptitude" | "sql" | "interviews" | "tcs_nqt";

export type LearningGroupMap = {
  aptitude: "quantitative" | "verbal" | "reasoning";
  sql: "modules";
  interviews: "done" | "revision";
  tcs_nqt:
    | "questions"
    | "process"
    | "tech_checklist"
    | "iq"
    | "project_prep"
    | "mr"
    | "hr"
    | "forgotten"
    | "interview_day"
    | "roadmap"
    | "readiness";
};

export type CheckedMap = Record<string, boolean>;

export type LearningState = {
  aptitude: Record<LearningGroupMap["aptitude"], CheckedMap>;
  sql: Record<LearningGroupMap["sql"], CheckedMap>;
  interviews: Record<LearningGroupMap["interviews"], CheckedMap>;
  tcs_nqt: Record<LearningGroupMap["tcs_nqt"], CheckedMap>;
};

export type RemoteLearningProgress = {
  aptitude: Record<LearningGroupMap["aptitude"], string[]>;
  sql: Record<LearningGroupMap["sql"], string[]>;
  interviews: Record<LearningGroupMap["interviews"], string[]>;
  tcs_nqt: Record<LearningGroupMap["tcs_nqt"], string[]>;
};

export type LearningSummarySection = {
  total: number;
  groups: Record<string, number>;
};

export type LearningSummary = Record<LearningSection, LearningSummarySection>;

export type LearningBatchItem<S extends LearningSection = LearningSection> = {
  section: S;
  group: LearningGroupMap[S];
  itemId: string;
  done: boolean;
};

// Local cache keys kept in sync with MongoDB when signed in and cleared on logout
export const LEARNING_STORAGE_KEYS = {
  aptitude: {
    quantitative: "aptitude-quant-topics",
    verbal: "aptitude-verbal-topics",
    reasoning: "aptitude-reasoning-topics",
  },
  sql: {
    modules: "sql-module-progress",
  },
  interviews: {
    done: "iq-done-v1",
    revision: "iq-revision-v1",
  },
  tcs_nqt: {
    questions: "tcs-nqt-progress",
    process: TCS_PROCESS_STORAGE_KEY,
    tech_checklist: TCS_TECH_CHECKLIST_STORAGE_KEY,
    iq: TCS_IQ_STORAGE_KEY,
    project_prep: TCS_PROJECT_PREP_STORAGE_KEY,
    mr: TCS_MR_STORAGE_KEY,
    hr: TCS_HR_STORAGE_KEY,
    forgotten: TCS_FORGOTTEN_STORAGE_KEY,
    interview_day: TCS_INTERVIEW_DAY_STORAGE_KEY,
    roadmap: TCS_ROADMAP_STORAGE_KEY,
    readiness: TCS_READINESS_STORAGE_KEY,
  },
} as const;

const LEGACY_QUANT_NAME_MAP: Record<string, string> = {
  "Simplification, BODMAS & Number System": "Simplification & Number System",
  "Ratio Proportion": "Ratio & Proportion",
  "Profit Loss": "Profit, Loss & Discount",
  "Mixture Alligation": "Mixtures & Alligation",
  "Time Speed Dist": "Time, Speed & Distance",
  "SI CI": "SI & CI",
};

function normalizeQuantMap(raw: CheckedMap): CheckedMap {
  const next: CheckedMap = {};
  for (const [key, value] of Object.entries(raw)) {
    if (!value) continue;
    const mapped = LEGACY_QUANT_NAME_MAP[key] ?? key;
    next[mapped] = true;
  }
  return next;
}

function listToMap(items: string[] | undefined): CheckedMap {
  const map: CheckedMap = {};
  if (!Array.isArray(items)) return map;
  for (const id of items) {
    if (id) map[id] = true;
  }
  return map;
}

export function createEmptyLearningState(): LearningState {
  return {
    aptitude: { quantitative: {}, verbal: {}, reasoning: {} },
    sql: { modules: {} },
    interviews: { done: {}, revision: {} },
    tcs_nqt: {
      questions: {},
      process: {},
      tech_checklist: {},
      iq: {},
      project_prep: {},
      mr: {},
      hr: {},
      forgotten: {},
      interview_day: {},
      roadmap: {},
      readiness: {},
    },
  };
}

export function readLocalLearningState(): LearningState {
  return {
    aptitude: {
      quantitative: normalizeQuantMap(
        readStore(LEARNING_STORAGE_KEYS.aptitude.quantitative, {})
      ),
      verbal: readStore(LEARNING_STORAGE_KEYS.aptitude.verbal, {}),
      reasoning: readStore(LEARNING_STORAGE_KEYS.aptitude.reasoning, {}),
    },
    sql: {
      modules: readStore(LEARNING_STORAGE_KEYS.sql.modules, {}),
    },
    interviews: {
      done: readStore(LEARNING_STORAGE_KEYS.interviews.done, {}),
      revision: readStore(LEARNING_STORAGE_KEYS.interviews.revision, {}),
    },
    tcs_nqt: {
      questions: readStore(LEARNING_STORAGE_KEYS.tcs_nqt.questions, {}),
      process: readStore(LEARNING_STORAGE_KEYS.tcs_nqt.process, {}),
      tech_checklist: readStore(LEARNING_STORAGE_KEYS.tcs_nqt.tech_checklist, {}),
      iq: readStore(LEARNING_STORAGE_KEYS.tcs_nqt.iq, {}),
      project_prep: readStore(LEARNING_STORAGE_KEYS.tcs_nqt.project_prep, {}),
      mr: readStore(LEARNING_STORAGE_KEYS.tcs_nqt.mr, {}),
      hr: readStore(LEARNING_STORAGE_KEYS.tcs_nqt.hr, {}),
      forgotten: readStore(LEARNING_STORAGE_KEYS.tcs_nqt.forgotten, {}),
      interview_day: readStore(LEARNING_STORAGE_KEYS.tcs_nqt.interview_day, {}),
      roadmap: readStore(LEARNING_STORAGE_KEYS.tcs_nqt.roadmap, {}),
      readiness: readStore(LEARNING_STORAGE_KEYS.tcs_nqt.readiness, {}),
    },
  };
}

export function saveLocalLearningState(state: LearningState): void {
  try {
    for (const section of Object.keys(LEARNING_STORAGE_KEYS) as LearningSection[]) {
      const groupKeys = LEARNING_STORAGE_KEYS[section] as Record<string, string>;
      const groupMaps = state[section] as Record<string, CheckedMap>;
      for (const [group, storageKey] of Object.entries(groupKeys)) {
        localStorage.setItem(storageKey, JSON.stringify(groupMaps[group] ?? {}));
      }
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function clearLocalLearningState(): void {
  try {
    for (const section of Object.keys(LEARNING_STORAGE_KEYS) as LearningSection[]) {
      const groupKeys = LEARNING_STORAGE_KEYS[section] as Record<string, string>;
      for (const storageKey of Object.values(groupKeys)) {
        localStorage.removeItem(storageKey);
      }
    }
  } catch {
    // Ignore storage errors
  }
}

export function remoteToLearningState(remote: RemoteLearningProgress): LearningState {
  return {
    aptitude: {
      quantitative: normalizeQuantMap(listToMap(remote.aptitude?.quantitative)),
      verbal: listToMap(remote.aptitude?.verbal),
      reasoning: listToMap(remote.aptitude?.reasoning),
    },
    sql: {
      modules: listToMap(remote.sql?.modules),
    },
    interviews: {
      done: listToMap(remote.interviews?.done),
      revision: listToMap(remote.interviews?.revision),
    },
    tcs_nqt: {
      questions: listToMap(remote.tcs_nqt?.questions),
      process: listToMap(remote.tcs_nqt?.process),
      tech_checklist: listToMap(remote.tcs_nqt?.tech_checklist),
      iq: listToMap(remote.tcs_nqt?.iq),
      project_prep: listToMap(remote.tcs_nqt?.project_prep),
      mr: listToMap(remote.tcs_nqt?.mr),
      hr: listToMap(remote.tcs_nqt?.hr),
      forgotten: listToMap(remote.tcs_nqt?.forgotten),
      interview_day: listToMap(remote.tcs_nqt?.interview_day),
      roadmap: listToMap(remote.tcs_nqt?.roadmap),
      readiness: listToMap(remote.tcs_nqt?.readiness),
    },
  };
}

export async function fetchLearningProgress(): Promise<RemoteLearningProgress> {
  const { data } = await api.get<{
    success: boolean;
    progress: RemoteLearningProgress;
  }>("/learning");
  return data.progress;
}

export async function saveLearningItem<S extends LearningSection>(payload: {
  section: S;
  group: LearningGroupMap[S];
  itemId: string;
  done: boolean;
}): Promise<void> {
  await api.put("/learning", payload);
}

export async function saveLearningBatch(
  items: LearningBatchItem[]
): Promise<void> {
  if (!items.length) return;
  await api.put("/learning/batch", { items });
}
