import { OOPS_QUESTIONS } from "./interview/oopsQuestions";

export type InterviewCategory =
  | "All"
  | "Core CS"
  | "Languages"
  | "Frontend"
  | "Backend & APIs"
  | "Databases"
  | "Cloud & DevOps";

export type InterviewIconKey =
  | "boxes"
  | "coffee"
  | "braces"
  | "atom"
  | "layout"
  | "server"
  | "route"
  | "layers"
  | "leaf"
  | "database"
  | "network"
  | "container"
  | "cloud";

export type InterviewLevel = "Easy" | "Medium" | "Hard";

export type InterviewQuestion = {
  id: string;
  number: number;
  question: string;
  difficulty: InterviewLevel;
  answer?: string;
  tags?: string[];
};

export type InterviewSubject = {
  id: string;
  name: string;
  shortLabel: string;
  category: Exclude<InterviewCategory, "All">;
  tagline: string;
  tags: string[];
  accentLight: string;
  accentDark: string;
  iconKey: InterviewIconKey;
  summary?: string;
  topicsCovered?: string[];
  questions: InterviewQuestion[];
};

export const INTERVIEW_CATEGORIES: InterviewCategory[] = [
  "All",
  "Core CS",
  "Languages",
  "Frontend",
  "Backend & APIs",
  "Databases",
  "Cloud & DevOps",
];

/**
 * Interview subject catalog.
 * Questions arrays are intentionally empty until questions are provided for each subject.
 */
export const INTERVIEW_SUBJECTS: InterviewSubject[] = [
  {
    id: "oops",
    name: "OOPS",
    shortLabel: "OOP",
    category: "Core CS",
    tagline: "Object-oriented design principles, abstraction, and clean architecture.",
    tags: ["Pillars", "SOLID", "Polymorphism"],
    accentLight: "#5856d6",
    accentDark: "#7d7aff",
    iconKey: "boxes",
    summary: "Master core to advanced OOP concepts frequently asked in technical interviews.",
    topicsCovered: [
      "Core Pillars",
      "Constructors & Static",
      "Access Modifiers",
      "Inheritance",
      "Polymorphism",
      "Abstract Class & Interface",
      "Friend Functions",
      "Relationships & Coupling",
      "Cloning & Virtuals",
      "Design Patterns",
      "SOLID & Clean Code",
      "Memory & Serialization",
      "Advanced OOP",
    ],
    questions: OOPS_QUESTIONS,
  },
  {
    id: "java",
    name: "Java",
    shortLabel: "JVM",
    category: "Languages",
    tagline: "Core Java internals, collections, multithreading, and JVM memory model.",
    tags: ["JVM", "Collections", "Concurrency"],
    accentLight: "#d95f18",
    accentDark: "#ff8c42",
    iconKey: "coffee",
    questions: [],
  },
  {
    id: "javascript",
    name: "JavaScript",
    shortLabel: "JS",
    category: "Languages",
    tagline: "Event loop, closures, prototypes, async flows, and modern ES standards.",
    tags: ["Closures", "Event Loop", "Async/Await"],
    accentLight: "#b58100",
    accentDark: "#f5c542",
    iconKey: "braces",
    questions: [],
  },
  {
    id: "react",
    name: "React",
    shortLabel: "JSX",
    category: "Frontend",
    tagline: "Hooks, reconciliation, state management, and rendering performance.",
    tags: ["Hooks", "Virtual DOM", "State"],
    accentLight: "#0077b6",
    accentDark: "#61dafb",
    iconKey: "atom",
    questions: [],
  },
  {
    id: "frontend",
    name: "Frontend",
    shortLabel: "UI",
    category: "Frontend",
    tagline: "Browser rendering, HTML/CSS architecture, accessibility, and web vitals.",
    tags: ["DOM & CSS", "Performance", "A11y"],
    accentLight: "#c23b7a",
    accentDark: "#ff66aa",
    iconKey: "layout",
    questions: [],
  },
  {
    id: "nodejs",
    name: "Node.js",
    shortLabel: "NODE",
    category: "Backend & APIs",
    tagline: "Non-blocking I/O, libuv, streams, clustering, and runtime internals.",
    tags: ["libuv", "Streams", "Modules"],
    accentLight: "#2e7d32",
    accentDark: "#5ec269",
    iconKey: "server",
    questions: [],
  },
  {
    id: "express",
    name: "Express",
    shortLabel: "EXP",
    category: "Backend & APIs",
    tagline: "Middleware pipelines, routing patterns, error handling, and REST APIs.",
    tags: ["Middleware", "Routing", "REST"],
    accentLight: "#4b5563",
    accentDark: "#b8c0cc",
    iconKey: "route",
    questions: [],
  },
  {
    id: "backend",
    name: "Backend",
    shortLabel: "API",
    category: "Backend & APIs",
    tagline: "API design, authentication, caching, scalability, and system reliability.",
    tags: ["Auth & JWT", "Caching", "Scaling"],
    accentLight: "#0f766e",
    accentDark: "#2dd4bf",
    iconKey: "layers",
    questions: [],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    shortLabel: "MDB",
    category: "Databases",
    tagline: "Document modeling, aggregation pipelines, indexing, and sharding.",
    tags: ["Aggregation", "Indexing", "Schema"],
    accentLight: "#16803c",
    accentDark: "#47e380",
    iconKey: "leaf",
    questions: [],
  },
  {
    id: "dbms",
    name: "DBMS",
    shortLabel: "SQL",
    category: "Databases",
    tagline: "Normalization, ACID transactions, isolation levels, and query planning.",
    tags: ["ACID", "Normalization", "Transactions"],
    accentLight: "#0066cc",
    accentDark: "#4da3ff",
    iconKey: "database",
    questions: [],
  },
  {
    id: "computer-networks",
    name: "Computer Networks",
    shortLabel: "NET",
    category: "Core CS",
    tagline: "OSI & TCP/IP layers, HTTP/HTTPS, DNS, TLS, and socket communication.",
    tags: ["TCP/IP", "HTTP/TLS", "DNS"],
    accentLight: "#6d28d9",
    accentDark: "#a78bfa",
    iconKey: "network",
    questions: [],
  },
  {
    id: "docker",
    name: "Docker",
    shortLabel: "DKR",
    category: "Cloud & DevOps",
    tagline: "Containers, layered images, multi-stage builds, networking, and Compose.",
    tags: ["Containers", "Dockerfile", "Volumes"],
    accentLight: "#0284c7",
    accentDark: "#38bdf8",
    iconKey: "container",
    questions: [],
  },
  {
    id: "aws",
    name: "AWS",
    shortLabel: "AWS",
    category: "Cloud & DevOps",
    tagline: "Core cloud architecture across EC2, S3, Lambda, IAM, VPC, and RDS.",
    tags: ["EC2 & S3", "IAM & VPC", "Serverless"],
    accentLight: "#b45309",
    accentDark: "#fbbf24",
    iconKey: "cloud",
    questions: [],
  },
];
