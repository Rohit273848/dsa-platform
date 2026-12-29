export type TcsRoundCard = {
  number: string;
  name: string;
  description: string;
};

export type TcsExpectationRow = {
  area: string;
  digital: string;
  prime: string;
};

export type TcsProcessStep = {
  id: string;
  number: string;
  tag: string;
  title: string;
  intro?: string;
  rounds?: TcsRoundCard[];
  expectations?: TcsExpectationRow[];
  bullets?: Array<{ label: string; text: string }>;
  note?: string;
};

export const TCS_PROCESS_STORAGE_KEY = "tcs-nqt-process-progress";

export const TCS_PROCESS_STEPS: TcsProcessStep[] = [
  {
    id: "three-interview-rounds",
    number: "1.1",
    tag: "Rounds",
    title: "Three interview rounds",
    intro:
      "According to the uploaded experiences, the interview process includes three areas:",
    rounds: [
      {
        number: "1",
        name: "Technical Round (TR)",
        description:
          "Programming, CS fundamentals, SQL, DSA, projects and technologies.",
      },
      {
        number: "2",
        name: "Managerial Round (MR)",
        description:
          "Leadership, teamwork, problem-solving, decision-making and workplace scenarios.",
      },
      {
        number: "3",
        name: "HR Round",
        description:
          "Introduction, career goals, company knowledge, relocation, shifts and personal questions.",
      },
    ],
    note: "The rounds may be combined or conducted separately depending on the interview experience.",
  },
  {
    id: "role-wise-expectations",
    number: "1.2",
    tag: "Digital vs Prime",
    title: "Role-wise interview expectations",
    expectations: [
      {
        area: "Programming",
        digital: "Strong",
        prime: "Strong, deeper problem-solving",
      },
      {
        area: "DSA",
        digital: "Important",
        prime: "Very important",
      },
      {
        area: "OOP",
        digital: "Important",
        prime: "In-depth",
      },
      {
        area: "DBMS and SQL",
        digital: "Important",
        prime: "In-depth",
      },
      {
        area: "Projects",
        digital: "Detailed discussion",
        prime: "Deep technical discussion",
      },
      {
        area: "Advanced technologies",
        digital: "Relevant",
        prime: "Broader technical depth",
      },
      {
        area: "Problem-solving",
        digital: "Important",
        prime: "Very important",
      },
    ],
    note: "These are preparation priorities inferred from the reported experiences, not official role-wise evaluation rules.",
  },
  {
    id: "interview-duration",
    number: "1.3",
    tag: "Duration",
    title: "Interview duration reported",
    bullets: [
      {
        label: "Ninja",
        text: "approximately 20–30 minutes.",
      },
      {
        label: "Digital",
        text: "approximately 20–40 minutes in several experiences.",
      },
      {
        label: "Prime",
        text: "approximately 35–40 minutes in some experiences, with one report of 1.5 hours.",
      },
    ],
    note: "Prepare for a longer technical discussion rather than relying on a fixed duration.",
  },
];
