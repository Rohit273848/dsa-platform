import type { FormulaSheet } from "./types";

export const ratioProportionFormulas: FormulaSheet = {
  topic: "Ratio & Proportion",
  subtitle: "Unitary Rules, Combined Ratios, Shortcuts & Worked Examples",
  phases: [
    {
      id: "phase-1",
      title: "Phase 1: Ratio Fundamentals",
      badge: "Start here",
      items: [
        "Meaning and notation of ratio",
        "Simplification of ratios",
        "Equivalent ratios",
        "Ratio with different units",
        "Ratios involving fractions and decimals",
      ],
    },
    {
      id: "phase-2",
      title: "Phase 2: Finding Quantities",
      items: [
        "Ratio with total",
        "Ratio with difference",
        "Finding unknown quantities",
        "Division in a given ratio",
        "Three-part ratios",
      ],
    },
    {
      id: "phase-3",
      title: "Phase 3: Proportion",
      items: [
        "Basic proportion",
        "Cross multiplication",
        "Fourth proportional",
        "Third proportional",
        "Mean proportional",
      ],
    },
    {
      id: "phase-4",
      title: "Phase 4: Advanced Ratio Problems",
      items: [
        "Combining ratios",
        "Ratio and percentage",
        "Ratio after percentage change",
        "Direct proportion",
        "Inverse proportion",
      ],
    },
    {
      id: "phase-5",
      title: "Phase 5: Applications",
      items: [
        "Age problems",
        "Mixture ratios",
        "Partnership",
        "Ratio-based word problems",
      ],
    },
    {
      id: "phase-6",
      title: "Phase 6: TCS NQT Practice",
      items: [
        "Formula revision",
        "Common-trap questions",
        "Mixed MCQs",
        "Timed practice",
        "Mock test",
      ],
    },
  ],
  sections: [
    {
      title: "1. Core Ratio & Unitary Rules",
      description:
        "Used across virtually every ratio question as the base toolkit for converting ratios into quantities and avoiding unnecessary x variables.",
      formulas: [
        {
          label: "Ratio to Value",
          formula: "A : B = a : b  ⇒  A = ax,  B = bx",
          note: "Converting a ratio into algebraic quantities when setting up equations.",
        },
        {
          label: "Fraction Form",
          formula: "A : B = a : b  ⇔  frac{A}{B} = frac{a}{b}",
          note: "Rewriting ratios into proportions for cross-multiplication.",
        },
        {
          label: "Scaling Invariance",
          formula: "A : B : C = (kA) : (kB) : (kC) = frac{A}{k} : frac{B}{k} : frac{C}{k}",
          note: "Multiplying or dividing all terms by the same nonzero k (e.g. 20:40:80 × 2 = 40:80:160) leaves the ratio unchanged.",
        },
        {
          label: "Unitary Method",
          formula: "1 unit = frac{Total Value}{Sum of Ratio Terms}",
          note: "Faster replacement for using x when splitting a known total into ratio parts.",
        },
        {
          label: "Share of A / Difference",
          formula: "Total × frac{a}{a + b + c},  |a − b| × (1 unit)",
          note: "Finding an individual share or the gap between two shares.",
        },
        {
          label: "Option Divisibility Check",
          formula: "Target Share = multiple of its ratio term",
          note: "Eliminating wrong multiple-choice options quickly.",
        },
        {
          label: "Triangle Perimeter",
          formula: "Perimeter = (a + b + c) units",
          note: "Linking side-length ratios to a given perimeter.",
        },
      ],
      bullets: [
        "Worked Example — Ritesh & Suresh: Scores are in the ratio 11 : 13 with a total score of 480. Total units = 11 + 13 = 24 ≡ 480 ⇒ 1 unit = 480 / 24 = 20. Suresh's score = 13 × 20 = 260.",
        "Option-check caveat: Suresh's score must be a multiple of 13, but when more than one option is divisible by 13 (e.g., option D also passed), still verify with the unitary step.",
      ],
    },
    {
      title: "2. Combining Linked Ratios",
      description:
        "Merging separate pairwise ratios (A:B and B:C, or A:B, B:C, and C:D) into a single combined ratio by making the shared variable equal everywhere.",
      formulas: [
        {
          label: "Two Linked Ratios (A:B = a:b, B:C = c:d)",
          formula: "A : B : C = (a × c) : (b × c) : (b × d)",
          note: "Equalize B, or use the side-by-side multiplication pattern.",
        },
      ],
      bullets: [
        "Two Ratios Example (A:B = 2:3, B:C = 5:7): Equalizing B gives 10:15 and 15:21 ⇒ 10 : 15 : 21. Shortcut: (2×5) : (3×5) : (3×7) = 10 : 15 : 21.",
        "Three Linked Ratios Rule (A:B, B:C, C:D): Equalize the overlap from the right (C first), then rescale the left ratio so B matches as well.",
        "Three Ratios Example (A:B = 2:3, B:C = 3:4, C:D = 3:5): Equalize C (4 and 3) ⇒ B:C = 9:12, C:D = 12:20. Now B is 9 vs. 3 in A:B, so multiply A:B by 3 ⇒ 6:9. Combined: A : B : C : D = 6 : 9 : 12 : 20.",
      ],
    },
    {
      title: "3. Equal-Product & Fraction Ratios",
      description:
        "Converting equations like pA = qB = rC or fractional ratios like 1/p : 1/q : 1/r into clean integer ratios before applying the unitary method.",
      formulas: [
        {
          label: "Equal-Product Form (pA = qB = rC)",
          formula: "A : B : C = frac{1}{p} : frac{1}{q} : frac{1}{r}",
          note: "Multiply all terms by LCM(p, q, r) to convert to clean integers.",
        },
        {
          label: "LCM Clearing for Fractional Ratios",
          formula: "frac{1}{p} : frac{1}{q} : frac{1}{r} = frac{L}{p} : frac{L}{q} : frac{L}{r},  L = LCM(p, q, r)",
        },
      ],
      bullets: [
        "Worked Example 1 — Dividing ₹581 (4A = 5B = 7C): LCM(4, 5, 7) = 140 ⇒ A:B:C = 140/4 : 140/5 : 140/7 = 35 : 28 : 20. Total = 83 units ≡ ₹581 ⇒ 1 unit = ₹7. Shares: A = ₹245, B = ₹196, C = ₹140.",
        "Worked Example 2 — Fractional Triangle Sides (1/3 : 1/5 : 1/6, Perimeter = 147 cm): LCM(3, 5, 6) = 30 ⇒ 10 : 6 : 5. Total = 21 units ≡ 147 cm ⇒ 1 unit = 7 cm. Smallest side = 5 × 7 = 35 cm.",
      ],
      note: "Common trap: coefficients on top do not give the ratio directly — 4A = 5B = 7C is NOT 4 : 5 : 7.",
    },
    {
      title: "4. Equalizing Total Ratio Sum (A vs. B + C)",
      description:
        "Splitting a total among three people when given ratios comparing one person's share against the combined share of the other two.",
      formulas: [
        {
          label: "Ratio Sums (S₁ = p + q, S₂ = r + s)",
          formula: "A : (B + C) = p : q,  B : (A + C) = r : s",
          note: "Multiply Ratio 1 by S₂ and Ratio 2 by S₁ so both sum to S₁S₂.",
        },
        {
          label: "Individual Parts",
          formula: "A = pS_{2},  B = rS_{1},  C = qS_{2} − rS_{1}",
        },
      ],
      bullets: [
        "Worked Example 1 — ₹5,625 Divided Among A, B, C: A = 1/2(B + C) ⇒ 1:2 (S₁ = 3); B = 1/4(A + C) ⇒ 1:4 (S₂ = 5). Equalize to 15 ⇒ 5:10 and 3:12. Thus A = 5, B = 3, C = 10 − 3 = 7 (5:3:7). 15 units ≡ ₹5,625 ⇒ 1 unit = ₹375. A − B = 2 units = ₹750.",
        "Worked Example 2 — Finding C's Share (Total ₹60,500): A = 2/9(B + C) ⇒ 2:9 (S₁ = 11); B = 3/7(A + C) ⇒ 3:7 (S₂ = 10). Multiply to sum 110 ⇒ 20:90 and 33:77. A = 20, B = 33, C = 90 − 33 = 57. 1 unit = 60,500 / 110 = ₹550 ⇒ C = 57 × 550 = ₹31,350.",
      ],
    },
    {
      title: "5. Partnership",
      description:
        "Splitting profits between partners who invest different amounts for different durations.",
      formulas: [
        {
          label: "Profit Ratio",
          formula: "P_{1} : P_{2} = (I_{1} × T_{1}) : (I_{2} × T_{2})",
        },
      ],
      bullets: [
        "Worked Example — Retail Store Investment (P & Q): Investments are 5 : 6 and annual profits are 2 : 3. P invested for 8 months. (5 × 8) / (6 × T₂) = 2 / 3 ⇒ 12 × T₂ = 120 ⇒ T₂ = 10 months.",
      ],
    },
    {
      title: "6. Percentage Changes & Fractions in Ratios",
      description:
        "Finding a new ratio after each term grows by a different percentage, or chaining combined ratios with fraction-based spending.",
      formulas: [
        {
          label: "Percentage Increase in Ratio",
          formula: "New Ratio = a(100 + p_{1}) : b(100 + p_{2}) : c(100 + p_{3})",
        },
        {
          label: "Remaining Fraction After Spending m/n",
          formula: "Remaining = Total × (1 − frac{m}{n})",
          note: "2/7 ≈ 28.5714% (approximated as 28.56% = 2 × 14.28% in exam shortcuts).",
        },
      ],
      bullets: [
        "Worked Example 1 — Increasing College Seats: Maths, English, GK are 5 : 7 : 8, increasing by 40%, 50%, 75%. New ratio = 5×140 : 7×150 : 8×175 = 700 : 1050 : 1400. Dividing by 175 (canceling 25 and 7) gives 4 : 6 : 8 = 2 : 3 : 4 (or directly divide by 350).",
        "Worked Example 2 — Combined Salary & Rent Spending: A:B = 5:7, B:C = 3:5 ⇒ A:B:C = 15:21:35. A = ₹1,65,000 ⇒ 1 unit = ₹11,000 ⇒ C = 35 × 11,000. Spending 28.56% ≈ 2/7 leaves 5/7: 35 × 11,000 × (5/7) = 5 × 11,000 × 5 = ₹2,75,000.",
      ],
    },
    {
      title: "7. Ages",
      description:
        "Finding present ages when given one ratio from the past (t₁ years ago) and another from the future (t₂ years later).",
      formulas: [
        {
          label: "Total Time Gap",
          formula: "Δt = t_{1} + t_{2}",
        },
        {
          label: "Equal-Difference Shortcut (c − a = d − b = Δu)",
          formula: "1 unit = frac{Δt}{Δu} = frac{t_{1} + t_{2}}{c − a}",
        },
        {
          label: "General Equation Form",
          formula: "frac{ax + Δt}{bx + Δt} = frac{c}{d}",
          note: "Works even when the ratio differences are not equal.",
        },
        {
          label: "Present Age",
          formula: "Age_{future} − t_{2}   or   Age_{past} + t_{1}",
        },
      ],
      bullets: [
        "Worked Example — A and B Ages: 6 years ago A:B = 7:5; 4 years later A:B = 11:9. Δt = 6 + 4 = 10 years. Both jump by Δu = 4 units ⇒ 1 unit = 10/4 = 5/2 years. A in 4 years = 11 × 5/2 = 55/2 ⇒ Present age = 55/2 − 4 = 47/2 = 23.5 years.",
        "Algebraic Check: (7x + 10) / (5x + 10) = 11 / 9 ⇒ 63x + 90 = 55x + 110 ⇒ 8x = 20 ⇒ x = 5/2.",
      ],
    },
    {
      title: "8. Coins & Denominations",
      description:
        "Finding coin counts or differences when given a total rupee amount and the ratio of number of coins across mixed paise/rupee denominations.",
      formulas: [
        {
          label: "Rupee Conversion & Unit Value",
          formula: "1 unit = frac{Total Amount}{Σ(D_{i} × r_{i})}",
          note: "Convert all denominations to rupees first: 1p = ₹1/100, 25p = ₹1/4, 50p = ₹1/2.",
        },
        {
          label: "Difference in Coin Counts",
          formula: "|r_{i} − r_{j}| × (1 unit)",
        },
      ],
      bullets: [
        "Worked Example — 25p, 50p, ₹2, and ₹5 Coins: Ratio 5 : 4 : 3 : 1 totaling ₹285. Value = (1/4×5) + (1/2×4) + (2×3) + (5×1) = 1.25 + 2 + 6 + 5 = 14.25 = 57/4 units. 57/4 units = 285 ⇒ 1 unit = (285 × 4) / 57 = 20. Difference (25p vs. ₹5) = (5 − 1) × 20 = 80 coins.",
      ],
    },
    {
      title: "9. Proportion & Surds",
      description:
        "Direct TCS NQT problems asking for the mean proportional or third proportional of two numbers, including decimals and square-root expressions.",
      formulas: [
        {
          label: "Continued Proportion",
          formula: "frac{a}{b} = frac{b}{c}  ⇔  b^{2} = ac",
          note: "Three numbers a, b, c share a constant ratio.",
        },
        {
          label: "Mean Proportional",
          formula: "b = √(a × c)",
          note: "Middle term between a and c.",
        },
        {
          label: "Third Proportional",
          formula: "x = frac{b^{2}}{a}",
          note: "Solve a : b = b : x.",
        },
      ],
      bullets: [
        "Worked Example 1 — Decimals: Mean proportional of 1.6 and 3.6 = √(16/10 × 36/10) = (4 × 6) / 10 = 2.4. Third proportional of 5 and 8: 5x = 64 ⇒ x = 64/5 = 12.8. Ratio = 2.4 : 12.8 = 24 : 128 = 3 : 16.",
        "Worked Example 2 — Surds: Mean proportional of (6 + √8) and (3 − √2). Rewrite √8 = 2√2 so cross terms cancel: √((6 + 2√2)(3 − √2)) = √(18 − 6√2 + 6√2 − 4) = √14.",
      ],
    },
    {
      title: "10. Income, Expenditure & Savings",
      description:
        "Finding incomes when given income ratio I₁:I₂, expenditure ratio E₁:E₂, and each person's savings (S₁, S₂).",
      formulas: [
        {
          label: "Cross-Multiplication Unit Value",
          formula: "1 unit = frac{|E_{1}S_{2} − E_{2}S_{1}|}{|I_{1}E_{2} − I_{2}E_{1}|}",
        },
        {
          label: "Splitting Savings from Ratio (s₁ : s₂) & Total S",
          formula: "S_{1} = S × frac{s_{1}}{s_{1} + s_{2}},  S_{2} = S × frac{s_{2}}{s_{1} + s_{2}}",
        },
      ],
      bullets: [
        "Worked Example 1 — Direct Savings Given: Income 7:4, Expenditure 2:1, Savings ₹7,500 and ₹5,000. |4×2 − 7×1| = 1 unit; |2×5000 − 1×7500| = ₹2,500 ⇒ 1 unit = ₹2,500. Difference in incomes = (7 − 4) × 2,500 = ₹7,500.",
        "Worked Example 2 — Savings Ratio & Total Given: Income 2:1, Expenditure 5:3, Savings ratio 4:1, Total savings ₹5,000 ⇒ S₁ = ₹4,000, S₂ = ₹1,000. |2×3 − 1×5| = 1 unit; |3×4000 − 5×1000| = ₹7,000 ⇒ 1 unit = ₹7,000. Monthly incomes = ₹14,000 and ₹7,000.",
      ],
      note: "Option-attack caution: watch out for \"None of these\" options and fill-in-the-blank / TITA questions before relying purely on checking the ratio in the choices.",
    },
  ],
  tip: "Practice tip: once comfortable with these 10 patterns, try mixture/alligation and acid–water ratio problems next.",
};
