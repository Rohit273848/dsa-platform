import { profitLossFormulas } from "./profitLoss";
import type { FormulaSheet } from "./types";

export const APTITUDE_FORMULAS: Record<string, FormulaSheet> = {
  "Profit, Loss & Discount": profitLossFormulas,
};

export type { FormulaItem, FormulaSection, FormulaSheet, FormulaTable } from "./types";
