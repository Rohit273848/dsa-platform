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

export type FormulaPhase = {
  id: string;
  title: string;
  badge?: string;
  items: string[];
};

export type FormulaSheet = {
  topic: string;
  subtitle?: string;
  phases?: FormulaPhase[];
  sections: FormulaSection[];
  tip?: string;
};
