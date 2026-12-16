/* AI history timeline, Turing Test game, ELIZA rules, and the Champion's Toolkit.
   Add a tool to COURSE.toolkit and it appears on the Toolkit page. To feature it inside a lesson,
   add { t: "tools", ids: ["its-id"] } to that lesson's page. */
(function () {
  COURSE.eras = [
    { id: "roots", label: "Foundations", span: "1943-1956" },
    { id: "early", label: "Early promise", span: "1957-1980" },
    { id: "know", label: "Knowledge and games", span: "1980-2011" },
    { id: "deep", label: "Deep learning", span: "2012-2017" },
    { id: "gen", label: "Generative AI", span: "2018-today" }
  ];

  COURSE.timeline = [
    { era: "roots", year: "1943", h: "A math model of the neuron", p: "Warren McCulloch and Walter Pitts describe simplified artificial neurons that can perform logical operations.", why: "Today's neural networks still build on this idea of many simple connected units." },
    { era: "roots", year: "1950", h: "Turing asks if machines can think", p: "Alan Turing proposes the Imitation Game, a text-based test of whether a machine's conversation can pass for a person's.", why: "Debates about behavior versus understanding started here. You will try it on the next page." },
    { era: "roots", year: "1951", h: "SNARC, a learning machine", p: "Marvin Minsky and Dean Edmonds build SNARC, an early neural network machine made with vacuum tubes.", why: "It showed that learning could be built into hardware, not just described in theory." },
    { era: "roots", year: "1956", h: "The field gets its name", p: "A summer workshop at Dartmouth, organized by John McCarthy, Marvin Minsky, Nathaniel Rochester, and Claude Shannon, establishes artificial intelligence as a field.", why: "Founders were highly optimistic about the timeline, starting a long pattern of bold predictions." },
    { era: "early", year: "1957", h: "The Perceptron", p: "Frank Rosenblatt develops the Perceptron, a neural network that learns to classify inputs from examples.", why: "Learning from examples, rather than following hand-written rules, is central to modern AI." },
    { era: "early", year: "1957", h: "General Problem Solver", p: "Allen Newell, J. C. Shaw, and Herbert Simon begin work on a program that applies one strategy across different logic-style problems.", why: "It handled simple puzzles but struggled with real-world complexity, a recurring limit of early AI." },
    { era: "early", year: "1964-1966", h: "ELIZA", p: "Joseph Weizenbaum at MIT creates ELIZA, which uses simple pattern matching to imitate a therapist. Some users respond as though it understands them.", why: "People attributing understanding to software is now called the ELIZA effect. It matters even more with today's chatbots." },
    { era: "early", year: "1974-1980", h: "The first AI winter", p: "Funding and interest fall when results do not match earlier promises.", why: "Hype cycles have happened before, which is one reason to judge tools on evidence." },
    { era: "know", year: "1980s", h: "Expert systems", p: "Businesses adopt rule-based systems that capture specialist knowledge for tasks such as diagnosis and forecasting.", why: "These tools were useful but brittle, because every rule had to be written and maintained by people." },
    { era: "know", year: "1986", h: "Backpropagation spreads", p: "David Rumelhart, Geoffrey Hinton, and Ronald Williams show how multilayer networks can learn useful internal representations.", why: "This training method remains a foundation of deep learning." },
    { era: "know", year: "1997", h: "Deep Blue beats Kasparov", p: "IBM's Deep Blue wins a six-game match against world chess champion Garry Kasparov.", why: "A machine beat a world champion at a task long tied to human intellect, though it could do nothing except play chess." },
    { era: "know", year: "2011", h: "Watson wins Jeopardy!", p: "IBM Watson defeats champions Ken Jennings and Brad Rutter on a quiz show full of wordplay.", why: "It brought language-focused AI to a mass audience." },
    { era: "deep", year: "2012", h: "AlexNet", p: "A deep neural network wins the ImageNet image-recognition competition by a wide margin.", why: "Large datasets plus graphics processors made deep learning practical." },
    { era: "deep", year: "2014", h: "Face recognition advances", p: "Facebook reports that its DeepFace system approaches human accuracy on a face-matching benchmark.", why: "Capability raced ahead of the conversations about privacy and bias covered in Lesson 1.2." },
    { era: "deep", year: "2016", h: "AlphaGo", p: "DeepMind's AlphaGo defeats Go champion Lee Sedol.", why: "Go has far too many possible positions for brute-force search alone, so this demonstrated the strength of learned strategy." },
    { era: "deep", year: "2017", h: "The Transformer", p: "Google researchers publish \"Attention Is All You Need,\" introducing the transformer architecture.", why: "This is the architecture behind the LLMs you will study in this lesson." },
    { era: "gen", year: "2018-2020", h: "The GPT series scales up", p: "OpenAI releases GPT-1 in 2018 and GPT-3, with 175 billion parameters, in 2020.", why: "Larger models trained on more text became surprisingly fluent." },
    { era: "gen", year: "2021", h: "AlphaFold2", p: "DeepMind publishes AlphaFold2, which predicts protein structures with high accuracy.", why: "AI's impact reaches well beyond chatbots, into scientific research." },
    { era: "gen", year: "2022", h: "ChatGPT", p: "ChatGPT's public release in November accelerates interest across education and professional settings.", why: "Generative AI moved from research labs into everyday classrooms." },
    { era: "gen", year: "2023-2024", h: "Multimodal AI and new rules", p: "Models expand across text, images, audio, and video, lawsuits test copyright questions, and the EU AI Act enters into force.", why: "Institutions now have to consider governance and copyright, topics you will meet in Lessons 1.2 and 1.3." },
    { era: "gen", year: "2025", h: "Reasoning models and agents", p: "Developers emphasize models that spend more computation on complex tasks and systems that take multistep actions.", why: "Capabilities keep changing, so an adaptable digital mindset matters more than knowing any one product." },
    { era: "gen", year: "2026", h: "AI goes mainstream", p: "Stanford's 2026 AI Index reports that organizational adoption reached 88% and that 4 in 5 university students now use generative AI.", why: "Your students are likely using these tools already, whatever your course policy says." },
    { era: "gen", year: "Aug 2026", h: "The EU AI Act applies", p: "The EU AI Act becomes generally applicable, although its high-risk obligations are postponed to December 2027 and August 2028.", why: "Rules are arriving in stages, and the dates can move." },
    { era: "gen", year: "Sept 2026", h: "A new federal term", p: "Executive Order 14434 directs federal executive agencies to say \u201cSuper Intelligence\u201d in place of \u201cartificial intelligence\u201d in their non-statutory documents.", why: "This changed a federal label, not the technology. This course continues to say AI." }
  ];

  /* Imitation Game: learners question two hidden players. Fictional, scripted answers. */
  COURSE.imitation = [
    { q: "What did you do last weekend?", human: "Mostly grading, then I took my dog hiking at Red Rock.", bot: "Why do you ask what I did last weekend?" },
    { q: "What is 1,234 times 5?", human: "Give me a second... 6,170? Don't quote me on that.", bot: "What answer would please you most?" },
    { q: "Tell me a joke about campus parking.", human: "The only thing harder than calculus is finding a spot at 9 a.m.", bot: "Tell me more about campus parking." },
    { q: "What is your favorite meal?", human: "My grandmother's green chile stew. Nothing else comes close.", bot: "Does it please you to think about my favorite meal?" }
  ];

  /* ELIZA-style rules, written for this course. $1 is the matched text with pronouns reflected. */
  COURSE.eliza = {
    greeting: "Hello. I am a simple ELIZA-style program. What is on your mind today?",
    reflect: { "am": "are", "was": "were", "i": "you", "i'm": "you are", "i'd": "you would", "i've": "you have", "i'll": "you will", "my": "your", "me": "you", "mine": "yours", "myself": "yourself", "are": "am", "you": "I", "your": "my", "yours": "mine", "you're": "I am" },
    rules: [
      { name: "I feel ...", re: "\\bi feel (.*)", say: ["Tell me more about feeling $1.", "Do you often feel $1?", "When did you first feel $1?"] },
      { name: "I am ...", re: "\\bi(?:'m| am) (.*)", say: ["How long have you been $1?", "Why do you think you are $1?", "How does being $1 make you feel?"] },
      { name: "I need or want ...", re: "\\bi (?:need|want) (.*)", say: ["What would it mean to you to get $1?", "Why do you want $1?", "What would change if you got $1?"] },
      { name: "I can't ...", re: "\\bi (?:can't|cannot) (.*)", say: ["What makes you think you can't $1?", "Have you tried?", "What would help you $1?"] },
      { name: "I think ...", re: "\\bi think (.*)", say: ["Do you really think $1?", "What makes you think $1?"] },
      { name: "my ...", re: "\\bmy (.*)", say: ["Your $1?", "Why does that matter to you?", "How do you feel about that?"] },
      { name: "because ...", re: "\\bbecause (.*)", say: ["Is that the real reason?", "What other reasons come to mind?"] },
      { name: "Can you ...", re: "\\bcan you (.*)", say: ["Would you like me to be able to $1?", "Why do you ask if I can $1?"] },
      { name: "Are you ...", re: "\\bare you (.*)", say: ["Why does it matter whether I am $1?", "Would you prefer it if I were not $1?"] },
      { name: "you ...", re: "\\byou (.*)", say: ["We were discussing you, not me.", "Why do you say I $1?"] },
      { name: "A question word", re: "\\b(?:what|why|how|when|who|where)\\b", say: ["Why do you ask?", "What do you think?", "What answer would please you most?"] },
      { name: "A greeting", re: "\\b(?:hello|hi|hey)\\b", say: ["Hello. How are you feeling today?", "Hi. What would you like to discuss?"] },
      { name: "Yes or no", re: "^\\s*(?:yes|no|maybe)\\b", say: ["You seem quite sure.", "Can you say more about that?"] },
      { name: "An apology", re: "\\bsorry\\b", say: ["There is no need to apologize.", "What does apologizing bring up for you?"] }
    ],
    fallback: ["Please go on.", "Tell me more.", "How does that make you feel?", "I see. What does that suggest to you?"],
    /* Checked first. This program must never respond to a safety concern with a canned therapy line. */
    safety: "\\b(suicid\\w*|kill myself|end my life|hurt myself|self[- ]?harm|want to die)\\b",
    safetyReply: "I am only a simple program and cannot help with this. If you or someone you know may be in crisis, call or text 988, the Suicide & Crisis Lifeline, any time. If there is immediate danger, call 911.",
    starters: ["I feel worried about AI.", "My students use ChatGPT.", "Are you intelligent?"]
  };

  COURSE.toolkit = {
    groups: [
      { h: "Build with AI", note: "Fill in a form, copy the finished prompt, and paste it into an approved AI tool.", ids: ["module", "workforce"] },
      { h: "Course policy", note: "Starting points only. Align anything you create with your institution's policy.", ids: ["policy"] },
      { h: "Student support examples", note: "Tools to share with students, or models for what you might build.", ids: ["time", "three", "confidence", "goblin"] }
    ],
    tools: {
      module: { name: "Interactive Module Prompt Builder", by: "AI Examples collection", url: "https://mqaissaunee-bcc.github.io/AI_Examples/module_prompt_builder.html", p: "Builds a complete prompt for an accessible, single-file interactive lesson, including outcomes, sections, and verified videos.", use: "Lessons 1.1 and 1.4" },
      workforce: { name: "Workforce Prompt Builder", by: "AI Examples collection", url: "https://mqaissaunee-bcc.github.io/AI_Examples/prompt_builder.html", p: "Builds prompts for course demand checks and program feasibility studies. Verify any labor-market figures an AI tool returns.", use: "Lesson 1.5" },
      policy: { name: "AI Use Policy Builder", by: "Demystifying AI, Brookdale Community College", url: "https://mqaissaunee-bcc.github.io/AI_Examples/ai_policy_builder.html", p: "Generates a customizable AI use policy for a syllabus, assignment, department, or program.", use: "Lesson 1.3" },
      time: { name: "Time Management Mastery", by: "AI Examples collection", url: "https://mqaissaunee-bcc.github.io/AI_Examples/time_management.html", p: "An assessment that recommends one of eight techniques, such as Pomodoro or the Eisenhower Matrix, with an interactive walkthrough.", use: "Lesson 1.1" },
      three: { name: "3-3-3 Productivity Method", by: "AI Examples collection", url: "https://mqaissaunee-bcc.github.io/AI_Examples/three-three-three-app.html", p: "A daily planner for one three-hour project, three shorter tasks, and three maintenance tasks, with a built-in timer.", use: "Lesson 1.1" },
      confidence: { name: "Build Real Confidence", by: "Personal collection, same author", url: "https://mqaissaunee-bcc.github.io/personal/confidence_builder_v2.html", p: "A 13-part interactive lesson on building confidence through small daily actions.", use: "Lesson 1.1" },
      goblin: { name: "Goblin Tools", by: "goblin.tools", url: "https://goblin.tools/", p: "Small AI tools for when tasks feel too big, including Magic ToDo for breaking down tasks and a tone Formalizer. Do not enter student or confidential information.", use: "Lesson 1.1" }
    }
  };
})();
