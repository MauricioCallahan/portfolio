export type ResumeEntry = {
  id: string;
  title: string;
  organization?: string;
  location?: string;
  dates?: string;
  duration?: string;
  summary: string;
  bullets: string[];
  context?: string;
  technologies?: string[];
  projectHref?: string;
};

export const resumeProfile = {
  name: "Mauricio S. Callahan",
  email: "mauricioscallahan@outlook.com",
  phone: "+1 (419) 310-8995",
  github: "https://github.com/MauricioCallahan",
  pdfHref: "/images/profile/Resume.pdf",
};

export const resumeSections: { id: string; title: string; entries: ResumeEntry[] }[] = [
  {
    id: "education", title: "Education",
    entries: [{
      id: "miami-university", title: "Miami University", location: "Oxford, OH", dates: "May 2027",
      summary: "Computer Science · Finance minor",
      bullets: [
        "Bachelor of Arts in Computer Science, Minor in Finance",
      ],
    }],
  },
  {
    id: "experience", title: "Experience",
    entries: [
      {
        id: "jpmorgan-chase", title: "Software Engineering Intern", organization: "JPMorgan Chase",
        location: "Columbus, OH", dates: "June 2026 – August 2026", summary: "JPMorgan Chase",
        bullets: [
          "Reduced API overhead by 95% by engineering a bulk ACH cancellation system batching 20-30 transactions per call",
          "Eliminated manual ID entry via server side PostgreSQL lookups, cutting inputs from 4 per transaction to 2 per batch",
          "Verified the cancellation API with 30+ JUnit tests in Jenkins, Bruno validation, and senior engineer code review",
          "Automated Splunk query generation from natural language via an internal MCP server, cutting log analysis time",
        ],
        context: "My focus was backend systems supporting ACH transactions: API functionality for cancellations, efficient database operations, and correct transaction handling.",
        technologies: ["Java", "Spring Boot", "PostgreSQL", "JUnit", "Jenkins", "Bruno", "MCP", "Splunk"],
      },
      {
        id: "peer-career-coach", title: "Peer Career Coach",
        organization: "Miami University, Center for Career Exploration and Success", location: "Oxford, OH",
        dates: "August 2025 – Present", summary: "Miami University · CCES",
        bullets: [
          "Conduct 1:1 resume reviews and mock interviews, and provide career guidance to students",
          "Facilitate workshops and deliver 3+ presentations per semester on professional and career readiness",
          "Collaborate with student workers and career staff to improve coaching strategies and interview preparation resources",
        ],
        context: "Alongside technical work, I support students through resume and cover letter reviews, mock interviews, professional presentations, and tabling for CCES.",
      },
    ],
  },
  {
    id: "projects", title: "Projects",
    entries: [
      {
        id: "promptling", title: "Promptling", dates: "November 2026", summary: "Desktop companion for Claude",
        technologies: ["Electron", "TypeScript", "Claude Code Headless", "Playwright"], projectHref: "/projects#promptling",
        bullets: [
          "Built a Windows desktop companion with a global hotkey to chat with Claude over any app, plus chat search",
          "Hardened Electron with context isolation, a strict CSP, typed IPC via context bridges, and blocked navigation",
          "Classified Claude Code failures (offline, rate limit, signed out, timeout), recovering transient ones with Retry",
          "Shipped 100+ automated tests (27 Playwright end to end) with a fake Claude CLI for deterministic runs",
        ],
      },
      {
        id: "riven-market", title: "Riven Market Pricing Tool", dates: "March 2026", duration: "About 3–4 months", summary: "Live auction price estimation",
        technologies: ["React", "TypeScript", "TanStack Query", "Python", "Flask"], projectHref: "/projects#riven-market",
        bullets: [
          "Developed a price estimator for player traded items across 4 platforms from live auction data",
          "Engineered a 6 stage pricing engine using cosine similarity, archetype matching, and IQR outlier removal",
          "Filtered fake listings with a bid validator that sets 3 confidence tiers from bidder reputation, timing, and jumps",
          "Kept a React and TypeScript search UI responsive under a 3 requests/sec API limit with a shared rate limiter",
        ],
      },
      {
        id: "pose-detection", title: "Pose Detection", dates: "May 2026", duration: "About 2 months", summary: "Predicting body joints from radar",
        technologies: ["Python", "PyTorch", "NumPy"], projectHref: "/projects#radar-pose",
        bullets: [
          "Trained a custom CNN and modified ResNet18 with a 4 person team to predict 17 body joints from radar data",
          "Preprocessed MMVR radar data by normalizing inputs and generating Gaussian target heatmaps for training",
          "Compared ResNet18 against a custom CNN across 6 metrics, raising PCK@5% from 0.117 to 0.931",
        ],
      },
    ],
  },
  {
    id: "activities", title: "Leadership",
    entries: [{
      id: "shpe-president", title: "Co-President", organization: "Society of Hispanic Professional Engineers (SHPE)",
      location: "Oxford, OH", dates: "April 2025 – May 2026", summary: "SHPE · Chapter leadership",
      bullets: [
        "Liaised between the student chapter, National SHPE, and Miami University’s engineering department",
        "Coordinated local events to promote academic excellence and increase engagement for undergraduate STEM",
        "Doubled chapter membership (10 to 20) via corporate events, including Essity and Avery Dennison",
      ],
    }],
  },
  {
    id: "skills", title: "Technical Skills",
    entries: [{
      id: "technical-skills", title: "Tools & Technologies", summary: "Languages, frameworks & developer tools",
      bullets: [
        "Languages: Java, JavaScript, TypeScript, Python, SQL",
        "Frameworks & Libraries: Spring Boot, Flask, Next.js, React.js, Electron, PyTorch, NumPy",
        "Databases: PostgreSQL, MySQL",
        "Testing: JUnit, Playwright, Bruno",
        "Cloud & DevOps: AWS, Docker, Jenkins, Linux",
        "AI Tools: GitHub Copilot, MCP, Claude Code, Codex",
        "Developer Tools: Jira, Confluence, GitHub, Bitbucket, Splunk, REST APIs, CI/CD, Maven, Git",
      ],
    }],
  },
];
