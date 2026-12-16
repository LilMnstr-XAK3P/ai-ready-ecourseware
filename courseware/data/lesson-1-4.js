/* Lesson 1.4 content. Instructional text adapted from the author's original Canvas lessons.
   Story characters and game content are fictional. The Five S Model is attributed to AI for Education. */
(function () {
  var L = COURSE.lessons[3];
  L.minutes = 60;
  L.badge = "workshop";
  L.revisit = "Revisit “The Five S Model” and “Specific prompting strategies.”";
  L.outcomes = [
    "Construct effective prompts with context, task requirements, examples, and output constraints.",
    "Compare zero-shot, few-shot, structured-reasoning, explain-then-respond, and clarifying-question strategies.",
    "Critically assess and refine generated content for accuracy, appropriateness, and instructional alignment.",
    "Apply a HITL workflow that preserves faculty originality and final responsibility.",
    "Select appropriate GenAI tools and identify educational situations in which automation is unsuitable."
  ];

  var link = function (u, t) { return "<a href=\"" + u + "\" target=\"_blank\" rel=\"noopener\">" + (t || u) + "</a>"; };

  L.pages = [
    { id: "briefing", stage: "briefing", title: "Mission briefing: Effective Use of Generative AI", blocks: [
      { t: "lead", html: "Effective use of generative AI (GenAI) involves more than producing responses quickly. It requires clear objectives, well-designed prompts, iterative evaluation, appropriate tool selection, and continued faculty judgment." },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW",
        html: "A new adjunct typed “Create a lesson about network security” into a chatbot and got something useless. Now they've decided AI doesn't work. Can you show them what good use really looks like, and where it should stop?" },
      { t: "h2", text: "What you will do" },
      { t: "list", items: [
        "<strong>Learn</strong> prompt design, the Five S Model, prompting strategies, Human-in-the-Loop practice, and tool selection.",
        "<strong>Go beyond the prompt</strong> in Context Lab, where you decide what an AI should and shouldn't see.",
        "<strong>Play</strong> three games: rescue a weak prompt, match strategies to tasks, and decide what must stay human.",
        "<strong>Prove it</strong> in a six-question Mission Check covering every learning outcome.",
        "<strong>Debrief</strong> with optional field activities for bonus XP."
      ] },
      { t: "outcomes" },
      { t: "callout", tone: "gold", html: "<p><strong>Time:</strong> about 60 minutes, plus optional field activities. <strong>To clear this mission:</strong> view every Learn page, finish all three games, and score at least 80% on the Mission Check. Retake it as often as you like; your best score counts.</p>" }
    ] },

    { id: "why", stage: "learn", title: "Why effective use matters", blocks: [
      { t: "lead", html: "GenAI can assist with idea generation, accessible alternative explanations, drafting, planning, and formative practice. Effectiveness is measured by contribution to student learning, not simply by faster content generation." },
      { t: "callout", tone: "gold", html: "<p><strong>Guiding question:</strong> does the GenAI-assisted process improve an educational outcome, or does it merely automate a task that should remain a human learning experience?</p>" },
      { t: "h2", text: "Alignment with your goals" },
      { t: "p", html: "Faculty should assess whether a proposed use strengthens instructional quality, supports workforce-relevant competencies, and provides a demonstrable outcome for a course, professional development activity, or educational application evaluation. Within the SEE Framework, effective use complements the safety and ethical considerations addressed in earlier lessons." },
      { t: "h2", text: "Key terms" },
      { t: "terms", items: ["promptEng", "zeroShot", "fewShot", "iterative", "hitl", "toolFit"] }
    ] },

    { id: "design", stage: "learn", title: "From basic prompts to purposeful design", blocks: [
      { t: "lead", html: "Prompting is a form of task specification in natural language. Clear instructions, appropriate context, relevant exemplars, and explicit output formats can improve the relevance and utility of responses; they do not eliminate hallucinations or replace verification (Knoth et al., 2024; Amazon Web Services, 2024)." },
      { t: "p", html: "In higher education, purposeful prompting should incorporate disciplinary knowledge, measurable learning outcomes, authentic professional applications, instructional constraints, and methods for evaluating student learning." },
      { t: "h2", text: "Five building blocks" },
      { t: "flow", label: "Prompt building blocks", items: [
        ["Context", "Who, where, and why"],
        ["Task", "Precisely what to do"],
        ["Constraints", "Boundaries and exclusions"],
        ["Format", "Deliverable structure"],
        ["Review", "Checks and revision criteria"]
      ] },
      { t: "h2", text: "How a prompt grows" },
      { t: "table", caption: "Table 1. Progression of instructional prompt design", head: ["Level", "Example prompt", "Instructional value"], rows: [
        ["Basic", "Create a lesson about network security.", "Identifies a topic but provides little instructional context."],
        ["Improved", "Design a 50-minute introductory network-security lesson for community college students, including learning outcomes and a practical exercise.", "Defines the audience, duration, and general deliverables."],
        ["Purposeful", "Design a 50-minute network-security lesson for first-year college students. Include three measurable outcomes, a low-cost hands-on exercise, a formative check, accessibility considerations, and a table mapping activities to outcomes. Avoid invented references.", "Adds measurable outcomes, pedagogical constraints, and verification expectations."],
        ["Advanced", "Develop a competency-based network-traffic analysis lesson using Wireshark, with defined prerequisites, authentic laboratory tasks, expected evidence, assessment criteria, accessibility provisions, and a faculty validation checklist.", "Integrates disciplinary expertise, authentic workforce skills, assessment validity, technical feasibility, and HITL oversight."]
      ] },
      { t: "callout", html: "<p><strong>Key principle:</strong> a longer prompt is not necessarily a better prompt. Effective prompt design depends on communicating relevant requirements, clarifying expectations, and establishing measurable criteria for evaluating the result.</p>" },
      { t: "h2", text: "Build one with a tool" },
      { t: "tools", ids: ["module"] }
    ] },

    { id: "advanced", stage: "learn", title: "An advanced example: cybersecurity", blocks: [
      { t: "lead", html: "A community college cybersecurity faculty member is developing a hands-on network traffic analysis lesson aligned with introductory cybersecurity competencies. Here is a comprehensive, discipline-specific prompt. Open each part to see how it is built." },
      { t: "example", sections: [
        { h: "1. Role and expertise", p: "Act as an experienced community college cybersecurity instructor, network-security practitioner, and instructional designer specializing in competency-based technical education, hands-on learning, and workforce preparation." },
        { h: "2. Instructional context", p: "Develop a 50-minute, in-person lesson for first-year students at a community college, introducing network traffic analysis as a foundational defensive cybersecurity skill. Assume students have introductory knowledge of TCP/IP, IP addressing, network protocols, and the OSI model, but limited experience analyzing packet captures." },
        { h: "3. Lesson topic", p: "Investigating Suspicious Network Traffic Using Wireshark" },
        { h: "4. Learning outcomes and alignment", items: ["Develop three measurable learning outcomes using observable Bloom's Taxonomy action verbs.", "Align outcomes with relevant introductory network-security competencies and applicable CompTIA Network+ or Security+ objectives.", "Identify the certification version used; do not invent certification objective numbers.", "Progress from conceptual understanding to guided technical practice and independent interpretation."] },
        { h: "5. Hands-on laboratory", p: "Develop a 20-minute packet-analysis exercise using Wireshark and an instructor-approved PCAP file.", items: ["Use only free software and resources.", "Analyze prepared traffic rather than collecting live campus or student network traffic.", "Identify source and destination IP addresses.", "Interpret TCP and DNS traffic.", "Apply valid Wireshark display filters.", "Examine a possible traffic anomaly, such as repeated failed TCP connections.", "Distinguish observed evidence from assumptions about malicious activity.", "Provide numbered laboratory instructions and expected observations.", "Include a text-based alternative if Wireshark is unavailable."] },
        { h: "6. Instructional deliverables", items: ["Lesson introduction connected to Security Operations Center (SOC) responsibilities.", "Three measurable learning outcomes.", "A minute-by-minute agenda totaling exactly 50 minutes.", "Brief interactive conceptual instruction.", "Guided Wireshark laboratory.", "Two evidence-based analytical questions.", "Five-minute formative assessment with answers and explanations.", "Extension challenge for advanced students.", "Accessibility accommodations and alternative formats.", "Learning-outcome alignment table."] },
        { h: "7. Assessment and evidence", p: "For every learning outcome, specify:", items: ["Observable student behaviors demonstrating achievement.", "Evidence that will be collected.", "Methods for identifying misconceptions.", "Appropriate formative feedback."] },
        { h: "8. Accuracy and safety", items: ["Use technically correct Wireshark filter syntax.", "Do not automatically classify unusual traffic as malicious.", "Limit exercises to authorized defensive network analysis.", "Do not fabricate research, documentation, datasets, technical observations, or certification requirements.", "Identify assumptions requiring verification before classroom implementation."] },
        { h: "9. Human-in-the-Loop (HITL) validation", p: "Conclude with a faculty review checklist addressing technical accuracy, instructional alignment, assessment validity, accessibility, laboratory feasibility, and institutional requirements." },
        { h: "10. Output requirements", p: "Present the lesson as an instructor-ready teaching package using labeled sections, structured tables, concise student-facing instructions, and a separate answer key. Before generating the lesson, identify up to three essential instructional assumptions. If critical information is missing, ask focused clarification questions instead of inventing requirements." }
      ] },
      { t: "callout", tone: "gold", html: "<p><strong>Key takeaway:</strong> purposeful prompt engineering connects disciplinary expertise, instructional design, assessment, and technical constraints. GenAI supports the development process, while faculty retain responsibility for accuracy, educational quality, and final approval through HITL oversight.</p>" }
    ] },

    { id: "fives", stage: "learn", title: "The Five S Model", blocks: [
      { t: "lead", html: "The Five S Model is a prompting framework from AI for Education. It gives you a simple structure for any prompt." },
      { t: "flow", label: "The Five S Model", items: [
        ["Set the Scene", "Give relevant role and context"],
        ["Be Specific", "State the task and criteria"],
        ["Simplify Language", "Use clear, direct wording"],
        ["Structure Output", "Specify audience and format"],
        ["Share Feedback", "Iterate based on evaluation"]
      ] },
      { t: "h2", text: "Applying it to your course" },
      { t: "p", html: "A faculty member preparing a cybersecurity exercise might describe student preparation, available lab resources, required learning outcomes, permitted tools, and assessment expectations. After receiving an initial draft, the faculty member reviews technical accuracy and requests targeted revisions." },
      { t: "h2", text: "A worked example" },
      { t: "compare", beforeLabel: "Example prompt", afterLabel: "Follow-up", before: "Act as an instructional design assistant. Develop a 45-minute introductory Linux permissions activity for students with basic command-line experience. Include objectives, a safe local-lab scenario, commands to demonstrate, a five-question knowledge check, and instructor verification notes. Use a table for the activity steps. Do not imply the activity has been tested.", after: "Revise step 3 to minimize setup time, and explain which commands require independent testing." }
    ] },

    { id: "strategies", stage: "learn", title: "Specific prompting strategies", blocks: [
      { t: "lead", html: "Different tasks call for different strategies, and combining strategies is often useful." },
      { t: "table", caption: "Five prompting strategies", head: ["Strategy", "How it works", "Useful for", "Course example"], rows: [
        ["Zero-shot", "No examples; direct instruction", "Quick overview or first draft", "Summarize common uses of formative assessment in a college lab."],
        ["Few-shot", "Show representative examples", "Consistent style and rubric-aligned writing", "Write three additional assignment instructions matching these two examples."],
        ["Structured reasoning", "Request criteria, assumptions, or a concise solution outline", "Complex planning and comparison", "Compare three lab options against cost, accessibility, and learning outcomes; provide a rationale."],
        ["Explain-then-respond", "Separate explanation from application", "Concept-first teaching materials", "Explain authentication factors, then design two classroom scenarios."],
        ["Ask clarifying questions", "Gather missing requirements before drafting", "Nuanced planning or course redesign", "Ask one question at a time about course level, technology access, and outcomes before proposing activities."]
      ] },
      { t: "h2", text: "Selecting a strategy" },
      { t: "p", html: "Use zero-shot requests for low-risk exploration, examples for consistency, clarification questions when requirements are incomplete, and a criteria-based comparison when evaluating alternatives." },
      { t: "callout", tone: "gold", html: "<p><strong>Accuracy note:</strong> a request to “think step by step” is not a guarantee of correct reasoning. For complex tasks, request transparent assumptions, verifiable calculations, decision criteria, and a concise justification rather than treating generated reasoning as proof.</p>" }
    ] },

    { id: "refine", stage: "learn", title: "Evaluating and refining outputs", blocks: [
      { t: "lead", html: "A model's initial response is a candidate draft, not a validated finished product. Effective practice includes reviewing the output against the original purpose, providing focused feedback, and checking consequential facts independently." },
      { t: "flow", label: "Refinement cycle", items: [
        ["Generate", "Produce a first draft"],
        ["Evaluate", "Check fit and facts"],
        ["Revise", "Give focused feedback"],
        ["Verify", "Test and substantiate"],
        ["Approve", "Faculty finalize"]
      ] },
      { t: "h2", text: "Common pitfalls" },
      { t: "table", caption: "Common pitfalls and corrective actions", head: ["Pitfall", "Better practice"], rows: [
        ["Accepting the first response", "Compare the draft to explicit objectives; request targeted revision."],
        ["Too little context", "Supply audience, disciplinary assumptions, exemplar, and constraints."],
        ["Assuming accuracy", "Check references, calculations, technical steps, and policy claims against primary sources."],
        ["Abandoning after one weak result", "Test a revised prompt or different appropriate tool; stop when effort outweighs value."]
      ] },
      { t: "h2", text: "Verification checklist" },
      { t: "list", items: [
        "Does the content meet the intended learning outcome?",
        "Are all citations real and correctly attributed?",
        "Are the technical statements and calculations independently checked?",
        "Does the result preserve necessary discipline-specific nuance?",
        "Does it include bias, privacy, or accessibility concerns?",
        "Has a qualified faculty member reviewed the final version?"
      ] }
    ] },

    { id: "hitl", stage: "learn", title: "Human-in-the-Loop: faculty expertise and accountability", blocks: [
      { t: "lead", html: "Human-in-the-Loop (HITL) integrates human direction, feedback, and oversight into the use of automated systems. In this course's approach, faculty define learning goals, guide generative AI tools, verify the generated work, and retain responsibility for final instructional decisions. Human involvement is proportionate to the risks and consequences of each activity." },
      { t: "flow", label: "Human-in-the-Loop workflow", items: [
        ["Define", "Define goals, original ideas, and standards"],
        ["GenAI assists", "Generate alternatives, reorganize, or critique drafts"],
        ["Validate and approve", "Validate, revise, personalize, and accept responsibility"]
      ] },
      { t: "h2", text: "Faculty agency and originality" },
      { t: "p", html: "Faculty determine instructional objectives and what students must learn without assistance. The model may assist with organizing and developing materials, but it cannot assume academic responsibility for accuracy, judgment, or assessment decisions. Over-reliance can create risks for critical thinking and cognitive engagement (Gerlich, 2025)." },
      { t: "h2", text: "An illustrative workflow" },
      { t: "numbered", items: [
        "Establish three measurable learning outcomes and assessment criteria before interacting with GenAI.",
        "Ask a model to identify possible activities aligned to those outcomes.",
        "Compare generated activities to available resources and learner needs.",
        "Revise or reject suggestions; check all disciplinary content.",
        "Document any disclosure required by your institution or the specific academic context."
      ] }
    ] },

    { id: "tools", stage: "learn", title: "Choosing appropriate GenAI tools", blocks: [
      { t: "lead", html: "A system should be selected because it is appropriate to a defined educational need, not because it is new or widely available." },
      { t: "table", caption: "Best-fit tool evaluation", head: ["Dimension", "Evaluation question"], rows: [
        ["Purpose", "What instructional or operational outcome is being pursued?"],
        ["Capability", "Can the tool reliably perform the necessary task?"],
        ["Data protection", "Will data remain within approved institutional boundaries?"],
        ["Accessibility", "Does the system support users with different access needs?"],
        ["Iterative control", "Can outputs be edited and reviewed efficiently?"],
        ["Evidence", "What evidence demonstrates value over a non-GenAI approach?"]
      ] },
      { t: "h2", text: "Useful and unsuitable use cases" },
      { t: "cards", items: [
        { h: "Often useful with human review", p: "Idea generation, alternative explanations, drafting, text editing, and structured brainstorming." },
        { h: "Not appropriate for autonomous use", p: "Unreviewed final grading, academic disciplinary decisions, automated scholarship or admission decisions, unsupervised high-stakes advice, and sending sensitive communications without review." }
      ] },
      { t: "callout", tone: "gold", html: "<p><strong>Institutional safeguard:</strong> final grading and high-stakes decisions must remain under human accountability. Vendor controls and data permissions should also be assessed before institutional deployment.</p>" }
    ] },

    { id: "context", stage: "learn", title: "Beyond the prompt: Context Lab", blocks: [
      { t: "lead", html: "As uses of AI grow more complex, the question shifts from how to phrase a prompt to what the system should see. This lab is built around that question." },
      { t: "callout", html: "<p>Finish both games in this lab for +60 XP. They are not graded, and they aren't required to clear this mission.</p>" },
      { t: "lab", name: "context" }
    ] },

    { id: "forge", stage: "play", game: "pf", title: "Game: Prompt Forge", blocks: [
      { t: "lead", html: "Pick a weak prompt and rebuild it with the Five S Model. Choose the strongest line for each part, and watch the prompt take shape." },
      { t: "game", name: "forge", data: "forge" }
    ] },

    { id: "strategy", stage: "play", game: "sm", title: "Game: Strategy Match", blocks: [
      { t: "lead", html: "Six colleagues need help. Pick the prompting strategy that fits each request best." },
      { t: "game", name: "hunt", data: "strategy" }
    ] },

    { id: "human", stage: "play", game: "kh", title: "Game: Keep It Human", blocks: [
      { t: "lead", html: "A vendor says their system can automate everything on this list. Decide where it can help and where a person has to stay in charge." },
      { t: "game", name: "hunt", data: "human" }
    ] },

    { id: "check", stage: "check", title: "Mission Check: Effective Use of Generative AI", blocks: [{ t: "check" }] },

    { id: "debrief", stage: "debrief", title: "Debrief: judged by learning, not speed", blocks: [
      { t: "status" },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW", html: "Our adjunct tried your Five S version and came back with a lesson worth reviewing. They also told me which parts they threw out, and that's exactly the point." },
      { t: "p", html: "Effective use of generative AI combines purposeful prompting, iterative refinement, evidence-based verification, and appropriate tool selection. The Five S Model offers a practical structure for prompt design, while zero-shot, few-shot, and other strategies serve different instructional tasks. Human-in-the-Loop (HITL) practices keep faculty expertise, originality, and accountability central to the final product." },
      { t: "callout", tone: "gold", html: "<p><strong>Key takeaway:</strong> effective GenAI use is judged by its contribution to learning and professional goals, not by the volume or speed of generated outputs.</p>" }
    ] },

    { id: "field", stage: "debrief", title: "Field work (optional bonus XP)", blocks: [
      { t: "lead", html: "Use institutionally approved tools and nonconfidential topics. These activities earn bonus XP on the honor system and never affect your grade." },
      { t: "activity", id: "i1", set: ["i1", "i2", "i3", "i4"], badge: "field4", h: "Prompt comparison", goal: "Compare outcomes from a basic prompt and a Five S prompt.", steps: ["Choose a nonconfidential instructional topic.", "Run a short zero-shot prompt.", "Revise it with context, specific outcomes, constraints, and desired format.", "Record differences in usefulness, correctness, and editing effort."], check: "Keep both prompts, selected responses, and a short comparison as evidence." },
      { t: "activity", id: "i2", set: ["i1", "i2", "i3", "i4"], badge: "field4", h: "HITL redesign", goal: "Practice HITL oversight while preserving faculty ownership of a GenAI-assisted instructional activity.", steps: ["Write an initial activity concept without GenAI.", "Ask the model for alternatives and possible accessibility improvements.", "Validate the strongest suggestion and revise it independently.", "Identify what originated with the faculty member and what the system contributed."] },
      { t: "activity", id: "i3", set: ["i1", "i2", "i3", "i4"], badge: "field4", h: "Output and tool audit", goal: "Assess a proposed system using instructional fit and risk criteria.", steps: ["Choose a permitted tool and a low-risk task.", "Evaluate accuracy, privacy, accessibility, usability, and value.", "Provide a recommendation: adopt for a limited pilot, revise the use case, or do not use."] },
      { t: "activity", id: "i4", set: ["i1", "i2", "i3", "i4"], badge: "field4", h: "Develop a discipline-specific prompt", goal: "Select a course, instructional topic, or professional responsibility in your discipline, and develop a comprehensive prompt modeled on the cybersecurity example. It should specify:", steps: ["Relevant disciplinary expertise and instructional context.", "Student characteristics and prerequisite knowledge.", "Measurable learning outcomes and professional competencies.", "An authentic learning activity or discipline-specific application.", "Assessment methods and observable evidence of achievement.", "Technical, accessibility, and institutional constraints.", "Output requirements and verification expectations.", "HITL review and approval procedures."], check: "Compare the initial output with the revised result. Which prompt elements improved accuracy, relevance, instructional alignment, or feasibility? What revisions were necessary during faculty review?" },
      { t: "h2", text: "Reflection notes" },
      { t: "p", html: "These stay in this browser only. They are never sent to your LMS, and you can download a copy." },
      { t: "reflect", items: [
        { id: "u1", q: "Start, stop, continue: identify one practice to start, one to stop, and one to continue in your use of generative AI. How does each affect instructional quality, student learning, or professional responsibilities?" },
        { id: "u2", q: "Describe one potential application of GenAI within an existing course or professional-development activity. Identify the anticipated benefit, the required human review, and evidence that would demonstrate effectiveness." }
      ] }
    ] },

    { id: "refs", stage: "debrief", title: "Resources and references", blocks: [
      { t: "p", html: "References are retained under their original published titles." },
      { t: "h2", text: "Additional resources" },
      { t: "list", items: [
        "AI for Education: " + link("https://www.aiforeducation.io/prompt-library", "Prompt Library (opens in a new tab)"),
        "OpenAI: text generation and prompting documentation.",
        "Harvard University Information Technology: guidance on text-based generative tools.",
        "Vanderbilt University: tips for using generative AI in teaching.",
        "Ethan Mollick and Leon Furze: additional educational examples and discussions."
      ] },
      { t: "h2", text: "References" },
      { t: "refs", items: [
        "AI for Education. (n.d.). <em>Prompt library</em>. " + link("https://www.aiforeducation.io/prompt-library"),
        "Amazon Web Services. (2024). <em>What is prompt engineering?</em> " + link("https://aws.amazon.com/what-is/prompt-engineering/"),
        "Chen, B., Cheng, J., Wang, C., &amp; Leung, V. (2025). Pedagogical biases in AI-powered educational tools: The case of lesson plan generators. <em>Social Innovations Journal, 30</em>(2). " + link("https://socialinnovationsjournal.com/index.php/sij/article/view/10004"),
        "Gerlich, M. (2025). AI tools in society: Impacts on cognitive offloading and the future of critical thinking. <em>Societies, 15</em>(1), 6. " + link("https://doi.org/10.3390/soc15010006"),
        "Google Cloud. (n.d.). <em>What is prompt engineering?</em> " + link("https://cloud.google.com/discover/what-is-prompt-engineering"),
        "Knoth, N., Tolzin, A., Janson, A., &amp; Leimeister, J. M. (2024). AI literacy and its implications for prompt engineering strategies. <em>Computers and Education: Artificial Intelligence, 6</em>, 100225. " + link("https://doi.org/10.1016/j.caeai.2024.100225")
      ] },
      { t: "h2", text: "Framework attribution" },
      { t: "p", html: "The Five S Model is attributed to AI for Education. This course uses Human-in-the-Loop (HITL) as its preferred framework for human participation, feedback, and approval in GenAI-assisted instructional work. References for Context Lab are listed on the Electives page." },
      { t: "h2", text: "Generative AI use acknowledgment" },
      { t: "p", html: "This module was developed under faculty direction with assistance from generative AI tools (OpenAI's ChatGPT and Anthropic's Claude) for drafting, organization, and programming. Faculty retain responsibility for technical accuracy, instructional design, and institutional compliance." }
    ] }
  ];

  Object.assign(COURSE.glossary, {
    promptEng: ["Prompt engineering", "Intentional formulation and refinement of instructions and context to guide model outputs."],
    zeroShot: ["Zero-shot prompting", "Requesting an output without supplying examples."],
    fewShot: ["Few-shot prompting", "Providing examples that demonstrate a desired structure, tone, or solution pattern."],
    iterative: ["Iterative prompting", "Evaluating an output and giving targeted feedback to improve the result."],
    hitl: ["Human-in-the-Loop (HITL)", "A human-centered process that includes appropriate human direction, feedback, verification, and approval at consequential points in a GenAI-assisted workflow."],
    toolFit: ["Tool fit", "The match between a task's goals, risks, data requirements, and a system's actual capabilities."]
  });

  /* Prompt Forge. Each option is [line, 1 if strongest, feedback]. */
  var plain = [
    ["Use plain, direct language, and define technical terms the first time they appear.", 1, "Clear, conversational wording tells the model exactly what you want."],
    ["Leverage synergistic pedagogical paradigms to operationalize learner-centric modalities.", 0, "Jargon adds no information and can make the output harder to use."],
    ["Be really smart about it.", 0, "This gives the model nothing specific to act on."]
  ];
  L.forge = {
    key: "pf", name: "Prompt Forge", badge: "smith",
    moral: "A stronger prompt improves relevance, but it doesn't remove the need for review. The draft that comes back is still yours to evaluate, verify, and approve.",
    parts: [
      { h: "Set the Scene", ask: "Which line gives relevant role and context?" },
      { h: "Be Specific", ask: "Which line states the task and criteria?" },
      { h: "Simplify Language", ask: "Which line keeps the wording clear and direct?" },
      { h: "Structure Output", ask: "Which line specifies the audience and format?" },
      { h: "Share Feedback", ask: "The first draft is back, and the exercise runs too long. Which follow-up do you send?" }
    ],
    briefs: [
      { label: "Network security lesson", weak: "Create a lesson about network security.", steps: [
        [["You are assisting a community college instructor teaching first-year students with no networking background.", 1, "This tells the model who the work is for and what students already know."], ["You are the greatest genius who ever lived.", 0, "Flattery adds no useful context about the course or the students."], ["Hello! I hope you are having a nice day.", 0, "Politeness is fine, but this gives no role or context."]],
        [["Design a 50-minute lesson with three measurable outcomes, a low-cost hands-on exercise, and a formative check.", 1, "A clear task with explicit criteria gives you something to evaluate."], ["Make it really good and comprehensive.", 0, "“Good” and “comprehensive” aren't criteria you can check."], ["Cover everything about security.", 0, "This is too broad to produce a usable 50-minute lesson."]],
        plain,
        [["Provide a table mapping each activity to an outcome, then a minute-by-minute agenda. Do not invent references.", 1, "This defines the format and sets a verification expectation."], ["Format it nicely.", 0, "“Nicely” doesn't tell the model what structure you need."], ["Write as much as you possibly can.", 0, "Length isn't quality, and a longer output takes longer to review."]],
        [["Revise the exercise to fit 15 minutes, and mark any steps I need to test myself.", 1, "Targeted feedback improves the draft and flags what needs human verification."], ["Try again.", 0, "This doesn't tell the model what to change."], ["This looks fine, so I'll use it as is.", 0, "A first response is a candidate draft, not a finished product."]]
      ] },
      { label: "Thesis statement activity", weak: "Help with thesis statements.", steps: [
        [["You are assisting a college English instructor whose students are writing their first argument essay.", 1, "This gives the discipline, the students' level, and the situation."], ["You are an all-knowing writing machine.", 0, "This adds no real context about the course or the students."], ["Writing is very important to me.", 0, "This doesn't give a role or context the model can use."]],
        [["Create a 20-minute activity with two measurable outcomes, three sample thesis statements to critique, and an exit question.", 1, "A defined time, outcomes, and deliverables make the task clear."], ["Do something fun with thesis statements.", 0, "“Fun” is not a criterion you can evaluate."], ["Teach everything about essays.", 0, "This is too broad for a focused activity."]],
        plain,
        [["Use numbered steps for students, and put the instructor notes and answers in a separate section.", 1, "This names the audience for each part and sets a clear layout."], ["Make it look professional.", 0, "This doesn't specify a format."], ["Give me one long paragraph.", 0, "This format would be hard for students to follow."]],
        [["Make sample 2 less obvious, shorten the activity to 15 minutes, and flag anything I should verify.", 1, "This is focused feedback that keeps you in charge of quality."], ["Do better.", 0, "This doesn't say what should change."], ["Perfect, I'll send it to my students right now.", 0, "It still needs faculty review before reaching students."]]
      ] }
    ]
  };

  L.strategy = {
    key: "sm", name: "Strategy Match", badge: "strategist", unit: "Requests", doneHead: "All matched.",
    intro: "Label each request with the strategy that fits best. More than one could work in practice, so choose the closest match from the lesson.",
    doneText: "You matched each need to a strategy. In real work, combining strategies is often useful.",
    labels: [["zero", "Zero-shot"], ["few", "Few-shot"], ["reason", "Structured reasoning"], ["explain", "Explain-then-respond"], ["ask", "Ask clarifying questions"]],
    items: [
      { s: "“I just want a quick overview of peer review methods for a low-stakes first draft.”", a: "zero", hint: "It's low risk and needs no special format.", why: "Use zero-shot requests for low-risk exploration and first drafts." },
      { s: "“I have two lab instructions I like, and I need three more that match their style.”", a: "few", hint: "What do those two samples give the model?", why: "Examples produce consistency in style and format." },
      { s: "“I need to compare three textbooks against cost, accessibility, and our outcomes.”", a: "reason", hint: "Is this a criteria-based comparison?", why: "Structured reasoning fits complex comparison, with criteria and a rationale." },
      { s: "“I want the concept of herd immunity explained first, then two classroom scenarios based on it.”", a: "explain", hint: "The request has a clear first part and second part.", why: "Explain-then-respond separates the explanation from its application." },
      { s: "“I want to redesign my course, but I'm not sure what details you'd need.”", a: "ask", hint: "The requirements aren't complete yet.", why: "Clarifying questions gather missing requirements before drafting." },
      { s: "“Write rubric language that matches the tone of these sample criteria.”", a: "few", hint: "What is being provided for the model to match?", why: "Few-shot prompting fits consistent, rubric-aligned writing." }
    ]
  };

  L.human = {
    key: "kh", name: "Keep It Human", badge: "keeper", unit: "Tasks", doneHead: "Lines drawn.",
    intro: "Label each task using the lesson's two categories. “Autonomous” here means the system acts with no human decision.",
    doneText: "The line isn't between easy and hard tasks. It's about consequences, and about who stays accountable.",
    labels: [["help", "Useful with human review"], ["human", "Not for autonomous use"]],
    items: [
      { s: "Brainstorm ten discussion questions for a unit", a: "help", hint: "Is this idea generation?", why: "Idea generation is often useful with human review." },
      { s: "Assign final course grades", a: "human", hint: "Who holds accountability for this decision?", why: "Final grading must remain under human accountability." },
      { s: "Offer an alternative explanation of a difficult concept", a: "help", hint: "Could a person check this before using it?", why: "Alternative explanations are often useful with review." },
      { s: "Decide a student's academic misconduct case", a: "human", hint: "How high are the stakes for the student?", why: "Academic disciplinary decisions are not appropriate for autonomous use." },
      { s: "Edit a draft announcement for clarity", a: "help", hint: "Is this editing text you will still review?", why: "Text editing is often useful with human review." },
      { s: "Select scholarship recipients", a: "human", hint: "Is this a high-stakes decision about people?", why: "Automated scholarship or admission decisions are not appropriate." },
      { s: "Draft an outline for a new module", a: "help", hint: "Is this a draft you'll evaluate?", why: "Drafting is often useful with human review." },
      { s: "Send a sensitive message to a struggling student, with no one reviewing it", a: "human", hint: "Would anyone see it before it goes out?", why: "Sensitive communications should not be sent without review." }
    ]
  };

  /* Question bank: "lo" is the outcome number. Each check draws evenly across outcomes. */
  L.bank = [
    { lo: 1, q: "What are the five elements of the Five S Model?", o: [
      ["Set the Scene, Be Specific, Simplify Language, Structure Output, Share Feedback", 1, "These five parts give a practical structure for prompt design."],
      ["Search, Sort, Summarize, Save, Share", 0, "Those aren't the Five S elements."],
      ["Scan, Select, Study, Speak, Submit", 0, "Those aren't the Five S elements."],
      ["Safe, Secure, Simple, Smart, Swift", 0, "Those aren't the Five S elements."]] },
    { lo: 1, q: "Which prompt is the strongest for instructional use?", o: [
      ["Design a 50-minute lesson for first-year students with three measurable outcomes, a formative check, and a table mapping activities to outcomes.", 1, "It defines the audience, the task, and the format."],
      ["Create a really great, engaging, and interesting lesson about network security that my students will enjoy and remember for a very long time afterward.", 0, "It identifies a topic but gives little instructional context."],
      ["Write the best possible lesson ever.", 0, "“Best” isn't a measurable criterion."],
      ["Lesson please.", 0, "This gives the model almost nothing to work with."]] },
    { lo: 1, q: "Is a longer prompt always a better prompt?", o: [
      ["No. What matters is communicating relevant requirements and measurable criteria.", 1, "A longer prompt is not necessarily a better prompt."],
      ["Yes, because more words always add more context.", 0, "Extra words can add noise rather than useful requirements."],
      ["Yes, as long as it's polite.", 0, "Politeness and length don't determine quality."],
      ["No, because prompts should always be one sentence so the model can't lose track of the task.", 0, "Length should fit the task, and complex tasks may need more detail."]] },
    { lo: 2, q: "How does few-shot prompting differ from zero-shot prompting?", o: [
      ["Few-shot includes examples of the desired output; zero-shot gives none.", 1, "Examples demonstrate structure, tone, or a solution pattern."],
      ["Few-shot uses fewer words.", 0, "The difference is whether examples are provided."],
      ["Zero-shot always produces better results, because examples limit what the model can do.", 0, "Each strategy suits different tasks."],
      ["They are the same.", 0, "Few-shot provides examples, and zero-shot does not."]] },
    { lo: 2, q: "You want to redesign a course but aren't sure what details matter. Which strategy fits best?", o: [
      ["Ask clarifying questions", 1, "This gathers missing requirements before drafting."],
      ["Zero-shot", 0, "A direct request would leave out what you haven't figured out yet."],
      ["Few-shot", 0, "You don't have examples of the desired output."],
      ["No strategy, since AI can't help with planning", 0, "Clarifying questions can help with nuanced planning."]] },
    { lo: 2, q: "A prompt says “think step by step.” What should you conclude about the answer?", o: [
      ["It may be useful, but it isn't a guarantee of correct reasoning.", 1, "Request transparent assumptions and verifiable calculations, and treat the reasoning as something to check."],
      ["It must be correct, because the model has shown each step of its reasoning.", 0, "Generated reasoning is not proof."],
      ["It must be wrong.", 0, "It can help, but it still requires checking."],
      ["It no longer needs review.", 0, "Consequential output always needs review."]] },
    { lo: 3, q: "Why is a first model response insufficient for academic publication?", o: [
      ["It is a candidate draft that needs evaluation, verification, and approval.", 1, "Effective practice reviews output against purpose and checks consequential facts."],
      ["First responses are always wrong.", 0, "They may be useful, but they aren't validated."],
      ["Models refuse to answer the first time, so the second response is the one that counts.", 0, "The issue is validation, not refusal."],
      ["Publishers don't accept fast work.", 0, "The issue is accuracy and accountability, not speed."]] },
    { lo: 3, q: "A draft from a model seems weak. What is the best next step?", o: [
      ["Give targeted feedback or revise the prompt, and stop when effort outweighs value.", 1, "Abandoning after one weak result is a common pitfall, and so is endless effort."],
      ["Conclude that AI doesn't work.", 0, "One weak result often reflects too little context."],
      ["Accept it, since it's close enough.", 0, "Compare it to your objectives and request revision."],
      ["Ask it to try again with no other direction, and keep asking until something better appears.", 0, "Feedback should be focused and specific."]] },
    { lo: 3, q: "Which question belongs on the verification checklist?", o: [
      ["Are all citations real and correctly attributed?", 1, "Citations, calculations, and technical statements need independent checks."],
      ["Did it respond quickly?", 0, "Speed doesn't show quality."],
      ["Does it sound confident?", 0, "Confidence isn't evidence."],
      ["Was it longer and more detailed than the last version you received?", 0, "Length doesn't show accuracy."]] },
    { lo: 4, q: "How does the HITL workflow protect originality and accountability?", o: [
      ["Faculty define goals first, GenAI assists, and faculty validate and accept responsibility.", 1, "Human direction comes first, and human approval comes last."],
      ["GenAI sets the goals, and faculty format the result.", 0, "Faculty define learning goals and standards."],
      ["Faculty only step in if a student complains.", 0, "Human involvement is built in at consequential points."],
      ["It removes the need for disclosure.", 0, "Disclosure may still be required."]] },
    { lo: 4, q: "In the illustrative workflow, what do you do before interacting with GenAI?", o: [
      ["Establish measurable learning outcomes and assessment criteria.", 1, "Starting with your own outcomes keeps you in charge of the work."],
      ["Paste in the whole textbook.", 0, "That doesn't define your goals, and it may raise licensing issues."],
      ["Ask the model what your outcomes and assessment criteria should be.", 0, "Faculty determine instructional objectives."],
      ["Publish a draft for feedback.", 0, "Nothing has been developed yet."]] },
    { lo: 4, q: "How much human involvement does an activity need?", o: [
      ["It should be proportionate to the risks and consequences of the activity.", 1, "Higher stakes call for more human involvement."],
      ["None, if the tool is approved.", 0, "Approval doesn't remove responsibility."],
      ["The same small amount for every task, so that reviews stay quick and consistent across courses.", 0, "Involvement should reflect the stakes."],
      ["Only a final spell check.", 0, "People need to verify substance, not only spelling."]] },
    { lo: 5, q: "Which task should not be delegated to a model without human decision-making?", o: [
      ["Final course grading", 1, "Final grading must remain under human accountability."],
      ["Brainstorming discussion questions", 0, "Idea generation is often useful with human review."],
      ["Suggesting edits to a draft", 0, "Text editing is often useful with review."],
      ["Offering an alternative explanation", 0, "This is often useful with review."]] },
    { lo: 5, q: "What should determine whether a tool is appropriate for a learning activity?", o: [
      ["Purpose, capability, data protection, accessibility, iterative control, and evidence", 1, "These six dimensions define best fit."],
      ["How new the tool is", 0, "A tool should fit a need, not simply be new."],
      ["How widely it's used", 0, "Popularity isn't a reason on its own."],
      ["Whether it has the most features", 0, "Features matter only if they fit the need."]] },
    { lo: 5, q: "A tool works well in a demo. What evidence would best justify adopting it?", o: [
      ["Evidence that it adds value over a non-GenAI approach", 1, "The evidence dimension asks about value compared with alternatives."],
      ["The vendor's testimonials", 0, "Promotional material isn't independent evidence."],
      ["A colleague's excitement after seeing the same demo at a conference", 0, "Enthusiasm isn't evidence of value."],
      ["A free trial offer", 0, "Price doesn't show educational value."]] }
  ];
})();
