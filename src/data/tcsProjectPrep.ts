export const TCS_PROJECT_PREP_STORAGE_KEY = "tcs-nqt-project-prep-progress";

export const TCS_PROJECT_QUESTIONS: Array<{ id: string; text: string }> = [
  { id: "proj-1", text: "1. Explain your project." },
  { id: "proj-2", text: "2. What real-world problem does it solve?" },
  { id: "proj-3", text: "3. Why did you choose this project?" },
  { id: "proj-4", text: "4. What was your role?" },
  { id: "proj-5", text: "5. Why did you choose Java, Python or another language?" },
  { id: "proj-6", text: "6. Why did you select your particular technology stack?" },
  { id: "proj-7", text: "7. Why didn't you use another technology?" },
  { id: "proj-8", text: "8. What challenges did you face?" },
  { id: "proj-9", text: "9. How did you solve those challenges?" },
  { id: "proj-10", text: "10. What did you learn?" },
  { id: "proj-11", text: "11. Explain your project architecture." },
  { id: "proj-12", text: "12. How does frontend communicate with backend?" },
  { id: "proj-13", text: "13. Which database did you use and why?" },
  { id: "proj-14", text: "14. What are the future improvements?" },
  { id: "proj-15", text: "15. What makes your project different from existing systems?" },
  {
    id: "proj-16",
    text: "16. Explain the ML models used, dataset size and training/testing process, if applicable.",
  },
];

export const TCS_PROJECT_TEMPLATE: Array<{ section: string; explain: string }> = [
  { section: "Problem", explain: "What problem are you solving?" },
  { section: "Objective", explain: "What is the main purpose?" },
  { section: "Technologies", explain: "Why did you select each technology?" },
  { section: "Architecture", explain: "How do components communicate?" },
  { section: "Database", explain: "How do you store and retrieve data?" },
  { section: "Implementation", explain: "Explain important features" },
  { section: "Challenges", explain: "What problems did you encounter?" },
  { section: "Solutions", explain: "How did you resolve them?" },
  { section: "Contribution", explain: "What did you personally develop?" },
  { section: "Future scope", explain: "What improvements are possible?" },
];

export const TCS_PROJECT_IMPORTANT_NOTE =
  "Your InterviewOS and full-stack development experience can give you strong examples for project-based questions. Prepare the actual architecture, implementation decisions and challenges rather than memorizing generic answers.";
