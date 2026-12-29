import { createContext, useContext } from "react";
import type {
  CheckedMap,
  LearningGroupMap,
  LearningSection,
  LearningState,
} from "../services/learningService";

export type LearningProgressContextValue = {
  state: LearningState;
  getGroupMap: <S extends LearningSection>(
    section: S,
    group: LearningGroupMap[S]
  ) => CheckedMap;
  toggleItem: <S extends LearningSection>(
    section: S,
    group: LearningGroupMap[S],
    itemId: string
  ) => void;
  setManyItems: <S extends LearningSection>(
    section: S,
    group: LearningGroupMap[S],
    itemIds: string[],
    done: boolean
  ) => void;
};

export const LearningProgressContext =
  createContext<LearningProgressContextValue | null>(null);

export function useLearningProgress(): LearningProgressContextValue {
  const ctx = useContext(LearningProgressContext);
  if (!ctx) {
    throw new Error(
      "useLearningProgress must be used inside LearningProgressContext.Provider"
    );
  }
  return ctx;
}
