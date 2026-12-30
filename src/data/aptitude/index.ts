import { profitLossFormulas } from "./profitLoss";
import { ratioProportionFormulas } from "./ratioProportion";
import type { FormulaSheet } from "./types";

export const APTITUDE_FORMULAS: Record<string, FormulaSheet> = {
  "Ratio & Proportion": ratioProportionFormulas,
  "Profit, Loss & Discount": profitLossFormulas,
};

export type { FormulaItem, FormulaSection, FormulaSheet, FormulaTable } from "./types";
