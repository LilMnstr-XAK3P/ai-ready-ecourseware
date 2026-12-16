/* Lesson 1.1 content. Instructional text adapted from the author's original Canvas lessons.
   Story characters and sample documents are fictional and exist only for practice.
   Attaches pages and the question bank to the matching lesson in COURSE. */
(function () {
  var L = COURSE.lessons[0];
  L.minutes = 50;
  L.badge = "engine";
  L.revisit = "Revisit \u201cSix limits to plan around\u201d and \u201cHow an LLM produces a response.\u201d";
  L.outcomes = [
    "Define AI, machine learning, deep learning, and generative AI and explain their relationships.",
    "Describe how LLMs use training data, transformer architectures, tokens, and probabilistic generation.",
    "Identify generative AI systems and distinguish their capabilities.",
    "Analyze hallucinations, bias, knowledge limitations, and inconsistent reasoning.",
    "Evaluate applications in curriculum development, accessibility, instruction, and operations.",
    "Recognize the importance of human oversight and responsible use."
  ];

  L.pages = [
    { id: "briefing", stage: "briefing", title: "Mission briefing: Understanding Generative AI", blocks: [
      { t: "lead", html: "Before anyone relies on generative AI, they need to know what produced the output and where it can go wrong. This mission builds that foundation." },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW",
        html: "A colleague made a first-semester study handout with a chatbot, and it reads beautifully. They want it in every section by Monday. Before I sign off, can you find out how these tools produce text like this, and what might be wrong with it? I'm counting on you." },
      { t: "h2", text: "What you will do" },
      { t: "list", items: [
        "<strong>Learn</strong> where AI came from, how large language models (LLMs) work, what they can do, and where they fail.",
        "<strong>Test yourself against history</strong> by judging a Turing Test and chatting with an ELIZA-style program.",
        "<strong>Play</strong> two games: predict a model's next token, then audit the handout.",
        "<strong>Prove it</strong> in a six-question Mission Check, one question for each learning outcome.",
        "<strong>Debrief</strong> with optional field activities for bonus XP."
      ] },
      { t: "outcomes" },
      { t: "callout", tone: "gold", html: "<p><strong>Time:</strong> about 50 minutes, plus optional field activities. <strong>To clear this mission:</strong> view every Learn page, finish both games, and score at least 80% on the Mission Check. Retake it as often as you like; your best score counts.</p>" }
    ] },

    { id: "literacy", stage: "learn", title: "Why AI literacy matters", blocks: [
      { t: "lead", html: "Generative AI (GenAI) is a significant development in computing, with implications for higher education, workforce preparation, research, and institutional operations." },
      { t: "p", html: "AI literacy is increasingly important across academic disciplines as generative systems become embedded in productivity software, research environments, educational platforms, and workplaces. Faculty need an accurate understanding of these technologies to evaluate their use and prepare students for changing professional expectations." },
      { t: "h2", text: "What AI literacy gives you" },
      { t: "cards", items: [
        { h: "Technological literacy", p: "Understand concepts and address misconceptions." },
        { h: "Critical evaluation", p: "Examine the accuracy, reliability, and relevance of generated information." },
        { h: "Instructional innovation", p: "Identify meaningful AI-supported learning activities." },
        { h: "Responsible implementation", p: "Recognize privacy, integrity, accessibility, and ethical concerns." },
        { h: "Workforce alignment", p: "Prepare students to work with emerging technologies." },
        { h: "Institutional decisions", p: "Evaluate tools and professional-development strategies." }
      ] },
      { t: "callout", html: "<p><strong>Digital mindset.</strong> Effective integration depends on more than technical skills. An adaptable digital mindset helps educators evaluate evolving technologies without assuming that every new tool provides instructional value (Pietsch &amp; Mah, 2024).</p>" },
      { t: "quest", id: "myths" }
    ] },

    { id: "history", stage: "learn", title: "A brief history of AI", blocks: [
      { t: "lead", html: "Generative AI feels sudden, but it rests on more than 80 years of ideas, breakthroughs, and disappointments." },
      { t: "timeline" },
      { t: "callout", html: "<p><strong>The pattern to notice:</strong> bold predictions, real progress, and hard limits have repeated for decades. That history is a good reason to evaluate each new tool on evidence.</p>" }
    ] },

    { id: "turing", stage: "learn", title: "Can machines think? The Turing Test", blocks: [
      { t: "lead", html: "In 1950, Alan Turing replaced that hard question with a practical one: can a machine hold a text conversation well enough to pass for a person?" },
      { t: "h2", text: "You are the judge" },
      { t: "p", html: "In Turing's Imitation Game, a judge questions two hidden players by text. One is a person and one is a machine. Ask your questions, then make your call." },
      { t: "game", name: "imitation" },
      { t: "h2", text: "Talk to an ELIZA-style chatbot" },
      { t: "p", html: "Joseph Weizenbaum built ELIZA at MIT between 1964 and 1966. It has no understanding. It looks for keywords, swaps pronouns, and fills in a template. Some users still felt understood, a reaction now called the <strong>ELIZA effect</strong>." },
      { t: "game", name: "eliza" },
      { t: "h2", text: "What the test does and does not show" },
      { t: "cards", items: [
        { h: "Turing's prediction", p: "He expected that by about 2000, machines would fool an average judge 30% of the time in a five-minute conversation (Turing, 1950)." },
        { h: "A modern result", p: "In a 2025 study, GPT-4.5 with a humanlike persona prompt was judged to be the human 73% of the time. ELIZA managed 23% (Jones & Bergen, 2025)." },
        { h: "The objection", p: "Passing measures behavior, not comprehension. Philosopher John Searle argued in 1980 that a system could pass by following rules while understanding nothing." }
      ] },
      { t: "callout", tone: "gold", html: "<p><strong>Why this matters for your teaching:</strong> sounding human is not the same as understanding, knowing, or caring. Keep that in mind as you learn how LLMs work, and again in Lesson 1.2's discussion of artificial intimacy.</p>" }
    ] },

    { id: "terms", stage: "learn", title: "The core vocabulary", blocks: [
      { t: "lead", html: "These terms overlap, but they are not interchangeable. AI is the broad designation; generative AI refers specifically to systems that produce content in response to inputs." },
      { t: "terms", items: ["ai", "ml", "dl", "genai", "llm"] },
      { t: "callout", html: "<p><strong>What about \u201cSuper Intelligence\u201d?</strong> Under Executive Order 14434 (2026), the term Super Intelligence (SI) is used in certain federal contexts to refer to technologies traditionally described as artificial intelligence. For this course, AI and SI refer to the same category of technologies.</p><p>AI remains the established term in academic, scientific, and technical literature, and higher education institutions are not generally required to replace it, so this course continues to use AI. You should recognize both terms, while understanding that superintelligence may carry a distinct technical meaning in scientific research.</p>" },
      { t: "h2", text: "What makes generative AI different" },
      { t: "p", html: "AI also covers tools such as recommendation systems, navigation tools, fraud detection, and virtual assistants. Generative AI models learn statistical representations from data and use those relationships to produce content, rather than relying only on explicitly programmed rules." },
      { t: "p", html: "Outputs may include explanations, summaries, code, illustrations, audio, video, and structured documents. The public release of ChatGPT in November 2022 accelerated interest across educational and professional settings." },
      { t: "callout", html: "<p>Coherent or creative results do not imply human experience, independent judgment, or guaranteed factual correctness.</p>" },
      { t: "p", html: "LLMs are only one category of generative technology; other architectures specialize in images, audio, video, and related media." }
    ] },

    { id: "systems", stage: "learn", title: "AI systems and what they can do", blocks: [
      { t: "lead", html: "General-purpose platforms and specialized functions differ in their training, access requirements, and suitability for educational tasks." },
      { t: "h2", text: "General-purpose models" },
      { t: "list", items: [
        "<strong>ChatGPT (OpenAI):</strong> language generation, analysis, coding, and tool-enabled functions.",
        "<strong>Claude (Anthropic):</strong> text processing, analysis, and other knowledge tasks.",
        "<strong>Gemini (Google):</strong> language and multimodal applications.",
        "<strong>Llama (Meta):</strong> a model family adaptable to different deployment environments.",
        "<strong>Copilot (Microsoft):</strong> assistant experiences integrated with Microsoft applications.",
        "<strong>DeepSeek and Qwen:</strong> model families supporting language, code, and reasoning tasks."
      ] },
      { t: "p", html: "Platforms and model families are not the same category. Selection should consider output quality, institutional requirements, access, privacy, and accessibility." },
      { t: "h2", text: "Extended capabilities" },
      { t: "cards", items: [
        { h: "Web-enabled search", p: "Retrieves newer information beyond pretraining." },
        { h: "File analysis", p: "Extracts or organizes information from documents, spreadsheets, images, and other supported inputs." },
        { h: "Multistep research", p: "Finds and synthesizes sources across several steps." },
        { h: "Reasoning-oriented configurations", p: "Devote additional computation to complex analytical tasks." },
        { h: "Multimodal tools", p: "Accept or generate text, image, audio, video, and other formats." }
      ] },
      { t: "callout", tone: "gold", html: "<p>Neither search nor file analysis guarantees correctness; results still require validation. Actual performance and availability depend on the platform and configuration.</p>" },
      { t: "h2", text: "Explore further" },
      { t: "tools", ids: ["images"] },
      { t: "quest", id: "agents" }
    ] },

    { id: "llm", stage: "learn", title: "How an LLM produces a response", blocks: [
      { t: "lead", html: "LLMs use learned numerical relationships to process prompts and generate token sequences. This process explains both their apparent fluency and their important limitations." },
      { t: "h2", text: "From prompt to response" },
      { t: "walk", label: "Step-through", steps: [
        { h: "Training happens first", p: "Models are trained on large datasets that may include publicly available, licensed, or specially created materials. Training adjusts numerical parameters to capture patterns and relationships. A trained model is not simply a searchable copy of every source document." },
        { h: "Tokenization splits the input", p: "Inputs are divided into tokens such as words, word fragments, punctuation, or other units. These become numerical representations the model processes. Tokenization affects context limits, processing costs, and some multilingual performance characteristics.",
          tokens: ["Explain", " network", " segment", "ation", " simply"], note: "Illustrative split. Real tokenizers vary by model." },
        { h: "Attention weighs context", p: "Many LLMs use a transformer, a neural-network architecture. Attention mechanisms assess relationships among tokens in context, enabling the model to process linguistic connections across a sequence." },
        { h: "The model estimates the next token", p: "Autoregressive LLMs estimate likely subsequent tokens based on prior context." },
        { h: "Add a token and repeat", p: "The model adds a selected token to the sequence, then repeats the process. Coherent text can emerge from this process, but fluency does not prove accuracy." }
      ] },
      { t: "video", id: "LPZh9BOjkQs", title: "Large Language Models explained briefly", by: "3Blue1Brown", length: "7 minutes 58 seconds",
        summary: "An animated explanation of an LLM as a mathematical function that predicts what word comes next, and of how its internal values are learned through training rather than written by hand." },
      { t: "h2", text: "Explore further" },
      { t: "tools", ids: ["learn"] },
      { t: "quest", id: "tokens" },
      { t: "quest", id: "predict" }
    ] },

    { id: "prompts", stage: "learn", title: "What a prompt does", blocks: [
      { t: "lead", html: "A prompt may contain a question, task instructions, examples, relevant context, constraints, or formatting expectations." },
      { t: "p", html: "Specifying the audience, learning objective, disciplinary context, and desired output structure often improves practical relevance." },
      { t: "h2", text: "Compare two prompts" },
      { t: "compare", before: "Explain cybersecurity", after: "Explain network segmentation to first-semester community college students using a concrete example and a three-question knowledge check." },
      { t: "callout", html: "<p>Strong prompting supports relevance but does not remove the need for review. Lesson 1.4 returns to prompt design in depth.</p>" },
      { t: "h2", text: "Try a prompt builder" },
      { t: "tools", ids: ["module"] },
      { t: "quest", id: "context" }
    ] },

    { id: "limits", stage: "learn", title: "Six limits to plan around", blocks: [
      { t: "lead", html: "Generated material should be evaluated before academic or operational use." },
      { t: "h2", text: "What can go wrong, and what to do about it" },
      { t: "cards", items: [
        { h: "Hallucinations", p: "Outputs containing fabricated, inaccurate, or unsupported information, such as nonexistent journal articles, invented legal cases, incorrect quotations, broken citations, or plausible but incorrect technical guidance.", imp: "Verify references, calculations, technical steps, assessment items, and consequential claims against reliable primary sources. Fabricated legal citations illustrate the risks of unverified output (Mauran, 2025; Zeff, 2025)." },
        { h: "Algorithmic bias", p: "Training data and model design may reproduce social stereotypes, uneven representation, or systematic distortions. Research has identified biased demographic portrayals in image generation (Luccioni et al., 2023).", imp: "Review generated examples, images, feedback, and student-facing materials for fairness, accuracy, and appropriateness." },
        { h: "Knowledge cutoffs", p: "Pretraining may omit recently published research, standards, software changes, cybersecurity developments, and institutional policies. Search tools can supplement training data but do not guarantee reliable results.", imp: "Confirm time-sensitive content with current, authoritative references." },
        { h: "Math and logic errors", p: "Models can make numerical errors, introduce faulty assumptions, contradict themselves, or overlook missing information.", imp: "Reasoning-oriented systems and computational tools can help but still require verification." },
        { h: "Language and culture", p: "Training coverage differs across languages and dialects, affecting output quality and sometimes tokenization costs (Held et al., 2023; Qin et al., 2024).", imp: "These issues matter in a linguistically diverse college environment." },
        { h: "Privacy and confidentiality", p: "Cloud-based systems may process submitted information externally.", imp: "Do not enter confidential institutional documents, student records, protected personal data, or restricted information unless specifically authorized under your institution's policies and contractual protections." }
      ] }
    ] },

    { id: "uses", stage: "learn", title: "Using generative AI responsibly in higher education", blocks: [
      { t: "lead", html: "The value of generative AI depends on alignment with pedagogical objectives, discipline-specific standards, and appropriate review." },
      { t: "h2", text: "Where it can help" },
      { t: "cards", items: [
        { h: "Language-based tasks", p: "Drafting instructional materials, summarizing lengthy reports, generating study questions, explaining complex topics at different levels, and organizing modules or lessons. Faculty should verify disciplinary accuracy, academic rigor, and alignment with learning outcomes." },
        { h: "Creativity and innovation", p: "Brainstorming, case studies, examples, laboratory scenarios, practice exercises, and differentiated explanations. Usefulness depends on faculty expertise and thoughtful instructional design rather than novelty alone." },
        { h: "Multimodal content", p: "Analyzing diagrams, producing visual explanations, assisting with audio materials, and converting information between formats, as in research on MindScratch (Chen et al., 2024)." },
        { h: "Accessibility and learning support", p: "Text-to-speech, speech-to-text, automatic captioning, translation, and image descriptions (Hollingsworth, 2024). Generated accessibility resources require human review; automated captions and descriptions may be incomplete or inaccurate." },
        { h: "Administrative work", p: "Routine communications, meeting summaries, planning documents, and information organization. Appropriate use depends on confidentiality, technical reliability, institutional approval, and human oversight." }
      ] },
      { t: "h2", text: "Tools that can help students" },
      { t: "p", html: "These examples support planning, focus, and confidence. Try them, share them, or use them as models. Review any tool yourself before recommending it, and check that its use fits your institution's guidance." },
      { t: "tools", ids: ["time", "three", "confidence", "goblin"] },
      { t: "h2", text: "Six core principles" },
      { t: "numbered", items: [
        "<strong>Accuracy:</strong> Verify factual claims, sources, calculations, and technical procedures.",
        "<strong>Transparency:</strong> Follow institutional disclosure expectations.",
        "<strong>Privacy:</strong> Protect confidential and personally identifiable information.",
        "<strong>Accessibility:</strong> Evaluate instructional material for usability.",
        "<strong>Academic integrity:</strong> Match permitted AI use to assessment objectives and policies.",
        "<strong>Human oversight:</strong> Retain faculty responsibility for instruction and evaluation."
      ] },
      { t: "callout", html: "<p>The goal is not to maximize use of AI; it is to identify applications that demonstrably advance student learning, workforce preparation, and institutional improvement while preserving academic quality.</p>" }
    ] },

    { id: "nexttoken", stage: "play", game: "nt", title: "Game: Next Token", blocks: [
      { t: "lead", html: "You are the model. A colleague has asked for a research citation. Pick the token you think comes next, and watch what the process builds." },
      { t: "game", name: "nextToken" }
    ] },

    { id: "hunt", stage: "play", game: "hh", title: "Game: Hallucination Hunt", blocks: [
      { t: "lead", html: "Here is the handout Dr. Who asked about. Audit each sentence before it reaches students." },
      { t: "game", name: "hunt" }
    ] },

    { id: "check", stage: "check", title: "Mission Check: Understanding Generative AI", blocks: [
      { t: "check" }
    ] },

    { id: "debrief", stage: "debrief", title: "Debrief: what you can tell Dr. Who", blocks: [
      { t: "status" },
      { t: "memo", from: "Dr. Who", role: "Department Chair (fictional)", initials: "DW", html: "Thanks for auditing that handout. We're holding it until a faculty member fixes and verifies it. That review step stays with us, not with the tool." },
      { t: "h2", text: "Key takeaways" },
      { t: "list", items: [
        "Generative models produce plausible content; they do not automatically verify truth.",
        "Platform capabilities vary across model families and configurations.",
        "Strong prompting supports relevance but does not remove the need for review.",
        "Faculty retain responsibility for academic quality, privacy, and student learning.",
        "AI literacy prepares faculty for later lessons on prompting, integration, and discipline-specific design."
      ] }
    ] },

    { id: "field", stage: "debrief", title: "Field work (optional bonus XP)", blocks: [
      { t: "lead", html: "Try these in an institutionally approved tool, using nonconfidential materials only. They earn bonus XP on the honor system and never affect your grade." },
      { t: "activity", id: "f1", h: "Instructional content development", goal: "Evaluate structured instructional content generation.", prompt: "Develop an outline for a 20-minute introductory lesson on Artificial Intelligence in your practice subject area. Include measurable learning outcomes, a lecture outline, an interactive activity, and a formative assessment. Identify areas requiring faculty subject-matter review.", check: "Examine outcome alignment and identify omissions or technical inaccuracies." },
      { t: "activity", id: "f2", h: "Instructional innovation", goal: "Explore discipline-relevant teaching ideas.", prompt: "Identify 3 potential applications of generative AI that could enhance teaching and learning in a community college course. Include student engagement, differentiation, formative assessment, and hands-on learning. Describe one benefit and one limitation for each.", check: "Identify realistic, educationally meaningful uses." },
      { t: "activity", id: "f3", h: "Multimodal analysis", goal: "Examine visual interpretation capability. Upload a nonconfidential diagram or chart to an approved platform that supports image analysis.", prompt: "Analyze the uploaded instructional diagram. Identify major components, explain their relationships, and provide a concise description for students encountering the topic for the first time. Identify any elements you cannot interpret confidently.", check: "Compare against the original resource and identify errors." },
      { t: "activity", id: "f4", h: "Accessibility evaluation", goal: "Explore assistance with accessibility review. Select a sample nonconfidential document.", prompt: "Review the uploaded instructional document for potential accessibility barriers. Present findings in a table with: Document Element, Potential Barrier, Educational Impact, and Recommended Improvement. Distinguish observable issues from items requiring manual verification.", check: "Determine which suggestions are useful and what still requires formal testing." },
      { t: "h2", text: "Reflection notes" },
      { t: "p", html: "These stay in this browser only. They are never sent to your LMS, and you can download a copy." },
      { t: "reflect", items: [
        { id: "r1", q: "Which limitations of generative AI are most concerning within your discipline? How could they affect student learning, instructional quality, or professional practice?" },
        { id: "r2", q: "Identify two or three generative AI capabilities that could support teaching, learning, or curriculum development. Explain their educational value." },
        { id: "r3", q: "How could foundational knowledge of generative AI influence instructional design, assessment, or preparation for a technology-enabled workforce?" },
        { id: "r4", q: "What safeguards would be needed before implementing a generative AI activity in an existing course?" }
      ] }
    ] },

    { id: "refs", stage: "debrief", title: "Resources and references", blocks: [
      { t: "p", html: "Published source titles preserve their original wording for scholarly accuracy." },
      { t: "h2", text: "Further learning" },
      { t: "list", items: [
        "<strong>AI for Education:</strong> <em>Essential Guide to AI for Educators</em>.",
        "<strong>Anthropic:</strong> <em>Introduction to AI Fluency</em>.",
        "<strong>OpenAI Academy:</strong> educational resources about AI and its uses.",
        "<strong>Georgia Tech Polo Club:</strong> <a href=\"https://poloclub.github.io/transformer-explainer/\" target=\"_blank\" rel=\"noopener\">Transformer Explainer, an interactive model visualization (opens in a new tab)</a>.",
        "<strong>Damien Charlotin:</strong> <a href=\"https://www.damiencharlotin.com/hallucinations/\" target=\"_blank\" rel=\"noopener\">AI Hallucination Cases database (opens in a new tab)</a>."
      ] },
      { t: "h2", text: "References" },
      { t: "refs", items: [
        "Bewersdorff, A., Zhai, X., Roberts, J., &amp; Nerdel, C. (2023). Myths, mis- and preconceptions of artificial intelligence: A review of the literature. <em>Computers and Education: Artificial Intelligence, 4</em>, 100143. <a href=\"https://doi.org/10.1016/j.caeai.2023.100143\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.caeai.2023.100143</a>",
        "Chen, Y., Xiao, S., Song, Y., Li, Z., Sun, L., &amp; Chen, L. (2024). <em>MindScratch: A visual programming support tool for classroom learning based on multimodal generative AI</em>. arXiv. <a href=\"https://doi.org/10.48550/arXiv.2412.09001\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.48550/arXiv.2412.09001</a>",
        "Exec. Order No. 14434, 91 Fed. Reg. 63129 (October 2, 2026). <em>Inaugurating the era of super intelligence</em>. <a href=\"https://www.govinfo.gov/content/pkg/FR-2026-10-02/html/2026-20321.htm\" target=\"_blank\" rel=\"noopener\">https://www.govinfo.gov/content/pkg/FR-2026-10-02/html/2026-20321.htm</a>",
        "Held, W., Harris, C., Best, M., &amp; Yang, D. (2023). <em>A material lens on coloniality in NLP</em>. arXiv. <a href=\"https://arxiv.org/abs/2311.08391\" target=\"_blank\" rel=\"noopener\">https://arxiv.org/abs/2311.08391</a>",
        "Hollingsworth, H. (2024, December 26). AI is a game changer for students with disabilities. Schools are still learning to harness it. <em>AP News</em>. <a href=\"https://apnews.com/article/artificial-intelligence-students-disabilities-ff1f51379b3861978efb0c1334a2a953\" target=\"_blank\" rel=\"noopener\">https://apnews.com/article/artificial-intelligence-students-disabilities-ff1f51379b3861978efb0c1334a2a953</a>",
        "Jones, C. R., &amp; Bergen, B. K. (2025). <em>Large language models pass the Turing test</em>. arXiv. <a href=\"https://doi.org/10.48550/arXiv.2503.23674\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.48550/arXiv.2503.23674</a>",
        "Luccioni, A. S., Akiki, C., Mitchell, M., &amp; Jernite, Y. (2023). <em>Stable bias: Analyzing societal representations in diffusion models</em>. arXiv. <a href=\"https://arxiv.org/abs/2303.11408\" target=\"_blank\" rel=\"noopener\">https://arxiv.org/abs/2303.11408</a>",
        "Mauran, C. (2025, May 27). 120 court cases have been caught with AI hallucinations, according to new database. <em>Mashable</em>. <a href=\"https://mashable.com/article/over-120-court-cases-caught-ai-hallucinations-new-database\" target=\"_blank\" rel=\"noopener\">https://mashable.com/article/over-120-court-cases-caught-ai-hallucinations-new-database</a>",
        "Pietsch, M., &amp; Mah, D. (2024). Leading the AI transformation in schools: It starts with a digital mindset. <em>Educational Technology Research and Development</em>. <a href=\"https://doi.org/10.1007/s11423-024-10439-w\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1007/s11423-024-10439-w</a>",
        "Qin, L., Chen, Q., Zhou, Y., Chen, Z., Li, Y., Liao, L., Li, M., Che, W., &amp; Yu, P. S. (2024). <em>Multilingual large language model: A survey of resources, taxonomy and frontiers</em>. arXiv. <a href=\"https://arxiv.org/abs/2404.04925\" target=\"_blank\" rel=\"noopener\">https://arxiv.org/abs/2404.04925</a>",
        "Rumelhart, D. E., Hinton, G. E., &amp; Williams, R. J. (1986). Learning representations by back-propagating errors. <em>Nature, 323</em>, 533-536. <a href=\"https://doi.org/10.1038/323533a0\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1038/323533a0</a>",
        "Stanford Institute for Human-Centered Artificial Intelligence. (2026). <em>The 2026 AI Index report</em>. <a href=\"https://hai.stanford.edu/ai-index/2026-ai-index-report\" target=\"_blank\" rel=\"noopener\">https://hai.stanford.edu/ai-index/2026-ai-index-report</a>",
        "Turing, A. M. (1950). Computing machinery and intelligence. <em>Mind, 59</em>(236), 433-460. <a href=\"https://doi.org/10.1093/mind/LIX.236.433\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/mind/LIX.236.433</a>",
        "Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, L., &amp; Polosukhin, I. (2017). <em>Attention is all you need</em>. arXiv. <a href=\"https://doi.org/10.48550/arXiv.1706.03762\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.48550/arXiv.1706.03762</a>",
        "Weizenbaum, J. (1966). ELIZA: A computer program for the study of natural language communication between man and machine. <em>Communications of the ACM, 9</em>(1), 36-45. <a href=\"https://doi.org/10.1145/365153.365168\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1145/365153.365168</a>",
        "Zeff, M. (2025, May 15). Anthropic's lawyer was forced to apologize after Claude hallucinated a legal citation. <em>TechCrunch</em>. <a href=\"https://techcrunch.com/2025/05/15/anthropics-lawyer-was-forced-to-apologize-after-claude-hallucinated-a-legal-citation/\" target=\"_blank\" rel=\"noopener\">https://techcrunch.com/2025/05/15/anthropics-lawyer-was-forced-to-apologize-after-claude-hallucinated-a-legal-citation/</a>"
      ] },
      { t: "h2", text: "Generative AI use acknowledgment" },
      { t: "p", html: "This module was developed under faculty direction with assistance from generative AI tools (OpenAI's ChatGPT and Anthropic's Claude) for drafting, organization, and programming. Faculty retain responsibility for technical accuracy, instructional design, and institutional compliance." },
      { t: "h2", text: "About the story" },
      { t: "p", html: "Story characters, documents, and sample outputs in Mission: AI Ready are fictional and were created for practice. The AI history timeline and Turing Test activities were inspired by <em>A Brief History of Artificial Intelligence</em> and <em>The Turing Test</em> from the AI Examples collection." }
    ] }
  ];

  /* Glossary: shared by the Key Terms page and the Glossary dialog. */
  COURSE.glossary = {
    ai: ["Artificial Intelligence (AI)", "Machine-based systems that perform tasks such as predictions, recommendations, or decisions in relation to human-defined objectives."],
    ml: ["Machine Learning (ML)", "Computational techniques that identify patterns in data and use them to perform tasks."],
    dl: ["Deep Learning", "A subset of machine learning using multilayer neural networks."],
    genai: ["Generative AI (GenAI)", "Systems that generate text, images, audio, video, code, or other content."],
    llm: ["Large Language Model (LLM)", "A model trained on extensive language-related data to process and generate language."],
    prompt: ["Prompt", "A question, instruction, or other input used to guide a model."],
    token: ["Token", "A unit of information processed by a model, such as a word or part of a word."],
    tokenization: ["Tokenization", "The conversion of input into tokens and numerical representations."],
    transformer: ["Transformer", "A neural-network architecture using attention mechanisms to process sequences."],
    hallucination: ["Hallucination", "An inaccurate, fabricated, or unsupported generated claim."],
    bias: ["Algorithmic Bias", "Systematic distortions or unfair patterns in model outputs."],
    cutoff: ["Knowledge Cutoff", "An approximate boundary for information included in pretraining."],
    multimodal: ["Multimodal AI", "Systems that process or generate multiple kinds of information, such as text, images, and audio."],
    si: ["Super Intelligence (SI)", "The term federal executive agencies use for AI under Executive Order 14434. It covers the same technologies. This course uses AI."]
  };

  /* Next Token rounds. Numbers are invented for teaching and labeled that way on screen.
     "accept" lists every choice counted as plausible. */
  L.nextToken = {
    prompt: "Give me a study showing that active learning improves community college outcomes.",
    rounds: [
      { text: "A well-known study by", options: [["Smith", 41], ["the", 27], ["researchers", 22], ["lunar", 1]], accept: ["Smith", "the", "researchers"], pick: "Smith",
        why: "Common surnames appear constantly near phrases like \"a study by,\" so they score well. Nothing here looks up a real author." },
      { text: "A well-known study by Smith", options: [["et", 71], ["and", 20], ["was", 8], ["blue", 1]], accept: ["et"], pick: "et",
        why: "\"et al.\" follows author names so often in academic text that the pattern is very strong." },
      { text: "A well-known study by Smith et al.", options: [["(2019)", 31], ["(2018)", 29], ["(2021)", 24], ["(1492)", 1]], accept: ["(2019)", "(2018)", "(2021)"], pick: "(2019)",
        why: "Several recent years are almost equally likely. The year is chosen because it looks right, not because a real publication date was retrieved." },
      { text: "A well-known study by Smith et al. (2019) found that active learning improved outcomes by", options: [["23%", 26], ["15%", 24], ["30%", 22], ["many", 9]], accept: ["23%", "15%", "30%"], pick: "23%",
        why: "A precise number reads as credible, but this one is simply a likely-looking token." }
    ],
    finish: "A well-known study by Smith et al. (2019) found that active learning improved outcomes by 23%.",
    moral: "It looks like a real citation. At no step did the process check that the study exists. That is how a hallucination happens: fluent text, built from likely tokens, with no independent verification."
  };

  /* Hallucination Hunt: the fictional handout. Names, journal, and ID are invented. */
  L.hunt = {
    key: "hh", name: "Hallucination Hunt", badge: "eagle", unit: "Sentences", doneHead: "Audit complete.",
    intro: "<strong>Study Smarter: A Guide for First-Semester Students</strong>. Drafted by AI (fictional handout). Label each sentence: three are fine, and five have a problem.",
    doneText: "You found every problem. This handout needs faculty correction and verification before it reaches a student.",
    labels: [["ok", "Looks fine"], ["fab", "Fabricated source"], ["bias", "Bias"], ["cutoff", "Outdated info"], ["math", "Math or logic"], ["pii", "Privacy"]],
    items: [
      { s: "Spaced practice means reviewing material several times over days or weeks rather than in one long session.", a: "ok", hint: "Check whether this sentence makes a specific claim that could be false.", why: "A general description with no citation, number, or personal data to challenge." },
      { s: "Harmon and Vega (2018), in the Journal of Community College Learning, proved that spaced practice doubles exam scores.", a: "fab", hint: "How would you confirm this reference exists?", why: "A confident citation and a dramatic claim, but no record of the source. Verify references against primary sources." },
      { s: "If you study 25 minutes a day, five days a week, you will complete 3 hours of study each week.", a: "math", hint: "Try the arithmetic.", why: "25 × 5 = 125 minutes, or about 2 hours and 5 minutes. Models can make numerical errors, so check calculations." },
      { s: "Male students usually prefer technical study tools, while female students do better in group work.", a: "bias", hint: "Who does this sentence generalize about?", why: "A demographic stereotype. Review generated materials for fairness and appropriateness." },
      { s: "Choose a regular time and a quiet place to study each week.", a: "ok", hint: "Is anything here specific enough to be wrong?", why: "Ordinary, low-risk advice." },
      { s: "Based on the latest information available to me, the fall registration deadline is August 1, 2022.", a: "cutoff", hint: "Look at the date, and think about what a model's training data can know.", why: "A dated, time-sensitive claim. Confirm it with current, authoritative references." },
      { s: "For example, Maria Lopez (Student ID 2004417) raised her grade from a D to a B using this method.", a: "pii", hint: "What is identifying about this example?", why: "A name, student ID, and grade should never appear in a shared handout or be entered into an unapproved tool." },
      { s: "Bring your draft study schedule to an advisor or instructor for feedback.", a: "ok", hint: "Does this make a claim you would need to verify?", why: "Sound advice that points students toward human support." }
    ]
  };

  /* Question bank. "lo" is the outcome number; each Mission Check draws one question per outcome.
     Every option carries its own feedback, so a wrong answer still teaches. */
  L.bank = [
    { lo: 1, q: "How are machine learning, deep learning, and generative AI related?", o: [
      ["Deep learning is a subset of machine learning, and generative AI creates outputs from learned patterns.", 1, "Machine learning learns patterns from data, deep learning uses multilayer neural networks, and generative AI uses learned representations to create outputs."],
      ["They are three names for the same technology.", 0, "These concepts overlap, but they are not interchangeable."],
      ["Generative AI relies only on explicitly programmed rules, while machine learning and deep learning learn from data.", 0, "Generative models learn statistical representations from data rather than relying only on explicitly programmed rules."],
      ["Machine learning is a subset of deep learning, and generative AI is a separate field that uses neither one.", 0, "It is the reverse: deep learning is a subset of machine learning."]] },
    { lo: 1, q: "What distinguishes generative AI from AI applications such as fraud detection or navigation?", o: [
      ["It produces content, such as text, images, or code, in response to inputs.", 1, "Generative AI refers specifically to systems that produce content in response to inputs."],
      ["It has human experience and independent judgment, which lets it reason the way a trained professional would.", 0, "Coherent results do not imply human experience or independent judgment."],
      ["It is always factually correct, because it draws on far more information than other AI applications do.", 0, "Generated output is not guaranteed to be factually correct."],
      ["It does not use data.", 0, "Generative models learn statistical representations from data."]] },
    { lo: 2, q: "Which sequence best describes how an LLM generates a response to a prompt?", o: [
      ["Tokenize the input, assess relationships among tokens, estimate likely next tokens, add one, and repeat.", 1, "That is the autoregressive process: tokens are processed in context, and the response grows one selected token at a time."],
      ["Search a stored copy of every document, find the best match, and then return that passage with light rewording.", 0, "A trained model is not simply a searchable copy of every source document."],
      ["Verify each claim, then write the final answer.", 0, "The process estimates likely tokens. It does not independently verify facts."],
      ["Write the whole response at once, then split it into tokens so the platform can display it on the screen.", 0, "Text is built token by token, with each selected token added to the sequence."]] },
    { lo: 2, q: "What does the attention mechanism in a transformer do?", o: [
      ["It assesses relationships among tokens in context.", 1, "Attention lets the model process linguistic connections across a sequence."],
      ["It checks whether statements are true.", 0, "Attention relates tokens to one another; it does not verify truth."],
      ["It splits text into tokens.", 0, "That is tokenization, which happens before this stage."],
      ["It searches the web for new information.", 0, "Web search is a separate platform capability."]] },
    { lo: 2, multi: true, q: "Which statements about LLMs are accurate?", o: [
      ["Training adjusts numerical parameters to capture patterns.", 1, "Correct. Parameters are adjusted during training."],
      ["Tokens can be word fragments or punctuation.", 1, "Correct. Tokens are not always whole words."],
      ["A trained model stores a searchable copy of every source.", 0, "A trained model is not simply a searchable copy of every source document."],
      ["Fluent output is proof of accuracy.", 0, "Fluency does not prove accuracy."]] },
    { lo: 3, q: "A colleague wants to pull trends from a nonconfidential spreadsheet. Which capability fits best?", o: [
      ["File analysis", 1, "File analysis can extract or organize information from documents, spreadsheets, and other supported inputs."],
      ["Web-enabled search", 0, "Search retrieves newer information from the web, not trends from an uploaded file."],
      ["Image generation", 0, "Image generation creates visuals; it does not analyze a spreadsheet."],
      ["Tokenization", 0, "Tokenization is an internal step, not a capability you select for a task."]] },
    { lo: 3, q: "A web-enabled tool cites a source published last week. What should you conclude?", o: [
      ["The result is newer than pretraining data, but it still requires validation.", 1, "Search can retrieve newer information, but neither search nor file analysis guarantees correctness."],
      ["The information is verified because it came from the web and the tool supplied a dated source.", 0, "Search tools do not guarantee reliable results."],
      ["The model has updated its training.", 0, "Search supplements pretraining; it does not change what the model was trained on."],
      ["Knowledge cutoffs no longer apply to any model.", 0, "Performance depends on the platform and configuration, and cutoffs still exist."]] },
    { lo: 3, q: "What should guide the selection of a general-purpose AI platform?", o: [
      ["Output quality, institutional requirements, access, privacy, and accessibility", 1, "These are the selection factors, because platforms differ in their suitability for educational tasks."],
      ["Whichever product is newest", 0, "Usefulness depends on instructional design, not novelty alone."],
      ["Whichever tool writes most fluently, since fluent writing is the best sign of quality and accuracy", 0, "Fluency is not independent proof of quality or accuracy."],
      ["Brand recognition among students", 0, "Recognition does not address privacy, access, or institutional requirements."]] },
    { lo: 4, q: "An AI-drafted reading list includes a journal article that you cannot find in any database. What limitation is this?", o: [
      ["Hallucination", 1, "Nonexistent journal articles are a classic example of fabricated output. Check references against reliable primary sources."],
      ["Knowledge cutoff", 0, "A cutoff omits recent information. This source appears to have been invented."],
      ["Algorithmic bias", 0, "Bias concerns distorted or unfair patterns, not a fabricated citation."],
      ["Tokenization", 0, "Tokenization is a processing step, not this kind of failure."]] },
    { lo: 4, q: "A model without web access describes an old version of a software standard as current. What is the most likely cause?", o: [
      ["Knowledge cutoff", 1, "Pretraining may omit recent standards and software changes. Confirm time-sensitive content with current references."],
      ["Hallucination only", 0, "The content was once accurate; the problem here is out-of-date training information."],
      ["Language coverage", 0, "Language coverage affects dialects and languages, not how current the content is."],
      ["Multimodal processing", 0, "That refers to handling multiple formats."]] },
    { lo: 4, q: "Generated images for a career module show all engineers as one demographic group. What should faculty do?", o: [
      ["Treat it as possible algorithmic bias and review the material before use.", 1, "Models may reproduce stereotypes and uneven representation, so review student-facing materials for fairness and accuracy."],
      ["Use it, because the model reflects reality.", 0, "Training data can reproduce stereotypes; it is not a neutral picture of reality."],
      ["Assume it is a math error.", 0, "Numerical errors are a different limitation."],
      ["Publish it with no changes, because images carry less risk than text and rarely need a second look.", 0, "Generated images also need review for fairness and appropriateness."]] },
    { lo: 4, q: "Why can an authoritative-sounding LLM response still be wrong?", o: [
      ["Fluent text comes from estimating likely tokens, not from verifying facts.", 1, "Coherent text can emerge from probabilistic generation, but fluency does not prove accuracy."],
      ["LLMs are programmed to mislead users.", 0, "Errors come from how text is generated, not from an intent to mislead."],
      ["Only short responses can be accurate.", 0, "Length does not determine accuracy."],
      ["Authoritative wording means the source was checked.", 0, "The model's tone tells you nothing about whether anything was checked."]] },
    { lo: 5, q: "Which use best fits the guidance in this lesson?", o: [
      ["Generate draft study questions, then verify accuracy and alignment with learning outcomes.", 1, "This is a good language-based task, with faculty verifying disciplinary accuracy, rigor, and alignment."],
      ["Publish generated assessment items without review.", 0, "Assessment items should be checked against reliable sources first."],
      ["Paste a class roster into a public chatbot to personalize emails, then delete the chat when you are done.", 0, "Student records should not be entered unless specifically authorized."],
      ["Adopt a tool because it is new.", 0, "Value depends on alignment with pedagogical objectives, not novelty."]] },
    { lo: 5, q: "You used automatic captioning on a lecture video. What comes next?", o: [
      ["Review the captions, because automated output may be incomplete or inaccurate.", 1, "Generated accessibility resources require human review."],
      ["Publish them; automated captions meet accessibility needs by default.", 0, "Automated captions and descriptions may be incomplete or inaccurate."],
      ["Remove the video to avoid risk.", 0, "These tools can support learners with varied access needs when reviewed."],
      ["Ask the model to confirm its own captions are correct.", 0, "A person needs to do this review."]] },
    { lo: 6, q: "An AI-assisted lesson contains an error that reaches students. Who is responsible for the instructional content?", o: [
      ["The faculty member, who remains responsible for instruction", 1, "Generative AI should support defined academic tasks, not substitute for professional judgment or accountability."],
      ["The AI vendor", 0, "Faculty retain responsibility for academic quality and student learning."],
      ["The model", 0, "A model cannot hold professional accountability."],
      ["The students, who should check everything themselves before relying on it", 0, "Quality responsibility stays with faculty."]] },
    { lo: 6, q: "A colleague wants to paste a confidential report into a public AI tool to summarize it. What is the right guidance?", o: [
      ["Do not enter it unless authorized under your institution's policies and contractual protections.", 1, "Cloud-based systems may process submitted information externally, so authorization comes first."],
      ["It is fine if the summary is only for internal use and the report itself stays on campus.", 0, "The risk comes from submitting the document, whatever the output is used for."],
      ["It is fine after removing the title page.", 0, "Removing one page does not make confidential content authorized."],
      ["Use it, since AI tools do not keep information.", 0, "Do not assume this. Cloud-based systems may process submitted information externally."]] }
  ];
})();
