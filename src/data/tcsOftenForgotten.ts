export const TCS_FORGOTTEN_STORAGE_KEY = "tcs-nqt-often-forgotten-progress";

export type TcsForgottenGroup = {
  id: string;
  heading: string;
  questions: Array<{ id: string; text: string }>;
};

export const TCS_FORGOTTEN_GROUPS: TcsForgottenGroup[] = [
  {
    id: "resume-background",
    heading: "7.1 Resume and personal background",
    questions: [
      { id: "fg-r1", text: "Give me your resume." },
      { id: "fg-r2", text: "Explain your educational background." },
      { id: "fg-r3", text: "Why did you choose your college?" },
      { id: "fg-r4", text: "Why did you choose your engineering branch?" },
      { id: "fg-r5", text: "Explain your academic performance." },
      { id: "fg-r6", text: "What certifications have you completed?" },
      { id: "fg-r7", text: "Do you have relatives working at TCS?" },
      { id: "fg-r8", text: "How many interviews have you attended?" },
    ],
  },
  {
    id: "general-awareness",
    heading: "7.2 General awareness",
    questions: [
      { id: "fg-g1", text: "Tell me about your city." },
      { id: "fg-g2", text: "What is special about your hometown?" },
      { id: "fg-g3", text: "Tell me about your state." },
      { id: "fg-g4", text: "Who is the Chief Minister of your state?" },
      { id: "fg-g5", text: "What are your thoughts on the World Cup?" },
      { id: "fg-g6", text: "Which football or cricket team do you support?" },
      { id: "fg-g7", text: "What is happening in the technology industry?" },
    ],
  },
  {
    id: "personality",
    heading: "7.3 Questions about your personality",
    questions: [
      { id: "fg-p1", text: "Why do people sometimes misunderstand you?" },
      { id: "fg-p2", text: "What difficulties have you faced in life?" },
      { id: "fg-p3", text: "How do you handle failure?" },
      { id: "fg-p4", text: "How do you learn something new?" },
      { id: "fg-p5", text: "What is your ideal working environment?" },
      { id: "fg-p6", text: "What do you do when you don't know an answer?" },
    ],
  },
];

export const TCS_FORGOTTEN_NOTE =
  "These questions demonstrate why preparing only technical subjects is insufficient.";

export function getForgottenTrackableIds(): string[] {
  return TCS_FORGOTTEN_GROUPS.flatMap((group) => group.questions.map((q) => q.id));
}
