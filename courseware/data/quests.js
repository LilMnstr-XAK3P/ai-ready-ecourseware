/* Electives: optional labs that earn bonus XP and never affect the course score.
   Wording here is original to this course. Sources are listed in COURSE.questRefs and the change log. */
(function () {
  COURSE.quests = [
    { id: "myths", name: "Myth Buster", icon: "star", lesson: "Lesson 1.1", minutes: 10, badge: "myth", summary: "Sort common AI claims into myth, fact, or it's complicated, then use them to lead a discussion." },
    { id: "tokens", name: "Token Lab", icon: "star", lesson: "Lesson 1.1", minutes: 10, badge: "tokens", summary: "See text split into tokens, fill a context window, and estimate what a task would cost." },
    { id: "predict", name: "Predictability Lab", icon: "star", lesson: "Lessons 1.1 and 1.3", minutes: 10, badge: "predict", summary: "Explore perplexity and burstiness, and find out why neither one can prove a student used AI." },
    { id: "agents", name: "Agent Academy", icon: "star", lesson: "Lesson 1.1", minutes: 10, badge: "agents", summary: "Follow an AI agent through its loop, and learn the 20 terms everyone is starting to use." },
    { id: "context", name: "Context Lab", icon: "star", lesson: "Lesson 1.4", minutes: 15, badge: "context", summary: "Go beyond the prompt: decide what an AI should see, what it should not, and how to build that context." }
  ];

  /* MYTH BUSTER. v: "myth", "fact", or "mixed". cat: everyday, how, campus, future. */
  COURSE.myths = [
    { cat: "everyday", claim: "AI chatbots have feelings and know what they are saying.", v: "myth", why: "Human-sounding replies come from statistical patterns. Fluent language is not evidence of feelings or understanding, which is why ELIZA fooled people in the 1960s.", talk: ["Why do people so easily treat chatbots as if they understand?", "What should students be told about this?"] },
    { cat: "everyday", claim: "If an AI answer sounds confident, it is probably correct.", v: "myth", why: "Models produce likely text, not verified facts. Tone tells you nothing about accuracy, so consequential claims need checking against reliable sources.", talk: ["How could you teach students to separate tone from evidence?"] },
    { cat: "everyday", claim: "All AI works like ChatGPT.", v: "myth", why: "AI also includes recommendation systems, navigation tools, fraud detection, and more. LLMs are one category of generative AI, which is one part of the field.", talk: ["What AI did you use today without thinking about it?"] },
    { cat: "everyday", claim: "You have to be a technical expert to use AI well.", v: "myth", why: "Clear goals, good context, and subject expertise matter more than coding. Your disciplinary judgment is what makes you able to spot a weak answer.", talk: ["What expertise do you bring that a tool does not have?"] },
    { cat: "how", claim: "An LLM looks up answers in a database.", v: "myth", why: "A trained model is not a searchable copy of its sources. It generates text from learned patterns, although some platforms add separate search or file tools.", talk: ["How does this change how you would check an answer?"] },
    { cat: "how", claim: "AI works the same way the human brain does.", v: "myth", why: "Neural networks took loose inspiration from neurons, but they are mathematical systems that adjust numerical parameters. They are not models of how people think.", talk: ["Which brain metaphors help, and which ones mislead?"] },
    { cat: "how", claim: "AI systems are neutral and objective.", v: "myth", why: "Training data, design choices, and evaluation methods all shape outputs, so models can reproduce stereotypes and uneven representation.", talk: ["Where could a biased output cause harm in your field?"] },
    { cat: "how", claim: "More data always makes an AI system better.", v: "myth", why: "Quality and relevance matter as much as volume. More low-quality or skewed data can reinforce errors and bias.", talk: ["What is the equivalent of bad data in your discipline?"] },
    { cat: "how", claim: "A good prompt reduces errors but does not eliminate them.", v: "fact", why: "Clear prompts improve relevance. They do not remove hallucinations or replace verification.", talk: ["What would you always check, however good the prompt?"] },
    { cat: "how", claim: "A bigger context window means the model uses everything in it equally well.", v: "myth", why: "Research shows models can lose track of information as inputs grow, especially material in the middle of long inputs. Context Lab covers why.", talk: ["When has giving an AI more material made its answer worse?"] },
    { cat: "campus", claim: "An AI detector can prove that a student cheated.", v: "myth", why: "Detectors produce probabilities, not proof. One study found they wrongly flagged many essays by non-native English writers (Liang et al., 2023). Predictability Lab explores why.", talk: ["What would you do if a tool flagged a student's paper?", "What process evidence could your assignments collect?"] },
    { cat: "campus", claim: "Turning off a chat history setting makes a public tool safe for student records.", v: "myth", why: "Consumer settings are not institutional protections. Evaluate contractual commitments and follow your institution's policy before any student data goes into a tool.", talk: ["Who at your institution would you ask before trying a new tool?"] },
    { cat: "campus", claim: "Automated captions still need human review.", v: "fact", why: "Generated accessibility resources can be incomplete or inaccurate. They speed up the work, but a person still has to check them.", talk: ["Which accessibility tasks could AI speed up in your courses?"] },
    { cat: "campus", claim: "AI always makes faculty more productive right away.", v: "mixed", why: "It can save time on some tasks, but drafting faster can mean reviewing longer. Results depend on the task, the tool, and the user's skill.", talk: ["Which of your tasks would really get faster, after review time?"] },
    { cat: "future", claim: "AI will replace all human jobs.", v: "myth", why: "The World Economic Forum (2025) projects large-scale disruption alongside new jobs, across many drivers of change. These are forecasts, and many jobs change by task rather than disappear.", talk: ["Which tasks in your field are likely to change first?"] },
    { cat: "future", claim: "AI can only repeat what already exists, so it can't advance science.", v: "myth", why: "AlphaFold transformed protein structure prediction, and its creators shared the 2024 Nobel Prize in Chemistry. People still direct that research and verify the results.", talk: ["Where might AI advance your discipline? Who checks the results?"] },
    { cat: "future", claim: "Because AI learns from people, it can never be used fairly.", v: "mixed", why: "Bias is a real and ongoing risk, but it can be reduced through better data, testing, and human review. The goal is careful use, not assuming either perfection or failure.", talk: ["What safeguards would make you comfortable using AI with students?"] },
    { cat: "future", claim: "The new federal term \u201cSuper Intelligence\u201d means AI has become superintelligent.", v: "myth", why: "Executive Order 14434 changed the wording federal executive agencies use. It defines the term by the existing legal definition of AI, so the technology itself did not change.", talk: ["How would you explain this to a student who saw the headline?"] },
    { cat: "future", claim: "Artificial general intelligence is already here.", v: "mixed", why: "There is no agreed definition or test. Today's systems are impressive at many tasks and unreliable at others, and experts disagree about what would count.", talk: ["Why does the definition matter for how we talk to students?"] }
  ];
  COURSE.mythCats = [["all", "All"], ["everyday", "Everyday beliefs"], ["how", "How AI works"], ["campus", "On campus"], ["future", "The future"]];

  /* PREDICTABILITY LAB. Probabilities are invented for teaching and labeled that way on screen. */
  COURSE.predict = {
    pairs: [
      { label: "A predictable sentence", words: [["The", 60], ["students", 40], ["opened", 30], ["their", 80], ["books", 70]] },
      { label: "A surprising sentence", words: [["The", 60], ["llamas", 1], ["audited", 1], ["their", 50], ["syllabus", 2]] }
    ],
    samples: [
      { label: "Varied writing", text: "I almost skipped the workshop. Then a colleague said it had changed how they grade, and honestly, that got my attention in a way no email ever had. So I went. Best hour of my week." },
      { label: "Even, formulaic writing", text: "The workshop was held on Tuesday. The topic was assessment design. Faculty discussed several useful strategies. Many participants found it helpful. The facilitator shared more resources." },
      { label: "Plain writing by a multilingual student (fictional)", text: "I am studying nursing at the college. I work every evening at a hospital. My English is improving each day. I want to help my community. My family is proud of my goal." }
    ],
    quiz: [
      { q: "What does low perplexity mean?", o: [["The text was easy for the model to predict.", 1, "Correct. Low perplexity means each word was unsurprising to that model."], ["The text was written by AI.", 0, "It only means the text was predictable to a model. People write predictable text too."], ["The text is high quality.", 0, "Predictability says nothing about quality."]] },
      { q: "A model treats 8 next words as equally likely. What is its perplexity?", o: [["8", 1, "Correct. Perplexity works like the number of equally likely choices."], ["2", 0, "Perplexity would be 2 if there were two equally likely choices."], ["100", 0, "Perplexity here matches the number of equally likely choices, so 8."]] },
      { q: "In AI detection, what does burstiness usually describe?", o: [["Variation in sentence length and structure", 1, "Correct. Writing that mixes short and long sentences scores higher."], ["How fast the text was written", 0, "It describes patterns in the text, not writing speed."], ["The number of errors", 0, "It describes variation, not errors."]] },
      { q: "Why can low perplexity scores be unfair to some students?", o: [["Plain, careful writing, common among multilingual writers, can also look predictable.", 1, "Correct. Liang et al. (2023) linked detector false positives on non-native English essays to lower perplexity."], ["Multilingual students use AI more often.", 0, "The issue is how detectors read writing style, not how students behave."], ["They cannot be unfair, because they are mathematical.", 0, "A calculation can still treat groups differently."]] },
      { q: "A detector flags an essay as 92% AI-generated. What should you do first?", o: [["Treat it as a question, review process evidence, and follow your institution's academic integrity procedures.", 1, "Correct. A score can start a conversation; it cannot prove misconduct."], ["Record a zero, since 92% is close to certain.", 0, "That number is not proof, and false positives are documented."], ["Run it through more detectors until they agree.", 0, "Several unreliable signals do not add up to proof."]] }
    ]
  };

  /* TOKEN LAB */
  COURSE.tokenLab = {
    sample: "Faculty can't always predict how a tokenizer divides unfamiliar words like photosynthesis or cybersecurity!",
    windows: [["8,000 tokens", 8000], ["128,000 tokens", 128000], ["200,000 tokens", 200000], ["1,000,000 tokens", 1000000]],
    quiz: [
      { q: "Roughly how many words is 1,000 tokens of English?", o: [["About 750", 1, "Correct. A common rule of thumb is that one token is about three-quarters of a word."], ["About 1,000", 0, "Tokens are often smaller than words, so 1,000 tokens is fewer than 1,000 words."], ["About 4,000", 0, "Four is the rough number of characters per token, not words."]] },
      { q: "What is a context window?", o: [["The amount of text a model can work with at one time", 1, "Correct. It covers your prompt, attached material, conversation so far, and the response."], ["The chat box on the screen", 0, "It is a model limit measured in tokens, not a screen element."], ["The model's training data", 0, "Training data is separate. The context window holds the current conversation."]] },
      { q: "Why might the same sentence cost more in one language than another?", o: [["Tokenizers may split some languages into more tokens.", 1, "Correct. Training coverage differs across languages, which can affect tokenization costs."], ["Some languages are taxed by vendors.", 0, "The difference comes from how text is tokenized."], ["Non-English text is always longer.", 0, "The cause is tokenization, not simply the length of the text."]] },
      { q: "Why are per-token API prices risky to print in a course?", o: [["They change often, so they should be checked at the source.", 1, "Correct. That is why this lab uses example rates that you can edit."], ["They are secret.", 0, "Vendors publish them, but they change quickly."], ["Tokens have no cost.", 0, "API use is usually billed per token."]] }
    ]
  };

  /* AGENT ACADEMY. Term list based on the work of Nina Duran; definitions written for this course. */
  COURSE.agents = {
    loop: [
      { h: "Goal", p: "A student asks a campus assistant: \"Help me meet with my advisor before registration opens.\"" },
      { h: "Perceive", p: "The agent reads the request and notes what it knows: the student is signed in, and registration opens on a fixed date." },
      { h: "Plan", p: "It breaks the job into steps: find the advisor, check open times, propose a slot, and confirm." },
      { h: "Act", p: "It uses tools, such as a calendar lookup limited to this student's assigned advisor." },
      { h: "Evaluate", p: "It checks the result. The only open time conflicts with a class, so it adjusts and looks again." },
      { h: "Human checkpoint", p: "It asks the student to approve before booking. Consequential steps stay with a person." }
    ],
    groups: [
      ["Foundations", [
        ["Agent", "An AI system that observes, decides, and acts toward a goal."],
        ["State", "The agent's current situation, including what has happened so far."],
        ["Memory", "Stored context from recent or past interactions."],
        ["Evaluation", "Measuring how well the agent completed its task."],
        ["Multi-agent system", "Several agents working together on a larger job."]]],
      ["How it is built", [
        ["Environment", "The space where the agent operates, such as a website or a calendar."],
        ["LLM", "The language model that interprets requests and generates responses for the agent."],
        ["Knowledge base", "An information source the agent consults to improve answers."],
        ["Architecture", "The overall design of how an agent's parts fit together."],
        ["Swarm", "Many agents coordinating as a group with little central control."]]],
      ["How it thinks", [
        ["Perception", "How the agent takes in and interprets information."],
        ["Orchestration", "Managing the agent's steps, tools, and flow of work."],
        ["Chain of thought (CoT)", "Working through a problem in intermediate steps."],
        ["Large reasoning model (LRM)", "A model that spends extra computation on harder problems."],
        ["Handoff", "One agent passing a task to another."]]],
      ["How it acts", [
        ["Tool", "An external capability, such as search or a calendar, that the agent can call."],
        ["Planning", "Breaking a goal into an ordered set of steps."],
        ["Action", "Something the agent does to move toward its goal."],
        ["ReAct", "A pattern that alternates reasoning and acting, adjusting along the way."],
        ["Agent debate", "Agents arguing different positions to reach a stronger answer."]]]
    ]
  };

  /* CONTEXT LAB */
  COURSE.contextLab = {
    ops: [
      ["Writing", "Saving what just happened so it can inform what happens next."],
      ["Selecting", "Choosing only the information that belongs in this turn."],
      ["Compressing", "Condensing long material into a faithful, shorter summary."],
      ["Isolating", "Keeping different students, sessions, or tasks apart."],
      ["Offloading", "Moving information out of the prompt into a file or tool the AI can reach."],
      ["Retrieving", "Pulling current information from an authoritative source when needed."]
    ],
    opCases: [
      { s: "An advising assistant records last week's decision so the next session starts with it.", a: "Writing" },
      { s: "A tutor gets only the current unit's objectives, not a student's whole transcript.", a: "Selecting" },
      { s: "Hours of tutoring chat become one short paragraph of what the student has mastered.", a: "Compressing" },
      { s: "One student's advising session can never appear in another student's session.", a: "Isolating" },
      { s: "A syllabus stays in a file, and the assistant fetches a section only when it is needed.", a: "Offloading" },
      { s: "Before answering about withdrawals, a bot pulls the current academic calendar.", a: "Retrieving" }
    ],
    rag: [
      { s: "Answer questions from the faculty handbook.", a: "RAG", why: "Stable documents are a good fit for retrieval." },
      { s: "Check whether a course section has open seats right now.", a: "MCP", why: "Live data from a system calls for a tool." },
      { s: "Search past catalog descriptions for prerequisites.", a: "RAG", why: "This is document-based knowledge." },
      { s: "Create a draft email to an advisor for a person to review.", a: "MCP", why: "Doing something in another system calls for a tool." },
      { s: "Look up an authenticated student's own completed courses.", a: "MCP", why: "This is live, permissioned data, so tools must limit it to that student." }
    ],
    rot: {
      length: [["Short, under a few pages", 0], ["Medium, a long document", 1], ["Very long, many documents", 2]],
      place: [["At the very start", 0], ["At the very end", 0], ["Buried in the middle", 2]],
      noise: [["Little similar material", 0], ["Some similar material", 1], ["Many near-duplicates", 2]]
    }
  };

  COURSE.questRefs = [
    "Chroma Research. (2025). <em>Context rot: How increasing input tokens impacts LLM performance</em>. <a href=\"https://www.trychroma.com/research/context-rot\" target=\"_blank\" rel=\"noopener\">https://www.trychroma.com/research/context-rot</a>",
    "Lewis, P., Perez, E., Piktus, A., et al. (2020). <em>Retrieval-augmented generation for knowledge-intensive NLP tasks</em>. arXiv. <a href=\"https://doi.org/10.48550/arXiv.2005.11401\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.48550/arXiv.2005.11401</a>",
    "Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., &amp; Zou, J. (2023). GPT detectors are biased against non-native English writers. <em>Patterns, 4</em>(7), 100779. <a href=\"https://doi.org/10.1016/j.patter.2023.100779\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.patter.2023.100779</a>",
    "Liu, N. F., Lin, K., Hewitt, J., et al. (2024). Lost in the middle: How language models use long contexts. <em>Transactions of the Association for Computational Linguistics, 12</em>, 157-173. <a href=\"https://doi.org/10.1162/tacl_a_00638\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1162/tacl_a_00638</a>",
    "Model Context Protocol. (n.d.). <em>Model Context Protocol documentation</em>. <a href=\"https://modelcontextprotocol.io/\" target=\"_blank\" rel=\"noopener\">https://modelcontextprotocol.io/</a>",
    "OpenAI. (n.d.). <em>What are tokens and how to count them?</em> <a href=\"https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them\" target=\"_blank\" rel=\"noopener\">https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them</a>",
    "Rajasekaran, P., Dixon, E., Ryan, C., &amp; Hadfield, J. (2025). <em>Effective context engineering for AI agents</em>. Anthropic. <a href=\"https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents\" target=\"_blank\" rel=\"noopener\">https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents</a>",
    "World Economic Forum. (2025). <em>The future of jobs report 2025</em>. <a href=\"https://www.weforum.org/publications/the-future-of-jobs-report-2025/\" target=\"_blank\" rel=\"noopener\">https://www.weforum.org/publications/the-future-of-jobs-report-2025/</a>"
  ];

  /* New Toolkit entries, added to the group lists in data/history.js. */
  var T = COURSE.toolkit.tools;
  var by = "AI Examples collection", base = "https://mqaissaunee-bcc.github.io/AI_Examples/";
  T.learn = { name: "How Large Language Models Learn", by: by, url: base + "How_LLMs_Learn_Interactive.html", p: "An interactive look at loss functions, gradient descent, and next-token prediction.", use: "Lesson 1.1" };
  T.images = { name: "How AI Generates Images", by: by, url: base + "How_AI_Generates_Images_Interactive.html", p: "A visual guide to how diffusion models turn text prompts into images.", use: "Lesson 1.1" };
  T.pricing = { name: "AI Assistant Consumer Plans", by: by, url: base + "llm_pricing_app.html", p: "Compares free, education, and paid plans across AI assistants. Prices change often, so confirm them with the vendor.", use: "Token Lab" };
  T.agentguide = { name: "AI Agents: The Complete Interactive Guide", by: by, url: base + "AI_Agents_Learning.html", p: "Covers how agents work, their types, and their architecture, with a demo and quiz.", use: "Agent Academy" };
  T.protocols = { name: "AI Agent Protocols", by: by, url: base + "ai-agent-protocols.html", p: "A deeper, more technical guide to the standards agents use to communicate.", use: "Agent Academy" };
  T.remix = { name: "Everything Is a Remix: AI and Creative Ethics", by: by, url: base + "everything-is-a-remix-ai-ethics.html", p: "A short lesson using Kirby Ferguson's video series to ask where creative influence ends and copying begins.", use: "Lesson 1.3" };
  COURSE.toolkit.groups.splice(2, 0, { h: "Go deeper", note: "Interactive guides for anyone who wants more detail.", ids: ["learn", "images", "agentguide", "protocols", "pricing"] });
  COURSE.toolkit.groups[1].ids.push("remix");
  COURSE.toolkit.groups[1].h = "Policy and ethics";
  COURSE.toolkit.groups[1].note = "Starting points only. Align anything you create with your institution's policy.";
})();
