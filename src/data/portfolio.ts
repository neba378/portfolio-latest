export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  image: string;
  layoutVariant: "hakimhub" | "patchpilot" | "jobhunter" | "ims" | "taxitera" | "trilink" | "archive";
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  isFounder?: boolean;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export const PROFILE = {
  initials: "NM",
  name: "Nebiyu Musbah",
  fullName: "Nebiyu Musbah Yesuf",
  roleLabel: "SOFTWARE ENGINEER / APPLIED AI ENGINEER",
  heroHeadlineLine1: "Building intelligent software.",
  heroHeadlineLine2: "Engineering meaningful impact.",
  heroSupporting:
    "I build scalable software systems and AI-powered products, transforming complex problems into practical solutions.",
  location: "Addis Ababa, Ethiopia",
  availability: "Available for opportunities",
  availabilityDetail: "Open to remote opportunities and selected collaborations",
  experienceYears: "4 years of engineering experience",
  email: "nebiyumusbah378@gmail.com",
  phone: "+251 908 024 092",
  cvPath: "/Nebiyu_Musbah_CV.pdf",
  portraitPath: "/images/nebiyu-hd.png",
  socials: {
    github: "https://github.com/neba378",
    linkedin: "https://www.linkedin.com/in/nebiyu-musbah",
    leetcode: "https://leetcode.com/u/nebati/",
    codeforces: "https://codeforces.com/profile/Nebati",
    telegram: "https://t.me/zensof",
  },
};

export const ABOUT_STATS = [
  { value: "900+", label: "Coding Problems Solved" },
  { value: "3.98 / 4.0", label: "BSc CSE CGPA (ASTU)" },
  { value: "4 Years", label: "Engineering Experience" },
];

export const SKILL_BARS = [
  { name: "TypeScript", level: 92 },
  { name: "Python", level: 92 },
  { name: "JavaScript", level: 94 },
  { name: "Next.js / React", level: 90 },
  { name: "Node.js / NestJS", level: 88 },
  { name: "FastAPI", level: 88 },
  { name: "Go (Gin)", level: 82 },
  { name: "PostgreSQL & Redis", level: 88 },
  { name: "MongoDB", level: 85 },
  { name: "AI Agents & Docker", level: 86 },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    items: ["Go", "TypeScript", "JavaScript", "Python", "C++", "SQL"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "NestJS", "FastAPI", "Gin"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui"],
  },
  {
    title: "Data",
    items: ["PostgreSQL", "MongoDB", "SQL & NoSQL systems"],
  },
  {
    title: "Engineering",
    items: [
      "REST APIs",
      "Authentication & Authorization",
      "Docker",
      "Linux",
      "Distributed Systems",
    ],
  },
  {
    title: "Applied AI",
    items: ["LLM Integration", "RAG", "AI Agents", "Automation", "OpenAI APIs"],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "hakimhub",
    num: "01",
    title: "HakimHub",
    category: "AI-Powered Healthcare Platform",
    description:
      "A healthcare platform connecting patients, hospitals, and doctors through digital services and AI-enabled capabilities.",
    highlights: [
      "Authentication",
      "Hospital discovery",
      "Appointment management",
      "Real-time doctor communication",
      "Medical records",
      "AI capabilities",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "React", "Docker"],
    liveUrl: "https://hakimhub.app",
    featured: true,
    image: "/images/projects/hakimhub.svg",
    layoutVariant: "hakimhub",
  },
  {
    id: "patchpilot",
    num: "02",
    title: "PatchPilot",
    category: "Autonomous AI DevOps Agent",
    description:
      "Autonomous AI on-call DevOps and remediation agent that investigates production errors, verifies fixes via sandbox testing, and opens draft PRs.",
    highlights: [
      "Sentry & CI/CD webhook ingestion",
      "Root-cause diagnosis",
      "Sandbox fix verification",
      "Telegram triage & draft PRs",
    ],
    tech: ["TypeScript", "Python", "FastAPI", "Gemini API", "GitHub API"],
    githubUrl: "https://github.com/neba378/PatchPilot",
    featured: true,
    image: "/images/projects/patchpilot.svg",
    layoutVariant: "patchpilot",
  },
  {
    id: "ai-job-hunter",
    num: "03",
    title: "AI Job Hunter",
    category: "AI Agent / Automation",
    description:
      "An intelligent job discovery and recommendation system that automates job collection, filtering, and matching based on user preferences.",
    highlights: [
      "Job discovery interface",
      "AI-powered filtering",
      "Automation pipeline",
      "Telegram integration",
    ],
    tech: ["TypeScript", "Node.js", "Playwright", "Telegraf", "Docker"],
    githubUrl: "https://github.com/neba378/ai-job-hunter",
    featured: true,
    image: "/images/projects/jobhunter.svg",
    layoutVariant: "jobhunter",
  },
  {
    id: "intern-management",
    num: "04",
    title: "Intern Management System",
    category: "Full-Stack Enterprise Application",
    description:
      "A management system designed to organize internship operations, users, and administrative workflows.",
    highlights: [
      "Role-based access workflows",
      "Intern & HR operations",
      "Administrative dashboard",
      "Microservice integration",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Spring Boot"],
    featured: true,
    image: "/images/projects/ims.svg",
    layoutVariant: "ims",
  },
  {
    id: "taxi-tera",
    num: "05",
    title: "Taxi Tera",
    category: "Mobility / PWA",
    description:
      "A digital mobility experience focused on Addis Ababa's minibus taxi and transport ecosystem.",
    highlights: [
      "Map-oriented interface",
      "Route & terminal information",
      "Transport-focused mobile PWA",
    ],
    tech: ["PWA", "TypeScript", "React", "Maps & Routing"],
    featured: true,
    image: "/images/projects/taxitera.svg",
    layoutVariant: "taxitera",
  },
  {
    id: "trilink",
    num: "06",
    title: "TriLink",
    category: "Education Technology",
    description:
      "A low-bandwidth-friendly educational platform developed for a Grade 9 pilot, with web and Flutter mobile experiences.",
    highlights: [
      "Low-bandwidth student experience",
      "Web & Flutter mobile clients",
      "Live classroom & assessment flows",
    ],
    tech: ["NestJS", "TypeScript", "PostgreSQL", "Flutter", "Socket.io"],
    featured: true,
    image: "/images/projects/trilink.svg",
    layoutVariant: "trilink",
  },
];

export const ARCHIVE_PROJECTS: ProjectItem[] = [
  {
    id: "blog-platform",
    num: "07",
    title: "Blog Platform",
    category: "Full-Stack Publishing",
    description:
      "SEO-optimized publishing platform with Markdown rendering, shadcn/ui, and Express.js backend.",
    highlights: ["Markdown articles", "Express API"],
    tech: ["Next.js", "shadcn/ui", "Tailwind CSS", "Express.js"],
    githubUrl: "https://github.com/neba378/blog-site",
    liveUrl: "https://blog-site-1-8vn9.onrender.com/",
    featured: false,
    image: "/images/projects/blog.png",
    layoutVariant: "archive",
  },
  {
    id: "hotel-booking",
    num: "08",
    title: "Hotel & Restaurant Booking",
    category: "Hospitality Web App",
    description:
      "Responsive hospitality and table reservation platform built with TypeScript and React.",
    highlights: ["Room & table booking", "Responsive UI"],
    tech: ["TypeScript", "React"],
    githubUrl: "https://github.com/neba378/hotel-and-restaurant-booking",
    featured: false,
    image: "/images/projects/hotel.jpg",
    layoutVariant: "archive",
  },
  {
    id: "youtube-clone",
    num: "09",
    title: "YouTube Clone",
    category: "Frontend Media App",
    description:
      "Video streaming interface with search, channel feeds, and responsive playback layout.",
    highlights: ["Video feed & search", "Responsive player UI"],
    tech: ["React", "JavaScript", "REST API"],
    githubUrl: "https://github.com/neba378/youtube-clone",
    liveUrl: "https://youtube-clone-neba.netlify.app/",
    featured: false,
    image: "/images/projects/youtube.png",
    layoutVariant: "archive",
  },
  {
    id: "realtime-chatapp",
    num: "10",
    title: "Real-time ChatApp",
    category: "WebSockets / Messaging",
    description:
      "Scalable real-time messaging application powered by Node.js and Socket.io.",
    highlights: ["Instant rooms", "Socket.io events"],
    tech: ["Node.js", "Socket.io", "JavaScript"],
    githubUrl: "https://github.com/neba378/ChatApp",
    liveUrl: "https://neba378.github.io/ChatApp/",
    featured: false,
    image: "/images/projects/chat.webp",
    layoutVariant: "archive",
  },
  {
    id: "go-task-management",
    num: "11",
    title: "Go Task Management",
    category: "Backend Systems",
    description:
      "Clean Architecture task and authentication service engineered in Go with JWT authorization.",
    highlights: ["Clean Architecture", "JWT Auth & RBAC"],
    tech: ["Go", "Gin", "MongoDB"],
    githubUrl: "https://github.com/neba378/Task-management",
    featured: false,
    image: "/images/projects/gotask.svg",
    layoutVariant: "archive",
  },
  {
    id: "titanic-chatbot",
    num: "12",
    title: "Titanic AI Chatbot",
    category: "Conversational AI",
    description:
      "Interactive Python-powered conversational web app deployed on Vercel for survival Q&A.",
    highlights: ["Python backend", "Interactive Q&A"],
    tech: ["Python", "AI Chat", "Vercel"],
    githubUrl: "https://github.com/neba378/Titanic-chat-bot",
    liveUrl: "https://titanic-chat-bot.vercel.app",
    featured: false,
    image: "/images/projects/titanic.svg",
    layoutVariant: "archive",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Co-founder",
    organization: "Rhizan Technologies",
    period: "Co-founder",
    location: "Addis Ababa, Ethiopia",
    summary:
      "Co-founded a technology company with fellow computer science graduates, building business management systems, ordering platforms, digital menus, ERP solutions, and web/mobile products.",
    isFounder: true,
  },
  {
    role: "Software Engineer Intern",
    organization: "INSA",
    period: "06/2025 - 09/2025",
    location: "Addis Ababa, Ethiopia",
    summary:
      "Architected the Next.js + TypeScript UI for an Intern Management System, led a 7-developer frontend pod, optimized REST APIs, and implemented RBAC security.",
  },
  {
    role: "Backend Lead",
    organization: "A2SV (Africa to Silicon Valley)",
    period: "02/2023 - Present",
    location: "Adama, Ethiopia",
    summary:
      "Led backend architecture for HakimHub with PostgreSQL and Redis caching, reviewed code across engineering teams, and conducted 20-30 structured technical interviews weekly.",
  },
  {
    role: "Back End Developer",
    organization: "Eskalate",
    period: "02/2024 - 10/2025",
    location: "Remote",
    summary:
      "Designed modular backend services in Go (Gin), Python, and MongoDB using Clean Architecture, automated testing, and edge-case validation.",
  },
  {
    role: "Competitive Programming & Coding Academy",
    organization: "A2SV — Backed by Google",
    period: "02/2024 - 12/2024",
    location: "Adama, Ethiopia",
    summary:
      "Completed rigorous training in Data Structures, Algorithms, and System Design; solved 900+ problems across LeetCode and Codeforces and placed 2nd in A2SV Internal Hackathon.",
  },
];
