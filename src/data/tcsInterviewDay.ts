export const TCS_INTERVIEW_DAY_STORAGE_KEY = "tcs-nqt-interview-day-progress";

export type TcsDayGroup = {
  id: string;
  heading: string;
  intro?: string;
  items: Array<{ id: string; text: string }>;
};

export const TCS_INTERVIEW_DAY_GROUPS: TcsDayGroup[] = [
  {
    id: "practical-suggestions",
    heading: "Practical suggestions",
    intro: "According to the document, candidates shared these practical suggestions:",
    items: [
      { id: "day-p1", text: "Carry all required documents." },
      {
        id: "day-p2",
        text: "Keep four to five printed colour copies of your resume.",
      },
      { id: "day-p3", text: "Be prepared for document verification." },
      { id: "day-p4", text: "Expect possible waiting delays." },
      {
        id: "day-p5",
        text: "Carry something to eat if the interview is in person and the schedule is long.",
      },
    ],
  },
  {
    id: "additional-recommendations",
    heading: "Additional preparation recommendations",
    items: [
      {
        id: "day-a1",
        text: "Keep your resume consistent with your actual experience.",
      },
      {
        id: "day-a2",
        text: "Review every technology mentioned in your resume.",
      },
      {
        id: "day-a3",
        text: "Practise writing code without relying on an IDE.",
      },
      {
        id: "day-a4",
        text: "Prepare to explain your reasoning aloud.",
      },
      {
        id: "day-a5",
        text: "Check the interview invitation for the latest document and joining instructions.",
      },
    ],
  },
];

export function getInterviewDayTrackableIds(): string[] {
  return TCS_INTERVIEW_DAY_GROUPS.flatMap((group) =>
    group.items.map((item) => item.id)
  );
}
