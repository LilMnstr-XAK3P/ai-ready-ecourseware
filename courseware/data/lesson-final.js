/* The Module 1 Checkpoint: the final assessment. Each attempt draws exam.perLesson questions from every
   lesson bank plus exam.capstone cross-lesson scenarios from L.bank below. Scenarios are fictional. */
(function () {
  var L = COURSE.lessons[5];
  L.minutes = 25;
  L.badge = "complete";
  L.stageNames = { check: "Checkpoint", debrief: "Results" };
  L.revisit = "Your review list above shows where to look.";
  L.outcomes = [];
  L.exam = { perLesson: 2, capstone: 5, lessons: ["1.1", "1.2", "1.3", "1.4", "1.5"], xp: 200,
    lenses: [["safe", "Safe"], ["ethical", "Ethical"], ["effective", "Effective"]] };

  L.pages = [
    { id: "briefing", stage: "briefing", title: "Mission briefing: Declare Your Path", blocks: [
      { t: "lead", html: "This is the last stop in Module 1, and passing it earns your Seal of Completion. It brings together everything from Module 1, including how AI works and how to lead change around it." },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW",
        html: "Word has spread, Champion. Colleagues across campus are bringing you their toughest AI questions, and the Senate wants you on its new review panel. Show the panel what you can do." },
      { t: "h2", text: "How it works" },
      { t: "list", items: [
        "<strong>15 questions:</strong> two from each lesson, plus five new scenarios that combine ideas across lessons.",
        "<strong>Feedback after every answer,</strong> so the challenge keeps teaching.",
        "<strong>Three SEE Lenses:</strong> Safe, Ethical, and Effective. Each one rules out a wrong answer once per attempt. Using them doesn't lower your score.",
        "<strong>No time limit.</strong>"
      ] },
      { t: "callout", tone: "gold", html: "<p><strong>Your grade:</strong> the Module 1 Checkpoint is worth 50% of your course score, and each of the five Mission Checks is worth 10%. You need 80% on this challenge to clear it, and 80% overall to pass the module. Retake it as often as you like; your best score counts.</p>" },
      { t: "scores" }
    ] },
    { id: "check", stage: "check", title: "Module 1 Checkpoint", blocks: [{ t: "check" }] },
    { id: "debrief", stage: "debrief", title: "Module 1 complete", blocks: [
      { t: "status" },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW", html: "You started out asking how these tools work. Now you're the person colleagues come to. Your foundation is set, Champion, and the next step is yours to choose. Thank you for keeping people at the center of this work." },
      { t: "h2", text: "Your results" },
      { t: "scores" },
      { t: "cert" },
      { t: "h2", text: "What comes next: choose your path" },
      { t: "p", html: "Pick one way to put Module 1 to work. Each path builds on what you practiced here:" },
      { t: "cards", items: [
        { h: "Path 1: AI Professional Development and Certification", p: "Join AI training, workshops, professional development, or certification programs relevant to your discipline or professional role." },
        { h: "Path 2: AI-Enhanced Curriculum and Instructional Innovation", p: "Develop or modify instructional materials, assignments, assessments, course modules, or learning activities to incorporate AI tools and workforce-relevant competencies." },
        { h: "Path 3: Educational AI Applications Evaluation and Feedback", p: "Evaluate an educational AI application with colleagues, or join a pilot of a tool your institution is considering. Give structured feedback on its effectiveness, usability, and potential value to your students." }
      ] },
      { t: "p", html: "The Champion's Toolkit and Electives stay open for you along the way." }
    ] }
  ];

  /* Capstone scenarios. Each one needs ideas from more than one lesson. */
  L.bank = [
    { lo: "x", q: "A colleague says a public chatbot gives better essay feedback than they can, so they plan to paste in named student essays. What is your best advice?", o: [
      ["It may be effective, but it isn't safe. Use an approved service, minimize data, review output, and tell students.", 1, "All three SEE lenses matter. Effectiveness doesn't excuse exposing identifiable student work."],
      ["It's fine, because better feedback helps students.", 0, "Helpfulness doesn't authorize entering protected work into a nonapproved service."],
      ["It's fine if they delete the chat afterward.", 0, "Deleting a chat doesn't undo sharing the data, and it doesn't make the service approved."],
      ["Remove the names first, and no other steps are needed, since the essays are then anonymous and can be shared freely.", 0, "Indirect identifiers can remain, and review and transparency still matter."]] },
    { lo: "x", q: "An AI-generated quiz and answer key look ready to post tonight. What should happen first?", o: [
      ["Verify answers against reliable sources, check alignment and accessibility, and follow disclosure rules.", 1, "Faculty review comes before student use, and the person who approves it is accountable."],
      ["Post it, because the model showed its reasoning.", 0, "Generated reasoning isn't proof of correctness."],
      ["Ask the model to confirm its own answers, then post it once the model reports that everything is correct.", 0, "A model can't independently verify itself."],
      ["Post it and fix errors if students complain.", 0, "Students shouldn't be the ones who catch unverified content."]] },
    { lo: "x", q: "A vendor offers an AI detector with “99% accuracy” for academic integrity cases. What is the strongest response?", o: [
      ["Ask for independent evidence, weigh false positives and bias, and don't treat a score as proof.", 1, "This combines vendor skepticism with the fairness risks of detection and the need for process evidence."],
      ["Buy it, because 99% is close to certain and the rare false flag can be sorted out with the student later.", 0, "A vendor's claim isn't independent evidence, and a score isn't proof."],
      ["Use it only on multilingual students' work.", 0, "That would be discriminatory, and those are the students most at risk of false flags."],
      ["Use it, but don't tell students.", 0, "That undermines transparency and fairness."]] },
    { lo: "x", q: "You're adding AI statistics to a grant proposal. Which approach is sound?", o: [
      ["Check each figure at its primary source, note year and population, and label forecasts as forecasts.", 1, "Accuracy, verification, and the evidence-versus-forecast distinction all apply."],
      ["Ask a chatbot for impressive statistics and paste them in, since the numbers only need to sound right.", 0, "Generated statistics and citations may be fabricated."],
      ["Use the most dramatic forecast you can find.", 0, "Exaggeration undermines credibility and relies on fear."],
      ["Present projections as observed outcomes for clarity.", 0, "Projections must not be presented as observed outcomes."]] },
    { lo: "x", q: "An advising assistant needs to answer from the handbook and also check a signed-in student's completed courses. What design fits?", o: [
      ["Retrieve handbook passages, use a permissioned tool limited to that student, keep logs, and involve your IT and privacy staff.", 1, "RAG suits stable documents, tools suit live data, and FERPA safeguards apply to student records."],
      ["Paste all student records into the prompt.", 0, "That exposes other students' data and ignores isolation."],
      ["Let the assistant look up any student by ID.", 0, "Tools should be scoped to the authenticated person."],
      ["Launch it without review, since it only gives advice.", 0, "High-stakes advice and student data both require review."]] },
    { lo: "x", q: "Your no-AI assignment policy conflicts with a student's approved speech-to-text accommodation. What should you do?", o: [
      ["Keep the accommodation. Distinguish prohibited assistance from permitted accessibility supports.", 1, "Assessment policies should make this distinction clear from the start."],
      ["Deny it, because the policy says no AI.", 0, "Prohibited assistance should be clearly distinguished from accessibility supports."],
      ["Run the student's work through a detector, and decide on the accommodation based on what it reports.", 0, "A detector doesn't address the accommodation, and it can't prove anything."],
      ["Allow all AI for everyone instead.", 0, "That abandons the learning outcome rather than resolving the issue."]] },
    { lo: "x", q: "A fake clip of a colleague is spreading, and someone suggests using AI to email all students immediately. What should you do?", o: [
      ["Report through designated channels, and let responsible offices handle a reviewed message.", 1, "Sensitive communications shouldn't be sent without review, and communication belongs with designated offices."],
      ["Send the AI-written email now, since speed matters most and it can be corrected later if needed.", 0, "An unreviewed message could prejudge the facts or expose people."],
      ["Attach the clip so students can judge for themselves.", 0, "That redistributes harmful material."],
      ["Have AI analyze the clip and announce the verdict.", 0, "Visual or audio inspection isn't reliable, and this isn't your investigation to run."]] },
    { lo: "x", q: "A new AI feature suddenly appears in a learning tool you've used for years. Which response fits Module 1?", o: [
      ["Treat it as a change: reassess data use and terms through your institution, then decide if it serves a learning goal.", 1, "Existing vendors need review, and tools should fit a defined need."],
      ["Turn it on, since the tool is already approved and new features are covered by the original review of the product.", 0, "New features can change data practices."],
      ["Stop using all technology.", 0, "A targeted reassessment is the right scale of response."],
      ["Require all students to try it this week.", 0, "That skips both review and purpose."]] },
    { lo: "x", q: "A colleague got one weak answer from an AI tool and says it's useless. What do you suggest?", o: [
      ["Add context with the Five S Model, give targeted feedback, verify the result, and know when to stop.", 1, "Iteration improves relevance, while verification and judgment stay with the person."],
      ["Accept whatever comes out next.", 0, "A first response is a candidate draft."],
      ["Write a much longer prompt, since length equals quality and more words give the model more to work with.", 0, "Relevance matters, not length."],
      ["Tell them AI never works.", 0, "One weak result often reflects too little context."]] },
    { lo: "x", q: "A policy chatbot keeps missing a key rule buried in a long pasted handbook. What should you try?", o: [
      ["Put the critical rule at the start or end, and retrieve only the relevant section.", 1, "Long inputs are used unevenly, so context should be focused and well placed."],
      ["Paste the handbook in twice.", 0, "More text can make the problem worse."],
      ["Choose a model with a bigger window and change nothing else, since more room means every rule gets read.", 0, "A larger window doesn't guarantee even use of the input."],
      ["Add more similar documents for extra context.", 0, "Similar distractors make errors more likely."]] },
    { lo: "x", q: "Your department wants to try AI feedback in one course. Which plan best reflects Module 1?", o: [
      ["A bounded pilot with an approved tool, a defined outcome, clear disclosure, a named owner, and a way to measure results.", 1, "This brings together Safe, Ethical, and Effective use with sound change leadership."],
      ["A department-wide rollout next week.", 0, "That skips evidence, review, and participation."],
      ["Individual experiments with no shared plan.", 0, "Self-guided use leads to uneven practice and resources."],
      ["Wait until every question about AI is settled.", 0, "Use may continue without shared expectations in the meantime."]] },
    { lo: "x", q: "A student says a course study bot is the only thing that really listens to them. What is the best response?", o: [
      ["Take it seriously, explain the bot isn't a substitute for human support, connect them to that support, and escalate any safety concern.", 1, "Conversational systems can feel caring without providing counseling, so human routes matter."],
      ["Tell them to keep using it, since it's helping.", 0, "Sycophantic design can encourage overreliance."],
      ["Ask the bot to counsel them.", 0, "AI should not substitute for counseling or crisis support."],
      ["Remove the bot and say nothing to the student.", 0, "This doesn't address the student's need."]] }
  ];
})();
