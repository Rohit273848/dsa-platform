import type { FormulaSheet } from "./types";

export const profitLossFormulas: FormulaSheet = {
  topic: "Profit & Loss",
  subtitle: "With Discount, Markup, False Weight & Shortcuts",
  sections: [
    {
      title: "1. Basic Terms",
      table: {
        headers: ["Short Form", "Meaning"],
        rows: [
          ["CP", "Cost Price (price you buy at)"],
          ["SP", "Selling Price (price you sell at)"],
          ["MP", "Marked Price (tag / list price)"],
          ["P", "Profit"],
          ["L", "Loss"],
          ["D", "Discount"],
          ["P%", "Profit percentage"],
          ["L%", "Loss percentage"],
          ["D%", "Discount percentage"],
          ["M%", "Markup percentage"],
        ],
      },
      formulas: [
        { label: "Profit", formula: "Profit = SP − CP" },
        { label: "Loss", formula: "Loss = CP − SP" },
        { label: "Discount", formula: "Discount = MP − SP" },
      ],
    },
    {
      title: "2. Basic Profit & Loss Percentage",
      formulas: [
        { label: "2.1 Profit Percentage", formula: "P% = frac{SP − CP}{CP} × 100" },
        { label: "2.2 Loss Percentage", formula: "L% = frac{CP − SP}{CP} × 100" },
        { label: "2.3 Finding Profit Amount", formula: "Profit = frac{P% × CP}{100}" },
        { label: "2.4 Finding Loss Amount", formula: "Loss = frac{L% × CP}{100}" },
        { label: "2.5 Finding CP from Profit Amount", formula: "CP = frac{Profit × 100}{P%}" },
        { label: "2.6 Finding CP from Loss Amount", formula: "CP = frac{Loss × 100}{L%}" },
      ],
    },
    {
      title: "3. Finding Selling Price (SP)",
      formulas: [
        { label: "3.1 SP at Profit", formula: "SP = CP × frac{100 + P}{100}" },
        { label: "3.2 SP at Loss", formula: "SP = CP × frac{100 − L}{100}" },
        { label: "3.3 SP when Profit Amount is Given", formula: "SP = CP + Profit" },
        { label: "3.4 SP when Loss Amount is Given", formula: "SP = CP − Loss" },
      ],
    },
    {
      title: "4. Finding Cost Price (CP)",
      formulas: [
        { label: "4.1 CP when SP and Profit % are Given", formula: "CP = SP × frac{100}{100 + P}" },
        { label: "4.2 CP when SP and Loss % are Given", formula: "CP = SP × frac{100}{100 − L}" },
        { label: "4.3 CP when SP and Profit Amount are Given", formula: "CP = SP − Profit" },
        { label: "4.4 CP when SP and Loss Amount are Given", formula: "CP = SP + Loss" },
      ],
    },
    {
      title: "5. Marked Price & Discount",
      formulas: [
        { label: "5.1 Discount Amount", formula: "D = MP − SP" },
        { label: "5.2 Discount Percentage", formula: "D% = frac{MP − SP}{MP} × 100" },
        { label: "5.3 SP after Discount", formula: "SP = MP × frac{100 − D}{100}" },
        { label: "5.4 MP when SP and Discount % are Given", formula: "MP = SP × frac{100}{100 − D}" },
        { label: "5.5 MP when CP and Markup % are Given", formula: "MP = CP × frac{100 + M}{100}" },
        { label: "5.6 Discount Amount from Discount %", formula: "D = frac{MP × D%}{100}" },
      ],
    },
    {
      title: "6. Markup & Discount Together",
      description: "When an item is marked above CP and then a discount is given:",
      formulas: [
        {
          label: "6.1 Final Selling Price",
          formula: "SP = CP × frac{100 + M}{100} × frac{100 − D}{100}",
        },
        {
          label: "6.2 Profit Percentage",
          formula: "P% = [ frac{(100 + M)(100 − D)}{10000} − 1 ] × 100",
        },
        {
          label: "Equivalent Simplified Formula",
          formula: "P% = M − D − frac{MD}{100}",
        },
        {
          label: "6.3 Loss Percentage",
          formula: "L% = D − M + frac{MD}{100}",
          note: "Use only when final selling price is below CP.",
        },
      ],
    },
    {
      title: "7. Successive Discounts",
      description: "When two or more discounts are applied one after another:",
      formulas: [
        {
          label: "7.1 Two Successive Discounts",
          formula: "D_{eq} = a + b − frac{ab}{100}",
        },
        {
          label: "7.2 Three Successive Discounts",
          formula: "D_{eq} = a + b + c − frac{ab + bc + ca}{100} + frac{abc}{10000}",
        },
        {
          label: "7.3 Final Selling Price after Two Discounts",
          formula: "SP = MP × frac{100 − a}{100} × frac{100 − b}{100}",
        },
        {
          label: "7.4 General Formula for Multiple Discounts",
          formula: "SP = MP × (1 − frac{d_{1}}{100}) × (1 − frac{d_{2}}{100}) × ...",
        },
        {
          label: "Net Discount % (General)",
          formula: "D_{eq} = 100 × [ 1 − (1 − frac{d_{1}}{100}) × (1 − frac{d_{2}}{100}) × ... ]",
        },
      ],
    },
    {
      title: "8. Changes in Selling Price",
      description: "When profit or loss % changes while CP remains constant:",
      formulas: [
        {
          label: "8.1 Difference between Two Profit Percentages",
          formula: "CP = frac{Difference in SP × 100}{P_{2} − P_{1}}",
        },
        {
          label: "8.2 One Profit and One Loss",
          formula: "CP = frac{Difference in SP × 100}{P + L}",
        },
        {
          label: "8.3 Difference in SP (Two Profits)",
          formula: "Difference in SP = CP × frac{P_{2} − P_{1}}{100}",
        },
        {
          label: "Difference in SP (One Profit & One Loss)",
          formula: "Difference in SP = CP × frac{P + L}{100}",
        },
      ],
    },
    {
      title: "9. Overall Profit & Loss on Multiple Articles",
      formulas: [
        { label: "9.1 Total Cost Price", formula: "Total CP = CP_{1} + CP_{2} + ... + CP_{n}" },
        { label: "9.2 Total Selling Price", formula: "Total SP = SP_{1} + SP_{2} + ... + SP_{n}" },
        {
          label: "9.3 Overall Profit Percentage",
          formula: "P% = frac{Total SP − Total CP}{Total CP} × 100",
        },
        {
          label: "9.4 Overall Loss Percentage",
          formula: "L% = frac{Total CP − Total SP}{Total CP} × 100",
        },
        {
          label: "9.5 Weighted Average Profit Percentage",
          formula: "Overall P% = frac{CP_{1} × P_{1} + CP_{2} × P_{2} + ...}{CP_{1} + CP_{2} + ...}",
          note: "Put a minus sign (−) for any loss percentage.",
        },
      ],
    },
    {
      title: "10. Special Case: Equal Selling Prices",
      description: "Two articles sold at the same selling price — one at x% profit and another at x% loss:",
      formulas: [
        { label: "Overall Loss %", formula: "Overall Loss% = frac{x^{2}}{100}" },
        {
          label: "Example (x = 20%)",
          formula: "Loss% = frac{20^{2}}{100} = 4%",
        },
      ],
      note: "Only applies when SP is equal. Does NOT apply when CP is equal.",
    },
    {
      title: "11. Successive Transactions",
      description: "When an article passes through multiple buyers and sellers:",
      formulas: [
        {
          label: "11.1 General Formula",
          formula: "Final Price = Initial Price × (1 + frac{p_{1}}{100}) × (1 + frac{p_{2}}{100}) × ...",
          note: "Use a minus sign (−) for a loss.",
        },
        {
          label: "11.2 One Loss Followed by One Profit",
          formula: "Net Change% = P − L − frac{PL}{100}",
        },
        {
          label: "Multiplier Method",
          formula: "Net Change% = [ (1 + frac{P}{100})(1 − frac{L}{100}) − 1 ] × 100",
        },
      ],
    },
    {
      title: "12. Additional Expenses in Cost Price",
      description: "Transport, repair, packaging, and installation must be added to CP.",
      formulas: [
        { label: "Effective CP", formula: "Effective CP = Purchase Price + Additional Expenses" },
        { label: "For Multiple Units", formula: "CP_{total} = Quantity × Purchase Rate + Expenses" },
      ],
    },
    {
      title: "13. Bulk Purchase & Mixture Problems",
      formulas: [
        { label: "13.1 Total Purchase Cost", formula: "Total CP = (Qty_{1} × Rate_{1}) + (Qty_{2} × Rate_{2}) + ..." },
        { label: "13.2 Average Cost Price per Unit", formula: "Average CP = frac{Total CP}{Total Quantity}" },
        { label: "13.3 Total Selling Price", formula: "Total SP = Total Quantity × Selling Rate" },
        { label: "13.4 Overall Profit / Loss %", formula: "P/L% = frac{Difference of Total SP & Total CP}{Total CP} × 100" },
      ],
    },
    {
      title: "14. Damaged or Unsellable Goods",
      formulas: [
        { label: "14.1 Saleable Quantity", formula: "Saleable Qty = Total Qty − Damaged Qty" },
        { label: "14.2 If x% is Damaged", formula: "Saleable Qty = Q × frac{100 − x}{100}" },
        { label: "14.3 Total Revenue", formula: "Total SP = Saleable Qty × SP per Unit" },
        { label: "14.4 Overall Profit / Loss %", formula: "P/L% = frac{Total SP − Original Total CP}{Original Total CP} × 100" },
      ],
      note: "CP of damaged goods is also included in Original Total CP.",
    },
    {
      title: "15. Buy X, Get Y Free",
      description: "x = paid articles, y = free articles, c = CP per article, s = SP per paid article",
      formulas: [
        { label: "15.1 Total Cost Price", formula: "Total CP = (x + y) × c" },
        { label: "15.2 Total Revenue", formula: "Total SP = x × s" },
        { label: "15.3 Profit Percentage", formula: "P% = frac{xs − (x + y)c}{(x + y)c} × 100" },
        { label: "15.4 Loss Percentage", formula: "L% = frac{(x + y)c − xs}{(x + y)c} × 100" },
        { label: "15.5 When Marked Up by M% (No Extra Discount)", formula: "P/L% = frac{x(100 + M) − 100(x + y)}{100(x + y)} × 100" },
      ],
    },
    {
      title: "16. False Weight & Dishonest Dealer",
      description: "Standard quantity = Q (usually 1000 g), Actual quantity delivered = q g",
      formulas: [
        { label: "16.1 Profit % (Charging Full Price)", formula: "Profit% = frac{1000 − q}{q} × 100" },
        { label: "16.2 General Formula", formula: "Profit% = frac{Q − q}{q} × 100" },
        {
          label: "16.3 False Weight with Discount d%",
          formula: "Profit% = [ frac{(100 − d)Q}{100q} − 1 ] × 100",
          note: "Assumes MP per standard unit equals CP per standard unit.",
        },
      ],
    },
    {
      title: "17. CP of Some Articles Equals SP of Other Articles",
      formulas: [
        { label: "Relation", formula: "x × CP = y × SP   →   frac{SP}{CP} = frac{x}{y}" },
        { label: "17.1 Profit Percentage (y less than x)", formula: "Profit% = frac{x − y}{y} × 100" },
        { label: "17.2 Loss Percentage (y greater than x)", formula: "Loss% = frac{y − x}{y} × 100" },
      ],
      note: "x = articles whose CP is given; y = articles whose SP is given.",
    },
    {
      title: "18. Ratio of CP, MP and SP",
      description: "If CP : MP : SP = a : b : c",
      formulas: [
        { label: "18.1 Profit Percentage (c greater than a)", formula: "Profit% = frac{c − a}{a} × 100" },
        { label: "18.2 Loss Percentage (a greater than c)", formula: "Loss% = frac{a − c}{a} × 100" },
        { label: "18.3 Discount Percentage", formula: "Discount% = frac{b − c}{b} × 100" },
      ],
    },
    {
      title: "19. Profit or Loss as a Percentage of SP",
      formulas: [
        { label: "19.1 CP when Profit is x% of SP", formula: "CP = SP × frac{100 − x}{100}" },
        { label: "19.2 Convert Profit % on SP into Profit % on CP", formula: "Profit%_{CP} = frac{x}{100 − x} × 100" },
        { label: "19.3 Convert Profit % on CP into Profit % on SP", formula: "Profit%_{SP} = frac{x}{100 + x} × 100" },
        { label: "19.4 CP when Loss is x% of SP", formula: "CP = SP × frac{100 + x}{100}" },
        { label: "Loss % on SP into Loss % on CP", formula: "Loss%_{CP} = frac{x}{100 + x} × 100" },
      ],
    },
    {
      title: "20. Change in Cost Price While Selling Price Remains Fixed",
      description: "Suppose the original CP is reduced by x%, but SP stays unchanged.",
      formulas: [
        { label: "20.1 New Cost Price", formula: "New CP = Original CP × frac{100 − x}{100}" },
        { label: "20.2 New Profit Percentage", formula: "New Profit% = frac{100 + P}{100 − x} × 100 − 100" },
        { label: "20.3 New Profit Percentage When CP Increases by x%", formula: "New Profit% = [ frac{100 + P}{100 + x} × 100 ] − 100" },
      ],
    },
    {
      title: "21. Quick Shortcuts",
      table: {
        headers: ["Situation", "Multiply By"],
        rows: [
          ["10% Profit", "1.10"],
          ["20% Profit", "1.20"],
          ["25% Profit", "1.25"],
          ["10% Loss", "0.90"],
          ["20% Loss", "0.80"],
          ["25% Loss", "0.75"],
          ["10% Discount", "0.90"],
          ["20% Discount", "0.80"],
        ],
      },
      formulas: [
        { label: "Equal SP, equal profit/loss %", formula: "Loss% = frac{x^{2}}{100}" },
        { label: "Two successive discounts", formula: "D = a + b − frac{ab}{100}" },
        { label: "Markup & discount", formula: "Net% = M − D − frac{MD}{100}" },
        { label: "Profit rate changes", formula: "CP = frac{Difference in SP × 100}{Difference in P%}" },
        { label: "Only percentages given?", formula: "CP = ₹100" },
      ],
    },
    {
      title: "22. Quick Revision – Formula Selection Guide",
      table: {
        headers: ["Question Mentions", "Apply This Concept"],
        rows: [
          ["Sold at x% profit", "SP = CP × (100 + x) ÷ 100"],
          ["Sold at x% loss", "SP = CP × (100 − x) ÷ 100"],
          ["Sold for ₹x at profit/loss", "Reverse CP formula"],
          ["Marked x% above CP", "Markup formula"],
          ["Two discounts", "Successive discount formula"],
          ["Profit changes from x% to y%", "Difference in SP formula"],
          ["One profit, one loss", "Add the two percentages (P + L)"],
          ["Two articles, different CP", "Total CP and Total SP"],
          ["Same SP, equal profit & loss %", "Loss% = x² ÷ 100"],
          ["Multiple buyers & sellers", "Multiply successive factors"],
          ["Transport or repair charges", "Add to CP"],
          ["Different purchase rates", "Average CP"],
          ["Some goods damaged", "Original Total CP"],
          ["Buy x, get y free", "Count all delivered articles (x + y)"],
          ["Gives less weight", "Actual delivered quantity (q)"],
          ["CP of x equals SP of y", "Article-number ratio"],
          ["CP : MP : SP given", "Ratio formula"],
          ["Profit on SP", "Change percentage base"],
          ["CP changes, SP fixed", "Recalculate using New CP"],
        ],
      },
    },
    {
      title: "23. Data Sufficiency Checklist",
      table: {
        headers: ["What Must Be Found?", "Minimum Information"],
        rows: [
          ["Profit / Loss / Profit % / Loss %", "CP and SP"],
          ["SP after discount", "MP and discount %"],
          ["CP from SP", "SP and profit/loss %"],
          ["Marked Price", "CP and markup %"],
          ["Overall profit/loss", "Total CP and Total SP"],
        ],
      },
    },
    {
      title: "24. Important Mistakes to Avoid",
      bullets: [
        "Profit and loss percentages normally use CP, not SP.",
        "Discount percentage uses MP, not CP.",
        "Never directly subtract markup and discount percentages.",
        "Successive discounts are NOT simply added together.",
        "Include transportation, repair and packaging in CP.",
        "Include damaged goods in the original total CP.",
        "Include free articles in the total quantity supplied.",
        "For multiple articles with different CPs, use Total CP and Total SP.",
        "The equal-SP shortcut is not the same as the equal-CP shortcut.",
        "Always identify the percentage base before applying a formula.",
      ],
    },
  ],
  tip: "Priority for TCS NQT: Sections 2–8, 10–11, 15–18, and 21 cover the core calculations and most common variations.",
};
