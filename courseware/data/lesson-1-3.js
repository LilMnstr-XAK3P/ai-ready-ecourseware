/* Lesson 1.3 content. Instructional text adapted from the author's original Canvas lessons.
   Story characters, the fictional citations, and The Board Report are invented for practice. */
(function () {
  var L = COURSE.lessons[2];
  L.minutes = 50;
  L.badge = "commons";
  L.revisit = "Revisit “Verification and human agency” and “An ethical decision framework.”";
  L.outcomes = [
    "Apply transparency, verification, and originality principles to GenAI-assisted academic work.",
    "Evaluate potential environmental, labor, workforce, copyright, and bias impacts.",
    "Propose feasible processes that support ethical AI use in a college setting."
  ];

  var link = function (u, t) { return "<a href=\"" + u + "\" target=\"_blank\" rel=\"noopener\">" + (t || u) + "</a>"; };

  L.pages = [
    { id: "briefing", stage: "briefing", title: "Mission briefing: Ethical Use of Generative AI", blocks: [
      { t: "lead", html: "Ethical use of generative AI (GenAI) extends beyond knowing how a system operates or whether it can be used safely. It concerns whether the intended use respects academic values, protects human agency, distributes benefits and burdens responsibly, and can be justified to students, colleagues, and the wider community." },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW",
        html: "Our new program review went to the advisory board this morning, and a board member says they can't find two of the citations. Part of that report was drafted with AI. Before the dean calls, I need someone who knows how to check this, fix it, and explain who is accountable." },
      { t: "h2", text: "What you will do" },
      { t: "list", items: [
        "<strong>Learn</strong> how integrity, environmental impact, social impact, and institutional culture shape ethical AI use.",
        "<strong>Play</strong> three games: audit a reference list, run a proposal through the Five P's, and handle The Board Report.",
        "<strong>Prove it</strong> in a six-question Mission Check, with two questions for each learning outcome.",
        "<strong>Debrief</strong> with optional field activities for bonus XP."
      ] },
      { t: "outcomes" },
      { t: "callout", tone: "gold", html: "<p><strong>Time:</strong> about 50 minutes, plus optional field activities. <strong>To clear this mission:</strong> view every Learn page, finish all three games, and score at least 80% on the Mission Check. Retake it as often as you like; your best score counts.</p>" }
    ] },

    { id: "integrity", stage: "learn", title: "Academic integrity and disclosure", blocks: [
      { t: "lead", html: "Academic integrity remains central to the design, delivery, and assessment of higher education. The availability of GenAI changes the tools used to create work, but it does not eliminate responsibility for the accuracy, ownership, attribution, and educational purpose of submitted work." },
      { t: "terms", items: ["integrity", "disclosure"] },
      { t: "h2", text: "Transparency and disclosure" },
      { t: "p", html: "Transparent practice means acknowledging material AI assistance in a manner consistent with a course, program, publication, or institutional policy. Appropriate disclosure may differ by task: brainstorming, editing, translation, code generation, assessment development, or substantive drafting do not necessarily warrant identical statements." },
      { t: "callout", html: "<p><strong>Example disclosure:</strong> “Generative AI was used to develop an initial outline and propose alternative explanations. The final content, fact-checking, citations, and instructional decisions were reviewed and completed by the author.”</p><p>This is an illustrative statement, not a substitute for an institution-approved disclosure policy.</p>" },
      { t: "p", html: "Instructors should clarify which forms of AI assistance are authorized for each assignment, what evidence of independent learning is required, and whether disclosure is mandatory." }
    ] },

    { id: "verify", stage: "learn", title: "Verification and human agency", blocks: [
      { t: "lead", html: "Generative language models may supply fabricated citations, misleading quotations, incomplete analysis, and incorrect calculations. Professional responsibility therefore requires independent verification, particularly when outputs inform grading, curricular standards, student support, public communications, or institutional decisions (Belot, 2023; Stremple, 2024)." },
      { t: "terms", items: ["verification", "agency"] },
      { t: "h2", text: "A four-step verification routine" },
      { t: "flow", label: "Verification routine", items: [
        ["Identify claims", "Mark assertions, quotations, statistics, and references."],
        ["Check sources", "Consult primary publications or official records."],
        ["Correct and document", "Revise errors and note substantive AI contributions."],
        ["Approve", "A qualified person accepts responsibility for the final work."]
      ] },
      { t: "h2", text: "Keeping people in the loop" },
      { t: "p", html: "Ethical use should preserve meaningful human contributions rather than substitute machine-generated fluency for learning or professional judgment. This course uses Human-in-the-Loop (HITL) as its framework for this. In its simplest form, a person frames the work, GenAI assists, and a person validates the result." },
      { t: "flow", label: "Human-in-the-Loop pattern", items: [
        ["Human frames", "Define purpose, evidence, audience, and learning goals."],
        ["GenAI assists", "Explore options, draft alternatives, or analyze structure."],
        ["Human validates", "Critique, revise, substantiate, and own the final output."]
      ] },
      { t: "p", html: "Whether any particular use is permissible depends on the learning outcomes and applicable assignment policy. A writing process that is reasonable for a brainstorming activity may undermine an assessment designed to measure independent composition." }
    ] },

    { id: "assess", stage: "learn", title: "Assessment design in an AI world", blocks: [
      { t: "lead", html: "Assessment policies should articulate the purpose of the task, permissible assistance, what work must be performed independently, and the expected form of process evidence." },
      { t: "h2", text: "Examples of process evidence" },
      { t: "list", items: ["A short development log", "An oral explanation", "An annotated source check", "A revision history", "A reflection explaining how AI outputs were evaluated"] },
      { t: "callout", tone: "gold", html: "<p>Clearly distinguish prohibited assistance from permitted accessibility supports and ordinary learning resources.</p>" },
      { t: "h2", text: "Put it into practice" },
      { t: "tools", ids: ["policy"] },
      { t: "quest", id: "predict" }
    ] },

    { id: "environment", stage: "learn", title: "Environmental responsibility", blocks: [
      { t: "lead", html: "Ethical evaluation of GenAI includes the infrastructure used to train and operate models. Data centers require electricity, cooling systems, water in some configurations, network capacity, and physical equipment. The magnitude of an environmental impact varies with model size, hardware, energy source, workload, geographic location, and measurement method." },
      { t: "terms", items: ["footprint"] },
      { t: "h2", text: "Training and inference" },
      { t: "p", html: "Training involves computationally intensive optimization of model parameters. Inference occurs whenever a deployed system processes a request and generates a response. The cumulative environmental impact of inference depends on how frequently a model is used and on the infrastructure supporting each request." },
      { t: "cards", items: [
        { h: "Compute", p: "Training and repeated model use require electricity." },
        { h: "Cooling", p: "Thermal management may use electricity and water." },
        { h: "Hardware", p: "Equipment production and disposal carry material impacts." },
        { h: "Disclosure", p: "Reliable comparison requires specific measures and boundaries." }
      ] },
      { t: "h2", text: "Interpreting environmental claims" },
      { t: "p", html: "Published estimates concerning water use per prompt, energy per generated image, and emissions from individual model-training runs are not universal conversion factors. These figures can differ substantially across systems and reporting assumptions. Historical estimates and media reporting (Heikkilä, 2023; O'Brien &amp; Fingerhut, 2023; Saenko, 2023) are most useful as examples of why measurement matters, not as guaranteed costs of every GenAI interaction." },
      { t: "callout", html: "<p><strong>Why boundaries matter:</strong> Google reported about 0.24 watt-hours for a median Gemini text prompt in May 2025 using a broad measure, and about 0.10 watt-hours using a narrower one (Elsworth et al., 2025). It's the same system with a different boundary. This is vendor-reported data about one product, so it shows why assumptions matter rather than what any prompt costs.</p>" },
      { t: "callout", tone: "gold", html: "<p><strong>Evaluation principle:</strong> do not equate every prompt with a fixed quantity of water or electricity. Prefer documented system-level estimates and note the date, workload, assumptions, and limitations.</p>" },
      { t: "h2", text: "Practical resource stewardship" },
      { t: "list", items: [
        "Use AI for a clearly defined instructional or professional need, not by default.",
        "Consider whether a simpler tool, conventional search, spreadsheet, or established software solves the task adequately.",
        "Compare vendor sustainability disclosures when material to a procurement decision.",
        "Minimize repeated high-compute requests with limited educational benefit.",
        "Balance environmental considerations with accessibility, instructional quality, and legitimate research needs."
      ] }
    ] },

    { id: "social", stage: "learn", title: "Social and economic responsibility", blocks: [
      { t: "lead", html: "GenAI systems participate in social and economic structures. Ethical decision-making therefore considers labor conditions, workforce changes, intellectual property, representation, access, and benefit distribution." },
      { t: "h2", text: "Labor, work, and rights" },
      { t: "cards", items: [
        { h: "Labor and data work", p: "Model development may depend on human contributions including labeling, evaluation, moderation, and quality assurance. Investigations have documented concerns about compensation, exposure to disturbing materials, and worker protections in some data-related supply chains (Stahl & Chasan, 2024).", imp: "Institutions evaluating vendors may inquire about labor standards, contractors, grievance mechanisms, and transparency in outsourced services." },
        { h: "Workforce transformation", p: "GenAI can automate certain tasks, change job descriptions, and create demand for new competencies. The World Economic Forum's Future of Jobs Report 2025 projects substantial global job creation and displacement across multiple drivers of labor-market change; these forecasts should not be interpreted as effects of GenAI alone.", imp: "For community colleges, the educational response includes workforce-aligned curricula, reskilling opportunities, and instruction that combines technical capability with critical reasoning and human judgment (World Economic Forum, 2025)." },
        { h: "Copyright and intellectual property", p: "Questions concerning the use of copyrighted materials in training datasets and the ownership or licensing of generated outputs remain important and context-dependent. Litigation involving written works, visual art, and music illustrates that legal and contractual questions are still evolving (Ryan, 2023; Schor, 2024; Tencer, 2024).", imp: "Use licensed or authorized content where required, review a platform's commercial-use terms, avoid assuming generated content is free from third-party rights, and consult your institution's policies before public distribution." }
      ] },
      { t: "h2", text: "Bias, access, and unequal impact" },
      { t: "p", html: "Biased training data, limited language coverage, unequal access to paid tools, and inaccessible platform design may produce inequitable outcomes. Ethical evaluation considers both what the system generates and who can benefit from using it." },
      { t: "list", items: [
        "Test examples across relevant populations and contexts.",
        "Provide reasonable alternatives for students unable to use a particular tool.",
        "Evaluate accessibility and privacy before requiring an external platform.",
        "Retain human decision-making in consequential academic processes."
      ] },
      { t: "terms", items: ["displacement"] },
      { t: "h2", text: "Explore further" },
      { t: "tools", ids: ["remix"] }
    ] },

    { id: "framework", stage: "learn", title: "An ethical decision framework", blocks: [
      { t: "lead", html: "This classroom-oriented framework translates the lesson's principles into a practical sequence for evaluating a proposed AI use case." },
      { t: "h2", text: "The Five P's" },
      { t: "flow", label: "The Five P's", items: [
        ["Purpose", "What learning or institutional problem is being addressed?"],
        ["People", "Who gains, who bears risk, and who may be excluded?"],
        ["Provenance", "Is the material authorized, accurately sourced, and attributable?"],
        ["Protections", "Are privacy, accessibility, and integrity safeguards in place?"],
        ["Proof", "Can you monitor and review benefits and risks?"]
      ] },
      { t: "h2", text: "Five guiding principles" },
      { t: "numbered", items: [
        "<strong>Do no unnecessary harm:</strong> Identify foreseeable academic, personal, and institutional risks.",
        "<strong>Use with intention:</strong> Prefer AI when it meaningfully advances a defined objective.",
        "<strong>Maintain human agency:</strong> Preserve instructor and student judgment.",
        "<strong>Practice conscious procurement:</strong> Review vendor conduct, licensing, privacy, and accessibility commitments.",
        "<strong>Invite accountable dialogue:</strong> Include students, faculty, support units, and other relevant stakeholders in policy design."
      ] },
      { t: "h2", text: "Risk and benefit matrix" },
      { t: "table", caption: "Questions and evidence for weighing a proposed use", head: ["Dimension", "Question to ask", "Possible evidence"], rows: [
        ["Educational value", "Does the application measurably improve a learning activity?", "Learning outcomes, student work, feedback"],
        ["Integrity", "Are allowable and prohibited uses understandable?", "Assignment directions, disclosures, process logs"],
        ["Equity and access", "Can students participate without unjustified barriers?", "Accessibility testing, alternative pathways"],
        ["Social and environmental cost", "Are resource demands and vendor practices proportionate?", "Vendor documentation, documented estimates"],
        ["Accountability", "Who reviews errors and responds to concerns?", "Named owner, review and escalation workflow"]
      ] }
    ] },

    { id: "culture", stage: "learn", title: "Building an ethical AI culture on campus", blocks: [
      { t: "lead", html: "Ethical AI integration requires institutional practices, not merely individual discretion. Clear expectations, examples of acceptable use, professional development, and a process for revisiting policy reduce confusion while leaving room for disciplined innovation." },
      { t: "h2", text: "Recommended institutional practices" },
      { t: "list", items: [
        "Develop model disclosure language for faculty, students, and institutional communications.",
        "Align assignment-level AI permissions with stated learning outcomes.",
        "Train personnel to verify AI-generated claims, sources, media, and technical content.",
        "Include procurement, IT, accessibility, legal, faculty, and student perspectives in tool evaluation.",
        "Review copyright and licensing conditions before publishing AI-assisted instructional assets.",
        "Establish a clear channel for reporting misleading, biased, or otherwise harmful outputs.",
        "Revisit practices as technologies, research, and applicable requirements change."
      ] },
      { t: "h2", text: "Applying it to your own project" },
      { t: "p", html: "An AI project in your course or department may incorporate an ethical-use statement, a structured tool evaluation, or a redesigned learning activity. Any such deliverable should identify its educational purpose, the role of AI, risks and safeguards, and the human review process." },
      { t: "callout", html: "<p><strong>Example deliverable:</strong> a one-page GenAI use policy for a specific assignment, accompanied by a sample student disclosure statement and a checklist for verifying generated references.</p>" }
    ] },

    { id: "citations", stage: "play", game: "cd", title: "Game: Citation Detective", blocks: [
      { t: "lead", html: "The citations from the program review are on your desk. Check each record, then decide what you've got." },
      { t: "game", name: "hunt", data: "citations" }
    ] },

    { id: "gauntlet", stage: "play", game: "fp", title: "Game: The Five P Gauntlet", blocks: [
      { t: "lead", html: "A colleague proposes requiring a new AI writing coach in every first-year section. The review committee raised these concerns. Match each one to the question it answers." },
      { t: "game", name: "hunt", data: "fivep" }
    ] },

    { id: "board", stage: "play", game: "br", title: "Game: The Board Report", blocks: [
      { t: "lead", html: "The program review has reached the advisory board, and the citations are in question. Work through it one decision at a time. Your choices shape what happens next." },
      { t: "callout", html: "<p>This scenario is fictional. Follow your institution's actual policies and procedures in real situations.</p>" },
      { t: "game", name: "branch", data: "board" }
    ] },

    { id: "check", stage: "check", title: "Mission Check: Ethical Use of Generative AI", blocks: [{ t: "check" }] },

    { id: "debrief", stage: "debrief", title: "Debrief: human purpose, human accountability", blocks: [
      { t: "status" },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW", html: "The board appreciated a straight answer and a corrected report. We're adding a named reviewer and a citation check to every AI-assisted document from now on." },
      { t: "p", html: "Ethical generative AI use is grounded in transparency, independent verification, originality, and meaningful human oversight. These academic principles also apply to evaluating environmental demands, labor practices, workforce transformation, intellectual property, and unequal effects across educational communities." },
      { t: "p", html: "Responsible institutional practice makes these considerations visible in assignment instructions, tool-selection processes, professional learning, and review procedures. The goal is not indiscriminate adoption or blanket avoidance, but informed use aligned with learning outcomes and the college's educational mission." },
      { t: "callout", tone: "gold", html: "<p><strong>Lesson takeaway:</strong> ethical AI use begins with human purpose and ends with human accountability.</p>" },
      { t: "p", html: "This lesson addresses the Ethical part of the SEE framework (AI for Education, 2026). Lesson 1.4 turns to Effective use." }
    ] },

    { id: "field", stage: "debrief", title: "Field work (optional bonus XP)", blocks: [
      { t: "lead", html: "Use institutionally approved tools, and do not upload protected material. These activities earn bonus XP on the honor system and never affect your grade." },
      { t: "activity", id: "h1", set: ["h1", "h2", "h3", "h4"], badge: "field3", h: "Write an AI disclosure", goal: "Apply transparency in a realistic academic workflow.", task: "Select a teaching-related use, such as drafting a study guide. Write a 50-100 word disclosure identifying what the tool did, what the faculty member contributed, and what was independently verified.", check: "Would a student or colleague understand the scope of assistance and who is accountable for the final material?" },
      { t: "activity", id: "h2", set: ["h1", "h2", "h3", "h4"], badge: "field3", h: "Audit a generated reference list", goal: "Demonstrate reliable verification.", task: "Ask an institutionally approved model to suggest five sources on a discipline-specific topic. Independently search publisher, DOI, library, or other authoritative records to classify each citation as verified, inaccurate, or not found.", check: "Document the checks used and explain why a persuasive-looking citation is not sufficient evidence." },
      { t: "activity", id: "h3", set: ["h1", "h2", "h3", "h4"], badge: "field3", h: "Ethical tool selection", goal: "Compare two possible approaches to a learning task.", task: "Evaluate a GenAI tool and a non-AI alternative for producing accessible study material. Compare accuracy, privacy, licensing, accessibility, time, educational value, and likely resource demands.", check: "Recommend one option and explain the trade-offs. Avoid unsupported numerical claims about environmental cost." },
      { t: "activity", id: "h4", set: ["h1", "h2", "h3", "h4"], badge: "field3", h: "Human-in-the-Loop practice", goal: "Preserve human originality and accountability.", task: "Create an original problem statement, ask a model for three alternative instructional approaches, and write a revised solution using independent disciplinary judgment. Annotate at least two changes made because the generated response was incomplete or unsuitable.", check: "Identify the intellectual contributions of the person and the tool." },
      { t: "h2", text: "Reflection notes" },
      { t: "p", html: "These stay in this browser only. They are never sent to your LMS, and you can download a copy. A suggested artifact is a 250-400 word response addressing one current course or professional workflow, one ethical tension, and two practical safeguards. This is a proposed practice activity, not a required assignment." },
      { t: "reflect", items: [
        { id: "t1", q: "Where might your department's current culture encourage or discourage transparent AI use?" },
        { id: "t2", q: "Which assignment in your teaching would benefit from a clearer definition of independent work?" },
        { id: "t3", q: "What benefits and risks would justify using GenAI instead of a traditional approach?" },
        { id: "t4", q: "What resources would help faculty evaluate copyright, access, bias, and vendor practices?" },
        { id: "t5", q: "Which ethical principle should be made explicit in your own AI project?" }
      ] }
    ] },

    { id: "refs", stage: "debrief", title: "Resources and references", blocks: [
      { t: "p", html: "Publication titles preserve the original terminology. Vendor descriptions should be evaluated critically rather than treated as independent validation." },
      { t: "h2", text: "Further learning" },
      { t: "list", items: [
        "World Economic Forum: " + link("https://www.weforum.org/publications/the-future-of-jobs-report-2025/", "The Future of Jobs Report 2025 (opens in a new tab)"),
        "Anthropic: " + link("https://www.anthropic.com/news/claudes-constitution", "Claude's constitution, a published constitutional approach (opens in a new tab)"),
        "Adobe: " + link("https://www.adobe.com/ai/overview/firefly/gen-ai-approach.html", "Firefly's published training approach (opens in a new tab)"),
        "metaLAB at Harvard: " + link("https://aipedagogy.org/", "AI Pedagogy Project (opens in a new tab)"),
        "Perkins, Furze, and Roe: " + link("https://aiassessmentscale.com/", "AI Assessment Scale (opens in a new tab)")
      ] },
      { t: "h2", text: "References" },
      { t: "refs", items: [
        "AI for Education. (2026). <em>The SEE framework: A practical guide to building generative AI literacy</em>. " + link("https://www.aiforeducation.io/the-see-framework-for-generative-ai-literacy"),
        "Belot, H. (2023, November 2). Australian academics apologise for false AI-generated allegations against big four consultancy firms. <em>The Guardian</em>. " + link("https://www.theguardian.com/business/2023/nov/02/australian-academics-apologise-for-false-ai-generated-allegations-against-big-four-consultancy-firms"),
        "Elsworth, C., Huang, K., Patterson, D., Schneider, I., et al. (2025). <em>Measuring the environmental impact of delivering AI at Google scale</em>. arXiv. " + link("https://doi.org/10.48550/arXiv.2508.15734"),
        "Heikkilä, M. (2023, December 1). Making an image with generative AI uses as much energy as charging your phone. <em>MIT Technology Review</em>. " + link("https://www.technologyreview.com/2023/12/01/1084189/making-an-image-with-generative-ai-uses-as-much-energy-as-charging-your-phone/"),
        "O'Brien, M., &amp; Fingerhut, H. (2023, September 9). Artificial intelligence technology behind ChatGPT was built in Iowa, with a lot of water. <em>Associated Press</em>. " + link("https://apnews.com/article/chatgpt-gpt4-iowa-ai-water-consumption-microsoft-f551fde98083d17a7e8d904f8be822c4"),
        "Ryan, J. (2023, November 28). ChatGPT and other AI models were trained on copyrighted books. Can they be “untrained”? <em>ABC News</em>. " + link("https://www.abc.net.au/news/science/2023-11-29/artificial-intelligence-ai-training-datasets-copyright-books3/103157980"),
        "Saenko, K. (2023, May 25). A computer scientist breaks down generative AI's hefty carbon footprint. <em>Scientific American</em>. " + link("https://www.scientificamerican.com/article/a-computer-scientist-breaks-down-generative-ais-hefty-carbon-footprint/"),
        "Schor, Z. (2024, December 2). Andersen v. Stability AI: The landmark case unpacking the copyright risks of AI image generators. <em>NYU Journal of Intellectual Property &amp; Entertainment Law</em>. " + link("https://jipel.law.nyu.edu/andersen-v-stability-ai-the-landmark-case-unpacking-the-copyright-risks-of-ai-image-generators/"),
        "Stahl, L., &amp; Chasan, A. (2024, November 25). Kenyan workers with AI jobs thought they had tickets to the future until the grim reality set in. <em>CBS News</em>. " + link("https://www.cbsnews.com/news/ai-work-kenya-exploitation-60-minutes/"),
        "Stremple, C. (2024, October 28). False citations show Alaska education official relied on generative AI, raising broader questions. <em>Alaska Beacon</em>. " + link("https://alaskabeacon.com/2024/10/28/alaska-education-department-published-false-ai-generated-academic-citations-in-cell-policy-document/"),
        "Tencer, D. (2024, June 24). Major record companies sue AI music generators Suno, Udio for “mass infringement” of copyright. <em>Music Business Worldwide</em>. " + link("https://www.musicbusinessworldwide.com/major-record-companies-sue-ai-music-generators-suno-udio-for-mass-infringement/"),
        "World Economic Forum. (2025). <em>The future of jobs report 2025</em>. " + link("https://www.weforum.org/publications/the-future-of-jobs-report-2025/")
      ] },
      { t: "h2", text: "Generative AI use acknowledgment" },
      { t: "p", html: "This module was developed under faculty direction with assistance from generative AI tools (OpenAI's ChatGPT and Anthropic's Claude) for drafting, organization, and programming. Faculty retain responsibility for technical accuracy, instructional design, and institutional compliance. Process diagrams are built as HTML, and no third-party images are reproduced." }
    ] }
  ];

  Object.assign(COURSE.glossary, {
    integrity: ["Academic integrity", "Commitment to honesty, fairness, trust, respect, responsibility, and appropriate attribution in academic work."],
    disclosure: ["Disclosure / transparency", "Communicating the nature and extent of GenAI assistance when required or materially relevant."],
    verification: ["Verification", "Checking claims, quotations, citations, calculations, and other outputs against independent evidence."],
    agency: ["Originality and human agency", "Maintaining substantive human purpose, judgment, contribution, and accountability."],
    footprint: ["Carbon footprint", "Greenhouse-gas emissions associated with an activity across a defined system boundary."],
    displacement: ["Job displacement", "Reduction or transformation of particular tasks or roles associated with technological and economic change."]
  });

  /* Citation Detective. Items 3 and 6 are invented on purpose; items 2 and 5 alter real citations on purpose. */
  L.citations = {
    key: "cd", name: "Citation Detective", badge: "detective", unit: "Citations", doneHead: "Case closed.",
    intro: "Select <strong>Check the record</strong> for each citation, then classify it, just as you would using publisher, DOI, or library records. Some of these citations are fictional, and they are part of the exercise.",
    doneText: "You sorted the real from the broken. Notice that the fake citations looked just as convincing as the real ones.",
    labels: [["verified", "Verified"], ["inaccurate", "Inaccurate"], ["notfound", "Not found"]],
    items: [
      { s: "Turing, A. M. (1950). Computing machinery and intelligence. Mind, 59(236), 433-460.", rec: "Publisher record matches the author, year, title, journal, volume, and pages.", a: "verified", hint: "Does every detail in the record match?", why: "Every detail matches the publisher's record." },
      { s: "Turing, A. M. (1950). Computing machinery and intelligence. Nature, 59(236), 433-460.", rec: "An article with this author and title exists, but it was published in Mind, not Nature.", a: "inaccurate", hint: "The article exists. Is everything about the citation right?", why: "A real article with the wrong journal. This kind of error is easy to miss." },
      { s: "Harmon, L., & Vega, R. (2018). Spaced practice doubles exam scores. Journal of Community College Learning, 12(3), 44-59.", rec: "No matching article. No journal with this title appears in library records.", a: "notfound", hint: "Did the search find anything at all?", why: "Neither the article nor the journal can be found. Treat it as a likely fabrication and do not cite it." },
      { s: "Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., & Zou, J. (2023). GPT detectors are biased against non-native English writers. Patterns, 4(7), 100779.", rec: "Publisher record matches the authors, year, title, journal, volume, and article number.", a: "verified", hint: "Does every detail in the record match?", why: "Every detail matches." },
      { s: "Weizenbaum, J. (1976). ELIZA: A computer program for the study of natural language communication between man and machine. Communications of the ACM, 9(1), 36-45.", rec: "An article with this title and these pages exists, but it was published in 1966.", a: "inaccurate", hint: "Compare the dates carefully.", why: "A real article with the wrong year. Plausible details are not the same as correct ones." },
      { s: "Okafor, T., & Lindqvist, M. (2023). Generative feedback and retention in two-year colleges. Review of Higher Education Technology, 8(2), 112-130.", rec: "No matching article. The DOI listed in the draft does not resolve.", a: "notfound", hint: "A confident-looking citation still has to exist.", why: "It reads perfectly, and it can't be found anywhere." },
      { s: "Liu, N. F., Lin, K., Hewitt, J., et al. (2024). Lost in the middle: How language models use long contexts. Transactions of the Association for Computational Linguistics, 12, 157-173.", rec: "Publisher record matches the authors, year, title, journal, volume, and pages.", a: "verified", hint: "Does every detail in the record match?", why: "Every detail matches." }
    ]
  };

  L.fivep = {
    key: "fp", name: "The Five P Gauntlet", badge: "fivep", unit: "Concerns", doneHead: "Gauntlet cleared.",
    intro: "Label each concern with the one P it belongs to. A real proposal could raise more than one, so choose the closest fit.",
    doneText: "The proposal needs work, and now the committee knows exactly where. The Five P's turn a vague unease into specific questions.",
    labels: [["purpose", "Purpose"], ["people", "People"], ["provenance", "Provenance"], ["protections", "Protections"], ["proof", "Proof"]],
    items: [
      { s: "No one can say which learning problem the tool is meant to solve.", a: "purpose", hint: "Which P asks why you're doing this at all?", why: "Purpose asks what learning or institutional problem is being addressed." },
      { s: "Only students with a paid account get the full feature set.", a: "people", hint: "Which P asks who gains and who may be excluded?", why: "People asks who gains, who bears risk, and who may be excluded." },
      { s: "The tool's sample feedback includes references no one has confirmed are real.", a: "provenance", hint: "Which P is about accurate sourcing?", why: "Provenance asks whether material is authorized, accurately sourced, and attributable." },
      { s: "The tool has not been reviewed for screen reader access.", a: "protections", hint: "Which P covers accessibility safeguards?", why: "Protections asks whether privacy, accessibility, and integrity safeguards are in place." },
      { s: "There is no plan to find out whether student writing improves.", a: "proof", hint: "Which P asks how you'll know it worked?", why: "Proof asks whether benefits and risks can be monitored and reviewed." },
      { s: "Licensing for the images in the tool's lessons is unclear.", a: "provenance", hint: "Is the material authorized?", why: "Authorized use of material is a Provenance question." },
      { s: "Students' drafts would be stored by the vendor with no agreement in place.", a: "protections", hint: "Which P covers privacy safeguards?", why: "This is a privacy safeguard, so it falls under Protections." }
    ]
  };

  var own = [
    { t: "“I am. AI assisted with the draft, but I approved it, so it's on me to fix it.”", best: 1, next: "prevent", fb: "A qualified person accepts responsibility for the final work. A tool can't." },
    { t: "“The vendor is, since its product made up the citations.”", next: "prevent", fb: "Generated errors are a known limitation. Responsibility stays with the people who approved the work." },
    { t: "“No one, really. It was a team document.”", next: "prevent", fb: "Without a named owner, no one reviews errors or responds to concerns." }
  ];
  L.board = {
    key: "br", name: "The Board Report", badge: "owner", start: "check", tally: "Strong calls", debrief: "Report debrief", sum: " decisions kept the work honest and accountable.", okLabel: "Strong: ",
    moral: "Ethical AI use begins with human purpose and ends with human accountability. Verify, correct, disclose, own it, and fix the process.",
    nodes: {
      check: { step: "Step 1: Verify", scene: "An advisory board member emails: “I can't find two of the sources in your program review.” The literature section was drafted with AI help.", ask: "What do you do first?", choices: [
        { t: "Check every citation against publisher, DOI, or library records.", best: 1, next: "correct", fb: "Independent records are the only reliable test, and two citations may not be the only problems." },
        { t: "Ask the same AI tool whether the citations are real.", next: "correct", fb: "The tool that produced them can't verify them. It may simply confirm them with confidence." },
        { t: "Assume the board member missed them, since the citations look fine.", next: "correct", fb: "A persuasive-looking citation is not sufficient evidence." }] },
      correct: { step: "Step 2: Correct", scene: "Two citations don't exist, and a statistic in the same section can't be traced to any source.", ask: "How do you fix the report?", choices: [
        { t: "Remove them, recheck each claim they supported, and rewrite using verified sources.", best: 1, next: "disclose", fb: "The claims need evidence, so fixing the citations alone isn't enough." },
        { t: "Swap in real papers with similar titles.", next: "disclose", fb: "If a source doesn't actually support the claim, you've replaced one problem with another." },
        { t: "Leave the statistic, since it sounds about right.", next: "disclose", fb: "Unverified claims stay a risk, especially in a public document." }] },
      disclose: { step: "Step 3: Disclose", scene: "The corrected report is ready to go back to the board.", ask: "How do you handle it?", choices: [
        { t: "Tell the dean and the board what went wrong, what changed, and how AI was used.", best: 1, next: "own", fb: "Transparency protects trust, and it lets others correct anything they relied on." },
        { t: "Quietly replace the file and say nothing.", next: "ownQuiet", fb: "Readers may have already relied on the original, and hidden corrections damage trust." },
        { t: "Add a note saying a software error affected the citations.", next: "own", fb: "This is misleading. It hides both AI use and the missing human review." }] },
      own: { step: "Step 4: Own it", scene: "The dean calls: “Who is accountable for this report?”", ask: "What do you say?", choices: own },
      ownQuiet: { step: "Step 4: Own it", scene: "A board member notices that the file has changed and forwards both versions to the dean. The dean calls: “What happened here, and who is accountable?”", ask: "This is harder now. What do you say?", choices: own },
      prevent: { step: "Step 5: Prevent", scene: "The department wants to make sure this doesn't happen again.", ask: "What do you recommend?", choices: [
        { t: "Add a named reviewer, a citation check, and a disclosure line to every AI-assisted document.", best: 1, fb: "Repeatable practices make ethical use part of the workflow, not just individual discretion." },
        { t: "Ban AI use in the department.", fb: "A ban doesn't build verification habits, and it may just hide AI use." },
        { t: "Switch to a newer AI model.", fb: "A better tool doesn't remove the need for human verification." }] }
    }
  };

  /* Question bank: "lo" is the outcome number. Each Mission Check draws two per outcome. */
  L.bank = [
    { lo: 1, q: "Why does disclosure matter even when AI assistance is permitted?", o: [
      ["It lets others understand the scope of assistance and who is accountable.", 1, "Transparency means communicating the nature and extent of AI help, so readers can judge the work."],
      ["It transfers responsibility to the tool.", 0, "Disclosure doesn't shift responsibility. People remain accountable."],
      ["It is only needed when the work contains errors.", 0, "Disclosure depends on policy and the material role of AI, not on whether errors exist."],
      ["It proves the work is accurate.", 0, "Disclosure and verification are separate steps."]] },
    { lo: 1, q: "Which outputs require independent verification before instructional use?", o: [
      ["Claims, quotations, citations, and calculations", 1, "Verification means checking these against independent evidence."],
      ["Only citations", 0, "Claims, quotations, and calculations can also be wrong."],
      ["Only outputs from free tools", 0, "All generative tools can produce errors."],
      ["Nothing, if the prompt was detailed and the tool is a paid one", 0, "Good prompts don't remove the need to verify."]] },
    { lo: 1, q: "How does the Human-in-the-Loop pattern support originality?", o: [
      ["A person frames the work, GenAI assists, and a person validates and owns the result.", 1, "Human purpose comes first, and human judgment finishes the work."],
      ["GenAI writes the work from start to finish, and a person adds their name to the final copy.", 0, "This substitutes machine fluency for human contribution."],
      ["A person only reviews the final grammar.", 0, "People should critique, revise, and substantiate the content, not just the grammar."],
      ["GenAI checks a person's work for originality.", 0, "The pattern keeps judgment and ownership with people."]] },
    { lo: 1, q: "In the verification routine, what happens at the final step?", o: [
      ["A qualified person accepts responsibility for the final work.", 1, "The routine ends with Approve, which places accountability with a person."],
      ["The AI tool confirms its own output.", 0, "A tool can't verify itself or take responsibility."],
      ["The document is automatically published once every earlier step is marked done.", 0, "Approval is a human decision."],
      ["All AI contributions are deleted.", 0, "Substantive AI contributions are documented, not erased."]] },
    { lo: 1, q: "A student used AI to brainstorm for a task that measures independent writing. How should you decide if that's acceptable?", o: [
      ["Look at the learning outcomes and the assignment's AI policy.", 1, "Whether a use is permissible depends on the outcomes and the applicable policy."],
      ["All AI use is misconduct.", 0, "Permissibility depends on the task and the stated policy."],
      ["All AI use is fine if it is disclosed.", 0, "Disclosure doesn't make a prohibited use acceptable."],
      ["Run a detector and follow its result, since the score shows what the student did.", 0, "A detector score can't answer a policy question or prove misconduct."]] },
    { lo: 1, q: "Which is an example of process evidence?", o: [
      ["A revision history showing how the work developed", 1, "Process evidence shows how the work was done, such as logs, oral explanations, and revisions."],
      ["The final grade", 0, "A grade is an outcome, not evidence of process."],
      ["The word count", 0, "Word count doesn't show how the work was produced."],
      ["An AI detector score reported as a percentage for the whole paper", 0, "A detector score is not evidence of a student's process."]] },
    { lo: 2, q: "Why are per-prompt environmental estimates difficult to generalize?", o: [
      ["They vary with the system, energy source, workload, location, and measurement method.", 1, "Figures can differ substantially across systems and reporting assumptions."],
      ["Every prompt uses exactly the same energy, so a single published figure applies to all of them.", 0, "Impact varies widely, which is why no fixed number applies."],
      ["AI has no environmental impact.", 0, "Data centers require electricity, cooling, and equipment."],
      ["Only training uses energy.", 0, "Inference also uses energy each time a model responds."]] },
    { lo: 2, q: "What is inference?", o: [
      ["A deployed system processing a request and generating a response", 1, "Inference happens each time a model is used, so cumulative impact depends on usage."],
      ["Optimizing a model's parameters during training so it performs better on later tasks", 0, "That describes training."],
      ["Disposing of old hardware", 0, "That is a separate material impact."],
      ["Publishing a sustainability report", 0, "That is disclosure, not inference."]] },
    { lo: 2, q: "What ethical questions can arise from data labeling and content moderation work?", o: [
      ["Compensation, exposure to disturbing material, and worker protections", 1, "Investigations have documented these concerns in some data-related supply chains."],
      ["Whether labels use the right font", 0, "The concerns are about the people doing the work."],
      ["None, because this work is fully automated and no people are involved at any stage", 0, "Model development may depend on human labeling and moderation."],
      ["Only whether labels are spelled correctly", 0, "The ethical issue concerns labor conditions."]] },
    { lo: 2, q: "How should faculty read workforce forecasts about AI?", o: [
      ["As projections across many drivers of change, not as effects of GenAI alone", 1, "Forecasts should not be interpreted as effects of GenAI alone."],
      ["As proof that specific jobs will vanish", 0, "They are projections, not precise outcomes for any occupation."],
      ["As irrelevant to community colleges", 0, "Community colleges respond with workforce-aligned curricula and reskilling."],
      ["As showing that AI causes all labor-market change", 0, "Forecasts reflect multiple drivers of change."]] },
    { lo: 2, q: "Before publishing an AI-generated image in public course materials, what should you do?", o: [
      ["Review the platform's terms and consult your institution's policies.", 1, "Don't assume generated content is free from third-party rights."],
      ["Publish it, since AI output has no copyright issues and the platform created it for you.", 0, "Legal questions are still evolving and depend on context."],
      ["Remove the AI label so no one asks.", 0, "That undermines transparency and doesn't address licensing."],
      ["Assume the vendor is liable for everything.", 0, "Review the terms rather than assuming this."]] },
    { lo: 2, q: "An assignment requires a paid AI tool. What is the main ethical concern?", o: [
      ["Unequal access, so reasonable alternatives should be provided", 1, "Ethical evaluation considers who can benefit, and students need alternatives."],
      ["The tool's color scheme", 0, "The concern is equity of access."],
      ["Students may learn too quickly", 0, "The concern is who is excluded."],
      ["There is no concern if most students can pay and the cost is listed in the syllabus", 0, "Excluding some students is still an equity problem."]] },
    { lo: 3, q: "Which question belongs to the “People” step of the Five P's?", o: [
      ["Who gains, who bears risk, and who may be excluded?", 1, "People focuses on who is affected."],
      ["What learning problem is being addressed?", 0, "That is Purpose."],
      ["Is the material accurately sourced?", 0, "That is Provenance."],
      ["Can benefits and risks be reviewed?", 0, "That is Proof."]] },
    { lo: 3, q: "What should a process include so ethical AI use isn't left to individual discretion?", o: [
      ["Clear expectations, examples, professional development, and periodic review", 1, "Ethical integration requires institutional practices."],
      ["A one-time email to all staff", 0, "A single message doesn't build lasting practice."],
      ["Leaving each person to decide privately", 0, "That is individual discretion alone."],
      ["A permanent policy that never changes, so everyone can learn the rules once and rely on them", 0, "Practices should be revisited as technology and requirements change."]] },
    { lo: 3, q: "Who should be included in evaluating an AI tool at the college?", o: [
      ["Procurement, IT, accessibility, legal, faculty, and student perspectives", 1, "Evaluation works best with these perspectives together."],
      ["Only the vendor", 0, "Vendor descriptions aren't independent validation."],
      ["Only the instructor who wants it, since that person knows the classroom need best", 0, "One view misses privacy, legal, and accessibility issues."],
      ["Only IT staff", 0, "IT is one of several needed perspectives."]] },
    { lo: 3, q: "In the risk and benefit matrix, what is good evidence for accountability?", o: [
      ["A named owner plus a review and escalation workflow", 1, "Accountability asks who reviews errors and responds to concerns."],
      ["The vendor's marketing page", 0, "Marketing doesn't show who is responsible at your institution."],
      ["The number of users", 0, "Popularity doesn't show accountability."],
      ["A statement from the vendor that no errors are expected during normal use", 0, "Plans must assume errors can happen."]] },
    { lo: 3, q: "Which is a feasible first step for a department that wants more transparent AI use?", o: [
      ["Develop model disclosure language and align assignment AI permissions with outcomes.", 1, "Both are recommended, practical institutional practices."],
      ["Ban all discussion of AI.", 0, "That reduces transparency."],
      ["Require every course to use AI so that practices are the same across the whole department.", 0, "Coordinated practice doesn't mean universal use."],
      ["Wait for a perfect national standard.", 0, "Waiting leaves faculty and students without shared expectations."]] },
    { lo: 3, q: "An AI project deliverable should identify which of these?", o: [
      ["Its educational purpose, the role of AI, risks and safeguards, and the human review process", 1, "These elements make the deliverable accountable and useful."],
      ["Only the name of the tool used", 0, "A tool's name doesn't explain purpose, risk, or review."],
      ["Only how much time it saved", 0, "Time saved doesn't address risks or review."],
      ["A guarantee that no risks exist", 0, "Honest deliverables name risks and safeguards."]] }
  ];
})();
