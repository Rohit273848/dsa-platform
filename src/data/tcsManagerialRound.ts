export const TCS_MR_STORAGE_KEY = "tcs-nqt-mr-progress";

export const TCS_MR_LEADERSHIP_QUESTIONS: Array<{ id: string; text: string }> = [
  { id: "mr-l1", text: "1. What are the top three qualities of a good leader?" },
  { id: "mr-l2", text: "2. Have you ever led a team?" },
  { id: "mr-l3", text: "3. How would you manage a team of four members?" },
  {
    id: "mr-l4",
    text: "4. What would you do if your team leader did not support you?",
  },
  { id: "mr-l5", text: "5. How would you handle conflicts between team members?" },
  { id: "mr-l6", text: "6. Do you prefer working alone or in a team?" },
  { id: "mr-l7", text: "7. How do you manage deadlines?" },
  {
    id: "mr-l8",
    text: "8. How would you motivate an underperforming team member?",
  },
];

export type TcsMrScenario = {
  id: string;
  label: string;
  question: string;
  answerTitle?: string;
  bullets?: string[];
  answer?: string;
};

export const TCS_MR_SCENARIOS: TcsMrScenario[] = [
  {
    id: "mr-s1",
    label: "Q1",
    question:
      "You have 10 team members, but you need 13 members to complete the work within 15 days. What will you do?",
    answerTitle: "Expected answer structure",
    bullets: [
      "Understand the workload and deadline.",
      "Identify the critical tasks.",
      "Distribute existing work efficiently.",
      "Discuss additional resources with management.",
      "Prioritize tasks and monitor progress.",
      "Communicate risks early.",
    ],
  },
  {
    id: "mr-s2",
    label: "Q2",
    question: "What would you do if your team leader did not support you?",
    answer:
      "I would first try to understand the reason behind the situation and communicate my concerns professionally. I would seek feedback, clarify expectations and focus on completing my responsibilities. If the issue continued affecting the work, I would follow the appropriate escalation process.",
  },
  {
    id: "mr-s3",
    label: "Q3",
    question: "What if you are assigned a technology you don't know?",
    answer:
      "I would approach it as a learning opportunity. First, I would understand the project requirements, then learn the necessary concepts, refer to documentation and seek guidance from experienced team members. I would gradually contribute to the project.",
  },
  {
    id: "mr-s4",
    label: "Q4",
    question: "How do you define success?",
    answer:
      "Success means continuously improving my skills, achieving meaningful goals, solving real-world problems and contributing positively to the team.",
  },
];
