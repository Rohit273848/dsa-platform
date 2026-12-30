import type { FormulaSheet } from "./types";

export const profitLossFormulas: FormulaSheet = {
  topic: "Profit, Loss & Discount",
  subtitle: "Core Formulas, Shortcuts & Word-Problem Equations",
  sections: [
    {
      title: "1. Core Formulas",
      formulas: [
        { label: "Profit", formula: "SP − CP" },
        { label: "Loss", formula: "CP − SP" },
        { label: "SP (with Profit %)", formula: "CP × frac{100 + P%}{100}" },
        { label: "SP (with Loss %)", formula: "CP × frac{100 − L%}{100}" },
        { label: "Profit %", formula: "frac{Profit}{CP} × 100" },
        { label: "Loss %", formula: "frac{Loss}{CP} × 100" },
        { label: "SP (from MP)", formula: "MP × frac{100 − D%}{100}" },
      ],
    },
    {
      title: "2. Percentage & Fraction Rules",
      formulas: [
        { label: "Loss / Discount / Decrement", formula: "100 − %   or   1 − f" },
        { label: "Profit / Gain / Increment", formula: "100 + %   or   1 + f" },
        { label: "Percentage to Fraction", formula: "% × frac{1}{100}" },
        { label: "14 2/7%", formula: "14frac{2}{7}% = frac{1}{7}" },
        { label: "16 2/3%", formula: "16frac{2}{3}% = frac{1}{6}" },
        { label: "12.5%", formula: "12.5% = frac{1}{8}" },
      ],
    },
    {
      title: "3. Different Quantities (Buy a for b, Sell c for d)",
      formulas: [
        {
          label: "Cross-Multiplication Shortcut",
          formula: "Effective CP = c × b,   Effective SP = a × d",
        },
        {
          label: "Profit / Loss %",
          formula: "frac{(a × d) − (c × b)}{c × b} × 100",
        },
        { label: "LCM Method", formula: "Item Count = LCM(a, c)" },
      ],
    },
    {
      title: "4. Unitary Proportion",
      formulas: [
        {
          label: "Percentage Form",
          formula: "P_{1} × (100 ± %_{2}) = P_{2} × (100 ± %_{1})",
        },
        {
          label: "Fraction Form",
          formula: "P_{1} × (1 ± f_{2}) = P_{2} × (1 ± f_{1})",
        },
        { label: "Items for Target Amount T", formula: "frac{T}{P_{2}}" },
      ],
    },
    {
      title: "5. Successive Discounts & Chain Selling",
      formulas: [
        {
          label: "Base-100 Multiplier",
          formula:
            "Final = 100 × frac{100 − d_{1}}{100} × frac{100 − d_{2}}{100};   D% = 100 − Final",
        },
        { label: "Net Effective %", formula: "a + b + frac{ab}{100}" },
        {
          label: "Fraction Ratio (dᵢ = mᵢ / nᵢ)",
          formula: "MP : SP = (n_{1}n_{2}) : (n_{1} − m_{1})(n_{2} − m_{2})",
        },
        {
          label: "LCM Base Assumption",
          formula:
            "Base = LCM(n_{1}, n_{2});   Final = Base × (1 − frac{m_{1}}{n_{1}})(1 − frac{m_{2}}{n_{2}})",
        },
        {
          label: "Chain Selling (A → B → C)",
          formula: "Final Price = X × frac{100 ± p_{1}}{100} × frac{100 ± p_{2}}{100}",
        },
      ],
    },
    {
      title: "6. Ratio Scaling & Base-100 Shortcuts",
      formulas: [
        { label: "Direct Fraction Scaling (1/n)", formula: "CP : SP = n : (n ± 1)" },
        {
          label: "Loss % vs. Profit % Difference (D)",
          formula: "CP = 100 × frac{D}{p + l}",
        },
        {
          label: "Lower CP (c%) & Higher SP (Δ)",
          formula: "(100 − c)x × frac{100 + p_{2}}{100} = (100 + p_{1})x + Δ;   CP = 100x",
        },
        {
          label: "Partial Sale (Required Profit %)",
          formula: "Rev_{2} = Rev_{total} − Rev_{1};   frac{Rev_{2} − CP_{2}}{CP_{2}} × 100",
        },
      ],
    },
    {
      title: "7. Price, Consumption & Fixed Expenditure",
      formulas: [
        { label: "Expenditure", formula: "Price × Consumption" },
        { label: "Price Ratio (Change m/n)", formula: "n : (n ∓ m)" },
        { label: "Consumption Ratio (Fixed E)", formula: "(n ∓ m) : n" },
        {
          label: "Unit Multiplier (k)",
          formula: "frac{q}{Consumption Ratio Difference}",
        },
        {
          label: "Original & New Price/kg",
          formula: "frac{E}{Q_{old}},   frac{E}{Q_{new}}",
        },
      ],
    },
    {
      title: "8. CP, MP & SP (Changing Discounts)",
      formulas: [
        { label: "Initial SP (CP = 100)", formula: "SP_{1} = 100 + p_{1}" },
        { label: "Marked Price", formula: "MP = SP_{1} × frac{100}{100 − d_{1}}" },
        { label: "New SP", formula: "SP_{2} = MP × frac{100 − d_{2}}{100}" },
        { label: "Net Profit / Loss %", formula: "SP_{2} − 100" },
      ],
    },
    {
      title: "9. Faulty Weights",
      formulas: [
        {
          label: "Net CP : Net SP",
          formula: "(CP × W_{given}) : (SP × W_{claimed})",
        },
        {
          label: "Actual Profit %",
          formula: "frac{Net SP − Net CP}{Net CP} × 100",
        },
      ],
    },
    {
      title: "10. Free Articles Scheme",
      formulas: [
        {
          label: "Buy X, Get Y Free (Discount %)",
          formula: "frac{Y}{X + Y} × 100",
        },
      ],
    },
    {
      title: "11. Word-Problem Equations",
      formulas: [
        { label: "Two Item Types (CP Equation)", formula: "ax + by = Total CP" },
        {
          label: "Two Item Types (SP Equation)",
          formula:
            "ax(frac{100 ± p_{1}}{100}) + by(frac{100 ± p_{2}}{100}) = Total CP + Profit",
        },
        {
          label: "Perishable Goods (Total SP)",
          formula: "(Q × a × frac{100 − s}{100}) × frac{100 + p}{100}",
        },
        { label: "Perishable Goods (Total Profit)", formula: "Total SP − (Q × a)" },
        {
          label: "Equal Loss & Equal Gain",
          formula: "Q_{1}(x − SP_{1}) = Q_{2}(SP_{2} − x)",
        },
        { label: "Gain % at SP₃", formula: "frac{SP_{3} − x}{x} × 100" },
      ],
    },
  ],
};
