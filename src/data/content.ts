// ALL portfolio content lives here. Edit text, links and images without touching components.

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const asset = (p: string) => `${BASE}/assets/${p}`;

export const spideyArt = {
  mask: asset("spidey/spider_man.png"),
  badge: asset("spidey/spydy.png"),
  hang: asset("spidey/spydy_hang.png"),
  stand: asset("spidey/spydy_stand.png"),
  web: asset("spidey/web1.png"),
};

export const profile = {
  name: "Vraj Maheshwari",
  firstName: "VRAJ",
  lastName: "MAHESHWARI",
  eyebrow: "Your Friendly Neighborhood Engineer",
  subtitle: "Associate Software Engineer · Generative AI · Full-Stack",
  tagline:
    "Building production LLM systems, RAG pipelines, MCP tools, Voice AI agents, AI observability tooling, and scalable backend applications.",
  photo: asset("vraj.png"),
  photoBw: asset("vraj-bw.jpg"),
  photoFallback: asset("portrait-placeholder.svg"),
  resume: asset("Vraj_Maheshwari_Resume.pdf"),
  available: true,
  location: "Nadiad, Gujarat, India",
  phone: "+91 92656 35090",
  email: "vrajmaheshwari06@gmail.com",
  about: [
    "I'm an Associate Software Engineer in the Generative AI department at Mobio Solutions with a B.Tech in Agricultural Information Technology (CGPA 8.22, Distinction). I build production LLM systems across chatbots, Applicant Tracking Systems (ATS), RAG pipelines, Voice AI (ElevenLabs), MCP servers, Claude Skills, and AI observability tooling.",
    "Previously at Brain Bean Technolabs, I engineered Smart Query (SchemaAgent AI) — a multi-ERP natural-language-to-SQL engine deployed on AWS that queries 60M+ records in seconds — alongside a YOLOv8 + InsightFace attendance system (cutting enrollment frames from 100 to 10), a Playwright SaaS monitoring platform, and multi-threaded network scanners.",
  ],
  primaryStack: [
    "Python",
    "Generative AI",
    "Large Language Models",
    "MCP",
    "Laravel",
    "PHP",
    "Flask",
    "React",
    "Anthropic Claude",
    "Claude Code",
    "RAG & ChromaDB",
    "Voice AI (ElevenLabs)",
    "n8n",
    "MySQL",
    "Redis",
    "YOLOv8",
  ],
  stats: [
    { value: 10, suffix: "", label: "Projects" },
    { value: 16, suffix: "", label: "Certificates" },
    { value: 1, prefix: "~", suffix: " yr", label: "Experience" },
    { value: 8.22, decimals: 2, suffix: "", label: "GPA" },
  ],
  featuredCredential: {
    title: "Claude Certified Developer – Foundations",
    code: "CCDF",
    shortLabel: "Anthropic · CCDF (882/1000)",
    status: "Passed · 882/1000",
    issuer: "Anthropic",
    issued: "Sep 18, 2026",
    expires: "Sep 18, 2027",
    badgeImage: asset("certificates/anthropic-ccdf-badge.jpeg"),
    certImage: asset("certificates/anthropic-ccdf-cert.jpeg"),
    credentialUrl: "https://www.credly.com/badges/a268e246-496c-4cbe-860e-26876a550a54",
    summary:
      "Passed the official Anthropic Claude Certified Developer – Foundations (CCDF) certification exam with a score of 882/1000, verified via Credly digital badge and certificate.",
  },
  highlight: {
    title: "Google Student Ambassador (2025–2026)",
    text: "Selected as Google Student Ambassador of campus — leading AI awareness and innovation initiatives, inspiring fellow students to explore artificial intelligence and machine learning, and organizing the Vibe-Codethon hackathon.",
    image: asset("ambassador.png"),
  },
};

export const socials = {
  email: "mailto:vrajmaheshwari06@gmail.com",
  phone: "tel:+919265635090",
  linkedin: "https://linkedin.com/in/vraj-maheshwari-6537ba278",
  github: "https://github.com/vraj-maheshwari",
  instagram: "https://www.instagram.com/vrajuu06",
};

export const marquee = [
  "Generative AI",
  "Anthropic CCDF (882/1000)",
  "RAG & Multi-Agent AI",
  "MCP & Claude Skills",
  "Voice AI (ElevenLabs)",
  "AI Observability",
  "Laravel & Python (Flask)",
  "React & TypeScript",
  "AWS & Redis",
  "Computer Vision (YOLOv8)",
  "Cybersecurity",
  "n8n Automation",
];

export type Level = "ADVANCED" | "PROFICIENT" | "LEARNING";
export const skills: { name: string; category: string; level: Level }[] = [
  { name: "Python & PHP (Laravel)", category: "Languages & Core", level: "ADVANCED" },
  { name: "TypeScript, JavaScript, SQL, Java & C", category: "Languages", level: "PROFICIENT" },
  {
    name: "Claude Code, Claude Skills & MCP Servers",
    category: "Generative AI",
    level: "ADVANCED",
  },
  {
    name: "Generative AI & LLMs (Claude, Gemini, LLaMA2, Together AI)",
    category: "Generative AI",
    level: "ADVANCED",
  },
  {
    name: "RAG, Agents & Semantic Search (ChromaDB, Sentence Transformers, n8n)",
    category: "Generative AI",
    level: "ADVANCED",
  },
  {
    name: "Voice AI & Observability (ElevenLabs, LLM Tracing & Evaluation)",
    category: "Generative AI",
    level: "PROFICIENT",
  },
  {
    name: "Flask, FastAPI, REST APIs & SSE Streaming",
    category: "Backend",
    level: "ADVANCED",
  },
  {
    name: "React.js, ASP.NET Core MVC, Chart.js & Bootstrap",
    category: "Frontend & Web",
    level: "PROFICIENT",
  },
  { name: "MySQL, Redis, SQL Server & MongoDB", category: "Databases", level: "PROFICIENT" },
  {
    name: "Computer Vision (YOLOv8, OpenCV, InsightFace, KNN)",
    category: "AI / ML",
    level: "PROFICIENT",
  },
  {
    name: "Pandas, NumPy, Scikit-learn, Matplotlib & SQLAlchemy",
    category: "Data & ML",
    level: "PROFICIENT",
  },
  {
    name: "AWS, Playwright, Selenium, Celery, Git/GitHub & Security",
    category: "Cloud & Automation",
    level: "PROFICIENT",
  },
];

export const experience = [
  {
    role: "Associate Software Engineer – Generative AI",
    org: "Mobio Solutions Inc., Ahmedabad",
    period: "Jun 2026 – Present",
    summary: "Building and shipping Generative AI products, agent workflows, and backend systems.",
    bullets: [
      "Contribute across chatbot solutions, Applicant Tracking System (ATS) software, Voice AI, and multi-agent workflows.",
      "Build MCP servers and Claude Skills to connect LLM agents to tools and data, using Claude Code daily for engineering.",
      "Develop Voice AI conversational agents integrating ElevenLabs for natural speech with LLM dialogue logic.",
      "Design RAG pipelines combining vector embeddings and semantic search to ground responses in enterprise knowledge bases.",
      "Implement AI observability (tracing, monitoring, and evaluation of LLM/agent behavior) to improve reliability.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "Brain Bean Technolabs Pvt. Ltd., Ahmedabad",
    period: "Dec 2025 – Apr 2026",
    summary: "",
    bullets: [
      "Developed backend systems and database integrations using Laravel, PHP, and Python.",
      "Built the Smart Query (SchemaAgent AI) multi-ERP AI chatbot using Gemini models, MySQL, and Redis for NL-to-SQL analytics.",
      "Implemented dynamic ERP connectivity, chat history, session-based access control, SSE streaming, and Chart.js visualizations.",
      "Worked on AI agent development, prompt generation, and n8n workflow automation.",
    ],
  },
  {
    role: "Trainee – Code Crafters Program",
    org: "Sarjen Systems Pvt. Ltd., Ahmedabad",
    period: "Apr – May 2025 (weekends)",
    summary: "",
    bullets: [
      "Completed practical training in HTML, CSS, JavaScript, and React.js with daily hands-on tasks and peer collaboration.",
      "Mentored by industry professional Mr. Akash Padhiyar.",
    ],
  },
];

export const education = [
  {
    title: "B.Tech in Agricultural Information Technology",
    org: "College of Agricultural Information Technology, Anand Agricultural University (AAU), Anand",
    period: "2022 – 2026",
    note: "CGPA: 8.22 / 10 · Distinction",
  },
  {
    title: "Secondary and Higher Secondary",
    org: "New English School, Nadiad",
    period: "2010 – 2021",
    note: "80% · Distinction",
  },
];

export type ProjectCat = "AI/ML" | "Web" | "Security";
export type Project = {
  title: string;
  description: string;
  stack: string[];
  categories: ProjectCat[];
  github?: string;
  live?: string;
  badge?: string;
  impact: string;
  image: string;
  images: string[];
};

const gallery = (slug: string, count: number, ext = "png", firstExt = ext) =>
  Array.from({ length: count }, (_, i) =>
    asset(`projects/${slug}/${i + 1}.${i === 0 ? firstExt : ext}`),
  );

export const projects: Project[] = [
  {
    title: "Smart Query (SchemaAgent AI) – Multi-ERP AI Chatbot",
    description:
      "Multi-ERP AI chatbot transforming natural language into read-only SQL analytics across 100+ table ERPs with dynamic DB connectivity, session-scoped history, Chart.js reports, and real-time SSE streaming.",
    stack: ["Laravel", "PHP", "Gemini AI", "MySQL", "Redis", "AWS", "SSE", "Chart.js"],
    categories: ["AI/ML", "Web"],
    badge: "FEATURED · 60M+ RECORDS",
    impact:
      "Deployed on AWS; thesis-verified handling 60M+ ERP records with responses in seconds and read-only SQL guardrails.",
    image: asset("projects/schemaagent-ai/1.png"),
    images: gallery("schemaagent-ai", 2),
  },
  {
    title: "Website Monitoring Platform (SaaS)",
    description:
      "Automated SaaS monitoring platform featuring uptime tracking, SSL certificate monitoring, SEO & performance scoring, DNS checks, security audits, and full-site Playwright broken-link crawling.",
    stack: [
      "Python",
      "Flask",
      "React",
      "TypeScript",
      "Celery",
      "Redis",
      "SQLAlchemy",
      "Playwright",
    ],
    categories: ["Web", "Security"],
    badge: "SAAS PLATFORM",
    impact:
      "Background monitoring queues via Celery + Redis with incident management analytics and automated Microsoft Teams alerts.",
    image: "",
    images: [],
  },
  {
    title: "AI Chat Agent with Knowledge Base (RAG)",
    description:
      "Backend system for an AI-powered chat agent with authentication, persistent chat history, and semantic RAG retrieval using ChromaDB & Sentence Transformers with Together AI LLM fallback.",
    stack: ["Python", "Flask", "MERN", "ChromaDB", "Sentence Transformers", "Together AI"],
    categories: ["AI/ML", "Web"],
    github: "https://github.com/vraj-maheshwari/chatbot_backend_prj",
    impact:
      "Hybrid semantic retrieval via ChromaDB embeddings with Together AI LLM fallback, session auth, and persistent chat history.",
    image: asset("projects/chatbot/1.jpeg"),
    images: gallery("chatbot", 6, "png", "jpeg"),
  },
  {
    title: "Face-Based Attendance System v2.0",
    description:
      "Flask-based real-time attendance platform powered by YOLOv8 face detection and InsightFace embeddings with search/filtering, pagination, attendance analytics, and exportable reports.",
    stack: ["Python", "YOLOv8", "InsightFace", "OpenCV", "Flask", "SQL Server"],
    categories: ["AI/ML"],
    badge: "V2.0 · 90% FEWER FRAMES",
    github: "https://github.com/vraj-maheshwari/facial_recognisation_based_attendance_system",
    impact:
      "Reduced required enrollment frames to 10 per person (down from 100 in v1) while delivering analytics dashboards and CSV reports.",
    image: asset("projects/attendance/1.png"),
    images: gallery("attendance", 9),
  },
  {
    title: "LAN Scanner Pro – Network Discovery Tool",
    description:
      "Multithreaded Python network discovery & security suite featuring subnet discovery, port analysis, device fingerprinting, network topology view, vulnerability hints, and CSV/JSON/HTML report exports.",
    stack: ["Python", "Threading", "Sockets", "Tkinter", "ChromaDB", "Together AI"],
    categories: ["Security"],
    github: "https://github.com/vraj-maheshwari/Advanced_Lanscanner",
    live: "https://vraj-maheshwari.github.io/Advanced_Lanscanner/",
    impact:
      "Concurrent CIDR & port scanner with real-time progress, topology visualization, semantic KB fallback, and CSV/JSON/HTML exports.",
    image: asset("projects/lan-scanner/1.png"),
    images: gallery("lan-scanner", 5),
  },
  {
    title: "Zoom Optics – Optical Store Website",
    description:
      "Responsive, SEO-optimized optical store website featuring a product showcase, service sections, interactive image carousel, click-to-call, Google Maps integration, Open Graph, and structured schema markup.",
    stack: ["PHP", "HTML", "CSS", "JavaScript"],
    categories: ["Web"],
    live: "https://zoomoptics.great-site.net/",
    impact:
      "Production business site built for local search visibility, cross-device responsiveness, and customer conversions.",
    image: asset("projects/zoom-optics/1.png"),
    images: gallery("zoom-optics", 5),
  },
  {
    title: "Leave Application Management System",
    description:
      "Web-based platform for students to apply for leave and administrators to review and manage applications, complete with automated SMTP email notifications to parents and IP logging.",
    stack: ["ASP.NET Core MVC", "PHP", "Bootstrap", "SQL Server", "SMTP"],
    categories: ["Web"],
    github: "https://github.com/vraj-maheshwari/leaveapplication",
    impact:
      "End-to-end approval workflow with automated parent SMTP alerts, audit IP logging, and role-based admin controls.",
    image: asset("projects/leave/1.png"),
    images: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 16].map((n) =>
      asset(`projects/leave/${n}.png`),
    ),
  },
  {
    title: "Windows Ports Scanner (CLI + GUI)",
    description:
      "Multi-threaded port scanner tool that scans ports on Windows and identifies the exact services running on each open port across both command-line and Flask web interfaces.",
    stack: ["Python", "Flask", "Threading"],
    categories: ["Security"],
    github: "https://github.com/vraj-maheshwari/port_scanner_project",
    impact:
      "Concurrent multi-threaded TCP port & service discovery available across both CLI and Flask GUI.",
    image: asset("projects/port-scanner/1.png"),
    images: gallery("port-scanner", 2),
  },
  {
    title: "Nail Art Studio Website",
    description:
      "Responsive studio showcase website featuring a dynamic photo gallery and a secure admin panel for managing portfolio content.",
    stack: ["PHP", "HTML", "CSS", "Bootstrap", "JSON"],
    categories: ["Web"],
    live: "https://nailart.great-site.net/",
    github: "https://github.com/vraj-maheshwari/nailartstudio",
    impact:
      "Production-deployed responsive showcase with JSON-backed dynamic gallery management and admin panel.",
    image: asset("projects/nailart/1.png"),
    images: gallery("nailart", 5),
  },
  {
    title: "Trainable AI/ML Chatbot",
    description:
      "Customizable organization chatbot using LLaMA2 and domain data, designed to be trained and fine-tuned on private knowledge bases.",
    stack: ["Python", "LLaMA2", "AI/ML", "LLM"],
    categories: ["AI/ML"],
    badge: "IN PROGRESS",
    impact:
      "Domain-adaptable LLaMA2 architecture designed for per-organization fine-tuning on custom datasets.",
    image: asset("projects/trainable-bot/1.png"),
    images: gallery("trainable-bot", 1),
  },
];

export type CertCat =
  "AI & Data" | "Programming" | "Cybersecurity" | "Remote Sensing (ISRO)" | "Other";
export type Certificate = {
  name: string;
  issuer: string;
  category: CertCat;
  image: string;
  badge?: string;
  date: string;
  credential: string;
};

export const certificates: Certificate[] = [
  {
    name: "Claude Certified Developer – Foundations (CCDF)",
    issuer: "Anthropic",
    category: "AI & Data",
    image: asset("certificates/anthropic-ccdf-cert.jpeg"),
    badge: asset("certificates/anthropic-ccdf-badge.jpeg"),
    date: "Issued Sep 18, 2026 · Score: 882/1000 · Expires Sep 18, 2027",
    credential: "https://www.credly.com/badges/a268e246-496c-4cbe-860e-26876a550a54",
  },
  {
    name: "CodeCrafters – Next Gen Development Program",
    issuer: "Sarjen Systems Pvt. Ltd.",
    category: "Programming",
    image: asset("certificates/img1.jpeg"),
    date: "Apr – May 2025",
    credential: "",
  },
  {
    name: "Python for Beginners",
    issuer: "Sololearn",
    category: "Programming",
    image: asset("certificates/img2.png"),
    date: "17 Feb 2025 · ID: CC-K6YQCMKX",
    credential: "",
  },
  {
    name: "Alpha (DSA with Java)",
    issuer: "Apna College",
    category: "Programming",
    image: asset("certificates/img3.png"),
    date: "ID: 67b2c9d5b5dc83db4902a4e7",
    credential: "",
  },
  {
    name: "Prompt Engineering",
    issuer: "Sololearn",
    category: "AI & Data",
    image: asset("certificates/img4.png"),
    date: "17 Feb 2025 · ID: CC-QQLR61GR",
    credential: "",
  },
  {
    name: "Remote Sensing and Digital Image Analysis",
    issuer: "ISRO (IIRS, Dehradun)",
    category: "Remote Sensing (ISRO)",
    image: asset("certificates/img5.png"),
    date: "21 Oct 2024 · Grade A+",
    credential: "https://certificate.iirs.gov.in",
  },
  {
    name: "Introduction to Java",
    issuer: "Sololearn",
    category: "Programming",
    image: asset("certificates/img6.png"),
    date: "18 Sep 2023 · ID: CC-W0QWXI85",
    credential: "",
  },
  {
    name: "Get Started with Prompt Flow to Develop LLM Apps",
    issuer: "Microsoft",
    category: "AI & Data",
    image: asset("certificates/img7.png"),
    date: "16 Feb 2025",
    credential: "",
  },
  {
    name: "Generative AI in Practice",
    issuer: "Sololearn",
    category: "AI & Data",
    image: asset("certificates/img8.png"),
    date: "27 Feb 2025 · ID: CC-SOUZUZB7",
    credential: "",
  },
  {
    name: "Geodata Processing Using Python and Machine Learning",
    issuer: "ISRO (IIRS, Dehradun)",
    category: "Remote Sensing (ISRO)",
    image: asset("certificates/img9.png"),
    date: "24 Mar 2025 · Grade A+",
    credential: "https://certificate.iirs.gov.in",
  },
  {
    name: "Application of AI/ML Model for Crop Acreage Mapping",
    issuer: "ISRO (IIRS, Dehradun)",
    category: "Remote Sensing (ISRO)",
    image: asset("certificates/img10.png"),
    date: "28 Apr 2025",
    credential: "https://certificate.iirs.gov.in",
  },
  {
    name: "Cybersecurity Analyst Job Simulation",
    issuer: "Tata (Forage)",
    category: "Cybersecurity",
    image: asset("certificates/img11.jpeg"),
    date: "29 Jun 2025",
    credential: "",
  },
  {
    name: "Basics of Remote Sensing, GIS and GNSS",
    issuer: "ISRO (IIRS, Dehradun)",
    category: "Remote Sensing (ISRO)",
    image: asset("certificates/img12.png"),
    date: "18 Dec 2024 · Grade A",
    credential: "https://certificate.iirs.gov.in",
  },
  {
    name: "HackOrbit 2025 – National Hackathon",
    issuer: "MITS Gwalior (Unstop)",
    category: "Other",
    image: asset("certificates/img13.jpg"),
    date: "2025 · Team TechBuz",
    credential: "",
  },
  {
    name: "SQL (Intermediate)",
    issuer: "HackerRank",
    category: "Programming",
    image: asset("certificates/img14.png"),
    date: "24 Jul 2025 · ID: 9365BA4F8358",
    credential: "",
  },
  {
    name: "Data Analytics Job Simulation",
    issuer: "Deloitte (Forage)",
    category: "AI & Data",
    image: asset("certificates/img15.png"),
    date: "15 Sep 2025",
    credential: "",
  },
];

export type Achievement = {
  icon: string;
  badge?: string;
  href?: string;
  title: string;
  text: string;
};

export const achievements: Achievement[] = [
  {
    icon: "✴️",
    badge: asset("certificates/anthropic-ccdf-badge.jpeg"),
    href: "https://www.credly.com/badges/a268e246-496c-4cbe-860e-26876a550a54",
    title: "Anthropic Certified Developer",
    text: "Claude Certified Developer – Foundations (CCDF) · Score 882/1000 · Credly Verified",
  },
  {
    icon: "⭐",
    title: "Star Student Award",
    text: "Awarded Star Student recognition in 2022 for academic excellence and overall performance",
  },
  { icon: "🥇", title: "Gold Medalist", text: "4x100m Relay, University Athletics Meet" },
  {
    icon: "🎖️",
    title: "NCC 'A' Certificate Holder",
    text: "National Cadet Corps certification demonstrating leadership and discipline",
  },
  {
    icon: "⛺",
    title: "NCC Annual Training Camp",
    text: "Certificate Holder — completed intensive training program",
  },
  {
    icon: "🏆",
    title: "National Hackathon Participant",
    text: "HackOrbit 2025 at MITS, Gwalior (Team TechBuz)",
  },
  {
    icon: "🤝",
    title: "Certified NSS Volunteer",
    text: "National Service Scheme — community service and social development",
  },
  {
    icon: "🧠",
    title: "Google Student Ambassador",
    text: "2025–2026 · Campus AI lead & Vibe-Codethon organizer",
  },
];

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];
