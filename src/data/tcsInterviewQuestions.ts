import {
  Cloud,
  Coffee,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Network,
  type LucideIcon,
} from "lucide-react";
import type { TopicPalette, TopicVariant } from "./topicConfig";

export type TcsInlineTable = {
  headers: string[];
  rows: string[][];
};

export type TcsQaItem = {
  id: string;
  label: string; // e.g., "Q1"
  question: string;
  paragraphs?: string[];
  listTitle?: string;
  orderedList?: boolean;
  list?: string[];
  table?: TcsInlineTable;
  sql?: string;
  example?: string;
  note?: string;
};

export type TcsCodingProblemRow = {
  id: string;
  no: number;
  problem: string;
  priority: "★★★" | "★★" | "★";
};

export type TcsSampleAnswer = {
  title: string;
  paragraphs?: string[];
  listTitle?: string;
  list?: string[];
  table?: TcsInlineTable;
  example?: string;
};

export type TcsQuestionGroup = {
  title: string;
  items: Array<{ id: string; text: string }>;
};

export type TcsInterviewQaSection = {
  id: string;
  number: string;
  priority: string;
  title: string;
  description: string;
  icon: LucideIcon;
  variant: TopicVariant;
  light: TopicPalette;
  dark: TopicPalette;
  intro?: string;
  qaItems?: TcsQaItem[];
  sqlIntro?: string;
  sqlSchema?: string;
  sqlQaItems?: TcsQaItem[];
  codingProblems?: TcsCodingProblemRow[];
  prepareGuideTitle?: string;
  prepareGuide?: string[];
  extraListTitle?: string;
  extraList?: Array<{ id: string; text: string }>;
  questionGroups?: TcsQuestionGroup[];
  sampleAnswers?: TcsSampleAnswer[];
};

export const TCS_IQ_STORAGE_KEY = "tcs-nqt-iq-progress";

const LIGHT_SHADOW = "0 18px 40px -16px rgba(17, 24, 39, 0.14)";
const DARK_SHADOW = "0 20px 44px -18px rgba(0, 0, 0, 0.58)";

export function getSectionTrackableIds(section: TcsInterviewQaSection): string[] {
  const ids: string[] = [];
  section.qaItems?.forEach((q) => ids.push(q.id));
  section.sqlQaItems?.forEach((q) => ids.push(q.id));
  section.codingProblems?.forEach((p) => ids.push(p.id));
  section.extraList?.forEach((e) => ids.push(e.id));
  section.questionGroups?.forEach((g) => g.items.forEach((i) => ids.push(i.id)));
  return ids;
}

export const TCS_INTERVIEW_QA_SECTIONS: TcsInterviewQaSection[] = [
  {
    id: "java-oop-qa",
    number: "3.1",
    priority: "Top priority",
    title: "Core Java and OOP",
    description:
      "Q1–Q10 interview-ready answers plus 8 additional reported Java questions.",
    icon: Coffee,
    variant: "featured",
    light: {
      bg: "#df4f1e",
      title: "#ffd859",
      label: "rgba(255, 245, 214, 0.8)",
      desc: "rgba(255, 245, 214, 0.88)",
      iconBg: "rgba(255, 255, 255, 0.16)",
      iconColor: "#ffe074",
      trackBg: "rgba(255, 255, 255, 0.24)",
      fillColor: "#ffe074",
      pillBg: "#fff5d8",
      pillText: "#c23e12",
      border: "rgba(223, 79, 30, 0.12)",
      hoverShadow: "0 20px 44px -16px rgba(223, 79, 30, 0.4)",
    },
    dark: {
      bg: "#9f3714",
      title: "#ffd962",
      label: "rgba(255, 240, 204, 0.74)",
      desc: "rgba(255, 240, 204, 0.84)",
      iconBg: "rgba(255, 255, 255, 0.14)",
      iconColor: "#ffd962",
      trackBg: "rgba(255, 255, 255, 0.18)",
      fillColor: "#ffd962",
      pillBg: "rgba(255, 240, 204, 0.16)",
      pillText: "#ffe9a3",
      border: "rgba(255, 255, 255, 0.08)",
      hoverShadow: DARK_SHADOW,
    },
    qaItems: [
      {
        id: "iq-java-1",
        label: "Q1",
        question: "What is OOP?",
        paragraphs: [
          "Object-Oriented Programming is a programming approach based on classes and objects. It helps organize code, improve reusability, maintainability and security.",
        ],
        listTitle: "Its four main pillars are",
        orderedList: true,
        list: [
          "Encapsulation – Wrapping data and methods into a single unit and controlling access.",
          "Inheritance – Acquiring properties and methods from another class.",
          "Polymorphism – One interface or method name with different behaviours.",
          "Abstraction – Hiding implementation details and showing essential functionality.",
        ],
      },
      {
        id: "iq-java-2",
        label: "Q2",
        question: "What is the difference between a class and an object?",
        list: [
          "Class: A blueprint that defines properties and behaviours.",
          "Object: An instance of a class.",
        ],
        example: "Car is a class, while a particular Honda City is an object.",
      },
      {
        id: "iq-java-3",
        label: "Q3",
        question: "What is inheritance?",
        paragraphs: [
          "Inheritance allows one class to acquire properties and methods from another class using the extends keyword in Java.",
        ],
        listTitle: "Types",
        list: [
          "Single inheritance.",
          "Multilevel inheritance.",
          "Hierarchical inheritance.",
        ],
        note: "Java does not support multiple inheritance through classes, but it supports multiple inheritance of type through interfaces.",
      },
      {
        id: "iq-java-4",
        label: "Q4",
        question: "Overloading vs Overriding?",
        table: {
          headers: ["Overloading", "Overriding"],
          rows: [
            ["Same method name", "Same method signature"],
            ["Different parameters", "Same parameters"],
            ["Usually within the same class", "Requires inheritance"],
            ["Compile-time polymorphism", "Runtime polymorphism"],
          ],
        },
      },
      {
        id: "iq-java-5",
        label: "Q5",
        question: "Abstraction vs Encapsulation?",
        list: [
          "Abstraction hides implementation complexity.",
          "Encapsulation protects data by controlling access through methods and access modifiers.",
        ],
        example:
          "An ATM hides the internal banking process (abstraction), while account information is protected through controlled access (encapsulation).",
      },
      {
        id: "iq-java-6",
        label: "Q6",
        question: "JDK vs JRE vs JVM?",
        table: {
          headers: ["Term", "Meaning"],
          rows: [
            ["JVM", "Executes Java bytecode"],
            ["JRE", "Provides the JVM and runtime libraries"],
            [
              "JDK",
              "Provides development tools, including the compiler, and runtime components",
            ],
          ],
        },
      },
      {
        id: "iq-java-7",
        label: "Q7",
        question: "Why is Java platform-independent?",
        paragraphs: [
          "Java source code is compiled into bytecode. This bytecode can run on any compatible operating system with a JVM.",
        ],
      },
      {
        id: "iq-java-8",
        label: "Q8",
        question: "What is a JIT compiler?",
        paragraphs: [
          "JIT stands for Just-In-Time compiler. It improves JVM execution performance by compiling frequently executed bytecode into native machine code at runtime.",
        ],
      },
      {
        id: "iq-java-9",
        label: "Q9",
        question: "What is the Java Collection Framework?",
        paragraphs: [
          "It is a set of interfaces and classes used to store and manipulate groups of objects.",
        ],
        listTitle: "Important interfaces",
        list: [
          "List",
          "Set",
          "Queue",
          "Map (part of the framework, but not a subtype of Collection)",
        ],
      },
      {
        id: "iq-java-10",
        label: "Q10",
        question: "What is multithreading?",
        paragraphs: [
          "Multithreading allows multiple threads to execute concurrently within one process. It can improve responsiveness and resource utilization.",
        ],
      },
    ],
    extraListTitle: "More questions reported",
    extraList: [
      { id: "iq-java-11", text: "11. Is Java a purely object-oriented language?" },
      { id: "iq-java-12", text: "12. Abstract class vs Interface?" },
      { id: "iq-java-13", text: "13. Why does Java not use explicit pointers?" },
      { id: "iq-java-14", text: "14. What is Hashtable?" },
      { id: "iq-java-15", text: "15. How is PriorityQueue implemented?" },
      { id: "iq-java-16", text: "16. What happens if there are multiple main methods?" },
      { id: "iq-java-17", text: "17. Explain final, finally and finalize()." },
      { id: "iq-java-18", text: "18. How does System.out.println() work?" },
    ],
  },
  {
    id: "dsa-coding-qa",
    number: "3.2",
    priority: "Top priority",
    title: "DSA – Coding Questions",
    description:
      "18 coding problems reported in candidate experiences with priority ratings.",
    icon: GitBranch,
    variant: "featured",
    light: {
      bg: "#165e41",
      title: "#f7efcc",
      label: "rgba(247, 239, 204, 0.76)",
      desc: "rgba(247, 239, 204, 0.84)",
      iconBg: "rgba(255, 255, 255, 0.14)",
      iconColor: "#f7efcc",
      trackBg: "rgba(255, 255, 255, 0.2)",
      fillColor: "#f4d87c",
      pillBg: "#f5f0d6",
      pillText: "#144d36",
      border: "rgba(22, 94, 65, 0.12)",
      hoverShadow: "0 20px 42px -16px rgba(22, 94, 65, 0.36)",
    },
    dark: {
      bg: "#134732",
      title: "#f5ecc5",
      label: "rgba(245, 236, 197, 0.72)",
      desc: "rgba(245, 236, 197, 0.8)",
      iconBg: "rgba(255, 255, 255, 0.12)",
      iconColor: "#f5ecc5",
      trackBg: "rgba(255, 255, 255, 0.16)",
      fillColor: "#f0d06c",
      pillBg: "rgba(245, 236, 197, 0.16)",
      pillText: "#f7efcc",
      border: "rgba(255, 255, 255, 0.08)",
      hoverShadow: DARK_SHADOW,
    },
    intro: "These are the coding problems reported in the candidate experiences.",
    codingProblems: [
      { id: "iq-dsa-1", no: 1, problem: "Fibonacci series", priority: "★★★" },
      { id: "iq-dsa-2", no: 2, problem: "Check prime number", priority: "★★★" },
      { id: "iq-dsa-3", no: 3, problem: "Reverse a string", priority: "★★★" },
      { id: "iq-dsa-4", no: 4, problem: "Palindrome number", priority: "★★★" },
      { id: "iq-dsa-5", no: 5, problem: "Find maximum element in array", priority: "★★★" },
      { id: "iq-dsa-6", no: 6, problem: "Binary search", priority: "★★★" },
      { id: "iq-dsa-7", no: 7, problem: "Swap two variables without third variable", priority: "★★" },
      { id: "iq-dsa-8", no: 8, problem: "Find middle node of linked list", priority: "★★★" },
      { id: "iq-dsa-9", no: 9, problem: "Reverse a sentence", priority: "★★" },
      { id: "iq-dsa-10", no: 10, problem: "Find vowels in your name", priority: "★" },
      { id: "iq-dsa-11", no: 11, problem: "Doubly linked list creation and deletion", priority: "★★" },
      { id: "iq-dsa-12", no: 12, problem: "Search in rotated sorted array", priority: "★★★" },
      { id: "iq-dsa-13", no: 13, problem: "Longest palindromic subsequence", priority: "★★★" },
      { id: "iq-dsa-14", no: 14, problem: "Kadane's algorithm", priority: "★★★" },
      { id: "iq-dsa-15", no: 15, problem: "DFS and BFS", priority: "★★" },
      { id: "iq-dsa-16", no: 16, problem: "Bitwise multiplication/division by 2", priority: "★★" },
      { id: "iq-dsa-17", no: 17, problem: "Count decimal digits after decimal point", priority: "★★" },
      { id: "iq-dsa-18", no: 18, problem: "Find maximum in each contiguous subarray", priority: "★★★" },
    ],
    prepareGuideTitle: "How to prepare coding questions",
    prepareGuide: [
      "Understand the problem statement.",
      "Explain the brute-force approach.",
      "Explain the optimized approach.",
      "Write code and discuss time and space complexity.",
    ],
  },
  {
    id: "dbms-sql-qa",
    number: "3.3",
    priority: "Top priority",
    title: "DBMS and SQL",
    description:
      "Q1–Q10 theory answers, Q11–Q17 SQL queries, and 11 extra questions.",
    icon: Database,
    variant: "featured",
    light: {
      bg: "#1d2e5c",
      title: "#cbe0ff",
      label: "rgba(203, 224, 255, 0.76)",
      desc: "rgba(220, 233, 255, 0.84)",
      iconBg: "rgba(255, 255, 255, 0.13)",
      iconColor: "#cbe0ff",
      trackBg: "rgba(255, 255, 255, 0.2)",
      fillColor: "#8ebbff",
      pillBg: "#e8f0ff",
      pillText: "#192952",
      border: "rgba(29, 46, 92, 0.14)",
      hoverShadow: "0 20px 44px -16px rgba(29, 46, 92, 0.38)",
    },
    dark: {
      bg: "#182447",
      title: "#c5dbff",
      label: "rgba(197, 219, 255, 0.7)",
      desc: "rgba(210, 226, 255, 0.78)",
      iconBg: "rgba(255, 255, 255, 0.11)",
      iconColor: "#c5dbff",
      trackBg: "rgba(255, 255, 255, 0.16)",
      fillColor: "#78adff",
      pillBg: "rgba(197, 219, 255, 0.15)",
      pillText: "#dbe8ff",
      border: "rgba(255, 255, 255, 0.08)",
      hoverShadow: DARK_SHADOW,
    },
    qaItems: [
      {
        id: "iq-sql-1",
        label: "Q1",
        question: "What is DBMS?",
        paragraphs: [
          "A Database Management System is software used to create, store, retrieve, update and manage data efficiently.",
        ],
      },
      {
        id: "iq-sql-2",
        label: "Q2",
        question: "What is the difference between DBMS and RDBMS?",
        list: [
          "DBMS manages data in various forms.",
          "RDBMS organizes data into related tables and supports relationships using keys.",
        ],
      },
      {
        id: "iq-sql-3",
        label: "Q3",
        question: "SQL vs NoSQL?",
        table: {
          headers: ["SQL", "NoSQL"],
          rows: [
            ["Relational database", "Non-relational database"],
            ["Structured tables", "Flexible data models"],
            ["Usually fixed schema", "Often flexible schema"],
            ["Example: MySQL", "Example: MongoDB"],
          ],
        },
      },
      {
        id: "iq-sql-4",
        label: "Q4",
        question: "What is normalization?",
        paragraphs: [
          "Normalization is the process of organizing database tables to reduce data redundancy and improve data integrity.",
        ],
        listTitle: "Important normal forms",
        list: [
          "1NF: Atomic values, no repeating groups.",
          "2NF: 1NF and no partial dependency on a candidate key.",
          "3NF: 2NF and no transitive dependency of non-key attributes on candidate keys.",
          "BCNF: Every determinant must be a super key.",
        ],
      },
      {
        id: "iq-sql-5",
        label: "Q5",
        question: "What are ACID properties?",
        list: [
          "Atomicity: All operations succeed or none do.",
          "Consistency: Database remains valid.",
          "Isolation: Concurrent transactions do not improperly interfere.",
          "Durability: Committed changes persist.",
        ],
      },
      {
        id: "iq-sql-6",
        label: "Q6",
        question: "Primary key vs Foreign key?",
        list: [
          "Primary key uniquely identifies a row in a table.",
          "Foreign key references a candidate key, usually a primary key, in another or the same table.",
        ],
      },
      {
        id: "iq-sql-7",
        label: "Q7",
        question: "WHERE vs HAVING?",
        list: [
          "WHERE filters individual rows before grouping.",
          "HAVING filters groups after grouping.",
        ],
      },
      {
        id: "iq-sql-8",
        label: "Q8",
        question: "What is an index?",
        paragraphs: [
          "An index is a database structure that helps retrieve records faster, usually at the cost of additional storage and slower writes.",
        ],
      },
      {
        id: "iq-sql-9",
        label: "Q9",
        question: "What is a view?",
        paragraphs: [
          "A view is a virtual table defined by a SQL query. It presents selected data without necessarily storing a separate copy of the underlying records.",
        ],
      },
      {
        id: "iq-sql-10",
        label: "Q10",
        question: "What is the difference between DELETE, TRUNCATE and DROP?",
        table: {
          headers: ["Command", "Purpose"],
          rows: [
            ["DELETE", "Removes selected or all rows"],
            ["TRUNCATE", "Removes all rows from a table"],
            ["DROP", "Removes the table itself"],
          ],
        },
      },
    ],
    sqlIntro: "Assume the following table:",
    sqlSchema: "Employee(id, name, salary, department)",
    sqlQaItems: [
      {
        id: "iq-sql-11",
        label: "Q11",
        question: "Find the top three highest-paid employees.",
        sql: "SELECT *\nFROM Employee\nORDER BY salary DESC\nLIMIT 3;",
      },
      {
        id: "iq-sql-12",
        label: "Q12",
        question: "Find the average salary.",
        sql: "SELECT AVG(salary)\nFROM Employee;",
      },
      {
        id: "iq-sql-13",
        label: "Q13",
        question: "Find the second-highest distinct salary.",
        sql: "SELECT DISTINCT salary\nFROM Employee\nORDER BY salary DESC\nLIMIT 1 OFFSET 1;",
      },
      {
        id: "iq-sql-14",
        label: "Q14",
        question: "Find the Nth-highest distinct salary using a subquery.",
        sql: "SELECT DISTINCT salary\nFROM Employee e1\nWHERE N - 1 = (\n    SELECT COUNT(DISTINCT e2.salary)\n    FROM Employee e2\n    WHERE e2.salary > e1.salary\n);",
        note: "Replace N with the required rank.",
      },
      {
        id: "iq-sql-15",
        label: "Q15",
        question: "Find the number of employees in each department.",
        sql: "SELECT department, COUNT(*)\nFROM Employee\nGROUP BY department;",
      },
      {
        id: "iq-sql-16",
        label: "Q16",
        question: "Find employees earning more than the average salary.",
        sql: "SELECT *\nFROM Employee\nWHERE salary > (\n    SELECT AVG(salary)\n    FROM Employee\n);",
      },
      {
        id: "iq-sql-17",
        label: "Q17",
        question: "Explain INNER JOIN vs LEFT JOIN.",
        list: [
          "INNER JOIN returns matching records from both tables.",
          "LEFT JOIN returns every record from the left table and matching records from the right table. Non-matching right-side columns become NULL.",
        ],
      },
    ],
    extraListTitle: "Additional questions from experiences",
    extraList: [
      { id: "iq-sql-x1", text: "What is database partitioning?" },
      { id: "iq-sql-x2", text: "What are the types of indexes?" },
      { id: "iq-sql-x3", text: "Explain GROUP BY and ORDER BY." },
      { id: "iq-sql-x4", text: "What is LIMIT and OFFSET?" },
      {
        id: "iq-sql-x5",
        text: "Explain UNION, INTERSECT and EXCEPT (called MINUS or similar operations in some database systems).",
      },
      { id: "iq-sql-x6", text: "How do you connect Python with MySQL?" },
      { id: "iq-sql-x7", text: "What is AUTO_INCREMENT?" },
      { id: "iq-sql-x8", text: "Write INSERT and UPDATE statements." },
      { id: "iq-sql-x9", text: "Explain CASE WHEN." },
      { id: "iq-sql-x10", text: "How do you select the fourth row?" },
      { id: "iq-sql-x11", text: "Explain employee logs and attempt tracking using SQL." },
    ],
  },
  {
    id: "os-qa",
    number: "3.4",
    priority: "High priority",
    title: "Operating System",
    description: "12 core OS interview questions plus a sample answer on the kernel.",
    icon: Cpu,
    variant: "pastel",
    light: {
      bg: "#ede9f8",
      title: "#432c87",
      label: "#756a96",
      desc: "#5b5178",
      iconBg: "#dcd4f1",
      iconColor: "#432c87",
      trackBg: "rgba(67, 44, 135, 0.13)",
      fillColor: "#5c40ad",
      pillBg: "#ddd5f2",
      pillText: "#36226f",
      border: "rgba(67, 44, 135, 0.08)",
      hoverShadow: "0 18px 40px -16px rgba(67, 44, 135, 0.18)",
    },
    dark: {
      bg: "#1f1b2b",
      title: "#cfc3f5",
      label: "#988eb5",
      desc: "#b3aacc",
      iconBg: "rgba(207, 195, 245, 0.14)",
      iconColor: "#cfc3f5",
      trackBg: "rgba(255, 255, 255, 0.1)",
      fillColor: "#a892ed",
      pillBg: "rgba(207, 195, 245, 0.14)",
      pillText: "#dfd6fa",
      border: "rgba(255, 255, 255, 0.07)",
      hoverShadow: DARK_SHADOW,
    },
    questionGroups: [
      {
        title: "Reported Questions",
        items: [
          { id: "iq-os-1", text: "1. What is an Operating System?" },
          { id: "iq-os-2", text: "2. What is a kernel?" },
          { id: "iq-os-3", text: "3. What are the different types of operating systems?" },
          { id: "iq-os-4", text: "4. What is memory management?" },
          { id: "iq-os-5", text: "5. What is virtual memory?" },
          { id: "iq-os-6", text: "6. What is a page fault?" },
          { id: "iq-os-7", text: "7. What is paging?" },
          { id: "iq-os-8", text: "8. What is segmentation?" },
          { id: "iq-os-9", text: "9. What is a process?" },
          { id: "iq-os-10", text: "10. Process vs Thread?" },
          { id: "iq-os-11", text: "11. What is deadlock?" },
          { id: "iq-os-12", text: "12. What are the four conditions of deadlock?" },
        ],
      },
    ],
    sampleAnswers: [
      {
        title: "Sample answer: What is a kernel?",
        paragraphs: [
          "The kernel is the core component of an operating system. It manages system resources and acts as an interface between hardware and software.",
        ],
        listTitle: "Its responsibilities include",
        list: [
          "Process management.",
          "Memory management.",
          "Device management.",
          "System call handling.",
        ],
      },
    ],
  },
  {
    id: "cn-qa",
    number: "3.5",
    priority: "High priority",
    title: "Computer Networks",
    description:
      "12 networking interview questions plus a 7-layer OSI model reference table.",
    icon: Network,
    variant: "light",
    light: {
      bg: "#f7faf9",
      title: "#144b4f",
      label: "#6b7d7e",
      desc: "#4e6466",
      iconBg: "#dceeee",
      iconColor: "#144b4f",
      trackBg: "rgba(20, 75, 79, 0.11)",
      fillColor: "#1e6e73",
      pillBg: "#dcedee",
      pillText: "#124245",
      border: "rgba(20, 75, 79, 0.08)",
      hoverShadow: LIGHT_SHADOW,
    },
    dark: {
      bg: "#141d1e",
      title: "#b8e2e4",
      label: "#849899",
      desc: "#9db3b4",
      iconBg: "rgba(130, 207, 212, 0.14)",
      iconColor: "#a1d9dc",
      trackBg: "rgba(255, 255, 255, 0.1)",
      fillColor: "#63b9bd",
      pillBg: "rgba(255, 255, 255, 0.08)",
      pillText: "#cfecef",
      border: "rgba(255, 255, 255, 0.08)",
      hoverShadow: DARK_SHADOW,
    },
    questionGroups: [
      {
        title: "Reported Questions",
        items: [
          { id: "iq-cn-1", text: "1. What is a computer network?" },
          { id: "iq-cn-2", text: "2. Explain the OSI model and its seven layers." },
          { id: "iq-cn-3", text: "3. What is the TCP/IP model?" },
          { id: "iq-cn-4", text: "4. TCP vs UDP?" },
          { id: "iq-cn-5", text: "5. HTTP vs HTTPS?" },
          { id: "iq-cn-6", text: "6. IPv4 vs IPv6?" },
          { id: "iq-cn-7", text: "7. What is an IP address?" },
          { id: "iq-cn-8", text: "8. What is a MAC address?" },
          { id: "iq-cn-9", text: "9. What is DNS?" },
          { id: "iq-cn-10", text: "10. Explain client-server architecture." },
          { id: "iq-cn-11", text: "11. What are network protocols?" },
          { id: "iq-cn-12", text: "12. What is a firewall?" },
        ],
      },
    ],
    sampleAnswers: [
      {
        title: "Sample answer: Explain the OSI model.",
        paragraphs: [
          "The OSI model is a seven-layer conceptual framework that explains how data communication happens between networked systems.",
        ],
        table: {
          headers: ["Layer", "Name", "Main responsibility"],
          rows: [
            ["7", "Application", "Network services for applications"],
            ["6", "Presentation", "Data formatting and encryption"],
            ["5", "Session", "Session management"],
            ["4", "Transport", "End-to-end data delivery"],
            ["3", "Network", "Logical addressing and routing"],
            ["2", "Data Link", "Frames and MAC addressing"],
            ["1", "Physical", "Transmission of bits"],
          ],
        },
      },
    ],
  },
  {
    id: "web-dev-qa",
    number: "3.6",
    priority: "Top priority",
    title: "Web Development",
    description:
      "14 React, JavaScript, and API questions plus sample answers on APIs and auth.",
    icon: Globe,
    variant: "featured",
    light: {
      bg: "#4f2038",
      title: "#f8d8c6",
      label: "rgba(248, 216, 198, 0.76)",
      desc: "rgba(248, 224, 212, 0.84)",
      iconBg: "rgba(255, 255, 255, 0.14)",
      iconColor: "#f8d8c6",
      trackBg: "rgba(255, 255, 255, 0.2)",
      fillColor: "#f2bda0",
      pillBg: "#f9ebe3",
      pillText: "#471a31",
      border: "rgba(79, 32, 56, 0.14)",
      hoverShadow: "0 20px 44px -16px rgba(79, 32, 56, 0.4)",
    },
    dark: {
      bg: "#3b182a",
      title: "#f5d3c0",
      label: "rgba(245, 211, 192, 0.72)",
      desc: "rgba(245, 218, 206, 0.8)",
      iconBg: "rgba(255, 255, 255, 0.12)",
      iconColor: "#f5d3c0",
      trackBg: "rgba(255, 255, 255, 0.16)",
      fillColor: "#edb191",
      pillBg: "rgba(245, 211, 192, 0.15)",
      pillText: "#f9dfd0",
      border: "rgba(255, 255, 255, 0.08)",
      hoverShadow: DARK_SHADOW,
    },
    questionGroups: [
      {
        title: "Reported Questions",
        items: [
          { id: "iq-web-1", text: "1. What is React?" },
          { id: "iq-web-2", text: "2. Explain the history of React." },
          { id: "iq-web-3", text: "3. React JS vs React Native?" },
          { id: "iq-web-4", text: "4. What is Virtual DOM?" },
          { id: "iq-web-5", text: "5. What is DOM?" },
          { id: "iq-web-6", text: "6. What is client-server architecture?" },
          { id: "iq-web-7", text: "7. What is an API?" },
          { id: "iq-web-8", text: "8. Explain GET, POST, PUT and DELETE." },
          { id: "iq-web-9", text: "9. What is authentication?" },
          { id: "iq-web-10", text: "10. What is authorization?" },
          { id: "iq-web-11", text: "11. What is JavaScript variable scope?" },
          { id: "iq-web-12", text: "12. What is an arrow function?" },
          { id: "iq-web-13", text: "13. How does frontend communicate with backend?" },
          { id: "iq-web-14", text: "14. What is a Java Servlet?" },
        ],
      },
    ],
    sampleAnswers: [
      {
        title: "Sample answer: What is an API?",
        paragraphs: [
          "An API (Application Programming Interface) allows two software systems to communicate with each other through defined rules and interfaces.",
        ],
        example:
          "A React frontend sends an HTTP request to a Node.js backend API to retrieve user information from a database.",
      },
      {
        title: "Sample answer: Authentication vs Authorization",
        list: [
          "Authentication verifies who a user is.",
          "Authorization determines what an authenticated user is allowed to access.",
        ],
      },
    ],
  },
  {
    id: "cloud-ai-ml-qa",
    number: "3.7",
    priority: "High priority",
    title: "Cloud, DevOps, AI and ML",
    description:
      "10 Cloud/DevOps questions, 14 AI/ML questions, and AI vs ML vs DL sample answer.",
    icon: Cloud,
    variant: "pastel",
    light: {
      bg: "#e8eef9",
      title: "#20427a",
      label: "#66748e",
      desc: "#4b5a75",
      iconBg: "#d1def3",
      iconColor: "#20427a",
      trackBg: "rgba(32, 66, 122, 0.12)",
      fillColor: "#2e5da8",
      pillBg: "#d1def3",
      pillText: "#193563",
      border: "rgba(32, 66, 122, 0.08)",
      hoverShadow: "0 18px 40px -16px rgba(32, 66, 122, 0.17)",
    },
    dark: {
      bg: "#171f2e",
      title: "#bdd4f8",
      label: "#8593ab",
      desc: "#9eacc4",
      iconBg: "rgba(155, 193, 248, 0.14)",
      iconColor: "#a8c7f5",
      trackBg: "rgba(255, 255, 255, 0.1)",
      fillColor: "#70a2eb",
      pillBg: "rgba(155, 193, 248, 0.14)",
      pillText: "#d2e2fa",
      border: "rgba(255, 255, 255, 0.07)",
      hoverShadow: DARK_SHADOW,
    },
    questionGroups: [
      {
        title: "Cloud computing",
        items: [
          { id: "iq-cloud-1", text: "1. What is cloud computing?" },
          { id: "iq-cloud-2", text: "2. What is AWS?" },
          { id: "iq-cloud-3", text: "3. What is EC2?" },
          { id: "iq-cloud-4", text: "4. What is IAM?" },
          { id: "iq-cloud-5", text: "5. What is S3?" },
          { id: "iq-cloud-6", text: "6. What is Docker?" },
          { id: "iq-cloud-7", text: "7. What is Git?" },
          { id: "iq-cloud-8", text: "8. What is GitHub?" },
          { id: "iq-cloud-9", text: "9. Explain version control." },
          { id: "iq-cloud-10", text: "10. What is CI/CD?" },
        ],
      },
      {
        title: "AI and Machine Learning",
        items: [
          { id: "iq-ai-1", text: "1. What is Artificial Intelligence?" },
          { id: "iq-ai-2", text: "2. What is Machine Learning?" },
          { id: "iq-ai-3", text: "3. Machine Learning vs Deep Learning?" },
          { id: "iq-ai-4", text: "4. What are the types of Machine Learning?" },
          { id: "iq-ai-5", text: "5. What is clustering?" },
          { id: "iq-ai-6", text: "6. What is classification?" },
          { id: "iq-ai-7", text: "7. What is regression?" },
          { id: "iq-ai-8", text: "8. What is a training dataset?" },
          { id: "iq-ai-9", text: "9. How do you train and test a model?" },
          { id: "iq-ai-10", text: "10. What is Bayes' theorem?" },
          { id: "iq-ai-11", text: "11. What is an Intrusion Detection System?" },
          { id: "iq-ai-12", text: "12. Firewall vs IDS?" },
          { id: "iq-ai-13", text: "13. What is Big Data?" },
          { id: "iq-ai-14", text: "14. What is IoT?" },
        ],
      },
    ],
    sampleAnswers: [
      {
        title: "Sample answer: What is the difference between AI, ML and DL?",
        list: [
          "AI is the broader field of making machines perform tasks requiring intelligence.",
          "ML is a subset of AI that learns patterns from data.",
          "DL is a subset of ML that uses multi-layer neural networks.",
        ],
      },
    ],
  },
];
