export const TCS_ROADMAP_STORAGE_KEY = "tcs-nqt-roadmap-progress";

export type TcsRoadmapPhase = {
  id: string;
  number: string;
  title: string;
  description: string;
  priority: "Highest priority" | "High priority";
};

export const TCS_ROADMAP_PHASES: TcsRoadmapPhase[] = [
  {
    id: "phase-1",
    number: "01",
    title: "Phase 1 – Programming and OOP",
    description:
      "Java fundamentals, four OOP pillars, collections, JVM, exception handling and multithreading.",
    priority: "Highest priority",
  },
  {
    id: "phase-2",
    number: "02",
    title: "Phase 2 – DSA and coding",
    description:
      "Arrays, strings, searching, sorting, linked lists, stacks, queues, recursion and problem-solving.",
    priority: "Highest priority",
  },
  {
    id: "phase-3",
    number: "03",
    title: "Phase 3 – DBMS and SQL",
    description:
      "Keys, normalization, ACID, joins, subqueries, indexes and SQL coding practice.",
    priority: "Highest priority",
  },
  {
    id: "phase-4",
    number: "04",
    title: "Phase 4 – OS and Computer Networks",
    description:
      "Kernel, processes, memory, deadlocks, OSI, TCP/IP and HTTP.",
    priority: "High priority",
  },
  {
    id: "phase-5",
    number: "05",
    title: "Phase 5 – Full-stack and Cloud",
    description:
      "React, JavaScript, APIs, backend architecture, AWS, Git and Docker.",
    priority: "Highest priority",
  },
  {
    id: "phase-6",
    number: "06",
    title: "Phase 6 – AI, ML and emerging technologies",
    description:
      "AI/ML fundamentals, clustering, Big Data, IoT and cybersecurity.",
    priority: "High priority",
  },
  {
    id: "phase-7",
    number: "07",
    title: "Phase 7 – Project preparation",
    description:
      "Architecture, implementation, database decisions, challenges and future scope.",
    priority: "Highest priority",
  },
  {
    id: "phase-8",
    number: "08",
    title: "Phase 8 – MR and HR preparation",
    description:
      "Leadership, teamwork, company research, communication and situational questions.",
    priority: "High priority",
  },
];
