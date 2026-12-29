export const TCS_HR_STORAGE_KEY = "tcs-nqt-hr-progress";

export type TcsHrGroup = {
  id: string;
  heading: string;
  intro?: string;
  questions: Array<{ id: string; text: string }>;
};

export type TcsHrSampleAnswer = {
  title: string;
  quote: string;
};

export const TCS_HR_GROUPS: TcsHrGroup[] = [
  {
    id: "personal-career",
    heading: "6.1 Personal introduction and career",
    intro: "Prepare answers for:",
    questions: [
      { id: "hr-p1", text: "1. Tell me about yourself." },
      { id: "hr-p2", text: "2. Describe yourself in one sentence." },
      { id: "hr-p3", text: "3. What are your strengths?" },
      { id: "hr-p4", text: "4. What are your weaknesses?" },
      { id: "hr-p5", text: "5. What is your career goal?" },
      { id: "hr-p6", text: "6. Where do you see yourself in five years?" },
      { id: "hr-p7", text: "7. What is your biggest achievement?" },
      { id: "hr-p8", text: "8. What are you most proud of?" },
      { id: "hr-p9", text: "9. What have you done apart from academics?" },
      { id: "hr-p10", text: "10. What are your hobbies?" },
      { id: "hr-p11", text: "11. What is your passion?" },
      { id: "hr-p12", text: "12. What is your daily routine?" },
    ],
  },
  {
    id: "company-related",
    heading: "6.2 Company-related questions",
    questions: [
      { id: "hr-c1", text: "1. Why do you want to join TCS?" },
      { id: "hr-c2", text: "2. What do you know about TCS?" },
      { id: "hr-c3", text: "3. Who is the CEO of TCS?" },
      {
        id: "hr-c4",
        text: "4. Is TCS a service-based or product-based company?",
      },
      {
        id: "hr-c5",
        text: "5. What are the major businesses of the Tata Group?",
      },
      { id: "hr-c6", text: "6. What do you know about TCS projects?" },
      { id: "hr-c7", text: "7. What is your opinion about AI?" },
      { id: "hr-c8", text: "8. What recent technology interests you?" },
    ],
  },
  {
    id: "situational-flexibility",
    heading: "6.3 Situational and flexibility questions",
    questions: [
      { id: "hr-s1", text: "1. Are you comfortable with relocation?" },
      { id: "hr-s2", text: "2. Are you comfortable working night shifts?" },
      { id: "hr-s3", text: "3. Are you ready to work anywhere in India?" },
      {
        id: "hr-s4",
        text: "4. What if you don't get your preferred technology?",
      },
      {
        id: "hr-s5",
        text: "5. What if another company offers you a higher salary?",
      },
      { id: "hr-s6", text: "6. How long would you like to work with TCS?" },
      { id: "hr-s7", text: "7. Would you pursue higher studies?" },
      { id: "hr-s8", text: "8. What if you receive two job offers?" },
      {
        id: "hr-s9",
        text: "9. How would you handle an uncomfortable workplace situation?",
      },
    ],
  },
];

export const TCS_HR_SAMPLE_ANSWERS: TcsHrSampleAnswer[] = [
  {
    title: "Sample answer: Why TCS?",
    quote:
      "\"I want to join TCS because it provides opportunities to work on different technologies and real-world projects. I am interested in continuously developing my technical skills, learning from experienced professionals and contributing to meaningful projects. I believe TCS would provide a good environment for my professional growth.\"",
  },
  {
    title: "Sample answer: Are you comfortable with relocation?",
    quote:
      "\"Yes, I am open to relocation based on the business requirements of the organization. I see it as an opportunity to work with different teams, experience new environments and grow professionally.\"",
  },
];

export function getHrTrackableIds(): string[] {
  return TCS_HR_GROUPS.flatMap((group) => group.questions.map((q) => q.id));
}
