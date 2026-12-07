// All portfolio content lives here — edit this file to update the site.
// Source: resume (vijaysresume_updated.pdf) + public GitHub repos (github.com/wetpant000).

export const profile = {
  name: "K Vijay Kumar Swamy",
  displayName: "K Vijay Kumar", // shown big on the home page
  shortName: "Vijay",
  handle: "wetpant000",
  role: "Data Science undergrad · Software Developer",
  tagline: "building ML & AI software that solves real-world problems",
  location: "Bengaluru, India",
  about: [
    "I'm a builder at heart. Nothing makes me happier than taking a half-formed idea and shaping it into working software. I love the creative messy middle: sketching the system, breaking things and tinkering until it finally clicks. Data Science, Machine Learning and AI are my favourite playground, and I'm always chasing the next tool, model or framework to build something better with.",
  ],
  facts: [
    { k: "studying", v: "B.Tech in Data Science @ VTU" },
    { k: "minor", v: "Economics & Finance" },
    { k: "cgpa", v: "8.1" },
    { k: "based in", v: "Bengaluru" },
  ],
  hobbies: ["guitar", "flute", "skateboarding", "reading"],
  links: {
    email: "kvijaykumar9743@gmail.com",
    github: "https://github.com/wetpant000",
    linkedin: "https://www.linkedin.com/in/k-vijay-kumar-56391b278/",
    goodreads: "https://www.goodreads.com/user/show/190059949-vijay",
    blog: "https://kvijaykumars.blogspot.com/",
    resume: "https://drive.google.com/file/d/1Ellw8SFV-I558zBBFHLzVMT59ltzkeaC/view?usp=sharing",
  },
};

export const skills: { group: string; items: string[] }[] = [
  { group: "languages", items: ["C++", "Python", "Java"] },
  { group: "frontend", items: ["HTML", "Tailwind CSS", "JavaScript", "TypeScript", "React", "Next.js"] },
  { group: "backend", items: ["FastAPI", "Node.js", "Express.js", "MySQL", "SQLite", "MongoDB", "PostgreSQL"] },
  { group: "devops", items: ["Docker", "Kubernetes", "Redis"] },
  { group: "familiar", items: ["Git / GitHub", "Machine Learning", "AI Agents", "Postman", "Figma"] },
  {
    group: "coursework",
    items: ["OOP", "DBMS", "Computer Networks", "DSA", "Deep Learning", "Cyber Security"],
  },
];

export type ProjectMedia =
  | { type: "video"; src: string; poster: string; caption: string }
  | { type: "image"; src: string; caption: string; fit?: "cover" | "contain" };

export type Project = {
  name: string;
  media: ProjectMedia[];
  status: "complete" | "in-progress";
  subtitle: string;
  repo?: string; // leave out when the source isn't public yet
  stack: string[];
  points: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Blu Visual Teacher",
    media: [
      { type: "video", src: "/projects/blu/demo.mp4", poster: "/projects/blu/demo-poster.webp", caption: "A generated lesson: \"How an Engine Works\", narrated with captions" },
      { type: "image", src: "/projects/blu/home.webp", caption: "Type a concept or drop a PDF, pick a language" },
      { type: "image", src: "/projects/blu/lesson-flow.webp", caption: "Animated scenes planned by a local LLM" },
      { type: "image", src: "/projects/blu/lesson-cpu.webp", caption: "Step-by-step diagrams with a presenter" },
      { type: "image", src: "/projects/blu/flashcards.webp", caption: "Exam mode: flashcards from your PDF" },
      { type: "image", src: "/projects/blu/listen.webp", caption: "Listen mode: an audiobook of the whole document" },
    ],
    status: "complete",
    subtitle: "Offline video generation",
    repo: "https://github.com/wetpant000/blu-visual-teacher",
    stack: ["Python", "FastAPI", "React", "Ollama"],
    featured: true,
    points: [
      "Turns a topic or PDF into a narrated, animated video lesson — fully offline on a CPU.",
      "Local LLM (Qwen2.5 via Ollama) plans scenes, with AI voice-over and word-by-word captions.",
      "7 languages (English, Hindi, Kannada, Tamil, Telugu…) with MP4 and .srt export.",
      "PDF study packs: audiobook, video lessons and exam mode with flashcards and practice questions.",
    ],
  },
  {
    name: "ProofLedger",
    media: [
      { type: "video", src: "/projects/proofledger/intro.mp4", poster: "/projects/proofledger/intro-poster.webp", caption: "30-second intro: issue a certificate, verify it in seconds" },
      { type: "image", src: "/projects/proofledger/verify.webp", caption: "Verify: drop a certificate or scan its QR code" },
      { type: "image", src: "/projects/proofledger/ledger.webp", caption: "The live ledger, read straight from the contract on Quai" },
    ],
    status: "complete",
    subtitle: "Tamper-proof certificates on the blockchain",
    repo: "https://github.com/wetpant000/proofledger",
    stack: ["Solidity", "Quai", "React", "Vite", "Hardhat"],
    featured: true,
    points: [
      "Approved institutions issue certificates on Quai; anyone verifies one in seconds: Valid, Revoked or Not found.",
      "Bulk issuing from CSV, Excel or JSON, anchored as Merkle-root batches about 27× cheaper per certificate.",
      "In-browser PDF certificates with QR codes, a drag-and-drop certificate designer and revocation with reasons.",
      "Student wallets with selective disclosure: prove you passed without revealing your marks.",
    ],
  },
  {
    name: "GrowthLens",
    media: [
      { type: "image", src: "/projects/growthlens/stock.webp", caption: "Reliance: live chart and the Stock Health Score, check by check" },
      { type: "image", src: "/projects/growthlens/outlook.webp", caption: "5-day outlook: up/down chance, 80% price range and the main reasons" },
      { type: "image", src: "/projects/growthlens/health-dark.webp", caption: "TCS in dark mode: Health Score 70 out of 100" },
      { type: "image", src: "/projects/growthlens/market.webp", caption: "Market overview: indices, top movers and institutional flows" },
      { type: "image", src: "/projects/growthlens/how-we-test.webp", caption: "How we test: every model is checked on 12 months it never saw" },
    ],
    status: "in-progress",
    subtitle: "Explainable insights for Indian stocks",
    repo: "https://github.com/wetpant000/growthlens",
    stack: ["Python", "FastAPI", "React", "LightGBM", "FinBERT", "Capacitor"],
    featured: true,
    points: [
      "A website and Android app for NSE and BSE stocks: live charts, sectors, watchlists and virtual-money practice trades.",
      "A Stock Health Score out of 100 from nine checks (trend, momentum, risk, valuation and more), each explained in plain words.",
      "A 5-day outlook from LightGBM with an 80% price range, and SHAP values showing the main reasons behind each call.",
      "News sentiment from FinBERT running locally, and an honest \"How we test\" page that publishes results even when the model has no edge.",
    ],
  },
  {
    name: "Agent Bazaar",
    media: [
      { type: "image", src: "/projects/agent-bazaar/haggle.webp", caption: "Haggling with Captain Quill: he counters, the offer is ready to sign" },
      { type: "image", src: "/projects/agent-bazaar/town.webp", caption: "The pixel market town: walk up to a shop and press E" },
      { type: "image", src: "/projects/agent-bazaar/intro.webp", caption: "The AI negotiates, the smart contract decides" },
    ],
    status: "in-progress",
    subtitle: "AI shopkeepers, contract-enforced deals",
    stack: ["Solidity", "Quai", "Phaser", "Node.js", "Claude"],
    featured: true,
    points: [
      "A pixel-art market town where four AI shopkeepers, each with their own personality, haggle with players in chat.",
      "Every deal is a signed offer that a Bazaar smart contract on Quai settles only within the shop's price floors and daily limits.",
      "Switch the guard off and jailbreak the AI into a terrible deal, then watch the contract refuse it.",
      "29 contract tests cover signatures, replay, jailbreak guardrails and reentrancy; shops run on Claude or an offline haggler.",
    ],
  },
  {
    name: "asci",
    media: [{ type: "image", src: "/projects/asci/demo.gif", caption: "Type a word, get an ASCII picture", fit: "contain" }],
    status: "complete",
    subtitle: "Words → ASCII pictures",
    repo: "https://github.com/wetpant000/asci",
    stack: ["Python", "CLI"],
    points: ["Type a word, get an ASCII picture in your terminal. Works offline."],
  },
];

export const education = [
  {
    school: "Visvesvaraya Technological University",
    place: "Bengaluru",
    when: "Oct 2024 – 2028",
    detail: "B.Tech in Data Science · Minor in Economics & Finance · CGPA 8.1",
  },
  {
    school: "Smt. Y.J.R. Pre-University College",
    place: "Gangavathi",
    when: "Apr 2022 – 2024",
    detail: "Computer Science · 81.4%",
  },
];

export const achievements = [
  { sprite: "trophy", tier: "legendary", title: "Champion", desc: "Won 2 hackathons" },
  { sprite: "shield", tier: "epic", title: "Veteran", desc: "Participated in 8 hackathons" },
  { sprite: "bulb", tier: "rare", title: "Problem Solver", desc: "" },
  { sprite: "branch", tier: "rare", title: "Open Sourcerer", desc: "Active open-source contributor" },
] as const;

// Headline numbers for the character sheet (all from the resume / GitHub).
export const stats = [
  { value: "8.1", label: "CGPA" },
  { value: "8", label: "Hackathons" },
  { value: "2", label: "Hackathon wins" },
  { value: "9", label: "Public repos" },
  { value: "3", label: "Prog. languages" },
  { value: "4", label: "Main quests" },
];

export const attributes = [
  { label: "CGPA", value: "8.1 / 10", pct: 81 },
  { label: "Pre-university", value: "81.4%", pct: 81.4 },
];

export const perks: { icon: "guitar" | "flute" | "skateboard" | "book"; label: string; href?: string }[] = [
  { icon: "guitar", label: "Guitar" },
  { icon: "flute", label: "Flute" },
  { icon: "skateboard", label: "Skateboarding" },
  { icon: "book", label: "Reading", href: "#library" },
];

// Degree progress drives the "LV" and XP bar. B.Tech runs Oct 2024 – 2028
// (end month assumed: July 2028). Computed at build time.
const DEGREE_START = new Date("2024-10-01").getTime();
const DEGREE_END = new Date("2028-07-31").getTime();
export function degreeProgress(now = Date.now()) {
  return Math.min(1, Math.max(0, (now - DEGREE_START) / (DEGREE_END - DEGREE_START)));
}
export function yearOfStudy(now = Date.now()) {
  const y = Math.floor((now - DEGREE_START) / (365.25 * 24 * 3600 * 1000)) + 1;
  return Math.min(4, Math.max(1, y));
}

// Page sections, used by the hero nav and the sticky HUD.
export const STAGES = [
  { id: "about", label: "Player", depth: "10m" },
  { id: "skills", label: "Skills", depth: "40m" },
  { id: "work", label: "Quests", depth: "120m" },
  { id: "trophies", label: "Trophies", depth: "300m" },
  { id: "library", label: "Library", depth: "600m" },
  { id: "blog", label: "Blog", depth: "1000m" },
  { id: "arcade", label: "Arcade", depth: "3000m" },
  { id: "contact", label: "Party", depth: "4000m" },
];

// Hackathons for the log in the Trophy Room (8 entered; the ones listed here).
export const hackathons: {
  project: string;
  event?: string;
  what: string;
  date: string;
  result: "winner" | "entered";
  link?: string;
}[] = [
  { project: "RootLens", event: "CODERED'26 · E-Cell BMSIT&M", what: "Gemini-powered incident investigation", date: "Nov 2026", result: "winner" },
  { project: "Campus Saathi", what: "Voice campus kiosk on ESP32 with RAG answers", date: "Oct 2026", result: "winner", link: "https://github.com/wetpant000/campus-shaathi" },
  { project: "ProofLedger", what: "Tamper-proof certificates on Quai", date: "Dec 2026", result: "entered", link: "https://github.com/wetpant000/proofledger" },
  { project: "ScoreSight", event: "Innodata AI Hackathon", what: "Sheet-music reading benchmark for AI models", date: "Dec 2026", result: "entered" },
  { project: "Agent Bazaar", event: "Quai Orchard hackathon", what: "AI shopkeepers, contract-enforced deals", date: "Nov 2026", result: "entered" },
  { project: "HomeDesk", event: "wHACKiest 2026 · MSRIT", what: "MCP agent for household paperwork", date: "Nov 2026", result: "entered", link: "https://github.com/wetpant000/HomeDesk" },
  { project: "HelioGuard", event: "StarForge · BMSIT&M", what: "Solar flare probability forecaster", date: "Nov 2026", result: "entered" },
];
