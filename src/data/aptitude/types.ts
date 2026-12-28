export type FormulaItem = {
  label?: string;
  formula: string;
  note?: string;
};

export type FormulaTable = {
  headers: string[];
  rows: string[][];
};

export type FormulaSection = {
  title: string;
  description?: string;
  formulas?: FormulaItem[];
  table?: FormulaTable;
  bullets?: string[];
  note?: string;
};

export type FormulaSheet = {
  topic: string;
  subtitle?: string;
  sections: FormulaSection[];
  tip?: string;
};
