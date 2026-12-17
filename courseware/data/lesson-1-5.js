/* Lesson 1.5 content. Instructional text adapted from the author's original Canvas lessons.
   Story characters and game content are fictional. Kotter's model is credited in the lesson. */
(function () {
  var L = COURSE.lessons[4];
  L.minutes = 60;
  L.badge = "summit";
  L.revisit = "Revisit “AI and learning: an open question” and “Leading change: Kotter's model.”";
  L.outcomes = [
    "Describe reported workforce and educational adoption trends, distinguishing evidence from forecasts.",
    "Analyze institutional implications for curriculum, policy, professional learning, and resource allocation.",
    "Evaluate the maturity and limitations of research concerning AI-supported learning and cognitive development.",
    "Apply change-leadership principles, including Kotter's model, to institutional planning.",
    "Formulate a relevant, evidence-based case for action that addresses stakeholder needs without relying on fear."
  ];

  var link = function (u, t) { return "<a href=\"" + u + "\" target=\"_blank\" rel=\"noopener\">" + (t || u) + "</a>"; };

  L.pages = [
    { id: "briefing", stage: "briefing", title: "Mission briefing: From the AI Landscape to Institutional Leadership", blocks: [
      { t: "lead", html: "Generative AI is changing workplace practices, professional competencies, and educational expectations. Yet successful institutional integration is not achieved simply by adopting the newest product. It requires an understanding of technology trends, educational evidence, policies, organizational readiness, and the human dimensions of change." },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW",
        html: "You've done great work on tools and safeguards. Now the Faculty Senate wants to hear from you: what should the college actually do about AI? They've heard the hype and the panic. They want evidence, and a plan people can live with." },
      { t: "h2", text: "What you will do" },
      { t: "list", items: [
        "<strong>Learn</strong> what the evidence says, how institutions respond, and how to lead change.",
        "<strong>Play</strong> four games: sift evidence from forecasts, climb Kotter's eight steps, rewrite a fear-based message, and answer the Senate.",
        "<strong>Prove it</strong> in a six-question Mission Check covering every learning outcome.",
        "<strong>Debrief</strong> with optional field activities for bonus XP."
      ] },
      { t: "outcomes" },
      { t: "callout", html: "<p><strong>Putting it to work:</strong> faculty can translate these principles into discipline-specific course innovation, workforce alignment, technology evaluation, and recommendations that support student success.</p>" },
      { t: "callout", tone: "gold", html: "<p><strong>Time:</strong> about 60 minutes, plus optional field activities. <strong>To clear this mission:</strong> view every Learn page, finish all four games, and score at least 80% on the Mission Check. Retake it as often as you like; your best score counts.</p>" }
    ] },

    { id: "workforce", stage: "learn", title: "Generative AI in the workforce", blocks: [
      { t: "lead", html: "Major surveys published in 2024-2025 documented rapid expansion of AI in organizational workflows. These findings establish historical trends rather than a single definitive measure of current AI use." },
      { t: "h2", text: "A historical adoption snapshot" },
      { t: "cards", items: [
        { h: "55%", p: "Organizations using AI in 2023" },
        { h: "78%", p: "Organizations using AI in 2024" },
        { h: "78%", p: "McKinsey respondents reporting organizational use in at least one function" }
      ] },
      { t: "p", html: "Stanford's AI Index 2025 and McKinsey 2025 report adoption indicators; survey samples and definitions differ, so these figures should not be compared as identical metrics." },
      { t: "h2", text: "Changing workforce skills" },
      { t: "p", html: "The World Economic Forum (2025) anticipated extensive transformation of job tasks and skills by 2030. It projects a combination of displaced jobs and new employment opportunities, not a precise forecast for any one occupation or region." },
      { t: "list", items: [
        "AI literacy is increasingly relevant in technical and nontechnical roles.",
        "Employers also value analytical reasoning, domain expertise, communication, adaptability, and ethical judgment.",
        "Course outcomes should address both tool use and transferable professional competencies."
      ] },
      { t: "callout", tone: "gold", html: "<p><strong>Interpret with care:</strong> reports from LinkedIn, Cengage, Wharton, Stanford, McKinsey, and the World Economic Forum use different populations, wording, time periods, and research methods. A faculty review should record the study year and avoid presenting projections as observed outcomes.</p>" },
      { t: "h2", text: "Implications for college programs" },
      { t: "list", items: [
        "Review advisory-board feedback and current employment skill expectations.",
        "Examine where AI literacy aligns with existing course and program outcomes.",
        "Retain foundational technical, disciplinary, and critical-thinking competencies.",
        "Design stackable learning opportunities that can adapt as tools change."
      ] },
      { t: "tools", ids: ["workforce"] }
    ] },

    { id: "education", stage: "learn", title: "Generative AI in education", blocks: [
      { t: "lead", html: "Higher education is experiencing high levels of experimentation with generative AI, but institutional guidance and structured professional development have not always kept pace." },
      { t: "h2", text: "Student adoption and support" },
      { t: "p", html: "The Higher Education Policy Institute (2025) reported that 92% of surveyed UK undergraduates had used generative tools, compared with 66% in its prior survey. Only about one-third reported receiving institutional training. These results reflect that survey population and should not be generalized automatically to your institution." },
      { t: "p", html: "Baytas and Ruediger (2025) documented university efforts such as faculty training, task forces, and syllabus guidance, while also describing fragmented adoption and unresolved challenges involving teaching, research, and institutional policy." },
      { t: "h2", text: "K-12 experiences: useful comparisons, different requirements" },
      { t: "p", html: "K-12 institutions face overlapping concerns about access, accuracy, and academic integrity, but often have additional requirements relating to age, parental participation, and developmental appropriateness. Higher education initiatives should adapt, rather than simply copy, K-12 frameworks." },
      { t: "h2", text: "Higher education planning priorities" },
      { t: "list", items: [
        "Define permissible use and clear disclosure expectations.",
        "Provide equitable faculty professional development across disciplines.",
        "Support students in evaluating AI outputs instead of treating fluency as accuracy.",
        "Review accessibility, procurement, and privacy before implementing new services."
      ] }
    ] },

    { id: "update2026", stage: "learn", title: "What's new in 2026", blocks: [
      { t: "lead", html: "AI moves faster than any course. Here is where things stood as of November 2026. Treat these as dated snapshots, and check the sources before citing them." },
      { t: "h2", text: "Adoption keeps climbing" },
      { t: "cards", items: [
        { h: "88%", p: "Organizational AI adoption reported in Stanford's 2026 AI Index (Stanford HAI, 2026)." },
        { h: "4 in 5", p: "University students who now use generative AI, according to the same report." },
        { h: "53%", p: "Population adoption of generative AI, reached within three years. Use varies widely: the report places the U.S. 24th, at 28.3%." }
      ] },
      { t: "p", html: "These figures are newer than the 2024 numbers on the workforce page. Definitions and samples differ, so read them as a direction of travel rather than an exact comparison." },
      { t: "h2", text: "What students report" },
      { t: "cards", items: [
        { h: "95%", p: "UK undergraduates using AI in at least one way, in a survey of 1,054 students (Stephenson & Armstrong, 2026)." },
        { h: "94%", p: "Those who say they use generative AI to help with assessed work." },
        { h: "12%", p: "Those who directly include AI-generated text in assessed work, up from 3% in 2024." },
        { h: "38%", p: "Those who say they are provided with AI tools." }
      ] },
      { t: "p", html: "As before, this is a UK survey and should not be generalized automatically to your institution." },
      { t: "h2", text: "Rules and policy" },
      { t: "cards", items: [
        { h: "A new federal term", p: "Executive Order 14434 (September 2026) directs executive branch agencies to use \u201cSuper Intelligence\u201d in place of \u201cartificial intelligence\u201d in non-statutory documents. It does not change any statute, and it places no obligations on private parties (Arnold & Porter, 2026). Proposed language for a federal definition was due within 60 days, so this may keep developing.", imp: "This course continues to use AI. If you write federal grant documents, check what the funder's materials say." },
        { h: "EU AI Act", p: "The Act became generally applicable on August 2, 2026, but a 2026 amendment moved high-risk obligations to December 2, 2027, and August 2, 2028 (Future of Privacy Forum, 2026).", imp: "Its direct applicability to a U.S. college depends on particular activities, but vendors may change their products in response." },
        { h: "ADA web accessibility", p: "The Department of Justice extended its web accessibility compliance dates. State and local government entities serving 50,000 or more people now have until April 26, 2027, and smaller entities until April 26, 2028. The technical standard is WCAG 2.1 Level AA (U.S. Department of Justice, 2026).", imp: "AI-generated course materials need accessibility review too. Check with your institution about what applies." }
      ] },
      { t: "h2", text: "Risk and trust" },
      { t: "cards", items: [
        { h: "362", p: "Documented AI incidents reported in the 2026 AI Index, up from 233 in 2024." },
        { h: "73% and 23%", p: "Experts and members of the public, respectively, who expect AI to have a positive impact on how people do their jobs." },
        { h: "Half", p: "Middle and high schools with AI policies in place. Just 6% of teachers say those policies are clear." }
      ] },
      { t: "callout", tone: "gold", html: "<p><strong>Why it matters:</strong> students are moving faster than policy. That gap is the case for the coordinated, evidence-based approach you are about to explore.</p>" }
    ] },

    { id: "approaches", stage: "learn", title: "Institutional adoption approaches", blocks: [
      { t: "lead", html: "Institutions respond to technological change in different ways. These four approaches are useful for diagnosing organizational readiness." },
      { t: "table", caption: "Four approaches to institutional adoption", head: ["Approach", "Typical response", "Principal limitation"], rows: [
        ["WAIT", "Postpone decisions until external guidance matures.", "Use may continue without shared expectations."],
        ["BAN", "Restrict tools to limit immediate risk.", "May be impractical and does not develop responsible use skills."],
        ["SELF-GUIDED", "Permit individual experimentation.", "Resources and literacy can become uneven."],
        ["ORGANIZATION-WIDE", "Create coordinated guidance, training, stakeholder engagement, and evaluation.", "Requires sustained coordination and investment."]
      ] },
      { t: "h2", text: "Why coordinated adoption matters" },
      { t: "p", html: "A coordinated approach does not require every faculty member or course to use AI. It establishes shared safeguards and support so that individual pedagogical decisions are informed, consistent with policy, and aligned with academic goals." },
      { t: "p", html: "Reis-Andersson (2024) emphasizes the organizational and human dimensions of digital transformation, although that study addresses school leadership rather than higher education specifically." },
      { t: "h2", text: "Faculty-level decision guide" },
      { t: "list", items: [
        "Is there a clearly defined instructional or professional problem?",
        "Would the technology improve the learning process, accessibility, or workforce relevance?",
        "Does its use satisfy institutional privacy and academic-integrity requirements?",
        "How will outcomes, costs, and unintended effects be assessed?"
      ] },
      { t: "h2", text: "Policies, procedures, and guidelines" },
      { t: "terms", items: ["policy", "procedure", "guideline"] },
      { t: "callout", html: "<p><strong>Classroom AI example:</strong> a college policy may establish privacy requirements; a procedure may specify approved-tool review and incident reporting; a teaching guideline may offer examples of appropriate disclosure or assessment design. These documents serve different institutional functions and should not be treated as interchangeable.</p>" }
    ] },

    { id: "market", stage: "learn", title: "The generative AI technology market", blocks: [
      { t: "lead", html: "Educational technology vendors offer an expanding range of AI-enabled products. Different interfaces may rely on similar underlying foundation models and therefore share some technical limitations." },
      { t: "h2", text: "From foundation model to educational outcome" },
      { t: "flow", label: "Layers of an educational AI product", items: [
        ["Foundation model", "Generates and processes content"],
        ["Application layer", "Adds interface and workflow"],
        ["Institutional controls", "Privacy, access, monitoring"],
        ["Educational outcome", "Learning or service value"]
      ] },
      { t: "p", html: "Product features do not eliminate limitations such as hallucinations, uneven performance, bias, and knowledge gaps." },
      { t: "h2", text: "Vendor claims versus educational evidence" },
      { t: "list", items: [
        "Distinguish promotional claims from peer-reviewed or independent evaluations.",
        "Identify which model or service actually processes institutional data.",
        "Determine whether the tool allows human oversight and output revision.",
        "Ask about retention, data training, accessibility, integration, security, and cost.",
        "Reassess tools after major feature or contract changes."
      ] },
      { t: "callout", tone: "gold", html: "<p><strong>Suggested pilot question:</strong> does the proposed tool improve a defined course outcome more effectively than an available alternative, without introducing unacceptable privacy, cost, or accessibility risks?</p><p>A bounded pilot with explicit evaluation criteria may provide stronger evidence than a campus-wide purchase based on vendor demonstrations.</p>" }
    ] },

    { id: "barriers", stage: "learn", title: "The current implementation reality", blocks: [
      { t: "lead", html: "Institutional implementation is influenced by policy development, resource capacity, faculty readiness, and the reliability of evidence. These factors create barriers that cannot be solved through tool access alone." },
      { t: "h2", text: "Guidance and governance gaps" },
      { t: "terms", items: ["policyLandscape"] },
      { t: "p", html: "The policy landscape is fragmented across states and institutions. Federal, international, and institutional documents may address different requirements and should be interpreted according to their authority and applicability." },
      { t: "p", html: "UNESCO (2023) emphasizes human-centered educational uses and the need to attend to ethical and pedagogical considerations. Where guidance changes, institutional policy and legal review remain essential." },
      { t: "h2", text: "Professional development capacity" },
      { t: "p", html: "Access to training is uneven across educational settings. Faculty development should therefore incorporate entry-level instruction, discipline-specific applications, and continuing support rather than relying on one-off workshops." },
      { t: "list", items: [
        "Offer multiple participation formats and accessible resources.",
        "Create shared prompt examples and evaluation rubrics.",
        "Recognize different levels of prior experience and confidence.",
        "Measure useful changes in instructional practice rather than workshop attendance alone."
      ] },
      { t: "table", caption: "Institutional readiness matrix", head: ["Dimension", "Evidence to collect", "Potential response"], rows: [
        ["People", "Faculty knowledge, concerns, support needs", "Targeted professional learning"],
        ["Policy", "Existing rules and ambiguous cases", "Clarify guidance and procedures"],
        ["Technology", "Approved tools, access, and integration", "Pilot and security review"],
        ["Curriculum", "Outcome alignment and assessment needs", "Faculty-led redesign"],
        ["Evaluation", "Baseline and success metrics", "Collect evidence and revise"]
      ] }
    ] },

    { id: "learning", stage: "learn", title: "AI and learning: an open question", blocks: [
      { t: "lead", html: "Evidence about the effects of generative systems on learning and cognition is developing. Findings may depend on student characteristics, task design, tool behavior, and how students are instructed to use the system." },
      { t: "table", caption: "Potential benefits and risks", head: ["Potential support", "Potential concern"], rows: [
        ["Explanatory feedback, examples, and revision support", "Uncritical acceptance of incorrect feedback"],
        ["Personalized practice and accessibility support", "Over-reliance and diminished independent practice"],
        ["Rapid brainstorming and information organization", "Reduced originality or incomplete understanding"]
      ] },
      { t: "h2", text: "Interpret early research carefully" },
      { t: "p", html: "Bastani et al. (2024) examined conditions in which access to generative tools could undermine learning when supports were removed. Kosmyna et al. (2025) reported findings from an experimental essay-writing study that raised questions about cognitive engagement; this research was circulated as a preprint and should not be interpreted as proof of universal or permanent cognitive harm." },
      { t: "callout", tone: "gold", html: "<p>These studies contribute to an emerging evidence base, but they do not support conclusions that generative AI invariably helps or harms learning.</p>" },
      { t: "h2", text: "Instructional safeguards" },
      { t: "list", items: [
        "Require independent reasoning or initial drafts where learning objectives demand it.",
        "Use AI for feedback, questioning, or alternative explanations rather than automatic substitution for student thinking.",
        "Assess process as well as final product when appropriate.",
        "Evaluate student learning using methods independent of tool-assisted performance."
      ] }
    ] },

    { id: "kotter", stage: "learn", title: "Leading change: Kotter's model", blocks: [
      { t: "lead", html: "Kotter's eight-step framework offers a useful structure for understanding the human and organizational work required for sustainable change. The sequence below is adapted to the higher education context; it is not presented as an original framework." },
      { t: "terms", items: ["change", "learningPro"] },
      { t: "h2", text: "Kotter's eight steps, adapted to AI adoption" },
      { t: "flow", label: "Kotter's eight steps", items: [
        ["Create urgency", "Demonstrate why purposeful change matters"],
        ["Build a coalition", "Engage credible faculty and operational partners"],
        ["Form a vision", "Define outcomes and guiding principles"],
        ["Enlist participants", "Invite broad, meaningful participation"],
        ["Remove barriers", "Address policy, training, and access needs"],
        ["Generate wins", "Document early, relevant improvements"],
        ["Sustain momentum", "Refine, expand, and evaluate"],
        ["Institute change", "Embed effective practices into normal systems"]
      ] },
      { t: "h2", text: "Why a human-centered change model?" },
      { t: "list", items: [
        "Provides a shared language for planning institutional initiatives.",
        "Recognizes that participation, trust, and communication influence implementation.",
        "Encourages incremental evidence of progress instead of immediate large-scale transformation.",
        "Keeps institutional culture and long-term integration in view."
      ] },
      { t: "h2", text: "Applying the model on your campus" },
      { t: "p", html: "Possible applications include a faculty coalition to develop shared learning resources, low-risk discipline-specific pilots, short demonstrations of instructional value, and periodic reviews of student outcomes and faculty experiences." },
      { t: "callout", html: "<p><strong>Attribution:</strong> this instructional adaptation is based on Kotter's eight-step model (Kotter, 2025). This course is not affiliated with Kotter or Harvard Business School.</p>" }
    ] },

    { id: "urgency", stage: "learn", title: "Creating a sense of urgency", blocks: [
      { t: "lead", html: "Creating a sense of urgency involves explaining why timely attention is warranted. Constructive urgency is grounded in relevant evidence and a shared mission rather than fear, exaggerated predictions, or pressure to adopt every new tool." },
      { t: "flow", label: "Evidence-based urgency", items: [
        ["Evidence", "Document local need"],
        ["Relevance", "Link to student outcomes"],
        ["Empathy", "Recognize concerns"],
        ["Shared purpose", "Invite faculty agency"]
      ] },
      { t: "h2", text: "Evidence that can establish relevance" },
      { t: "list", items: [
        "Employer and advisory-board feedback on workforce skills.",
        "Student and faculty surveys on current tool use and training gaps.",
        "Examples of existing instructional challenges that may benefit from AI support.",
        "Baseline student-success, course-completion, or accessibility measures."
      ] },
      { t: "h2", text: "Communicating without creating fear" },
      { t: "p", html: "An effective message should explain what is known, what remains uncertain, and how the institution will protect academic values. It should distinguish a call to develop literacy from a demand for universal adoption." },
      { t: "callout", html: "<p><strong>Example:</strong> “As AI tools become more common in professional practice, our college can prepare students to evaluate and use these technologies responsibly. Faculty expertise will determine where AI strengthens instruction and where other approaches remain preferable.”</p>" },
      { t: "table", caption: "Stakeholder perspectives", head: ["Stakeholder", "Possible concern", "Constructive response"], rows: [
        ["Faculty", "Time, autonomy, workload", "Flexible professional learning and faculty-led pilots"],
        ["Students", "Fairness, access, expectations", "Transparent course guidance and equitable support"],
        ["Leadership", "Cost, risk, accountability", "Evaluation criteria and milestone reporting"],
        ["Industry partners", "Workforce relevance", "Advisory input and skills mapping"]
      ] }
    ] },

    { id: "future", stage: "learn", title: "Looking ahead", blocks: [
      { t: "lead", html: "Strategic planning requires distinguishing near-term observable changes from longer-term uncertainties. Specific outcomes and timelines cannot be guaranteed." },
      { t: "h2", text: "What to watch" },
      { t: "cards", items: [
        { h: "Near-term developments", p: "More multimodal capabilities for text, images, audio, and video. Greater integration of AI features into productivity and learning platforms. Growing demand for workforce-relevant AI literacy and evaluation skills. Continued institutional experimentation and procurement review." },
        { h: "Long-term uncertainties", p: "Effects on independent reasoning, academic learning, and cognitive development. Future legal and governance approaches. Equity of technology access and faculty training. Changes to workforce roles and required professional competencies." }
      ] },
      { t: "p", html: "A sustainable strategy combines clear goals with scheduled reassessment. Technology decisions should be revisited as evidence, policy, accessibility standards, faculty needs, and industry requirements evolve." },
      { t: "callout", tone: "gold", html: "<p><strong>Planning principle:</strong> commit to educational outcomes and safety standards, not to a single product or prediction.</p>" }
    ] },

    { id: "evidence", stage: "play", game: "ef", title: "Game: Evidence or Forecast?", blocks: [
      { t: "lead", html: "Your Senate slides are full of claims from different places. Sort them before anyone asks where they came from." },
      { t: "game", name: "hunt", data: "sift" }
    ] },

    { id: "climb", stage: "play", game: "kc", title: "Game: Kotter's Climb", blocks: [
      { t: "lead", html: "Climb the eight steps in order, from urgency to lasting change. Choose what comes next at each step." },
      { t: "game", name: "climb", data: "kotter" }
    ] },

    { id: "rewrite", stage: "play", game: "ur", title: "Game: Urgency Rewrite", blocks: [
      { t: "lead", html: "A draft message is going out to faculty, and it runs on fear. Rebuild it using evidence, relevance, empathy, and shared purpose." },
      { t: "game", name: "forge", data: "rewrite" }
    ] },

    { id: "senate", stage: "play", game: "sq", title: "Game: The Senate Question", blocks: [
      { t: "lead", html: "It's your turn at the Faculty Senate. Choose an approach, make your case, and handle what comes next. Your choices shape how the meeting goes." },
      { t: "callout", html: "<p>This scenario is fictional and does not describe any real institution's governance or plans.</p>" },
      { t: "game", name: "branch", data: "senate" }
    ] },

    { id: "check", stage: "check", title: "Mission Check: From the AI Landscape to Institutional Leadership", blocks: [{ t: "check" }] },

    { id: "debrief", stage: "debrief", title: "Debrief: from the landscape to leadership", blocks: [
      { t: "status" },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW", html: "The Senate voted to start a small, faculty-led pilot. You gave them evidence, you were honest about what we don't know, and nobody felt threatened. That's leadership. Thank you, Champion." },
      { t: "callout", tone: "gold", html: "<p><strong>Lesson takeaway:</strong> sustainable institutional progress depends on connecting workforce and educational developments to an institution's mission, building faculty capacity, and guiding change with evidence, empathy, and adaptability.</p>" }
    ] },

    { id: "field", stage: "debrief", title: "Field work (optional bonus XP)", blocks: [
      { t: "lead", html: "These activities earn bonus XP on the honor system and never affect your grade." },
      { t: "activity", id: "j1", set: ["j1", "j2", "j3", "j4"], badge: "field5", h: "Local readiness snapshot", goal: "See where one area stands.", task: "Select one course, department, or institutional activity. Identify its AI-related opportunities, current practices, gaps, and stakeholders.", steps: ["Record at least two evidence sources.", "Identify one governance or privacy issue.", "Recommend a manageable next action with an evaluation measure."] },
      { t: "activity", id: "j2", set: ["j1", "j2", "j3", "j4"], badge: "field5", h: "Adoption-approach analysis", goal: "Compare approaches for a real situation.", task: "Compare the WAIT, BAN, SELF-GUIDED, and ORGANIZATION-WIDE approaches for a realistic use case at your institution.", steps: ["Describe the likely benefit and limitation of each.", "Explain which elements of coordinated adoption are warranted.", "Avoid assuming all faculty must integrate AI into teaching."] },
      { t: "activity", id: "j3", set: ["j1", "j2", "j3", "j4"], badge: "field5", h: "Evidence-based urgency statement", goal: "Make a case without fear.", task: "Develop a 150-200 word rationale for a faculty-led AI literacy or instructional innovation initiative.", steps: ["Use one appropriately qualified workforce or educational evidence point.", "Connect it to a local instructional or student-success need.", "Acknowledge one meaningful concern or uncertainty.", "Propose a low-risk first step."] },
      { t: "activity", id: "j4", set: ["j1", "j2", "j3", "j4"], badge: "field5", h: "First-stage change plan", goal: "Start a plan you could really use.", task: "Use Kotter's first three steps to outline an institutional change concept.", steps: ["Define urgency and supporting evidence.", "Identify a representative guiding coalition.", "Draft a concise vision and one measurable pilot goal."] },
      { t: "callout", html: "<p><strong>Suggested deliverable:</strong> a one-page AI Readiness and Change Brief that includes the local need, available evidence, stakeholder concerns, one feasible first step, and a measure of success. This is a suggested practice activity, not a required assignment.</p>" },
      { t: "h2", text: "Reflection notes" },
      { t: "p", html: "These stay in this browser only. They are never sent to your LMS, and you can download a copy." },
      { t: "reflect", items: [
        { id: "v1", q: "Which implementation barrier is most salient in your discipline: policy, professional learning, cognitive concerns, access, or technology evaluation?" },
        { id: "v2", q: "What could faculty members do to address that barrier without weakening student agency?" },
        { id: "v3", q: "Which institutional stakeholders should contribute to a coherent response?" },
        { id: "v4", q: "What could be learned from a small pilot before broader implementation?" }
      ] }
    ] },

    { id: "refs", stage: "debrief", title: "Resources and references", blocks: [
      { t: "p", html: "These references retain the original terminology in publication titles. Data points and interpretations reflect the historical period of their cited reports." },
      { t: "h2", text: "Additional study resources" },
      { t: "list", items: [
        "Kotter: " + link("https://www.kotterinc.com/methodology/8-steps/", "The 8 Steps for Leading Change (opens in a new tab)"),
        "Stanford: " + link("https://hai.stanford.edu/ai-index/2025-ai-index-report", "AI Index 2025 (opens in a new tab)"),
        "World Economic Forum: " + link("https://www.weforum.org/publications/the-future-of-jobs-report-2025/", "Future of Jobs 2025 (opens in a new tab)"),
        "UNESCO: " + link("https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research", "Guidance for Generative AI in Education and Research (opens in a new tab)"),
        "Stanford: " + link("https://hai.stanford.edu/ai-index/2026-ai-index-report", "AI Index 2026 (opens in a new tab)")
      ] },
      { t: "h2", text: "References" },
      { t: "refs", items: [
        "AI for Education. (2026). <em>The SEE framework: A practical guide to building generative AI literacy</em>. " + link("https://www.aiforeducation.io/the-see-framework-for-generative-ai-literacy"),
        "Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö., &amp; Mariman, R. (2024). <em>Generative AI can harm learning</em>. Wharton School research paper. " + link("https://doi.org/10.2139/ssrn.4895486"),
        "Baytas, C., &amp; Ruediger, D. (2025). <em>Making AI generative for higher education: Adoption and challenges among instructors and researchers</em>. Ithaka S+R. " + link("https://doi.org/10.18665/sr.322677"),
        "Arnold &amp; Porter. (2026, October 13). <em>What's in a name? Executive order directs agencies to say \u201cSuper Intelligence,\u201d not \u201cartificial intelligence\u201d</em>. " + link("https://www.arnoldporter.com/en/perspectives/blogs/enforcement-edge/2026/10/whats-in-a-name"),
        "EDUCAUSE. (2025). <em>2025 EDUCAUSE Horizon Report: Teaching and Learning Edition</em>. " + link("https://library.educause.edu/-/media/files/library/2025/5/2025hrteachinglearning.pdf"),
        "Exec. Order No. 14434, 91 Fed. Reg. 63129 (October 2, 2026). <em>Inaugurating the era of super intelligence</em>. " + link("https://www.govinfo.gov/content/pkg/FR-2026-10-02/html/2026-20321.htm"),
        "Future of Privacy Forum. (2026). <em>The AI Act implementation timeline: What changes under the AI Omnibus?</em> " + link("https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus/"),
        "Higher Education Policy Institute. (2025). <em>Student generative AI survey 2025</em>. " + link("https://www.hepi.ac.uk/2025/02/26/student-generative-ai-survey-2025/"),
        "Korst, J., Puntoni, S., &amp; Purk, M. (2024). <em>AI and the future of work: 2024 report</em>. University of Pennsylvania, Wharton. " + link("https://ai.wharton.upenn.edu/wp-content/uploads/2024/11/AI-Report_Full-Report.pdf"),
        "Kosmyna, N., et al. (2025). <em>Your brain on ChatGPT: Accumulation of cognitive debt when using an AI assistant for essay writing task</em>. Research preprint. " + link("https://arxiv.org/abs/2506.08872"),
        "Kotter. (2025). <em>The 8 steps for leading change</em>. " + link("https://www.kotterinc.com/methodology/8-steps/"),
        "Maslej, N., et al. (2025). <em>The AI Index 2025 annual report</em>. Stanford Institute for Human-Centered Artificial Intelligence. " + link("https://hai.stanford.edu/ai-index/2025-ai-index-report"),
        "Nyaaba, M., &amp; Zhai, X. (2024). Generative AI professional development needs for teacher educators. <em>Journal of AI, 8</em>(1), 1-13. " + link("https://doi.org/10.61969/jai.1385915"),
        "Pietsch, M., &amp; Mah, D. (2024). Leading the AI transformation in schools: It starts with a digital mindset. <em>Educational Technology Research and Development</em>. " + link("https://doi.org/10.1007/s11423-024-10439-w"),
        "Reis-Andersson, J. (2024). Leading the digitalisation process in K-12 schools: The school leaders' perspective. <em>Education and Information Technologies, 29</em>, 2585-2603. " + link("https://doi.org/10.1007/s10639-023-11935-x"),
        "Singla, A., Sukharevsky, A., Yee, L., Chui, M., &amp; Hall, B. (2025). <em>The state of AI: How organizations are rewiring to capture value</em>. McKinsey &amp; Company. " + link("https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai"),
        "Stanford Institute for Human-Centered Artificial Intelligence. (2026). <em>The 2026 AI Index report</em>. " + link("https://hai.stanford.edu/ai-index/2026-ai-index-report"),
        "Stephenson, R., &amp; Armstrong, C. (2026). <em>Student generative AI survey 2026</em> (HEPI Report 199). Higher Education Policy Institute. " + link("https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/"),
        "U.S. Department of Justice. (2026). Extension of compliance dates for nondiscrimination on the basis of disability; Accessibility of web information and services of state and local government entities. <em>Federal Register, 91</em>, 20902-20912. " + link("https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm"),
        "UNESCO. (2023). <em>Guidance for generative AI in education and research</em>. " + link("https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research"),
        "World Economic Forum. (2025). <em>The future of jobs report 2025</em>. " + link("https://www.weforum.org/publications/the-future-of-jobs-report-2025/")
      ] },
      { t: "h2", text: "Generative AI use acknowledgment" },
      { t: "p", html: "This module was developed under faculty direction with assistance from generative AI tools (OpenAI's ChatGPT and Anthropic's Claude) for drafting, organization, and programming. Faculty retain responsibility for technical accuracy, instructional design, and institutional compliance." }
    ] }
  ];

  Object.assign(COURSE.glossary, {
    landscape: ["AI landscape", "The changing environment of computational capabilities, users, institutional practices, workforce expectations, and policy."],
    policyLandscape: ["Policy landscape", "The set of applicable laws, institutional policies, sector guidelines, and emerging governance expectations."],
    guideline: ["Guideline", "Recommended practices that support judgment and consistency; not necessarily binding policy."],
    policy: ["Policy", "An institutionally adopted rule or principle that establishes responsibilities or requirements."],
    procedure: ["Procedure", "Documented steps for carrying out a policy or a defined institutional process."],
    change: ["Change leadership", "The process of building shared understanding, participation, and capacity for organizational change."],
    kotterModel: ["Kotter's eight-step model", "A structured change-management framework emphasizing urgency, coalitions, vision, action, short-term progress, and sustained institutional adoption."],
    learningPro: ["Professional learning", "Ongoing development of faculty and staff knowledge, skill, and judgment."]
  });

  /* Evidence or Forecast? Items 4, 6, and 7 are invented examples. */
  L.sift = {
    key: "ef", name: "Evidence or Forecast?", badge: "sifter", unit: "Claims", doneHead: "Claims sorted.",
    intro: "Label each claim. Reported evidence still has limits, so check its population and date before using it. Some claims below are invented examples of forecasts and marketing.",
    doneText: "You separated what was measured from what was predicted or promoted. Keep those lines clear in anything you present.",
    labels: [["evidence", "Reported evidence"], ["forecast", "Forecast"], ["claim", "Vendor claim"]],
    items: [
      { s: "Stanford's AI Index reported that organizations using AI rose from 55% in 2023 to 78% in 2024.", a: "evidence", hint: "Is this describing something that has already been measured?", why: "This reports past survey results. Note the year and how adoption was defined." },
      { s: "In a 2025 survey, 92% of UK undergraduates reported having used generative tools.", a: "evidence", hint: "Did someone measure this?", why: "It's reported data, but it reflects that population and shouldn't be generalized automatically to your institution." },
      { s: "The World Economic Forum anticipates extensive transformation of job tasks and skills by 2030.", a: "forecast", hint: "Is this about what has happened, or what may happen?", why: "This is a projection, not an observed outcome." },
      { s: "“Our AI tutor guarantees higher grades for every student.”", a: "claim", hint: "Who is saying this, and why?", why: "This is a promotional claim. Look for independent evidence." },
      { s: "Only about one-third of those surveyed reported receiving institutional AI training.", a: "evidence", hint: "Is this a measured result?", why: "This is reported survey evidence, tied to its own population and year." },
      { s: "A headline says AI will make every textbook obsolete within three years.", a: "forecast", hint: "Has this happened?", why: "This is a prediction, and specific timelines can't be guaranteed." },
      { s: "“Trusted by educators everywhere as the most advanced learning platform.”", a: "claim", hint: "Is there any data here at all?", why: "This is marketing language with no evidence behind it." }
    ]
  };

  L.kotter = {
    key: "kc", name: "Kotter's Climb", badge: "climber", doneHead: "You reached the top.",
    moral: "Skipping steps is a common way change efforts fail, because each step builds on the one before it.",
    steps: [
      ["Create urgency", "Demonstrate why purposeful change matters"],
      ["Build a coalition", "Engage credible faculty and operational partners"],
      ["Form a vision", "Define outcomes and guiding principles"],
      ["Enlist participants", "Invite broad, meaningful participation"],
      ["Remove barriers", "Address policy, training, and access needs"],
      ["Generate wins", "Document early, relevant improvements"],
      ["Sustain momentum", "Refine, expand, and evaluate"],
      ["Institute change", "Embed effective practices into normal systems"]
    ],
    hints: [
      "People first need a reason to act.",
      "Who will help lead this?",
      "The coalition needs a shared direction.",
      "With a vision in place, who else should join?",
      "What is getting in people's way?",
      "Now show early progress.",
      "Early wins need to be built on.",
      "Only one step is left."
    ]
  };

  L.rewrite = {
    key: "ur", name: "Urgency Rewrite", badge: "calm",
    words: { pick: "Which message do you want to rewrite?", soFar: "Your message so far", finish: "See the finished message", done: "Message rewritten", copy: "Copy message", again: "Rewrite another message" },
    moral: "The new message explains what is known, respects concerns, and invites people in. It calls for literacy, not universal adoption. Any data you use should be your own, checked and qualified.",
    parts: [
      { h: "Evidence", ask: "Which line documents a local need? (The data here is fictional.)" },
      { h: "Relevance", ask: "Which line links to student outcomes?" },
      { h: "Empathy", ask: "Which line recognizes concerns?" },
      { h: "Shared purpose", ask: "Which line invites faculty agency?" }
    ],
    briefs: [
      { label: "Department email", weak: "If we don't adopt AI immediately, our students will be left behind and our programs will become obsolete.", steps: [
        [["Our department survey found that most of our students already use AI tools, and few have had guidance.", 1, "This is local, specific, and tied to a real need."], ["Everyone knows AI is taking over.", 0, "This is a sweeping claim with no evidence."], ["Experts say half of all jobs will vanish soon.", 0, "This presents a forecast as fact, and it uses fear."]],
        [["Our advisory board says graduates need to evaluate these tools, which connects to our program outcomes.", 1, "This ties the need directly to students and the program."], ["Competing colleges are already ahead of us.", 0, "This relies on pressure, not student outcomes."], ["AI is the future.", 0, "This is too vague to connect to anything."]],
        [["We know time is short, and many of you have real concerns about workload and integrity.", 1, "This validates what people are actually feeling."], ["There's no reason to worry, so concerns aren't necessary.", 0, "This dismisses people rather than recognizing them."], ["Those who resist will be left behind.", 0, "This is a threat, not empathy."]],
        [["Faculty expertise will decide where AI helps. Let's start with one low-risk pilot together.", 1, "This gives people agency and a manageable first step."], ["Everyone must use AI in every course by fall.", 0, "This demands universal adoption instead of inviting participation."], ["Leadership has made its decision.", 0, "This shuts down shared purpose."]]
      ] },
      { label: "Workshop invitation", weak: "AI is coming for your job, so every instructor must attend this mandatory training.", steps: [
        [["In a recent campus poll, many faculty said they weren't sure what is allowed in their courses.", 1, "This names a real local gap."], ["AI will replace teachers within five years.", 0, "This is a fear-based prediction."], ["The newest tools are incredible.", 0, "This is enthusiasm, not evidence."]],
        [["Clearer guidance helps students know what's expected on their assignments.", 1, "This connects directly to student success."], ["This training looks good on a resume.", 0, "This isn't about student outcomes."], ["Everyone else is doing it.", 0, "This is pressure, not relevance."]],
        [["You may be skeptical, curious, or simply busy, and all of those are welcome here.", 1, "This recognizes different starting points."], ["If you're worried, you just need to get over it.", 0, "This dismisses concern."], ["Attendance will be tracked.", 0, "This signals pressure rather than understanding."]],
        [["Bring your own assignment, and we'll work through what fits your teaching.", 1, "This invites faculty agency and keeps decisions with faculty."], ["We'll tell you exactly how to use AI in your class.", 0, "This takes agency away."], ["Attendance is required, so please comply.", 0, "This relies on compliance rather than shared purpose."]]
      ] }
    ]
  };

  var evidenceChoices = [
    { t: "“In a 2025 survey of UK undergraduates, 92% reported using these tools. That may not match our campus, so let's gather our own data.”", best: 1, next: "concern", fb: "You used evidence, qualified it, and pointed to local data." },
    { t: "“Every single student is using AI to cheat.”", next: "concern", fb: "That's unsupported, and it's unfair to students." },
    { t: "“A vendor told me its tool raises grades by 40%.”", next: "concern", fb: "That's a promotional claim, not independent evidence." }
  ];
  L.senate = {
    key: "sq", name: "The Senate Question", badge: "senate", start: "approach", tally: "Strong calls", debrief: "Meeting debrief", sum: " decisions built understanding and trust.", okLabel: "Strong: ",
    moral: "Commit to educational outcomes and safety standards, not to a single product or prediction.",
    nodes: {
      approach: { step: "Step 1: Choose an approach", scene: "The Senate chair opens: “Students use AI in many of our programs, and every instructor handles it differently. What should we do?”", ask: "Which approach do you recommend?", choices: [
        { t: "ORGANIZATION-WIDE: coordinated guidance, training, engagement, and evaluation", best: 1, next: "evidence", fb: "This sets shared safeguards without requiring every course to use AI. It does need sustained coordination and investment, so be ready to say that." },
        { t: "WAIT: hold off until outside guidance matures", next: "evidence", fb: "Use may continue without shared expectations while you wait." },
        { t: "BAN: restrict the tools to limit immediate risk", next: "ban", fb: "This may be impractical, and it doesn't develop responsible use skills." },
        { t: "SELF-GUIDED: let each instructor experiment", next: "evidence", fb: "Resources and literacy can become uneven, and that's close to what the chair just described." }] },
      ban: { step: "Step 1: Choose an approach", scene: "A senator replies: “AI is already built into the software we use, and our programs are supposed to prepare students for the workforce. How would a ban work?”", ask: "How do you respond?", choices: [
        { t: "“That's fair. Let's aim for coordinated guidance with clear limits instead.”", best: 1, next: "evidence", fb: "Changing course in response to evidence builds credibility." },
        { t: "“We'll simply enforce it harder.”", next: "evidence", fb: "That doesn't answer the concern, and it doesn't build skills." }] },
      evidence: { step: "Step 2: Make the case", scene: "A senator asks, “What evidence do you have that this matters here?”", ask: "What do you say?", choices: evidenceChoices },
      concern: { step: "Step 3: Hear the concern", scene: "A long-time faculty member stands: “This is one more thing on my plate. And I don't want anyone telling me how to teach.”", ask: "How do you respond?", choices: [
        { t: "“That concern is real. AI use stays optional, with flexible learning and faculty-led pilots.”", best: 1, next: "coalition", fb: "This responds with empathy and protects faculty agency." },
        { t: "“Adapt or be left behind.”", next: "coalition", fb: "Fear and pressure erode trust." },
        { t: "“AI saves so much time that workload won't be an issue.”", next: "coalition", fb: "This dismisses the concern and overpromises." }] },
      coalition: { step: "Step 4: Build a coalition", scene: "The chair asks who should lead the next phase.", ask: "Who do you propose?", choices: [
        { t: "A representative group: faculty across disciplines, IT, accessibility, student services, and students", best: 1, next: "pilot", fb: "A credible coalition includes the people affected and the people who can help." },
        { t: "Only the faculty who already love AI", next: "pilot", fb: "Enthusiasts alone won't represent the institution's concerns." },
        { t: "A single administrator", next: "pilot", fb: "One person can't carry the participation that change requires." }] },
      pilot: { step: "Step 5: Pick a first step", scene: "The Senate is ready to act.", ask: "What do you recommend first?", choices: [
        { t: "A bounded, faculty-led pilot with clear goals and a way to measure results", best: 1, fb: "A small pilot produces real evidence and an early win." },
        { t: "A campus-wide purchase based on a vendor demo", fb: "That spends money before you have evidence." },
        { t: "A committee with no goals or timeline", fb: "Without a goal or measure, you won't learn anything or show progress." }] }
    }
  };

  /* Question bank: "lo" is the outcome number. Each check draws evenly across outcomes. */
  L.bank = [
    { lo: 1, q: "What is the difference between workforce adoption evidence and forecasts of future workforce change?", o: [
      ["Adoption evidence reports what was measured; forecasts project what may happen.", 1, "Avoid presenting projections as observed outcomes."],
      ["Forecasts are always more accurate.", 0, "Forecasts are projections, and outcomes can't be guaranteed."],
      ["They mean the same thing.", 0, "One reports past data, and the other projects the future."],
      ["Adoption evidence never has limits, because it comes from surveys of real organizations.", 0, "Surveys differ in populations, wording, and methods."]] },
    { lo: 1, q: "A report says 92% of surveyed UK undergraduates used generative tools. How should you use this at your institution?", o: [
      ["Cite it with its population and year, and don't assume it applies directly to your institution.", 1, "Results reflect that survey population and shouldn't be generalized automatically."],
      ["State that 92% of your students use AI.", 0, "That generalizes beyond the survey population."],
      ["Ignore it, because surveys are useless.", 0, "It can inform your thinking when properly qualified."],
      ["Assume the number is higher now, round it up, and present it as the rate for your students.", 0, "Don't adjust reported data without evidence."]] },
    { lo: 1, q: "Why shouldn't figures from different workforce reports be treated as identical metrics?", o: [
      ["Samples, wording, time periods, and methods differ.", 1, "Record the study year and compare with care."],
      ["Only one report can be correct.", 0, "They may all be valid, but they measure different things."],
      ["Reports are always written by vendors, so each one favors its own products.", 0, "Sources vary, and that isn't the reason."],
      ["Numbers don't matter.", 0, "They matter when interpreted carefully."]] },
    { lo: 2, q: "Why might institution-wide guidance matter even when AI use remains optional in individual courses?", o: [
      ["It sets shared safeguards and support so individual decisions are informed.", 1, "A coordinated approach does not require every course to use AI."],
      ["It forces all faculty to adopt AI, even in courses where it has no clear purpose.", 0, "Coordination does not require universal use."],
      ["It removes faculty choice.", 0, "It supports informed choice."],
      ["It only matters to IT.", 0, "It affects curriculum, policy, and professional learning."]] },
    { lo: 2, q: "How do policy, procedure, and guideline differ?", o: [
      ["A policy sets requirements, a procedure documents steps, and a guideline recommends practice.", 1, "These documents serve different institutional functions."],
      ["They are interchangeable.", 0, "They should not be treated as interchangeable."],
      ["A guideline is always binding.", 0, "Guidelines are not necessarily binding policy."],
      ["A procedure is a suggestion.", 0, "A procedure documents the steps for carrying out a policy or process."]] },
    { lo: 2, q: "What are the limits of relying on vendor marketing when evaluating AI educational technology?", o: [
      ["Promotional claims aren't independent evidence, and product features don't remove model limitations.", 1, "Distinguish marketing from peer-reviewed or independent evaluations."],
      ["Vendors are never truthful.", 0, "The point is to seek independent evidence."],
      ["Marketing proves a tool works.", 0, "Marketing isn't evidence of educational value."],
      ["There are no limits if the demo is good and the vendor can share success stories from other colleges.", 0, "A bounded pilot provides stronger evidence than a demonstration."]] },
    { lo: 3, q: "Why should research about cognitive impacts be interpreted cautiously?", o: [
      ["The evidence is still emerging, and findings may depend on students, tasks, and tools.", 1, "It does not support conclusions that AI invariably helps or harms learning."],
      ["The research proves AI causes permanent harm.", 0, "Early studies should not be read as proof of universal or permanent harm."],
      ["The research proves AI always improves learning, so caution applies only to how it is purchased.", 0, "The evidence doesn't support that conclusion either."],
      ["Learning can't be studied.", 0, "It can, and the evidence base is developing."]] },
    { lo: 3, q: "What does preprint status tell you about Kosmyna et al. (2025)?", o: [
      ["It circulated before formal peer review, so its findings should be read with care.", 1, "It raises questions about cognitive engagement but doesn't prove universal or permanent harm."],
      ["It proves permanent cognitive harm, because preprints report only the strongest findings.", 0, "The study should not be interpreted that way."],
      ["It has been retracted.", 0, "Preprint status doesn't mean retraction."],
      ["It can be ignored.", 0, "It contributes to an emerging evidence base."]] },
    { lo: 3, q: "Which instructional safeguard responds to concerns about over-reliance?", o: [
      ["Require independent reasoning or initial drafts where learning objectives demand it.", 1, "Safeguards keep student thinking central."],
      ["Let AI complete drafts so students can focus on grades and spend less time on early thinking.", 0, "That substitutes for student thinking."],
      ["Assess only the final product.", 0, "Process can matter as well."],
      ["Ban all feedback.", 0, "Feedback can support learning when used well."]] },
    { lo: 4, q: "What is the purpose of Kotter's first step, creating urgency?", o: [
      ["To explain why timely attention is warranted, using evidence and shared mission.", 1, "Constructive urgency is not based on fear or exaggerated predictions."],
      ["To frighten people into acting.", 0, "Urgency should not rely on fear."],
      ["To buy a tool quickly.", 0, "Urgency isn't about pressure to adopt every new tool."],
      ["To finish the change right away.", 0, "It's the first of eight steps."]] },
    { lo: 4, q: "Which step comes right after building a coalition?", o: [
      ["Form a vision", 1, "The coalition defines outcomes and guiding principles."],
      ["Institute change", 0, "That's the final step."],
      ["Generate wins", 0, "That comes after people are engaged and barriers are addressed."],
      ["Sustain momentum", 0, "That comes later."]] },
    { lo: 4, q: "Why use a human-centered change model for AI adoption?", o: [
      ["Participation, trust, and communication influence whether change takes hold.", 1, "Tools alone don't solve implementation barriers."],
      ["It makes the technology work better by tuning tools to each department's technical needs.", 0, "The model addresses people and organizations, not technical performance."],
      ["It removes the need for evidence.", 0, "It encourages incremental evidence of progress."],
      ["It guarantees quick results.", 0, "It favors incremental progress, not immediate transformation."]] },
    { lo: 5, q: "Which opening best makes an evidence-based case without relying on fear?", o: [
      ["“Our survey shows students need guidance. Faculty expertise will decide where AI helps, and we can start small.”", 1, "This has local evidence, agency, and a manageable step."],
      ["“Adopt AI now or become obsolete.”", 0, "That relies on fear."],
      ["“Everyone must use AI by fall.”", 0, "That demands universal adoption."],
      ["“Experts say all teaching will be automated within a decade, so we need to move now before we are left behind for good.”", 0, "That's an exaggerated prediction."]] },
    { lo: 5, q: "What evidence would justify a small AI pilot in a course?", o: [
      ["A defined local need, such as advisory-board feedback, survey data, or baseline success measures", 1, "These establish relevance and give you a way to measure results."],
      ["A vendor demo alone", 0, "Demonstrations aren't independent evidence."],
      ["A viral social media post", 0, "That isn't evidence of local need."],
      ["The fact that a tool is new", 0, "Novelty isn't a reason."]] },
    { lo: 5, q: "A faculty member worries about workload and autonomy. What is a constructive response?", o: [
      ["Offer flexible professional learning and faculty-led pilots.", 1, "This addresses the concern and keeps agency with faculty."],
      ["Tell them AI will solve their workload, so there is nothing for them to worry about.", 0, "That overpromises and dismisses the concern."],
      ["Require immediate compliance.", 0, "That undermines trust."],
      ["Leave them out of planning.", 0, "Stakeholders should be part of the response."]] }
  ];
})();
