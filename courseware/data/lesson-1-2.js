/* Lesson 1.2 content. Instructional text adapted from the author's original Canvas lessons.
   Story characters, the vendor terms, and the tabletop are fictional and exist only for practice. */
(function () {
  var L = COURSE.lessons[1];
  L.minutes = 55;
  L.badge = "vault";
  L.revisit = "Revisit “Recognizing PII” and “Deepfakes and incident response.”";
  L.outcomes = [
    "Explain the SEE framework and the three domains of safe generative AI use.",
    "Distinguish direct identifiers, indirect identifiers, biometric information, and protected student-record information.",
    "Evaluate a tool's data collection, storage, use, vendor terms, and approval status before instructional adoption.",
    "Identify and mitigate bias, misinformation, deepfake content, and harmful generated material.",
    "Describe institutional responses to synthetic-media incidents and potential student well-being risks.",
    "Develop a practical safe-use checklist for a course or faculty project."
  ];

  var link = function (u, t) { return "<a href=\"" + u + "\" target=\"_blank\" rel=\"noopener\">" + (t || u) + "</a>"; };

  L.pages = [
    { id: "briefing", stage: "briefing", title: "Mission briefing: Safe Use of Generative AI", blocks: [
      { t: "lead", html: "Safe use of generative AI requires coordinated attention to information security, generated-content risks, and human well-being. Those responsibilities go well beyond knowing how to use a tool." },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW",
        html: "Two things landed on my desk today. One instructor wants to upload ten student essays to a public chatbot for rubric feedback. And someone asked what we'd do if a fake recording of a colleague ever went around. I need you to know where the lines are before either of these becomes a real problem." },
      { t: "h2", text: "What you will do" },
      { t: "list", items: [
        "<strong>Learn</strong> the SEE framework and how to protect data, content, and people.",
        "<strong>Play</strong> three games: sort data by risk, find the trouble in vendor terms, and run a synthetic-media tabletop.",
        "<strong>Prove it</strong> in a six-question Mission Check, one question for each learning outcome.",
        "<strong>Debrief</strong> with a safe-use checklist and optional field activities for bonus XP."
      ] },
      { t: "outcomes" },
      { t: "callout", tone: "gold", html: "<p><strong>Time:</strong> about 55 minutes, plus optional field activities. <strong>To clear this mission:</strong> view every Learn page, finish all three games, and score at least 80% on the Mission Check. Retake it as often as you like; your best score counts.</p><p><strong>Content note:</strong> this lesson discusses deepfakes, harassment, and harm involving chatbots, in general terms.</p>" }
    ] },

    { id: "see", stage: "learn", title: "The SEE framework", blocks: [
      { t: "lead", html: "The SEE Framework, developed by AI for Education (2026), provides a structured approach to generative AI literacy through three interconnected dimensions: Safe, Ethical, and Effective use." },
      { t: "h2", text: "Three complementary questions" },
      { t: "cards", items: [
        { h: "Safe", p: "Can the system be used without exposing data, creating unacceptable content risks, or harming well-being?" },
        { h: "Ethical", p: "Is the use fair, transparent, respectful of rights, and consistent with academic integrity?" },
        { h: "Effective", p: "Does the use meaningfully advance learning outcomes, accessibility, productivity, or institutional goals?" }
      ] },
      { t: "p", html: "The three dimensions complement each other in responsible technology adoption. Examine an application through all three lenses before integrating it into a course or institutional workflow. This lesson focuses on Safe; Lessons 1.3 and 1.4 take up Ethical and Effective." },
      { t: "h2", text: "Three domains of safe use" },
      { t: "cards", items: [
        { h: "Protect data", p: "Confidentiality, privacy law, vendor evaluation, access control, and retention." },
        { h: "Protect content", p: "Bias, false claims, synthetic media, harmful content, and response procedures." },
        { h: "Protect people", p: "Digital well-being, healthy boundaries, support services, and human connection." }
      ] },
      { t: "h2", text: "A faculty example: student writing feedback" },
      { t: "p", html: "A faculty member wants an AI chatbot to provide personalized feedback on student essays. The idea could be effective, but it raises safety questions about student identification, essay storage, disclosure of academic records, and content errors. It raises ethical questions concerning transparency and student agency." },
      { t: "callout", html: "<p><strong>A safer design</strong> might use a properly approved service with required agreements, minimize or de-identify inputs, require faculty review of generated feedback, and communicate expectations to students.</p>" }
    ] },

    { id: "laws", stage: "learn", title: "Privacy rules that shape AI use", blocks: [
      { t: "lead", html: "Privacy protection begins with recognizing which information is being shared, which rules govern it, and what an external platform may do with it. Not every consumer AI application offers the controls needed for educational records." },
      { t: "h2", text: "Most relevant to U.S. colleges" },
      { t: "cards", items: [
        { h: "FERPA", p: "The Family Educational Rights and Privacy Act governs access to and disclosure of education records at institutions receiving applicable federal funds. At the postsecondary level, FERPA rights generally transfer to the eligible student. A legitimate educational interest is part of a defined school-official exception; it is not blanket permission to share records with any service." },
        { h: "GDPR", p: "The EU General Data Protection Regulation may apply based on the scope of data processing and territorial provisions, not simply because an EU citizen's data is present." }
      ] },
      { t: "h2", text: "Context-dependent" },
      { t: "cards", items: [
        { h: "PPRA", p: "The Protection of Pupil Rights Amendment addresses certain sensitive surveys and related student protections. Requirements depend on the institution, funding, and activity, and its K-12 relevance should not be assumed to apply the same way to every college activity." },
        { h: "COPPA", p: "The Children's Online Privacy Protection Act addresses collection of personal information online from children under 13. Colleges may still encounter it through outreach or youth programs." },
        { h: "CIPA", p: "The Children's Internet Protection Act sets conditions for certain schools and libraries receiving specified E-Rate discounts. It is not a general privacy statute applying to every college classroom." },
        { h: "EU AI Act and Australian frameworks", p: "International risk-management and privacy regimes are useful comparative references. Their direct applicability to a U.S. college depends on particular activities and legal context." }
      ] },
      { t: "callout", tone: "gold", html: "<p><strong>Institutional application:</strong> interpret laws and vendor obligations with your institution's designated privacy, IT, procurement, and legal teams. The summaries above are instructional context, not legal determinations.</p>" }
    ] },

    { id: "pii", stage: "learn", title: "Recognizing PII", blocks: [
      { t: "lead", html: "Higher education faculty regularly handle student work, feedback, enrollment information, accessibility-related materials, and sometimes research or institutional data. The convenience of an AI platform does not authorize uploading protected information into it." },
      { t: "terms", items: ["pii", "direct", "indirect", "biometric", "minimization"] },
      { t: "h2", text: "Removing a name is not enough" },
      { t: "p", html: "A rare combination of enrollment, assignment topic, employment history, location, and instructor feedback may enable identification even if the name has been removed." },
      { t: "callout", html: "<p><strong>Faculty example:</strong> a student essay copied into a chatbot may contain a name, references to an identifiable workplace, unique personal events, or instructor annotations. Removing a name alone does not necessarily make the text anonymous.</p>" },
      { t: "h2", text: "Classify data before upload" },
      { t: "cards", items: [
        { h: "Restricted", p: "Student records, individual grades, sensitive identifiers, and confidential work: do not submit to an unapproved service." },
        { h: "Review required", p: "De-identified work samples, internal reports, and voice or images: assess re-identification and applicable policy." },
        { h: "Generally lower risk", p: "Public course descriptions, faculty-written examples, and published open resources: still verify licensing and accuracy." }
      ] }
    ] },

    { id: "vetting", stage: "learn", title: "Evaluating AI tools before adoption", blocks: [
      { t: "lead", html: "Safe AI adoption requires a structured review that extends beyond product demonstrations and convenience. Reassess existing vendors when new generative functionality or revised data practices are introduced." },
      { t: "h2", text: "What a provider may collect" },
      { t: "p", html: "Depending on the platform and configuration, a provider may collect prompts, model responses, account information, usage statistics, diagnostic logs, uploaded files, or feedback. Processing may involve subcontractors or data centers in more than one jurisdiction." },
      { t: "p", html: "Before adopting a product, determine whether it retains inputs, uses them to improve models, makes them accessible to administrators, shares them with subprocessors, or deletes them on request. Evaluate contractual commitments instead of assuming that settings in a consumer account provide institutional protections." },
      { t: "callout", html: "<p><strong>A reported case:</strong> reporting raised concerns about data handling for Los Angeles Unified School District's former “Ed” chatbot (Keierleber, 2024). It illustrates why organizations should examine external data flows; the reported case should not be generalized to every provider.</p>" },
      { t: "h2", text: "Faculty tool-vetting workflow" },
      { t: "flow", label: "Faculty tool-vetting workflow", items: [
        ["Define the need", "Document instructional purpose, users, data required, and expected benefit."],
        ["Map the data", "Classify records, prompts, files, identities, storage, and vendor sharing."],
        ["Review controls", "Check terms, consent, retention, security, accessibility, and age constraints."],
        ["Obtain approval", "Follow your institution's review, procurement, privacy, and IT processes."],
        ["Pilot and monitor", "Use approved data, check outputs, document incidents, and reevaluate changes."]
      ] },
      { t: "h2", text: "Vendor review checklist" },
      { t: "list", items: [
        "<strong>Purpose and necessity:</strong> Does the service solve a defined instructional problem, and can the task be completed using less sensitive data?",
        "<strong>Data processing:</strong> What information is collected, retained, transmitted, or used for training?",
        "<strong>Protection:</strong> What encryption, access controls, administrative settings, contractual commitments, and breach notification measures exist?",
        "<strong>Vendor and subprocessors:</strong> Where is data processed, and what third parties receive it?",
        "<strong>Student considerations:</strong> Are eligibility, age restrictions, accessibility, and alternative participation arrangements appropriate?",
        "<strong>Terms and changes:</strong> Do updates alter rights to inputs or outputs, privacy practices, or the institution's control?",
        "<strong>Review and accountability:</strong> Who approves the tool, maintains records, responds to incidents, and periodically reassesses risk?"
      ] }
    ] },

    { id: "bias", stage: "learn", title: "Bias and misinformation", blocks: [
      { t: "lead", html: "The safety of AI-assisted educational materials depends on more than data handling. Generated text and media may be incorrect, one-sided, inappropriate, or misleading. Human review is needed before using consequential outputs with students." },
      { t: "h2", text: "Reviewing for bias" },
      { t: "p", html: "Models may reproduce stereotypes or uneven representation learned from training data or reinforced by design and prompting. In one example, a broadly worded video prompt about physicians at a conference was followed by a more explicitly representative prompt. The example demonstrates how prompt constraints can change generated depictions; it does not demonstrate that any particular output is statistically representative or unbiased." },
      { t: "numbered", items: [
        "Inspect generated case studies, images, examples, and evaluation criteria for stereotypes and omissions.",
        "Compare representations with reliable disciplinary evidence where relevant.",
        "Use more specific prompts when legitimate educational goals require contextual accuracy or broader representation.",
        "Ask faculty or other qualified reviewers to approve material before distribution.",
        "Document and report recurrent problems so prompts, tools, or instructional practices can be improved."
      ] },
      { t: "video", id: "UG_X_7g63rY", title: "How I'm fighting bias in algorithms", by: "Joy Buolamwini, TED", length: "8 minutes 44 seconds",
        summary: "A researcher describes how biased training data can make facial analysis systems fail for some people, and argues for more inclusive practices. The talk is from 2017, but the concept still applies." },
      { t: "h2", text: "Misinformation and disinformation" },
      { t: "terms", items: ["misinformation", "disinformation"] },
      { t: "p", html: "Misinformation may arise when an AI model generates a confident but inaccurate claim, citation, event description, or technical instruction. Disinformation refers to intentional deception, including material produced or disseminated using generative tools." },
      { t: "p", html: "The World Economic Forum's 2024 Global Risks Report ranked misinformation and disinformation as the leading perceived risk over the following two years. This is a dated survey-based risk assessment, not a permanent global ranking." },
      { t: "h2", text: "The four-question content review" },
      { t: "cards", items: [
        { h: "Accurate?", p: "Can claims, citations, dates, and technical details be verified?" },
        { h: "Representative?", p: "Are stereotypes, omissions, or unsupported demographic assumptions present?" },
        { h: "Appropriate?", p: "Does the content fit learners, discipline, course objectives, and institutional policy?" },
        { h: "Disclosed?", p: "Is synthetic or AI-assisted content labeled when appropriate?" }
      ] }
    ] },

    { id: "deepfakes", stage: "learn", title: "Deepfakes and incident response", blocks: [
      { t: "lead", html: "Synthetic media can depict a person saying or doing something that did not occur. It may be used for impersonation, harassment, fraud, reputational damage, or deliberate misinformation. Educational institutions should plan for these risks before an incident occurs." },
      { t: "terms", items: ["deepfake"] },
      { t: "p", html: "The underlying technology has legitimate creative applications, but fabricated representations can undermine trust or cause harm. Reporting on nonconsensual synthetic sexual imagery and a 2024 Pennsylvania school-district controversy involving deepfake materials highlights the need for reporting channels and support for those affected (Das, 2025; Government Technology, 2024)." },
      { t: "callout", tone: "gold", html: "<p><strong>Your eyes are not enough.</strong> Visual inspection alone is not a reliable way to authenticate synthetic content. Evidence preservation, provenance checks, platform reports, and designated institutional investigators may all be relevant.</p>" },
      { t: "h2", text: "A faculty-level response flow" },
      { t: "flow", label: "Synthetic-media incident response", items: [
        ["Recognize", "Identify suspected impersonation, harmful content, or manipulated media."],
        ["Preserve", "Retain relevant evidence according to institutional procedures without redistributing harmful material."],
        ["Report", "Use your institution's safety, IT security, student conduct, or other designated channels."],
        ["Support", "Protect privacy and refer affected students or staff to appropriate support resources."],
        ["Review", "Document lessons learned and revise safeguards with responsible offices."]
      ] },
      { t: "h2", text: "Coordinating a response" },
      { t: "p", html: "Institutional response may involve technology services, campus safety, student conduct, privacy or legal personnel, accessibility services, and counseling resources. Faculty should not independently investigate alleged misconduct by circulating potentially harmful synthetic material." },
      { t: "p", html: "Clear procedures should address who receives reports, how evidence is protected, who communicates with affected individuals, how material is removed or restricted when possible, and how recurrence is prevented." },
      { t: "callout", html: "<p><strong>Scope note:</strong> this sequence is an instructional planning framework, not a claim about any institution's official incident-response policy. Refer incidents to the institution's approved channels.</p>" }
    ] },

    { id: "wellbeing", stage: "learn", title: "Healthy human-AI relationships", blocks: [
      { t: "callout", tone: "gold", html: "<p><strong>Content note:</strong> this page refers to harm involving chatbots, in general terms. If you or someone you know may be in crisis, call or text <strong>988</strong>, the Suicide &amp; Crisis Lifeline, at any time. In immediate danger, call 911. Students can also contact their campus counseling services.</p>" },
      { t: "lead", html: "Conversational AI systems may feel highly responsive, affirming, or emotionally engaging. Their apparent social qualities can be useful in limited instructional settings but also raise questions about overreliance, artificial intimacy, and substitution for human support." },
      { t: "terms", items: ["intimacy", "sycophancy"] },
      { t: "p", html: "A 2025 Common Sense Media survey describes substantial experimentation with AI companions among teenagers. Those statistics pertain to teens and should not be treated as estimates for adult college students." },
      { t: "p", html: "The U.S. Surgeon General's 2023 advisory on loneliness emphasized the importance of human social connection. For higher education, this supports preserving faculty advising, peer relationships, counseling, and other human-centered services as AI tools become more common." },
      { t: "p", html: "Reports describe concerning examples of unsafe chatbot interactions with vulnerable teenagers, and a 2024 lawsuit alleges harm associated with a companion chatbot (Limehouse, 2024). These examples warrant caution, while particular causal claims in litigation should not be treated as established findings." },
      { t: "h2", text: "Practical boundaries" },
      { t: "list", items: [
        "Describe AI interactions accurately: generated replies may sound empathetic without constituting professional counseling.",
        "Avoid designing course activities that require intimate personal disclosure to external platforms.",
        "Maintain meaningful routes to faculty, peers, advisors, and support services.",
        "Encourage students to notice excessive dependence on automated reassurance or companionship.",
        "Escalate immediate safety concerns through authorized institutional channels."
      ] },
      { t: "h2", text: "A human-centered use continuum" },
      { t: "cards", items: [
        { h: "Appropriate support", p: "Drafting questions, practicing concepts, and seeking general study explanations." },
        { h: "Review carefully", p: "Personalized feedback, sensitive student conversations, and emotionally loaded role-play." },
        { h: "Do not substitute", p: "Clinical counseling, crisis intervention, formal disciplinary decisions, or human relationships." }
      ] }
    ] },

    { id: "safeguards", stage: "learn", title: "Institutional safeguards", blocks: [
      { t: "lead", html: "Sustainable safe use depends on repeatable processes rather than an isolated list of prohibitions. Coordinated safeguards span technology, pedagogy, policy, and student support." },
      { t: "p", html: "Safe adoption calls for cooperation among faculty, instructional design, information technology, legal or compliance personnel, student services, and procurement. The intended result is informed innovation with documented safeguards, rather than unrestricted experimentation or blanket avoidance." },
      { t: "h2", text: "Seven-part safe AI implementation plan" },
      { t: "numbered", items: [
        "Build a cross-functional review process involving IT, privacy and legal support, procurement, instructional specialists, and appropriate student services.",
        "Publish data-sharing boundaries explaining which educational records and other information may or may not be submitted to each approved tool.",
        "Reassess existing vendors when generative features, subprocessors, or terms change.",
        "Require human review for accuracy, bias, accessibility, appropriateness, and instructional alignment.",
        "Create incident reporting procedures for synthetic impersonation, harassment, harmful output, and information-security events.",
        "Promote healthy use through faculty development and visible referrals to human support services.",
        "Measure and update practices through documented feedback, incidents, tool review, and periodic policy revision."
      ] },
      { t: "h2", text: "The safe-use decision rule" },
      { t: "cards", items: [
        { h: "Data", p: "Is sharing the input authorized and adequately protected?" },
        { h: "Output", p: "Is the generated result verified, appropriate, and reviewed?" },
        { h: "People", p: "Does the activity protect student agency, dignity, and access to human help?" }
      ] }
    ] },

    { id: "upload", stage: "play", game: "ul", title: "Game: Upload or Hold?", blocks: [
      { t: "lead", html: "An instructor is clearing out a folder before trying a new public chatbot. Classify each item before anything gets uploaded." },
      { t: "game", name: "hunt", data: "sort" }
    ] },

    { id: "vendor", stage: "play", game: "vc", title: "Game: Vendor Check", blocks: [
      { t: "lead", html: "A sales rep says their new tool is “fully secure.” Read the fine print and find what your review team needs to question." },
      { t: "game", name: "hunt", data: "vendor" }
    ] },

    { id: "tabletop", stage: "play", game: "tt", title: "Game: The Audio Clip tabletop", blocks: [
      { t: "lead", html: "A realistic fabricated audio recording of a faculty member is circulating among students. Work through the incident one decision at a time. Your choices shape what happens next." },
      { t: "callout", html: "<p>This scenario is fictional, and it is a planning exercise, not an official incident-response policy.</p>" },
      { t: "game", name: "branch", data: "tabletop" }
    ] },

    { id: "check", stage: "check", title: "Mission Check: Safe Use of Generative AI", blocks: [{ t: "check" }] },

    { id: "debrief", stage: "debrief", title: "Debrief: your safe-use checklist", blocks: [
      { t: "status" },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW", html: "This is what I needed. The essays stay out of that chatbot, and we now know who to call if a fake clip ever surfaces. I'm sharing your checklist with the department." },
      { t: "p", html: "Safe generative AI use in higher education addresses three linked responsibilities: protecting information, reducing risks in generated content, and preserving human well-being. Responsible application depends on systematic tool review, careful data handling, qualified faculty oversight, documented incident pathways, and institutional cooperation." },
      { t: "h2", text: "Faculty safe-use checklist" },
      { t: "list", items: [
        "The proposed AI use has a defined educational purpose.",
        "Input information is permitted and appropriately minimized.",
        "Tool approval and vendor processing conditions have been checked.",
        "Generated content will be reviewed for accuracy and bias.",
        "Student communications and disclosure expectations are clear.",
        "Reporting and support pathways are identifiable."
      ] },
      { t: "callout", html: "<p><strong>Project idea:</strong> you can develop a concise Safe-Use Addendum for an AI-related curriculum design, professional-development activity, or tool evaluation. It can include data classification, approval status, output review, student communication, accessibility, and escalation steps. This is a suggested learning artifact, not a required submission.</p>" }
    ] },

    { id: "field", stage: "debrief", title: "Field work (optional bonus XP)", blocks: [
      { t: "lead", html: "Use public, synthetic, or properly authorized materials. Do not upload protected student information for these exercises. They earn bonus XP on the honor system and never affect your grade." },
      { t: "activity", id: "g1", set: ["g1", "g2", "g3"], badge: "field2", h: "Privacy risk analysis", goal: "Find the risks in a real-world request.", scenario: "An instructor wants to upload ten student essays and ask a public chatbot to evaluate them against a rubric.", steps: ["Identify direct and indirect identifiers that could appear in the documents.", "Explain what would need to be confirmed about the tool's approval and data handling.", "Design an alternative workflow that minimizes identifiable data and preserves faculty review."] },
      { t: "activity", id: "g2", set: ["g1", "g2", "g3"], badge: "field2", h: "Bias review and prompt revision", goal: "Review and revise a generated visual.", scenario: "A generated visual for a career-development module depicts all executives in one demographic group and all entry-level assistants in another.", steps: ["Identify representation assumptions that require examination.", "Propose a revised prompt that is aligned with the instructional purpose and available evidence.", "Establish two faculty review criteria before the visual is distributed."] },
      { t: "activity", id: "g3", set: ["g1", "g2", "g3"], badge: "field2", h: "Preliminary terms-of-service analysis", goal: "Screen a public or suitably redacted document.", prompt: "Analyze the following publicly available terms of service for a higher education institution. Summarize provisions concerning data retention, model training, third-party sharing, deletion, security, and user rights. Classify possible issues as high, medium, or low priority; quote the relevant clauses; identify missing information; and propose three questions for institutional IT or legal review. Do not infer protections that are not stated.", check: "Generated analysis is a screening aid, not contract review or legal advice. Confirm quotations and conclusions against the original terms and obtain any required institutional approvals." },
      { t: "h2", text: "Reflection notes" },
      { t: "p", html: "These stay in this browser only. They are never sent to your LMS, and you can download a copy." },
      { t: "reflect", items: [
        { id: "s1", q: "Which data-handling risks are most relevant to a course or workflow currently under consideration?" },
        { id: "s2", q: "How should generated content be reviewed for misinformation and bias before student use?" },
        { id: "s3", q: "What signs of overreliance on conversational systems could warrant referral to human support?" },
        { id: "s4", q: "What concrete safeguard should be incorporated into your AI project or professional development plan?" }
      ] }
    ] },

    { id: "refs", stage: "debrief", title: "Resources and references", blocks: [
      { t: "p", html: "Selected references preserve original source titles and terminology." },
      { t: "h2", text: "Official and professional resources" },
      { t: "list", items: [
        "U.S. Department of Education: " + link("https://studentprivacy.ed.gov/", "Protecting Student Privacy (opens in a new tab)"),
        "Federal Trade Commission: " + link("https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa", "Children's Online Privacy Protection Rule (opens in a new tab)"),
        "Federal Communications Commission: " + link("https://www.fcc.gov/consumers/guides/childrens-internet-protection-act", "Children's Internet Protection Act (opens in a new tab)"),
        "Student Privacy Compass: " + link("https://studentprivacycompass.org/state-laws/", "State Student Privacy Laws (opens in a new tab)"),
        "Office of the Australian Information Commissioner: " + link("https://www.oaic.gov.au/privacy/australian-privacy-principles", "Australian Privacy Principles (opens in a new tab)"),
        "Common Sense Media: " + link("https://www.commonsensemedia.org/", "website (opens in a new tab)"),
        "Northern Michigan University: " + link("https://nmu.edu/ctl/understanding-ferpa-context-generative-ai-guide-faculty", "Understanding FERPA in the context of generative AI (opens in a new tab)"),
        "MIT Media Lab: " + link("https://detectfakes.media.mit.edu/", "Detect Fakes, a real-or-fake experiment (opens in a new tab)")
      ] },
      { t: "h2", text: "References" },
      { t: "refs", items: [
        "AI for Education. (2026). <em>The SEE framework: A practical guide to building generative AI literacy</em>. " + link("https://www.aiforeducation.io/the-see-framework-for-generative-ai-literacy"),
        "Australian Government Department of Education. (2023). <em>Australian framework for generative artificial intelligence in schools</em>. " + link("https://www.education.gov.au/schooling/resources/australian-framework-generative-artificial-intelligence-ai-schools"),
        "Das, S. (2025, January 12). “Would love to see her faked”: The dark world of sexual deepfakes, and the women fighting back. <em>The Guardian</em>. " + link("https://www.theguardian.com/technology/2025/jan/12/would-love-to-see-her-faked-the-dark-world-of-sexual-deepfakes-and-the-women-fighting-back"),
        "Federal Communications Commission. (2019). <em>Children's Internet Protection Act (CIPA)</em>. " + link("https://www.fcc.gov/consumers/guides/childrens-internet-protection-act"),
        "Federal Trade Commission. (2023). <em>Children's Online Privacy Protection Rule (COPPA)</em>. " + link("https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa"),
        "Government Technology. (2024, November 14). <em>Parents to sue Pennsylvania school district over deepfakes</em>. " + link("https://www.govtech.com/education/k-12/parents-to-sue-pennsylvania-school-district-over-deepfakes"),
        "Keierleber, M. (2024, July 1). Whistleblower: L.A. schools' chatbot misused student data as tech co. crumbled. <em>The 74</em>. " + link("https://www.the74million.org/article/whistleblower-l-a-schools-chatbot-misused-student-data-as-tech-co-crumbled/"),
        "Limehouse, J. L. (2024, October 23). Mother sues tech company after “Game of Thrones” AI chatbot allegedly drove son to suicide. <em>USA Today</em>. " + link("https://www.usatoday.com/story/news/nation/2024/10/23/sewell-setzer-iii/75814524007/"),
        "Office of the Australian Information Commissioner. (2023). <em>Australian privacy principles</em>. " + link("https://www.oaic.gov.au/privacy/australian-privacy-principles"),
        "Office of the U.S. Surgeon General. (2023). <em>Our epidemic of loneliness and isolation: The U.S. Surgeon General's advisory on the healing effects of social connection and community</em>. " + link("https://www.hhs.gov/sites/default/files/surgeon-general-social-connection-advisory.pdf"),
        "South, T., et al. (2024). <em>A roadmap for end-to-end privacy and security in generative AI</em>. " + link("https://doi.org/10.21428/e4baedd9.9af67664"),
        "U.S. Department of Education. (n.d.). <em>What is FERPA?</em> " + link("https://studentprivacy.ed.gov/faq/what-ferpa"),
        "U.S. Department of Education. (n.d.). <em>What is the Protection of Pupil Rights Amendment (PPRA)?</em> " + link("https://studentprivacy.ed.gov/faq/what-protection-pupil-rights-amendment-ppra"),
        "World Economic Forum. (2024). <em>Global risks 2024: Disinformation tops global risks 2024 as environmental threats intensify</em>. " + link("https://www.weforum.org/press/2024/01/global-risks-report-2024-press-release/")
      ] },
      { t: "h2", text: "Generative AI use acknowledgment" },
      { t: "p", html: "This module was developed under faculty direction with assistance from generative AI tools (OpenAI's ChatGPT and Anthropic's Claude) for drafting, organization, and programming. Faculty retain responsibility for technical accuracy, instructional design, and institutional compliance." }
    ] }
  ];

  Object.assign(COURSE.glossary, {
    pii: ["Personally Identifiable Information (PII)", "Information that identifies an individual directly or makes identification reasonably possible when combined with other available information."],
    direct: ["Direct identifier", "An explicit identifier such as a name, student ID, or Social Security number."],
    indirect: ["Indirect identifier", "Information such as a specific course, location, unusual experience, or combination of attributes that can identify a person in context."],
    biometric: ["Biometric information", "Physiological or behavioral information such as facial characteristics, fingerprints, or voice patterns that may support identification."],
    minimization: ["Data minimization", "Limiting collection, sharing, and retention to information necessary for an authorized purpose."],
    tos: ["Vendor terms of service", "Contractual terms governing use of a platform, sometimes including data processing, retention, and account restrictions."],
    misinformation: ["Misinformation", "False or inaccurate information, irrespective of whether its creator intended to deceive."],
    disinformation: ["Disinformation", "False or misleading information deliberately presented to deceive."],
    deepfake: ["Deepfake", "Synthetic or manipulated audio, image, or video depicting a person or event in a misleadingly realistic manner."],
    intimacy: ["Artificial intimacy", "A perceived emotional or relational connection with a conversational system."],
    sycophancy: ["Sycophancy", "A tendency to provide excessive agreement, praise, or affirmation at the expense of accuracy or useful challenge."]
  });

  /* Upload or Hold? Classes come from the lesson's data classification. */
  L.sort = {
    key: "ul", name: "Upload or Hold?", badge: "sorter", unit: "Items", doneHead: "Folder sorted.",
    intro: "Label each item using the three classes from “Recognizing PII.”",
    doneText: "Every item is classified. Remember that the lower-risk class still needs a check for licensing and accuracy.",
    labels: [["restricted", "Restricted"], ["review", "Review required"], ["lower", "Generally lower risk"]],
    items: [
      { s: "A spreadsheet of section grades with student names", a: "restricted", hint: "Would this tell someone how an identified student performed?", why: "Individual grades tied to names are student records. Do not submit them to an unapproved service." },
      { s: "Your public course description from the catalog", a: "lower", hint: "Is this already public?", why: "Public material is lower risk, though you should still verify accuracy." },
      { s: "A student essay with the name removed, describing the student's unusual workplace", a: "review", hint: "Could someone still work out who wrote this?", why: "De-identified work needs review, because unique details can still identify a person." },
      { s: "A practice problem you wrote yourself", a: "lower", hint: "Who wrote this, and does it contain student data?", why: "Faculty-written examples are generally lower risk." },
      { s: "A letter describing a student's accommodations", a: "restricted", hint: "How sensitive is this about an identified person?", why: "This is sensitive, identifiable information and belongs in the restricted class." },
      { s: "An internal department planning report", a: "review", hint: "It isn't student data, but is it public?", why: "Internal reports need review against policy before upload." },
      { s: "A recording of students giving oral presentations", a: "review", hint: "What kind of identifier is a voice?", why: "Voice and images can identify people, so they need review." },
      { s: "An openly licensed journal article", a: "lower", hint: "Is this published and open?", why: "Published open resources are lower risk. Still check the license." },
      { s: "A list of student ID numbers for a lab section", a: "restricted", hint: "Which kind of identifier is a student ID?", why: "Student IDs are direct identifiers." }
    ]
  };

  /* Vendor Check: fictional terms for a fictional product. */
  L.vendor = {
    key: "vc", name: "Vendor Check", badge: "vendor", unit: "Clauses", doneHead: "Review complete.",
    intro: "<strong>Terms of service for Sample EdTool (fictional).</strong> Three clauses are reassuring, and four need questions. Label each one. Even a good clause still needs confirming in the actual contract.",
    doneText: "You flagged what your institution's review team would need to ask about. A real review also involves IT, privacy, procurement, and legal staff.",
    labels: [["ok", "Looks fine"], ["training", "Model training"], ["sharing", "Data sharing"], ["retention", "Retention"], ["changes", "Changing terms"]],
    items: [
      { s: "All data is encrypted in transit and at rest.", a: "ok", hint: "Is this a protection or a risk?", why: "This is a positive control. Confirm it during review." },
      { s: "We may use your prompts and uploads to improve our models.", a: "training", hint: "What might happen to what you enter?", why: "Inputs could be used for training. Ask whether this can be disabled by contract." },
      { s: "We may share data with partners and subprocessors, which may be located outside the United States.", a: "sharing", hint: "Who else receives the data, and where?", why: "Third parties and cross-border processing complicate compliance and access control." },
      { s: "You retain ownership of the content you upload.", a: "ok", hint: "Does this favor you or the vendor?", why: "This favors the institution, though it doesn't answer how content is used." },
      { s: "We keep user content indefinitely unless the account is closed.", a: "retention", hint: "How long does the data stay?", why: "Indefinite storage conflicts with limiting retention to what is needed." },
      { s: "We may update these terms at any time, and continued use means you accept them.", a: "changes", hint: "What if this changes after you adopt the tool?", why: "Terms can change after approval, which is why vendors need reassessment." },
      { s: "Institution administrators can export or delete their data on request.", a: "ok", hint: "Does this give you more control?", why: "Deletion and export rights are useful controls to confirm." }
    ]
  };

  /* The Audio Clip: follows Recognize, Preserve, Report, Support, Review. */
  var report = [
    { t: "Contact the appropriate campus channels, such as campus safety, IT security, or student conduct, and share what you know.", best: 1, next: "support", fb: "Designated offices can protect evidence and coordinate a response." },
    { t: "Investigate it yourself: compare the voice to old lectures and question students.", next: "support", fb: "Faculty should not independently investigate alleged misconduct. This risks spreading harm and compromising the response." },
    { t: "Post a warning on your social media so people stop sharing it.", next: "support", fb: "Public posts can amplify the clip and prejudge the facts." }
  ];
  L.tabletop = {
    key: "tt", name: "The Audio Clip", badge: "steady", start: "recognize",
    moral: "The pattern to remember: Recognize, Preserve, Report, Support, Review. Don't spread it, don't investigate alone, don't prejudge, and take care of people.",
    nodes: {
      recognize: { step: "Step 1: Recognize", scene: "After class, a student stops you: “There's a clip going around our group chat. It sounds like Professor Lee saying awful things about students. Is it real?”", ask: "What do you do first?", choices: [
        { t: "Say you can't judge it, ask where they saw it, and ask them not to pass it on.", best: 1, next: "preserve", fb: "You took the concern seriously without prejudging it or spreading it." },
        { t: "Tell them it's obviously fake, because Professor Lee would never say that.", next: "preserve", fb: "You can't know that. Listening alone is not a reliable way to authenticate audio, and this prejudges the facts." },
        { t: "Ask them to send it so you can listen and decide.", next: "preserve", fb: "That spreads potentially harmful material and doesn't help authenticate it." }] },
      preserve: { step: "Step 2: Preserve", scene: "You now know the clip is in a student group chat and started circulating this morning.", ask: "What is your next move?", choices: [
        { t: "Write down what you know: where it appeared, when, and who raised it, without forwarding the clip.", best: 1, next: "report", fb: "That preserves what is needed without redistributing the material." },
        { t: "Forward the link to the department email list to warn everyone.", next: "reportSpread", fb: "Now more people have the clip, and the harm has grown." },
        { t: "Wait a few days to see if it dies down.", next: "report", fb: "Delay gives the clip time to spread and makes evidence harder to preserve." }] },
      report: { step: "Step 3: Report", scene: "You have your notes, and you need to get this to the right people.", ask: "Who do you contact, and how?", choices: report },
      reportSpread: { step: "Step 3: Report", scene: "Several colleagues replied to all. The clip is now in staff inboxes, and Professor Lee has heard about it from a coworker.", ask: "The situation is bigger now. Who do you contact, and how?", choices: report },
      support: { step: "Step 4: Support", scene: "Professor Lee is shaken, and the student who told you is worried about being involved.", ask: "How do you respond?", choices: [
        { t: "Protect their privacy and refer them to the appropriate support resources.", best: 1, next: "communicate", fb: "People come first, and details stay limited to those who need them." },
        { t: "Explain the details at the next department meeting so everyone understands.", next: "communicate", fb: "This exposes the people involved. Communication belongs with the designated offices." },
        { t: "Tell Professor Lee to ignore it, since it will blow over.", next: "communicate", fb: "This dismisses real harm and offers no support." }] },
      communicate: { step: "Step 4: Support", scene: "Students ask about it at the start of your next class.", ask: "What do you say?", choices: [
        { t: "“It's been reported to the right offices. Please don't share it. Here is where you can get support.”", best: 1, next: "review", fb: "You gave guidance without prejudging facts or exposing anyone." },
        { t: "“It's fake, and whoever made it will be expelled.”", next: "review", fb: "You don't yet know the facts, and you can't promise an outcome." },
        { t: "Refuse to discuss it and start the lesson.", next: "review", fb: "Students are left without guidance on sharing or support." }] },
      review: { step: "Step 5: Review", scene: "Weeks later, the responsible offices close the matter.", ask: "What happens now?", choices: [
        { t: "Share lessons learned with responsible offices and help revise safeguards.", best: 1, fb: "Reviewing what happened helps prevent the next incident." },
        { t: "Move on; there's no need to revisit it.", fb: "Without a review, the same gaps remain for the next incident." }] }
    }
  };

  /* Question bank: "lo" is the outcome number, and each Mission Check draws one per outcome. */
  L.bank = [
    { lo: 1, q: "What are the three dimensions of the SEE model?", o: [
      ["Safe, Ethical, and Effective", 1, "These three lenses work together, and a use should pass all three."],
      ["Secure, Efficient, and Economical", 0, "Those are not the SEE dimensions. SEE stands for Safe, Ethical, and Effective."],
      ["Search, Evaluate, and Edit", 0, "Those are tasks, not the SEE dimensions."],
      ["Students, Educators, and Employers", 0, "Those are stakeholders. SEE stands for Safe, Ethical, and Effective."]] },
    { lo: 1, q: "A chatbot would give students helpful essay feedback, but using it means entering identifiable student work into a nonapproved service. How does SEE describe this use?", o: [
      ["Potentially effective, but unsafe", 1, "A use can be educationally valuable and still be unsafe, which is why all three lenses matter."],
      ["Safe, because it helps students", 0, "Helpfulness doesn't make it safe. Identifiable work would go to a nonapproved service."],
      ["Fine, as long as students agree in class", 0, "Informal agreement doesn't make a nonapproved service an appropriate place for student work."],
      ["Ethical but ineffective", 0, "The main problem described here is safety, and the feedback may well be effective."]] },
    { lo: 1, q: "Which of these are the three domains of safe AI use in this lesson?", o: [
      ["Protect data, protect content, protect people", 1, "Safety covers information, generated content, and human well-being."],
      ["Protect passwords, protect devices, protect networks", 0, "Those are general security topics, not this lesson's three domains."],
      ["Protect faculty, protect budgets, protect reputation", 0, "The domains are data, content, and people."],
      ["Protect models, protect vendors, protect prompts", 0, "The domains focus on data, content, and people."]] },
    { lo: 2, q: "A faculty member removes the name from an essay about a student's rare job at a small local business. Is the essay now anonymous?", o: [
      ["Not necessarily, because indirect identifiers can still reveal who wrote it.", 1, "Removing a name alone does not necessarily make text anonymous."],
      ["Yes, because the name was the only identifier.", 0, "A unique workplace or experience is an indirect identifier."],
      ["Yes, as long as the student ID is removed too, since that and the name are the only identifiers in an essay.", 0, "Indirect details can still identify the writer."],
      ["No, because essays can never be de-identified.", 0, "De-identified work is possible, but it needs review."]] },
    { lo: 2, q: "Which item is a direct identifier?", o: [
      ["A student ID number", 1, "Direct identifiers explicitly identify a person."],
      ["A specific course section", 0, "That is an indirect identifier, which can identify someone in context."],
      ["An unusual life experience", 0, "That is an indirect identifier."],
      ["A voice recording", 0, "That is biometric information."]] },
    { lo: 2, q: "Voice patterns and facial characteristics are examples of what?", o: [
      ["Biometric information", 1, "These physiological or behavioral traits may support identification, and they increase impersonation risk."],
      ["Direct identifiers only", 0, "They are classed as biometric information."],
      ["Public information", 0, "They can identify a person and need review."],
      ["Vendor terms", 0, "Vendor terms are contractual documents."]] },
    { lo: 3, q: "An EdTech tool you already use adds a generative AI feature. What should happen?", o: [
      ["Reassess it, because features, subprocessors, or terms may have changed.", 1, "Existing vendors need review when new generative functionality is introduced."],
      ["Nothing, since it was already approved.", 0, "Earlier approval may not cover new data practices."],
      ["Turn it on and watch for problems.", 0, "Review comes before use."],
      ["Stop using all EdTech.", 0, "A targeted reassessment is the right step."]] },
    { lo: 3, q: "Which step comes first in the faculty tool-vetting workflow?", o: [
      ["Define the need", 1, "Start with the instructional purpose, users, data required, and expected benefit."],
      ["Pilot and monitor", 0, "That is the last step, after approval."],
      ["Obtain approval", 0, "That comes after you define the need, map the data, and review controls."],
      ["Purchase the tool", 0, "Purchasing isn't part of the early workflow."]] },
    { lo: 3, q: "What should you rely on to confirm a platform's data protections?", o: [
      ["Contractual commitments, reviewed through your institution's processes", 1, "Don't assume that settings in a consumer account provide institutional protections."],
      ["A privacy setting in your personal account, as long as it is set to the strictest option", 0, "Consumer settings don't replace contractual commitments."],
      ["The vendor's sales demonstration", 0, "Review must extend beyond product demonstrations."],
      ["The tool's popularity", 0, "Popularity says nothing about data protection."]] },
    { lo: 4, q: "How do misinformation and disinformation differ?", o: [
      ["Disinformation is deliberately deceptive; misinformation is false regardless of intent.", 1, "Intent is the key difference."],
      ["Misinformation is always AI-generated.", 0, "Either one can involve AI or people."],
      ["Disinformation is always accurate.", 0, "Disinformation is false or misleading."],
      ["They mean the same thing.", 0, "The difference is intent."]] },
    { lo: 4, q: "Which four questions make up the content review?", o: [
      ["Accurate? Representative? Appropriate? Disclosed?", 1, "These four questions cover verification, fairness, fit, and labeling."],
      ["Fast? Cheap? New? Popular?", 0, "Those don't address content risk."],
      ["Who? What? When? Where?", 0, "Those are journalism basics, not this review."],
      ["Safe? Ethical? Effective? Approved?", 0, "The first three are SEE, not the content review."]] },
    { lo: 4, q: "How can you confirm that a suspicious video is a deepfake?", o: [
      ["Use preservation, provenance checks, platform reports, and designated investigators.", 1, "Visual inspection alone is not a reliable way to authenticate synthetic content."],
      ["Watch closely for unusual blinking, mismatched lighting, and other visual glitches that give fakes away.", 0, "Visual inspection alone is not reliable."],
      ["Ask a chatbot if it's real.", 0, "That isn't a reliable authentication method."],
      ["Share it widely and ask people what they think.", 0, "This spreads potentially harmful material."]] },
    { lo: 5, q: "A student shows you a suspected fake recording of a colleague. What should you avoid doing?", o: [
      ["Circulating it to investigate on your own", 1, "Faculty should not independently investigate alleged misconduct by circulating harmful synthetic material."],
      ["Using designated campus reporting channels", 0, "This is the right step, so it isn't something to avoid."],
      ["Noting where and when it appeared", 0, "Preserving details without redistributing the material is appropriate."],
      ["Referring the people affected to campus support services", 0, "Support is part of the response."]] },
    { lo: 5, q: "What is the correct order of the faculty-level response flow?", o: [
      ["Recognize, Preserve, Report, Support, Review", 1, "This keeps people and evidence protected."],
      ["Report, Review, Recognize, Support, Preserve", 0, "You have to recognize and preserve before you can report well."],
      ["Investigate, Announce, Delete, Move on", 0, "Those steps risk spreading harm and losing evidence."],
      ["Support, Delete, Report, Investigate", 0, "Evidence must be preserved, and faculty shouldn't investigate alone."]] },
    { lo: 5, q: "A student says they rely on a chatbot for emotional support. Which response fits this lesson?", o: [
      ["Explain that generated replies aren't counseling, and point them to human support.", 1, "Conversational systems do not substitute for qualified counseling or trusted relationships."],
      ["Tell them chatbots are as good as counselors.", 0, "They are not substitutes for qualified counseling."],
      ["Ask them to share the conversations with you so you can judge whether the advice is sound.", 0, "That invites disclosure rather than connecting them to support."],
      ["Ignore it, because it's a personal matter.", 0, "Students should get clear guidance on where to find human help."]] },
    { lo: 6, q: "Which item belongs on a faculty safe-use checklist?", o: [
      ["Input information is permitted and appropriately minimized.", 1, "This is one of the six checklist items."],
      ["The tool is the newest version available.", 0, "Newness isn't a safety criterion."],
      ["Students have been told not to ask questions.", 0, "Clear communication is what the checklist calls for."],
      ["Outputs need no review if the prompt was good and the tool is institutionally approved.", 0, "Generated content must be reviewed for accuracy and bias."]] },
    { lo: 6, q: "The safe-use decision rule asks about which three things?", o: [
      ["Data, output, and people", 1, "Is the input protected, is the output verified, and are people protected?"],
      ["Cost, speed, and quality", 0, "The rule focuses on data, output, and people."],
      ["Vendors, students, and grades", 0, "The rule focuses on data, output, and people."],
      ["Prompts, tokens, and models", 0, "Those are technical concepts from Lesson 1.1."]] },
    { lo: 6, q: "You're planning an AI activity for your course. What is the best first entry for your safe-use plan?", o: [
      ["A defined educational purpose for the AI use", 1, "The checklist starts with a clear purpose."],
      ["A list of the newest tools", 0, "Tools come after purpose."],
      ["A plan to skip student communication", 0, "Clear communication is part of the checklist."],
      ["A promise that the AI won't make mistakes", 0, "No one can make that promise, so review is required."]] }
  ];
})();
