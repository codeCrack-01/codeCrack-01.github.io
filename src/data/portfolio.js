export const personal = {
  name: "Zain Ahmed Khan",
  email: "program01code@gmail.com",
  phone: "0300-9647682",
  github: "https://github.com/codeCrack-01",
  linkedin: "https://linkedin.com/in/zain-ahmed-27a848381",
  cgpa: "3.81",
  university: "LUMS",
  degree: "BS Computer Science",
  batch: "2025 – 2029",
  taglines: ["Backend engineer and CS student"],
  blurb:
    "I'm a second-year computer science student at LUMS in Lahore. Mostly I write backends. Right now that means Vergate, a scanner that checks whether a website is ready to launch, and research with Dr. Abdul Ali Bangash.",
};

// `size` decides where a project sits in the Work section:
// "lead" (big screenshot), "main" (described in full), or "small" (short list).
export const projects = [
  {
    title: "Vergate",
    subtitle: "Checks whether a website is ready to launch",
    size: "lead",
    shot: "/shots/vergate.webp",
    tags: ["Security scanning", "MCP", "REST API", "CLI"],
    desc: "Paste in a URL and Vergate checks its security, performance, SEO and accessibility, then tells you how to fix what it finds. The passive security scan takes under five seconds. There are 17 MCP tools too, so a coding agent can run the checks itself.",
    aside: "When we pointed it at vergate.dev, it found eight security issues on our own site. We fixed them all and published the report.",
    url: "https://vergate.dev/?utm_source=portfolio&utm_medium=website&utm_campaign=launch&utm_content=personal-portfolio",
  },
  {
    title: "NockIt",
    subtitle: "Phone notifications from your coding agent",
    size: "main",
    shot: "/shots/nockit.webp",
    tags: ["TypeScript", "FastMCP", "ntfy"],
    desc: "Your coding agent pings your phone when it finishes, breaks, or needs an answer, so you can leave the desk. It's an open-source MCP server that sends through ntfy.sh, with a small CLI to set it up.",
    url: "https://nockit.uk",
    github: "https://github.com/codeCrack-01/NockIt",
  },
  {
    title: "raqm-core",
    subtitle: "One Python SDK for Pakistani payment gateways",
    size: "main",
    tags: ["Python", "httpx", "Pydantic"],
    desc: "Every payment gateway in Pakistan has its own API. This puts one typed, async Python interface in front of them. EasyPaisa works today; JazzCash and the banks are next. It's on PyPI and still pre-alpha.",
    url: "https://pypi.org/project/raqm-core/",
    github: "https://github.com/codeCrack-01/raqm-core",
  },
  {
    title: "Overleaf MCP",
    subtitle: "Lets an AI agent edit Overleaf papers",
    size: "main",
    tags: ["Python", "FastAPI", "Git"],
    desc: "Lets Claude Code and other agents read and edit an Overleaf paper through git. It handles the bibliography, compiles the LaTeX, then commits and pushes.",
    github: "https://github.com/codeCrack-01/overleaf_mcp",
  },
  {
    title: "LRS Portal",
    subtitle: "Community portal for LRS",
    size: "small",
    tags: ["Full-stack"],
    desc: "The members' dashboard and tools for LRS, where I help run tech.",
    url: "https://portal.lrslums.com",
  },
  {
    title: "TestFast",
    subtitle: "Test generator for FastAPI",
    size: "small",
    tags: ["Rust", "CLI"],
    desc: "A Rust CLI that reads a FastAPI project and has an LLM write its pytest suite.",
    github: "https://github.com/codeCrack-01/testfast",
  },
  {
    title: "JottedNotes",
    subtitle: "Offline notes in the browser",
    size: "small",
    tags: ["Ruby on Rails", "IndexedDB", "PWA"],
    desc: "A notes app that works offline and keeps everything in your browser.",
    url: "https://codecrack-01.github.io/JottedNotes/",
    github: "https://github.com/codeCrack-01/JottedNotes",
  },
  {
    title: "MakeItDone",
    subtitle: "Image compression and conversion",
    size: "small",
    tags: ["FastAPI", "Docker", "React"],
    desc: "Compresses and converts images. The server naps, so give it a few minutes to wake up.",
    url: "https://makeitdone-frontend.onrender.com/",
    github: "https://github.com/codeCrack-01/makeitdone",
  },
  {
    title: "Formulator",
    subtitle: "Unit and currency converter for Android",
    size: "small",
    tags: ["Kotlin", "Android"],
    desc: "An Android app for units, currencies and dimensional analysis. Still in progress.",
    github: "https://github.com/codeCrack-01/formulator_app",
  },
  {
    title: "Email analyzer",
    subtitle: "Built at the Softec AI Hackathon",
    size: "small",
    tags: ["Python", "LangChain", "Streamlit"],
    desc: "Scores and sorts your email. Built with a team at the Softec AI Hackathon at FAST.",
    url: "https://softecaihack-3e2pwy7vc4g7k94ehjghsq.streamlit.app/",
  },
];

export const research = [
  {
    title: "A paper in progress",
    supervisor: "Dr. Abdul Ali Bangash",
    period: "2026 to now",
    desc: "I'm working with Dr. Bangash on an upcoming paper. I'll link it here when it's out.",
  },
  {
    title: "A Large-Scale Empirical Analysis of Cross-Platform Assessment for Deep Learning Models",
    supervisor: "Ahmed Wali",
    period: "2025 to 2026",
    desc: "Can you run a model once on your laptop and predict its speed on a phone, a Jetson Nano or a supercomputer? That was the question. I built the benchmarking pipeline, which ran 39 models across ONNX, PyTorch and TensorFlow Lite, each one isolated so a crash didn't take down the whole run. We finished in February 2026.",
  },
];

export const experience = [
  {
    role: "Founder",
    platform: "Vergate",
    period: "Aug 2026 to now",
    desc: "I started it and I lead it. Beyond the basic scan, I work on active tests for SQL injection, XSS and open redirects that run in throwaway containers, and on checks for services like GitHub, Vercel, Supabase and Cloudflare.",
    links: [{ label: "vergate.dev", url: "https://vergate.dev" }],
  },
  {
    role: "Backend engineer",
    platform: "FlyRank AI",
    period: "Jun to Aug 2026",
    desc: "FlyRank helps brands show up in Google and in AI answers. I worked on the backend for its content engine, AI visibility tools and page optimization.",
    links: [{ label: "flyrank.com", url: "https://flyrank.com" }],
  },
  {
    role: "Freelance backend developer",
    platform: "Fiverr and direct clients",
    period: "Jun 2026 to now",
    desc: "I build FastAPI backends and AI automations for clients.",
    links: [
      { label: "FastAPI gig", url: "https://www.fiverr.com/s/qDmV7qy" },
      { label: "Automation gig", url: "https://www.fiverr.com/s/bdVgrYm" },
    ],
  },
];

export const skills = {
  Languages: [
    "Python",
    "C/C++",
    "C#",
    "Kotlin",
    "Java",
    "JavaScript",
    "TypeScript",
    "HTML/CSS/HTMX",
    "Ruby",
  ],
  Backend: [
    "FastAPI",
    "Django",
    "Flask",
    "Ruby on Rails",
    "ASP.NET Core",
    "Spring Boot (learning)",
  ],
  Databases: [
    "PostgreSQL",
    "Supabase",
    "SQLite",
    "SQL Server",
    "IndexedDB",
  ],
  "Shipping and automation": [
    "Docker",
    "Linux (Fedora)",
    "Git & GitHub",
    "GitHub Actions CI/CD",
    "Render",
    "Vercel",
    "n8n",
  ],
  "Machine learning": [
    "ONNX Runtime",
    "PyTorch",
    "TensorFlow Lite",
    "NumPy",
    "Scikit-Learn",
  ],
  Testing: ["pytest", "JUnit", "Jest"],
  "Also comfortable with": [
    "TCP/UDP Networking (Java)",
    "Progressive Web Apps",
    "Hardware Interfacing",
    "Formal Verification & Memory Safety",
    "Embedded Systems & Robotics",
  ],
};

export const recognition = [
  "First place overall at NASA Space Apps, local region (UMT Lahore)",
  "Competed in the National Robotics Engineering Competition, NERC 2026",
];

export const certificates = [
  { label: "Git and GitHub, IBM", url: "https://coursera.org/share/9824efc9aeae0a2b044339d5a11722e7" },
  { label: "Intermediate FastAPI, Coursera", url: "https://www.coursera.org/account/accomplishments/verify/C9OZOUTYSXHM" },
  { label: "Ruby on Rails, Packt", url: "https://www.coursera.org/account/accomplishments/verify/4M3IWFOKQGBU" },
  { label: "Java networking, Udemy", url: "https://www.udemy.com/certificate/UC-face6696-f33c-4a72-92d0-239eb723c25d/" },
];

export const education = [
  {
    institution: "Lahore University of Management Sciences (LUMS)",
    degree: "BS Computer Science",
    period: "2025 to 2029",
    detail: `CGPA ${personal.cgpa} out of 4.0`,
  },
  {
    institution: "APS School & College, Rahim Yar Khan",
    degree: "FSc Pre-Engineering and Matriculation",
    period: "2021 to 2025",
    detail: "",
  },
];

export const researchInterests = [
  "Software Development",
  "System Design",
  "SWE for AI Systems",
  "Reliable & Testable Backend Infrastructure",
  "Automated Testing & CI/CD Pipelines",
  "Embedded Systems & Robotics",
];

export const activities = [
  {
    role: "Assistant director, Tech & Innovation",
    platform: "LRS at LUMS",
    logo: "/logos/lrs.webp",
    period: "2025 to now",
    desc: "I help run the tech side and build the members' portal.",
  },
  {
    role: "HackX member",
    platform: "SPADES at LUMS",
    logo: "/logos/spades.svg",
    period: "2025 to now",
    desc: "Hackathons and quick prototypes with a small team.",
  },
];

export const faq = [
  {
    question: "What engineering work is Zain Ahmed Khan open to?",
    answer:
      "Internships, freelance contracts, and full-time backend engineering roles focused on distributed systems, high-performance APIs, and ML infrastructure.",
  },
  {
    question: "What is Zain's core tech stack?",
    answer:
      "Python, FastAPI, Django, C/C++, TypeScript, Ruby on Rails, PostgreSQL, Docker, and CI/CD pipelines — spanning backend frameworks, databases, and DevOps automation.",
  },
  {
    question: "Has Zain shipped production software?",
    answer:
      "Yes. Vergate, his flagship security, performance and SEO platform, is live at vergate.dev — alongside NockIt, an open-source MCP server that pushes phone notifications from AI coding agents, the raqm-core payment SDK on PyPI, and deployed apps like MakeItDone and JottedNotes.",
  },
  {
    question: "What is Zain's education and academic standing?",
    answer:
      "A second-year BS Computer Science student at LUMS (2025–2029) with a 3.81/4.0 CGPA, currently doing research under Dr. Abdul Ali Bangash. Earlier research with Ahmed Wali, A Large-Scale Empirical Analysis of Cross-Platform Assessment for Deep Learning Models, was completed in February 2026.",
  },
  {
    question: "Has Zain earned any recognitions or awards?",
    answer:
      "1st position overall at the NASA Space Apps Competition (local region), an active competitor in NERC 2026, and certifications in Git & GitHub, Ruby on Rails, and Java networking.",
  },
];
