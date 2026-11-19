export const profile = {
  name: "Arihant Jain",
  firstName: "Arihant",
  tagline: "I build full-stack products and AI agents.",
  intro:
    "I enjoy hard problems: making production systems faster at Google Cloud, solving algorithms against the clock in contests, and building full-stack products from scratch.",
  openTo: ["Software Engineering", "Quant"],
  /** Put a photo in /public and set its path here, e.g. "/me.jpg". Empty hides the frame. */
  photo: "",
  location: "New Delhi, India",
  email: "jain148arihant@gmail.com",
  phone: "+91 98996 54045",
  phoneHref: "tel:+919899654045",
  github: "https://github.com/AJ148-dev",
  linkedin: "https://www.linkedin.com/in/arihant-jain148",
  resume: "https://drive.google.com/file/d/14kUX9sybtjQdnhKBtJkZnt3AO27vzN-C/view?usp=sharing",
};


export const experience = [
  {
    company: "Google",
    team: "Google Cloud · Agent Designer",
    role: "Software Engineering Intern",
    period: "May 2026 – Jul 2026",
    points: [
      {
        title: "Pagination framework",
        text: "Built pagination for Agent Designer connector nodes supporting token, offset and page-number APIs, with configurable timeouts, memory budgets, record caps, retries and exponential backoff for graceful partial results.",
      },
      {
        title: "Production metrics analysis",
        text: "Analysed production p95/p99 latency and payload metrics, finding 10× latency and 70× payload-size variation across tools, and used that to set per-tool timeout and record limits that prevent runaway resource use.",
      },
      {
        title: "30+ PRs to production",
        text: "Shipped changes across backend pagination, API rate-limit handling (HTTP 429 recovery), sorting, configuration and the Agent Designer UI, including truncation signalling, validated sort controls and accessibility fixes.",
      },
    ],
    stack: ["Distributed systems", "API design", "Observability", "Frontend"],
  },
];

export type Project = {
  slug: "procall" | "meetnotes" | "jobagent" | "airchat";
  name: string;
  kind: string;
  summary: string;
  points: string[];
  stack: string[];
  live?: string;
  github: string;
};

export const projects: Project[] = [
  {
    slug: "procall",
    name: "ProCall",
    kind: "Online interview platform",
    summary:
      "Run a technical interview without leaving the browser: video call, screen share and a shared code editor in one room.",
    points: [
      "Real-time video meetings and screen sharing on Stream",
      "Live coding assessments in a collaborative Monaco editor",
      "Auth with Clerk, realtime data with Convex, deployed on Vercel",
    ],
    stack: ["Next.js", "TypeScript", "Stream", "Convex", "Clerk", "shadcn/ui"],
    live: "https://pro-call.vercel.app",
    github: "https://github.com/AJ148-dev/ProCall",
  },
  {
    slug: "meetnotes",
    name: "Meeting Notes",
    kind: "Fireflies-style meeting workspace",
    summary:
      "Browse meetings, read the transcript beside the audio player, and keep summaries and action items in one place.",
    points: [
      "Transcript follows playback; click any line to seek the audio",
      "Search across titles, people, transcript lines, topics and action items",
      "Import .txt, .vtt or .json transcripts into a FastAPI + SQLite backend",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "FastAPI", "SQLAlchemy", "SQLite"],
    live: "https://scaler-flies.vercel.app",
    github: "https://github.com/AJ148-dev/scaler-flies",
  },
  {
    slug: "jobagent",
    name: "Job Agent",
    kind: "Autonomous job-hunting agent",
    summary:
      "An agent that reads my LinkedIn feed, picks out real hiring posts, scores each role against my resume and pings the good ones to Telegram.",
    points: [
      "Drives a real Chrome session with Playwright and human-like pacing",
      "LLM extraction and fit scoring with Gemini, falling back to Groq or a local Ollama model",
      "SQLite de-duplication catches reposts; a Telegram bot triggers runs on demand",
    ],
    stack: ["Python", "Playwright", "Gemini", "Ollama", "SQLite", "Telegram API"],
    github: "https://github.com/AJ148-dev/job-agent",
  },
  {
    slug: "airchat",
    name: "AirChat",
    kind: "Real-time chat app",
    summary:
      "A messaging app with instant delivery and presence, built on WebSockets.",
    points: [
      "Bidirectional real-time messaging with Socket.IO",
      "Secure sign-in and sessions with JWT and bcrypt",
      "Responsive interface in React and Tailwind",
    ],
    stack: ["React", "Express", "Socket.IO", "MongoDB", "JWT", "Tailwind"],
    github: "https://github.com/AJ148-dev/AirChat",
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "C++", "C", "SQL"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Bootstrap"],
  },
  {
    group: "Backend & data",
    items: ["Node.js", "Express", "FastAPI", "MongoDB", "PostgreSQL", "SQLite", "Convex"],
  },
  {
    group: "AI & agents",
    items: ["Gemini API", "Groq", "Ollama", "Playwright", "Claude Code", "Cursor", "Codex"],
  },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "Vercel", "Socket.IO"] },
];

export const competitive = [
  {
    platform: "Codeforces",
    handle: "AJ148",
    rating: "1823",
    title: "Expert",
    note: "max rating",
    href: "https://codeforces.com/profile/AJ148",
  },
  {
    platform: "LeetCode",
    handle: "AJ148",
    rating: "2183",
    title: "Guardian",
    href: "https://leetcode.com/u/AJ148/",
  },
  {
    platform: "CodeChef",
    handle: "aj148",
    rating: "1941",
    title: "4 Star",
    href: "https://www.codechef.com/users/aj148",
  },
];

type Rank = { rank: string; event: string; detail?: string; href?: string };

export const contestRanks: Rank[] = [
  {
    rank: "AIR 232",
    event: "IICPC Regional 2026",
    detail: "Sponsored by Jane Street, Optiver, Rubrik, IMC, DE Shaw, TRC, Citadel",
  },
  { rank: "AIR 5", event: "Enigma 2025", detail: "Cybros tech fest, LNMIIT Jaipur" },
  {
    rank: "Global 16",
    event: "CodeChef Starters 134 (Div 3)",
    detail: "Out of 3500+ participants",
    href: "https://www.codechef.com/START134",
  },
  {
    rank: "Global 216",
    event: "Codeforces Round 1125 (Div 3)",
    href: "https://codeforces.com/contest/2275/standings",
  },
  {
    rank: "Global 398",
    event: "Codeforces Round 1008 (Div 2)",
    href: "https://codeforces.com/contest/2078/standings",
  },
  {
    rank: "Global 491",
    event: "Codeforces Round 1011 (Div 2)",
    href: "https://codeforces.com/contest/2085/standings",
  },
];

export const otherAchievements: Rank[] = [
  {
    rank: "2000+",
    event: "Problems solved",
    detail: "Across Codeforces, CodeChef, LeetCode and AtCoder",
  },
  { rank: "Top team", event: "Smart India Hackathon 2024", detail: "Selected in the internal round" },
  { rank: "99 %ile", event: "JEE Mains 2023" },
  { rank: "AIR 10541", event: "JEE Advanced 2023" },
];

export const leadership = [
  { role: "Vice President", org: "Algorave DTU, the competitive programming society", period: "Jan 2025 – Present" },
  { role: "Technical Head", org: "Indian Game Theory Society, DTU", period: "Sep 2023 – Present" },
];

export const education = [
  {
    school: "Delhi Technological University",
    detail: "B.Tech in Computer Science and Engineering",
    period: "2023 – 2027",
    score: "CGPA 8.86",
  },
  {
    school: "Vishal Bharti School, New Delhi",
    detail: "CBSE Class XII",
    period: "2023",
    score: "90.2%",
  },
  {
    school: "Vishal Bharti School, New Delhi",
    detail: "CBSE Class X",
    period: "2021",
    score: "94.6%",
  },
];
