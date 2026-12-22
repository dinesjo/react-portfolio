// Reuse the same keystrokes in the diagram and the prose sent to ASK.
const changeWordKeys = "ciw";

export const caseStudies = {
  // Thesis report dated 3 July 2026: Chapters 3–7, Tables 5.1 and 5.3, Section 5.2.
  "master-thesis-kgqa": {
    subtitle: "Can a natural-language question reliably tell us whether truck components can be used together?",
    role: "Sole developer · research with Traton and Scania",
    result: {
      value: "96.4%",
      label: "Correct compatibility decisions",
      context: "Hybrid retrieval · up from 77.1% with dense retrieval · 280 test questions",
    },
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "Traton’s MAZE knowledge graph records combinations of truck components that must not be used together. Answering a compatibility question requires exact component identities and the complete blocking combination. Similar descriptions can refer to different options, and a partial match to a larger blocker does not necessarily make a configuration invalid.",
          "My thesis investigated how a natural-language interface could recover that evidence reliably, comparing static retrieval with direct graph access.",
        ],
      },
      {
        title: "My role and collaboration",
        paragraphs: [
          "I worked with colleagues at Traton and Scania and with users to establish the user stories. I led development and implemented the research system myself, covering system design, the Python implementation, and evaluation.",
        ],
      },
      {
        title: "What I built",
        paragraphs: [
          "I built a Python research system around a local GraphDB snapshot, with three answering strategies using Claude Sonnet 4.6 through Amazon Bedrock:",
        ],
        points: [
          "Dense RAG: serialize each complete blocking combination as one document, then retrieve it from Qdrant using vector similarity.",
          "Hybrid RAG: add BM25 lexical search and Reciprocal Rank Fusion to the same documents, preserving exact identifiers alongside semantic matching.",
          "SPARQL graph agent: let a schema-prompted model query the RDF graph, inspect results, and repair queries within a bounded tool-use loop.",
        ],
      },
      {
        title: "The results",
        paragraphs: [
          "I generated a reproducible benchmark of 280 questions, balanced between blocked and compatible cases. Expected verdicts came directly from graph constraints, without an LLM judge. The evaluation measured verdict accuracy, retrieval of the reference blocker, response time, token usage, and failure modes.",
        ],
        comparisonCaption: "Single complete run · 280 questions · RAG: top 10 documents · graph agent: up to 5 rounds",
        comparison: [
          { approach: "Dense retrieval", accuracy: "77.1%", medianLatency: "5.34 s" },
          { approach: "Hybrid lexical-semantic retrieval", accuracy: "96.4%", medianLatency: "5.45 s" },
          { approach: "SPARQL graph agent", accuracy: "98.2%", medianLatency: "21.62 s" },
        ],
      },
      {
        title: "The takeaway",
        paragraphs: [
          "Adding lexical search was the strongest controlled improvement: reference-blocker retrieval rose from 56.4% to 95.7%, while median response time stayed close to the dense baseline. The graph agent answered five more questions correctly than hybrid retrieval, but used roughly four times the response time and seven times the median tokens. Most of its delay came from LLM planning and synthesis, rather than database execution.",
          "The small graph-agent accuracy advantage was not statistically decisive in either the complete run or a repeated 70-question subset check. My conclusion was to use hybrid retrieval as the practical default for low-latency compatibility answers, with graph access useful when inspectable query traces and flexibility justify its cost.",
          "These results come from a single diagnostic run over a fixed local snapshot and controlled questions. They do not establish production reliability or general graph QA accuracy; explanation correctness was not scored.",
        ],
      },
    ],
    imageCaption: "A mockup of the MAZE interface showing a blocked combination.",
  },
  snuskoll: {
    subtitle: "A hobby app for browsing snus, keeping ratings, and sharing reviews.",
    role: "Sole developer · hobby project",
    sections: [
      { title: "Why I made it", paragraphs: ["I missed ratings and comments on the shopping sites I used, including Snusbolaget. I made SnusKoll as something fun for my friends and me to use, and as a way to learn more about web development."] },
      { title: "What it’s for", paragraphs: ["SnusKoll brings product discovery and personal preferences together. Visitors can browse the catalog and read recent reviews; signing in lets them keep ratings, notes, favorites, and a wishlist."] },
      { title: "What I built", paragraphs: ["As the sole developer, I built the Blazor WebAssembly PWA and ASP.NET Core API, with shared C# models and DTOs. The frontend and API are packaged as separate Docker images."], points: ["Search and filter the product catalog.", "Rate products, add notes, and maintain favorites and a wishlist.", "Read recent user reviews or get a random product suggestion."] },
      { title: "How the pieces fit", paragraphs: ["The browser calls the API for product and user-preference data. Shared DTOs define the data exchanged between them.", "The browser handles sign-in and sessions directly through Supabase Auth. The API validates the browser’s bearer token with Supabase before accessing user-specific data, and uses Supabase for database queries."], architecture: true },
      { title: "Engineering choices", paragraphs: ["The separate frontend and API make the client/server boundary explicit. The tradeoff is maintaining those parts and their shared contracts together.", "Backend contract tests check API authorization attributes, public review response fields, and the validation and mutation rules for user preferences. They do not exercise requests against a live Supabase instance."] },
      { title: "Try it", paragraphs: ["The app is publicly available to try, with browsing open to visitors and personal collections available after sign-in. It remains an ongoing hobby project."] },
    ],
    imageCaption: "Browsing the SnusKoll catalog.",
  },
  "ai-diary": {
    subtitle: "From a short spoken update to a daily note the technician can review.",
    role: "Sole technical developer · Bravida",
    sections: [
      { title: "The problem", paragraphs: ["Technicians in the field need a way to record a daily update without typing a long report. AI-Diary uses a short voice recording as the starting point."] },
      { title: "My contribution", paragraphs: ["I was the sole technical developer of AI-Diary, working with technicians to understand their needs and with occasional ideas from another developer.", "I built the application with React, TypeScript, Material UI, Azure, and Azure Speech, connecting speech transcription to AI-generated draft notes."] },
      { title: "The workflow", workflow: true, points: ["The technician records a short voice update.", "Azure Speech creates a transcript.", "An LLM turns the transcript into a draft note.", "The user reviews the result before it is added to the diary."] },
      { title: "The design decision", paragraphs: ["The generated note is a draft with a review step before it enters the diary. This keeps the technician involved in the final record while reducing the amount of typing required."] },
      { title: "Availability", paragraphs: ["AI-Diary is an internal application. This case study covers the public workflow and technology summary; there is no public demo or source repository."] },
    ],
    imageCaption: "AI-Diary’s work order and voice recording screens.",
  },
  // Confirmed in dinesjo/vim-motions README.md and src/js/main.js (change-word).
  vim: {
    subtitle: "Practice Vim in a real editor and see what each keystroke does.",
    role: "Personal project · frontend development",
    sections: [
      {
        title: "Learning by editing",
        paragraphs: [
          "Vim commands build up one key at a time. The trainer pairs an editable CodeMirror 6 buffer with a keyboard that explains the sequence as you type. You can also run one of 40 guided examples and watch the edit happen.",
        ],
      },
      {
        title: "Changing a word",
        command: changeWordKeys,
        paragraphs: [
          `In Normal mode, place the cursor inside a word and type ${changeWordKeys}. This “change inner word” command removes the word, leaves the surrounding spaces intact and switches to Insert mode so you can type a replacement.`,
        ],
      },
      {
        title: "Inside the editor",
        paragraphs: [
          "The editor uses @replit/codemirror-vim for Vim behavior. Live readouts show the mode, cursor position, selection and recent commands. You can switch or reset the practice buffer and repeat the same command in eight languages, including Python, Rust and TypeScript.",
        ],
      },
      {
        title: "Different ways to practice",
        paragraphs: [
          "The on-screen keyboard supports virtual Ctrl and Shift keys. On desktop, you can resize the editor and guide with a pointer, touch or the keyboard. The trainer also supports reduced motion and forced colors.",
        ],
      },
    ],
    imageCaption: "The practice buffer and visual command guide side by side.",
  },
  bachelor: {
    subtitle: "Can summarized conversation history reduce LLM cost without weakening answers?",
    role: "Bachelor’s thesis · experiments and evaluation",
    result: { value: "Up to 92%", label: "Lower cost in the best tested setup", context: "Without a statistically significant drop in measured performance" },
    sections: [
      { title: "The question", paragraphs: ["A chatbot’s conversation history grows as the conversation continues. My bachelor’s thesis tested whether summarizing older messages could reduce LLM cost while preserving answer quality."] },
      { title: "What I evaluated", paragraphs: ["I compared full conversation history with several summarized versions. The experiments measured both answer quality and API cost, using Python for the research work."] },
      { title: "The result", paragraphs: ["The best tested setup reduced cost by up to 92% without a statistically significant drop in performance. The result applies to the setups and measurements in the thesis; it does not guarantee the same saving for every conversation or model."] },
      { title: "The tradeoff", paragraphs: ["Summarization reduces the context sent to the model, but also changes the information available for future answers. Measuring quality together with cost is necessary to assess that tradeoff."] },
      { title: "Read the research", paragraphs: ["The thesis was completed between January and June 2024. The full publication is available through DiVA."] },
    ],
    imageCaption: "The bachelor’s thesis on conversation history and LLM costs.",
  },
};
