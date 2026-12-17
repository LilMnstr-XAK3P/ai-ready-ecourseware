/* Course-wide settings. Edit titles, passing score, weights, levels, and badges here. */
window.COURSE = {
  title: "Mission: AI Ready",
  module: "Module 1: Foundations of Artificial Intelligence",
  program: "Faculty AI Literacy",
  footer: "Mission: AI Ready | An open, gamified introduction to generative AI for educators. Created by Professor Lily Morningstar · lilmnstr.com · Content licensed CC BY-NC-SA 4.0; code MIT.",
  reviewCopy: false, /* build.py sets this to true in the review ZIP so every lesson is open */

  scoring: {
    passing: 80,
    questionsPerCheck: 6,
    /* Share of the course score. Each value is that item's percentage. */
    weights: { "1.1": 10, "1.2": 10, "1.3": 10, "1.4": 10, "1.5": 10, "final": 50 }
  },

  levels: [
    { xp: 0, name: "First-Year" },
    { xp: 500, name: "Sophomore" },
    { xp: 1100, name: "Junior" },
    { xp: 1700, name: "Senior" },
    { xp: null, name: "AI Champion" } /* earned by passing the module */
  ],

  /* Academic honors. Each marks real progress; "with Honors" shows for a 100% best score on that item. */
  badges: [
    { id: "engine", name: "Seal of AI Foundations", how: "Pass the Lesson 1.1 Mission Check", mark: "1.1", lesson: "1.1" },
    { id: "vault", name: "Seal of Safe Practice", how: "Pass the Lesson 1.2 Mission Check", mark: "1.2", lesson: "1.2" },
    { id: "commons", name: "Seal of Ethical Practice", how: "Pass the Lesson 1.3 Mission Check", mark: "1.3", lesson: "1.3" },
    { id: "workshop", name: "Seal of Effective Practice", how: "Pass the Lesson 1.4 Mission Check", mark: "1.4", lesson: "1.4" },
    { id: "summit", name: "Seal of Leadership", how: "Pass the Lesson 1.5 Mission Check", mark: "1.5", lesson: "1.5" },
    { id: "complete", name: "Module 1 Seal of Completion", how: "Pass the Module 1 Checkpoint", mark: "M1", lesson: "final" },
    { id: "champ", name: "Dean's List", how: "Finish all five Electives", mark: "DL" }
  ],

  stages: [
    { id: "briefing", label: "Briefing" },
    { id: "learn", label: "Learn" },
    { id: "play", label: "Play" },
    { id: "check", label: "Mission Check" },
    { id: "debrief", label: "Debrief" }
  ],

  lessons: [
    { id: "1.1", node: "Understanding Generative AI", title: "Understanding Generative AI: Fundamentals, Capabilities, and Limitations" },
    { id: "1.2", node: "Safe Use of Generative AI", title: "Safe Use of Generative AI in Higher Education" },
    { id: "1.3", node: "Ethical Use of Generative AI", title: "Ethical Use of Generative AI" },
    { id: "1.4", node: "Effective Use of Generative AI", title: "Effective Use of Generative AI" },
    { id: "1.5", node: "From the AI Landscape to Institutional Leadership", title: "From the AI Landscape to Institutional Leadership" },
    { id: "final", node: "Declare Your Path", title: "Module 1 Checkpoint" }
  ]
};
