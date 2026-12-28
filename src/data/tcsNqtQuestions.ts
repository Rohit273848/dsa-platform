export type TcsNqtDifficulty = "Easy" | "Medium" | "Hard";

export type TcsNqtExample = {
  label?: string;
  input: string;
  output: string;
  explanation?: string;
};

export type TcsNqtQuestion = {
  id: string;
  number: number;
  title: string;
  topic: string;
  difficulty: TcsNqtDifficulty;
  statement: string[];
  rulesTitle?: string;
  rules?: string[];
  constraints?: string[];
  examples?: TcsNqtExample[];
  approach?: string;
  complexity?: string;
  note?: string;
  reported?: string;
  videoUrl?: string;
  leetcodeUrl?: string;
  leetcodeLabel?: string;
};

/**
 * Add new TCS NQT coding questions by appending an entry to this array.
 */
export const TCS_NQT_QUESTIONS: TcsNqtQuestion[] = [
  {
    id: "discount-calculator",
    number: 1,
    title: "Discount Calculator",
    topic: "Conditionals",
    difficulty: "Easy",
    statement: [
      "Write a program to calculate the final payable amount after applying a discount based on the purchase amount.",
    ],
    rulesTitle: "Discount criteria",
    rules: [
      "Amount less than 1000: 5% discount.",
      "Amount between 1000 and 5000 (inclusive): 10% discount.",
      "Amount greater than 5000: 15% discount.",
      "If the amount is negative, print an error message.",
    ],
    examples: [
      {
        input: "1200",
        output: "1080.0",
      },
    ],
  },
  {
    id: "soldier-arrangement",
    number: 2,
    title: "Soldier Arrangement",
    topic: "Dynamic Programming",
    difficulty: "Medium",
    statement: [
      "Given n soldiers and numbers ranging from 1 to r, find the total number of valid arrangements such that:",
    ],
    rulesTitle: "Conditions",
    rules: [
      "The first soldier has the number start.",
      "The last soldier has the number end.",
      "No two consecutive soldiers have the same number.",
      "Numbers can be repeated at non-consecutive positions.",
    ],
    examples: [
      {
        input: "4\n4\n1\n3",
        output: "7",
      },
    ],
  },
  {
    id: "parking-charge-calculator",
    number: 3,
    title: "Parking Charge Calculator",
    topic: "Math & Logic",
    difficulty: "Easy",
    statement: [
      "Write a program to calculate parking charges based on the number of parking hours.",
    ],
    rulesTitle: "Parking rates",
    rules: [
      "First 2 hours: ₹100 per hour.",
      "Next 3 hours: ₹50 per hour.",
      "Beyond 5 hours: ₹20 per hour.",
    ],
    examples: [
      {
        input: "10",
        output: "450",
      },
    ],
  },
  {
    id: "balloon-capacity-problem",
    number: 4,
    title: "Balloon Capacity Problem",
    topic: "Greedy",
    difficulty: "Easy",
    statement: [
      "Given an array w containing the weights of people and an integer y representing the maximum balloon capacity, find the maximum number of people who can be accommodated without exceeding the given capacity.",
      "Each person's weight can be selected only once.",
    ],
    examples: [
      {
        label: "Sample 1",
        input: "5\n50 100 72 80 20\n80",
        output: "2",
      },
      {
        label: "Sample 2",
        input: "5\n100 80 50 70 65\n200",
        output: "3",
      },
    ],
  },
  {
    id: "maximum-product-subarray",
    number: 5,
    title: "Maximum Product Subarray",
    topic: "Dynamic Programming",
    difficulty: "Medium",
    statement: [
      "You are given an array containing negative integers, zeroes, and positive integers. Find the maximum product possible from any contiguous subarray. The subarray length can be from 1 to N.",
    ],
    rulesTitle: "Input",
    rules: ["A comma- and space-separated array of integers."],
    examples: [
      {
        input: "2, 3, -2, 4",
        output: "6",
      },
    ],
  },
  {
    id: "minimum-adjacent-swaps",
    number: 6,
    title: "Minimum Adjacent Swaps to Transform an Array",
    topic: "Sorting & Inversions",
    difficulty: "Medium",
    statement: [
      "You are given two arrays representing the initial and final sequences of prisoners.",
      "Find the minimum number of operations required to transform the first array into the second array. In each operation, you can swap only two adjacent elements.",
    ],
    rulesTitle: "Input",
    rules: [
      "N: Size of the arrays.",
      "S1: Initial sequence.",
      "S2: Final sequence.",
    ],
    examples: [
      {
        input: "5\n40 80 90 67 23\n90 67 40 80 23",
        output: "7",
      },
    ],
  },
  {
    id: "chocolate-factory-empty-packets",
    number: 7,
    title: "Chocolate Factory — Push Empty Packets",
    topic: "Arrays",
    difficulty: "Easy",
    statement: [
      "A chocolate factory is packing chocolates into packets, represented as an array of N integers. Find all empty packets (0) and push them to the end of the conveyor belt while keeping the order of non-empty packets.",
    ],
    rulesTitle: "Input format",
    rules: [
      "First line: N, the number of packets.",
      "Next N lines: elements of the array, each on a new line.",
    ],
    examples: [
      {
        label: "Sample 1",
        input: "8\n4\n5\n0\n1\n9\n0\n5\n0",
        output: "4 5 1 9 5 0 0 0",
        explanation: "There are 3 empty packets (0), so all 3 are pushed to the end.",
      },
      {
        label: "Sample 2",
        input: "6\n6\n0\n1\n8\n0\n2",
        output: "6 1 8 2 0 0",
      },
    ],
  },
  {
    id: "toggle-bits-decimal",
    number: 8,
    title: "Toggle Bits of a Decimal Number",
    topic: "Bit Manipulation",
    difficulty: "Easy",
    statement: [
      "Given a positive integer N, convert it to its binary representation and toggle all bits from the most significant bit (MSB) down to the least significant bit (inclusive). Print the resulting integer value.",
    ],
    constraints: ["1 <= N <= 100"],
    examples: [
      {
        input: "10",
        output: "5",
        explanation: "Binary of 10 is 1010. Toggling all bits gives 0101, which is 5.",
      },
    ],
  },
  {
    id: "count-sundays-in-n-days",
    number: 9,
    title: "Count Sundays in N Days",
    topic: "Math & Logic",
    difficulty: "Easy",
    statement: [
      "Jack loves Sundays. Given the starting weekday of a month (mon, tue, wed, thu, fri, sat, or sun) and an integer N, count how many Sundays fall within N days from the start of the month.",
    ],
    examples: [
      {
        input: "mon\n13",
        output: "2",
        explanation: "Starting on Monday, the first Sunday arrives after 6 days and the next arrives 7 days later (13 days total), giving 2 Sundays.",
      },
    ],
  },
  {
    id: "sort-risk-severity",
    number: 10,
    title: "Sort Items by Risk Severity",
    topic: "Two Pointers",
    difficulty: "Easy",
    statement: [
      "Airport security officials have confiscated N items, each assigned a risk severity level of 0, 1, or 2. Sort the array in ascending order of risk severity.",
    ],
    rulesTitle: "Input format",
    rules: [
      "First line: N, the number of items.",
      "Next N lines: risk values (0, 1, or 2), each on a new line.",
    ],
    examples: [
      {
        label: "Sample 1",
        input: "7\n1\n0\n2\n0\n1\n0\n2",
        output: "0 0 0 1 1 2 2",
      },
      {
        label: "Sample 2",
        input: "10\n2\n1\n0\n2\n1\n0\n0\n1\n2\n0",
        output: "0 0 0 0 1 1 1 2 2 2",
      },
    ],
  },
  {
    id: "count-elements-greater-than-prior",
    number: 11,
    title: "Count Elements Greater Than All Prior",
    topic: "Arrays",
    difficulty: "Easy",
    statement: [
      "Given an integer array Arr of size N, find the count of elements whose value is greater than all of its prior elements.",
    ],
    note: "Note: The 1st element of the array is always counted in the result.",
    constraints: ["1 <= N <= 20", "1 <= Arr[i] <= 10000"],
    examples: [
      {
        label: "Sample 1",
        input: "5\n7\n4\n8\n2\n9",
        output: "3",
        explanation: "7 (first element), 8, and 9 are greater than all elements before them.",
      },
      {
        label: "Sample 2",
        input: "5\n3\n4\n5\n8\n9",
        output: "5",
      },
    ],
  },
  {
    id: "product-of-digits-price",
    number: 12,
    title: "Supermarket Product Digit Multiplier",
    topic: "Math & Logic",
    difficulty: "Easy",
    statement: [
      "A supermarket prints a code value N on each product. When scanned, the product of all digits of N determines the item's price. Given N, compute and print the product of its digits.",
    ],
    examples: [
      {
        input: "5244",
        output: "160",
        explanation: "5 × 2 × 4 × 4 = 160.",
      },
    ],
  },
  {
    id: "max-aqua-curtains",
    number: 13,
    title: "Maximum Aqua Curtains in a Box",
    topic: "Strings",
    difficulty: "Easy",
    statement: [
      "A furnishing company produces curtains in aqua (a) and black (b), given as a string str of length N. The curtains are packed into consecutive boxes of size L (if L does not divide N, the remaining curtains form an extra box). Find the maximum number of aqua (a) curtains in any box.",
    ],
    rulesTitle: "Input format",
    rules: [
      "First line: string str containing only characters a and b.",
      "Second line: positive integer L, the box size.",
    ],
    constraints: ["1 <= L <= 10", "1 <= N <= 50"],
    examples: [
      {
        label: "Sample 1",
        input: "bbbaaababa\n3",
        output: "3",
        explanation: "Boxes are {bbb}, {aaa}, {bab}, and {a}. The maximum count of 'a' is 3.",
      },
      {
        label: "Sample 2",
        input: "abbbaabbb\n5",
        output: "2",
        explanation: "Boxes are {abbba} and {abbb}. The maximum count of 'a' is 2.",
      },
    ],
  },
  {
    id: "round-table-conference-seating",
    number: 14,
    title: "Round Table Conference Seating",
    topic: "Combinatorics",
    difficulty: "Easy",
    statement: [
      "N presidents from around the world are attending a round table conference. Find the number of possible ways to seat all N members around a circular table such that the President and Prime Minister of India always sit next to each other.",
    ],
    constraints: ["2 <= N <= 50"],
    examples: [
      {
        label: "Sample 1",
        input: "4",
        output: "12",
        explanation: "Grouping the 2 members together gives (4 - 1)! = 6 circular arrangements, times 2! internal orderings = 12.",
      },
      {
        label: "Sample 2",
        input: "10",
        output: "725760",
        explanation: "2! × (10 - 1)! = 2 × 362880 = 725760.",
      },
    ],
  },
  {
    id: "repeated-digit-sum",
    number: 15,
    title: "Repeated Sum of Digits to Single Digit",
    topic: "Math & Logic",
    difficulty: "Easy",
    statement: [
      "Given a number N and an integer R, sum all digits of N, repeat that sum R times, and then repeatedly add the digits of the result until a single digit remains.",
    ],
    note: "Note: If R is 0, print 0.",
    constraints: ["0 < N <= 1000", "0 <= R <= 50"],
    examples: [
      {
        label: "Sample 1",
        input: "99\n3",
        output: "9",
        explanation: "9 + 9 = 18; repeated 3 times gives 54; then 5 + 4 = 9.",
      },
      {
        label: "Sample 2",
        input: "1234\n2",
        output: "2",
        explanation: "1 + 2 + 3 + 4 = 10; repeated 2 times gives 20; then 2 + 0 = 2.",
      },
    ],
  },
  {
    id: "odd-even-traffic-fine",
    number: 16,
    title: "Odd-Even Traffic Fine Calculator",
    topic: "Arrays",
    difficulty: "Easy",
    statement: [
      "Under Delhi's odd-even rule, vehicles with an odd last digit in their registration number are allowed on odd dates, and those with an even last digit are allowed on even dates. Given N vehicles' last digits, date D, and fine X per violation, calculate the total fine collected. Print 0 if no fine is collected.",
    ],
    rulesTitle: "Input format",
    rules: [
      "First line: N, the number of vehicles.",
      "Next N lines: last digit a[i] of each vehicle.",
      "Final lines: date D and fine amount X.",
    ],
    constraints: [
      "0 < N <= 100",
      "1 <= a[i] <= 9",
      "1 <= D <= 30",
      "100 <= X <= 5000",
    ],
    examples: [
      {
        label: "Sample 1",
        input: "4\n5\n2\n3\n7\n12\n200",
        output: "600",
        explanation: "Date 12 is even, so vehicles 5, 3, and 7 are fined 200 each (3 × 200 = 600).",
      },
      {
        label: "Sample 2",
        input: "5\n2\n5\n1\n6\n8\n3\n300",
        output: "900",
        explanation: "Date 3 is odd, so vehicles 2, 6, and 8 are fined 300 each (3 × 300 = 900).",
      },
    ],
  },
  {
    id: "unique-paths-with-obstacles",
    number: 17,
    title: "Unique Paths in a Grid with Obstacles",
    topic: "Dynamic Programming",
    difficulty: "Medium",
    statement: [
      "A device named ABC is placed at the top-left corner (1, 1) of an M × N grid and must reach the bottom-right corner (M, N). It can only move East (→) or South (↓) at each step, and cannot pass through blocked cells.",
      "Calculate the total number of unique valid paths from (1, 1) to (M, N).",
    ],
    rulesTitle: "Input format",
    rules: [
      "First line: two integers M and N (rows and columns).",
      "Second line: integer K (number of blocked cells).",
      "Next K lines: two integers r and c (row and column of a blocked cell).",
    ],
    constraints: ["1 <= M, N <= 100", "0 <= K <= M × N"],
    examples: [
      {
        input: "3 3\n1\n2 2",
        output: "2",
        explanation:
          "Valid paths: (1,1) → (1,2) → (1,3) → (2,3) → (3,3) and (1,1) → (2,1) → (3,1) → (3,2) → (3,3). Paths through (2,2) are blocked.",
      },
    ],
    videoUrl: "https://www.youtube.com/watch?v=IfOcCTwUqqQ",
  },
  {
    id: "store-sales-summary",
    number: 18,
    title: "Store Sales Summary & Top Selling Product",
    topic: "Hash Map",
    difficulty: "Easy",
    statement: [
      "Given a list of n items sold in a store, each with a name, unit price (float), and quantity sold (integer), compute:",
      "1) Total Sales Price (sum of unit price × quantity), 2) Average Sales Price (Total Sales Price ÷ n), both rounded to 2 decimal places, and 3) Top Selling Product (item name with the highest total quantity sold across duplicate entries).",
    ],
    rulesTitle: "Input format",
    rules: [
      "First line: integer n (number of entries).",
      "Next n lines: name unit_price quantity.",
    ],
    examples: [
      {
        input: "4\nApple 1.0 10\nOrange 5.0 5\nBanana 4.5 8\nApple 1.0 5",
        output: "87.5\n21.88\nApple",
      },
    ],
    videoUrl: "https://www.youtube.com/watch?v=Maoo3haRJ2o",
  },
  {
    id: "sum-of-multiplication-table",
    number: 19,
    title: "Sum of Multiplication Table",
    topic: "Math & Logic",
    difficulty: "Easy",
    statement: [
      "Given an integer N, print the sum of the first 10 multiples of N (from N × 1 up to N × 10).",
    ],
    constraints: ["1 <= N <= 100"],
    examples: [
      {
        input: "10",
        output: "550",
        explanation: "10 + 20 + 30 + … + 100 = 550.",
      },
    ],
  },
  {
    id: "sliding-window-maximum",
    number: 20,
    title: "Sliding Window Maximum",
    topic: "Sliding Window",
    difficulty: "Medium",
    statement: [
      "Given an array of integers and a window size K, print the maximum element in every contiguous subarray of size K.",
    ],
    rulesTitle: "Input format",
    rules: [
      "First line: space-separated integers representing the array.",
      "Second line: integer K (subarray size).",
    ],
    constraints: ["1 <= K <= N", "N <= 10^5"],
    examples: [
      {
        input: "1 4 7 7 6 8\n3",
        output: "7 7 7 8",
        explanation:
          "Subarrays of size 3: [1,4,7] → 7, [4,7,7] → 7, [7,7,6] → 7, and [7,6,8] → 8.",
      },
    ],
    videoUrl: "https://www.youtube.com/watch?v=Pr3L2AX49yc",
  },
  {
    id: "sum-of-fibonacci-terms",
    number: 21,
    title: "Sum of First N Fibonacci Terms",
    topic: "Math & Logic",
    difficulty: "Easy",
    statement: [
      "Given an integer N, calculate the sum of the first N terms of the Fibonacci series defined as 0, 1, 1, 2, 3, 5, 8, … (F(0) = 0, F(1) = 1, F(n) = F(n - 1) + F(n - 2)).",
    ],
    constraints: ["1 <= N <= 100"],
    examples: [
      {
        input: "5",
        output: "7",
        explanation: "First 5 terms: 0, 1, 1, 2, 3. Sum = 0 + 1 + 1 + 2 + 3 = 7.",
      },
    ],
  },
  {
    id: "distinct-subarray-bitwise-or",
    number: 22,
    title: "Distinct Bitwise OR of Subarrays",
    topic: "Bit Manipulation",
    difficulty: "Medium",
    statement: [
      "Given an array of integers, compute the bitwise OR of every contiguous subarray and return the count of distinct results obtained.",
    ],
    rulesTitle: "Input format",
    rules: ["A single line of space-separated integers representing the array."],
    constraints: ["1 <= N <= 100", "1 <= arr[i] < 10^9"],
    examples: [
      {
        input: "1 2 3",
        output: "3",
        explanation: "Unique bitwise OR values across all subarrays are {1, 2, 3}, so the count is 3.",
      },
    ],
    videoUrl: "https://www.youtube.com/watch?v=g3wmf0_8xRs",
  },
  {
    id: "student-records-ascii-average",
    number: 23,
    title: "Filter Student Records & Average ASCII Grade",
    topic: "Strings & Parsing",
    difficulty: "Easy",
    statement: [
      "Given N student records containing Name, Age, Grade (A, B, C, …), and Gender (Male or Female), output the names of all students older than 20 as a list, followed by the average ASCII value of grades for all Female students (floored/rounded as an integer).",
    ],
    rulesTitle: "Input format",
    rules: [
      "First line: integer N (number of students).",
      "Next N lines: Name Age Grade Gender.",
    ],
    examples: [
      {
        input: "3\nAAA 21 A Female\nBBB 24 B Male\nCCC 26 C Female",
        output: "['AAA', 'BBB', 'CCC']\n66",
        explanation:
          "All 3 students have age > 20. Female grades are A (65) and C (67); average = (65 + 67) / 2 = 66.",
      },
    ],
    videoUrl: "https://www.youtube.com/watch?v=bmLemCza3WI",
  },
  {
    id: "divisibility-by-9-check",
    number: 24,
    title: "Check 3-Digit Divisibility by 9",
    topic: "Math & Logic",
    difficulty: "Easy",
    statement: [
      "A data warehouse stores 3-digit numbers. Write a program to check whether a given 3-digit integer N is divisible by 9.",
      'Print "Number <N> is divisible by 9" if divisible; otherwise print "Number <N> is not divisible by 9".',
    ],
    constraints: ["100 <= N <= 999"],
    examples: [
      {
        label: "Sample 1",
        input: "236",
        output: "Number 236 is not divisible by 9",
      },
      {
        label: "Sample 2",
        input: "162",
        output: "Number 162 is divisible by 9",
      },
    ],
  },
  {
    id: "maximum-ordered-difference",
    number: 25,
    title: "Maximum Difference (Smaller Before Larger)",
    topic: "Arrays",
    difficulty: "Easy",
    statement: [
      "Given a list of n integers, find the maximum difference between a smaller number that appears before a larger number in the array (maintaining index order). If no such pair exists, return 0.",
    ],
    rulesTitle: "Input format",
    rules: [
      "First line: integer n (number of elements).",
      "Second line: n space-separated integers.",
    ],
    examples: [
      {
        input: "7\n-3 -5 1 6 -7 8 11",
        output: "18",
        explanation: "Minimum value before 11 is -7, so 11 - (-7) = 18.",
      },
    ],
    videoUrl: "https://www.youtube.com/watch?v=WHMesBqzgcw",
  },
  {
    id: "valid-shoe-pairs",
    number: 26,
    title: "Valid Shoe Pairs",
    topic: "Hash Map",
    difficulty: "Easy",
    statement: [
      "You are given n shoes represented by their size followed by orientation ('L' for left or 'R' for right, e.g., 7L, 7R). Calculate the total number of valid pairs formed by one left and one right shoe of the same size.",
    ],
    rulesTitle: "Input format",
    rules: [
      "First line: integer n (total number of shoes).",
      "Second line: n space-separated shoe strings.",
    ],
    constraints: ["1 <= n <= 1000"],
    examples: [
      {
        label: "Sample 1",
        input: "8\n7L 7R 7L 8L 6R 7R 8R 6R",
        output: "3",
        explanation:
          "Size 7 forms 2 pairs (2L, 2R), size 8 forms 1 pair (1L, 1R), and size 6 forms 0 pairs (0L, 2R).",
      },
      {
        label: "Sample 2",
        input: "5\n7R 7L 8R 10R 10L",
        output: "2",
        explanation: "One pair of size 7 and one pair of size 10 give 2 pairs total.",
      },
    ],
  },
  {
    id: "max-product-three-employees",
    number: 27,
    title: "Maximum Product of Three Efficiencies",
    topic: "Greedy",
    difficulty: "Easy",
    statement: [
      "Given an array arr of n employee efficiency values (which may be negative), select any 3 employees such that the product of their efficiencies is maximum.",
    ],
    rulesTitle: "Input format",
    rules: [
      "First line: integer n (number of employees).",
      "Second line: n space-separated integers representing efficiencies.",
    ],
    constraints: ["3 <= n <= 1000", "-1000 <= arr[i] <= 1000"],
    examples: [
      {
        label: "Sample 1",
        input: "5\n-3 7 8 1 0",
        output: "56",
        explanation: "7 × 8 × 1 = 56.",
      },
      {
        label: "Sample 2",
        input: "5\n-3 -2 4 8 1",
        output: "48",
        explanation: "(-3) × (-2) × 8 = 48 (greater than 4 × 8 × 1 = 32).",
      },
    ],
    note: "Key insight: compare the product of the 3 largest numbers with the product of the 2 smallest (most negative) numbers and the largest number.",
  },
  {
    id: "laptops-with-enough-battery",
    number: 28,
    title: "Laptops With Enough Battery",
    topic: "Arrays",
    difficulty: "Easy",
    statement: [
      "You are given a number of hours h and an array with the remaining battery hours of each laptop. Count how many laptops have at least h hours of battery left.",
    ],
    approach:
      'Read the array and count the values that are >= h. The only traps are input parsing and the "greater than or equal" boundary.',
    complexity: "Time O(n) · Space O(1)",
    reported: "April 2026 (NQT, 1 April) · Advanced Coding, easy question",
  },
  {
    id: "happy-and-sad-people-4-iterations",
    number: 29,
    title: "Happy and Sad People After 4 Iterations",
    topic: "Simulation",
    difficulty: "Easy",
    statement: [
      'There are N happy people and 0 sad people. In every iteration, 70% of the happy people become sad and 50% of the sad people become happy. Given N, print "Error!" if it is negative; otherwise print the number of happy and sad people, separated by a space, after the 4th iteration.',
    ],
    examples: [
      {
        input: "1000",
        output: "417.6 582.4",
        explanation:
          "(1000, 0) → (300, 700) → (440, 560) → (412, 588) → (417.6, 582.4) after 4 iterations.",
      },
    ],
    approach:
      "Simulate four steps: newHappy = 0.3 * happy + 0.5 * sad and newSad = 0.7 * happy + 0.5 * sad, computing both from the old values. Check the sample output for how fractions are rounded.",
    complexity: "Time O(1) · Space O(1)",
    reported: "April 2026 (NQT, 1 April) · Advanced Coding, medium question",
  },
  {
    id: "parking-charges-with-slabs",
    number: 30,
    title: "Parking Charges With Slabs",
    topic: "Conditionals",
    difficulty: "Easy",
    statement: [
      'A parking lot charges 100 per hour for the first 2 hours, 50 per hour for hours 3 to 5, and 20 per hour beyond 5 hours. Given the hours parked H, print the total charge. Print "Error" if the input is negative or not an integer (for example 1.5).',
    ],
    examples: [
      { label: "Sample 1", input: "2", output: "200" },
      { label: "Sample 2", input: "4", output: "300" },
      { label: "Sample 3", input: "7", output: "390" },
      { label: "Sample 4", input: "1.5", output: "Error" },
      { label: "Sample 5", input: "-3", output: "Error" },
    ],
    approach:
      "Read the input as a string first and reject anything that is not a whole number, then reject negatives. Charge min(H, 2) * 100 + min(max(H - 2, 0), 3) * 50 + max(H - 5, 0) * 20.",
    complexity: "Time O(1) · Space O(1)",
    reported: "March 2026 (NQT, 21 March, Shift 2) · Advanced Coding, easy question (25 minutes)",
  },
  {
    id: "hot-air-balloon-max-people",
    number: 31,
    title: "Hot Air Balloon: Maximum People",
    topic: "Greedy",
    difficulty: "Easy",
    statement: [
      "A hot air balloon can carry at most X weight. Given the weights of N waiting people, find the maximum number of people who can board without the total weight exceeding X.",
    ],
    examples: [
      {
        input: "N = 5, X = 100\n20 30 50 10 40",
        output: "4",
        explanation: "10 + 20 + 30 + 40 = 100 (4 people).",
      },
    ],
    approach:
      "To maximise the count, take the lightest people first. Sort the weights and add them while the running total stays within X.",
    complexity: "Time O(n log n) · Space O(1) extra",
    reported: "March 2026 (NQT, 21 March, Shift 2) · Advanced Coding, medium question (55 minutes)",
  },
  {
    id: "rank-transform-of-array",
    number: 32,
    title: "Rank Transform of an Array",
    topic: "Sorting & Hashing",
    difficulty: "Easy",
    statement: [
      "Replace each element of an array with its rank. Ranks start at 1, a larger element gets a larger rank, and equal elements share the same rank.",
    ],
    examples: [
      {
        input: "[40, 10, 20, 30]",
        output: "[4, 1, 2, 3]",
      },
    ],
    approach:
      "Sort a copy of the distinct values and map each value to its position + 1. Then replace every element using the map.",
    complexity: "Time O(n log n) · Space O(n)",
    reported: "July 2026 (NQT, 7 July, Shift 2) · Advanced Coding, medium question",
    leetcodeUrl: "https://leetcode.com/problems/rank-transform-of-an-array/",
    leetcodeLabel: "LeetCode #1331",
  },
  {
    id: "maximum-gap-after-sorting",
    number: 33,
    title: "Maximum Gap After Sorting",
    topic: "Sorting",
    difficulty: "Medium",
    statement: [
      "Given an array of integers, return the largest difference between two consecutive elements after the array is sorted.",
    ],
    examples: [
      {
        input: "3 6 9 1",
        output: "3",
        explanation: "Sorted: 1 3 6 9 → adjacent gaps are 2, 3, and 3.",
      },
    ],
    approach:
      "Sorting and scanning adjacent pairs is enough for the test. For linear time, use buckets of size max(1, ceil((max - min) / (n - 1))) (return 0 if n < 2); the maximum gap is between the max of one non-empty bucket and the min of the next.",
    complexity: "Time O(n log n) sorting, O(n) buckets · Space O(n)",
    reported: "Posted September 2026 (NQT 2026) · Coding section",
    leetcodeUrl: "https://leetcode.com/problems/maximum-gap/",
    leetcodeLabel: "LeetCode #164",
  },
  {
    id: "ev-charging-cost-optimisation",
    number: 34,
    title: "EV Charging Cost Optimisation",
    topic: "Greedy",
    difficulty: "Medium",
    statement: [
      "There are n vehicles with charging requirements vehicles[] and t charging slots with a cost per unit costs[]. Each slot can supply at most mc units, and the total requirement can be split among slots in any way.",
      "Every unit left unfulfilled costs penalty. A slot may be skipped when its cost is higher than the penalty. Return the minimum total cost.",
    ],
    examples: [
      {
        input: "n = 3, t = 4, mc = 6\nvehicles = [5, 7, 3]\ncosts = [10, 4, 8, 20]\npenalty = 9",
        output: "99",
        explanation:
          "Total need = 15. Use cost 4 for 6 units (24) and cost 8 for 6 units (48). Remaining 3 units pay the penalty (27). Total = 99.",
      },
    ],
    approach:
      "Only the total requirement matters. Sort the slot costs ascending and fill each slot (up to mc units) while its cost is below the penalty and some requirement remains. Whatever is left is charged at the penalty rate.",
    complexity: "Time O(t log t + n) · Space O(1) extra",
    reported: "Posted September 2026 (NQT 2026) · Coding section",
  },
  {
    id: "count-inversions-merge-sort",
    number: 35,
    title: "Count Inversions Using Merge Sort",
    topic: "Divide and Conquer",
    difficulty: "Medium",
    statement: [
      "Given an array, count the number of inversions: pairs (i, j) with i < j and arr[i] > arr[j].",
    ],
    examples: [
      {
        input: "[2, 4, 1, 3, 5]",
        output: "3",
        explanation: "Inversions are (2, 1), (4, 1), and (4, 3).",
      },
    ],
    approach:
      "Run merge sort. While merging two sorted halves, whenever an element from the right half is placed before the remaining elements of the left half, all those remaining left elements form inversions with it: add mid - i + 1. Use a 64-bit counter.",
    complexity: "Time O(n log n) · Space O(n)",
    reported: "August 2026 (NQT, 9 August, Shift 1) · Advanced coding question",
  },
  {
    id: "prime-factors-ascending",
    number: 36,
    title: "Prime Factors in Ascending Order",
    topic: "Math & Number Theory",
    difficulty: "Easy",
    statement: [
      "Given an integer n, print its prime factors in ascending order, repeating each factor as many times as it divides n.",
    ],
    examples: [
      {
        input: "36",
        output: "2 2 3 3",
      },
    ],
    approach:
      "Trial division: for i from 2 while i * i <= n, divide n by i as long as it is divisible and print i each time. If n > 1 at the end, it is a prime factor too. No primality test is needed because smaller factors were already removed.",
    complexity: "Time O(√n) · Space O(1)",
    reported: "January 2026 (TAG test, 12 January) · TCS TAG coding test, problem 1",
  },
  {
    id: "max-profit-subarray-cost-budget",
    number: 37,
    title: "Maximum Profit Subarray Within a Cost Budget",
    topic: "Sliding Window",
    difficulty: "Medium",
    statement: [
      "You are given a budget W and two arrays cost[] and profit[] of size n. Choose a contiguous subarray whose total cost is at most W and return the maximum total profit among all such subarrays. All costs and profits are positive integers.",
    ],
    examples: [
      {
        input: "W = 10\ncost = [2, 3, 5, 4]\nprofit = [6, 7, 8, 9]",
        output: "21",
        explanation:
          "[2, 3, 5] has cost 10 and profit 21 (best). [5, 4] has cost 9 and profit 17.",
      },
    ],
    approach:
      "Because costs are positive, use a sliding window: extend the right end, and while the window cost exceeds W shrink from the left. Track window profit and keep the maximum. Because profits are positive too, the longest valid window ending at each index is also the most profitable one.",
    complexity: "Time O(n) · Space O(1)",
    reported: "January 2026 (TAG test, 12 January) · TCS TAG coding test, problem 2",
  },
  {
    id: "longest-common-subsequence",
    number: 38,
    title: "Longest Common Subsequence",
    topic: "Dynamic Programming",
    difficulty: "Medium",
    statement: [
      "Given two strings, return the length of their longest common subsequence.",
    ],
    examples: [
      {
        input: 'text1 = "abcde"\ntext2 = "ace"',
        output: "3",
        explanation: 'The longest common subsequence is "ace".',
      },
    ],
    approach:
      "Let dp[i][j] be the LCS of the first i and j characters. If the characters match, dp[i][j] = dp[i-1][j-1] + 1; otherwise take max(dp[i-1][j], dp[i][j-1]). Keep only two rows to save memory.",
    complexity: "Time O(m·n) · Space O(min(m, n))",
    reported: "NQT before a January 2026 Prime interview · NQT coding section (Prime shortlist)",
    leetcodeUrl: "https://leetcode.com/problems/longest-common-subsequence/",
    leetcodeLabel: "LeetCode #1143",
  },
  {
    id: "tallest-billboard",
    number: 39,
    title: "Tallest Billboard",
    topic: "Dynamic Programming",
    difficulty: "Hard",
    statement: [
      "You have rods of given lengths and want to build two steel supports of equal height by welding rods together (each rod is used at most once). Return the largest possible support height, or 0.",
    ],
    examples: [
      {
        input: "rods = [1, 2, 3, 6]",
        output: "6",
        explanation: "Supports are {1, 2, 3} and {6}.",
      },
    ],
    approach:
      "DP over the difference between the two supports: dp[d] is the largest height of the shorter support when the difference is d. For each rod, either skip it, add it to the taller side, or add it to the shorter side (which may flip which side is taller). The answer is dp[0].",
    complexity: "Time O(n·S) · Space O(S), where S is the sum of rod lengths",
    reported: "January 2025 (TAG round, 31 January) · TAG round after CodeVita Season 12, Prime offer",
    leetcodeUrl: "https://leetcode.com/problems/tallest-billboard/",
    leetcodeLabel: "LeetCode #956",
  },
];
