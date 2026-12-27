export const profile = {
  name: "Somil Sharma",
  location: "Gurugram, India",
  phone: "+91-8171876285",
  email: "iamsomilsharma@gmail.com",
  linkedin: "https://in.linkedin.com/in/somil-sharma-bits-pilani",
  resumeHref: "/Somil_Sharma_Resume.pdf",
  role: "Product Engineer",
  summary:
    "Full-stack product engineer (React, Next.js, TypeScript on the frontend; Java, Spring Boot, and Postgres on the backend) who builds 0→1 products at startup pace. I joined a US startup at ~30 engineers and shipped through its scale-up past 120, building its CRM from the ground up while working daily with US-based product, design, and GTM teams. Before that I built payment flows processing ~65% of revenue at a fintech. Today I ship on both sides of the stack: frontend features in the CRM and backend work in our Java/Spring Boot services. AI-native workflow, and I own web performance end to end.",
} as const;

export const navigation = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Writing", href: "#writing" },
  { label: "Build", href: "#build" },
  { label: "Contact", href: "#contact" },
] as const;

export const skillGroups = [
  {
    label: "Languages",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "Java",
      "SQL",
      "HTML5",
      "CSS3",
      "Python",
    ],
  },
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "Redux",
      "Responsive design",
      "Core Web Vitals",
      "CrUX",
      "Lighthouse",
      "SEO",
    ],
  },
  {
    label: "Backend",
    items: [
      "Spring Boot",
      "Spring Data JPA",
      "PostgreSQL",
      "REST APIs",
      "Bean Validation",
      "Node.js",
      "NestJS",
    ],
  },
  {
    label: "Tools & Platforms",
    items: [
      "Git",
      "Docker",
      "AWS",
      "Mixpanel",
      "Claude Code",
      "Jira",
      "Linear",
    ],
  },
] as const;

export const experiences = [
  {
    eyebrow: "Nov 2026 - Present",
    company: "Keychain",
    title: "Product Engineer",
    href: "https://www.keychain.com",
    bullets: [
      "Moved from Frontend Engineer to Product Engineer to own features end to end, across the React frontend and Keychain's Java/Spring Boot backend.",
      "Built recording of internal meetings for Keychain's AI notetaker across three Spring Boot services: meeting eligibility rules, org and personal settings, a searchable recordings list, and recording thumbnails generated with ffmpeg.",
      "Built photo-to-contact scanning end to end: presigned uploads and Spring Boot endpoints in the CRM, an LLM extraction service in Python, and daily scan limits shared across pods through Redis.",
      "Built the Saved Lists backend: Postgres schema and repositories, a background task framework that keeps list membership current, and list cards on the activity timeline.",
      "Drove frontend performance work measured on real users: sign-in 15% faster, 300 KB less JavaScript up front, sign-in link page LCP 24% faster, and CRM pickers drawing 150 rows instead of 196K.",
      "Cut CI and deploy time: on-demand environments skip rebuilding unchanged frontend apps (about 9 runner-hours saved a day), and PR test selection runs up to 77% fewer tests per change.",
      "Cut webapp Sentry error volume by 90% (123K to about 12K events a day) and kept it under the org quota since October.",
    ],
  },
  {
    eyebrow: "Aug 2025 - Nov 2026",
    company: "Keychain",
    title: "Frontend Engineer",
    href: "https://www.keychain.com",
    bullets: [
      "Core engineer on Keychain's CRM, built from scratch: shipped the Accounts and Contacts modules end to end, including list views with search, filter, and sort, detail pages, and activity timelines mapping user relationships against a 100K+ company graph.",
      "Started shipping Java/Spring Boot backend work in the CRM: the Import from File API (storage, validation, Slack alerts, and a cleanup job for stale imports) and 'Created by' filters on Accounts, Connections, and Deals.",
      "Built inline editing across the CRM's data tables (Accounts, Deals, Connections) with Excel-like cell editing, optimistic updates, rollback on failure, and full error handling.",
      "Built automated Core Web Vitals monitoring (LCP, INP, CLS) on CrUX data with scheduled Node.js reporting and regression alerting, and used it to catch a production CLS regression.",
      "Work AI-first: maintain the team's Claude Code skills and claude.md conventions, and ran AI-driven spec validation across PRD, Gherkin, and Figma docs that surfaced 31 discrepancies before build.",
      "Rated an exceptional performer in the latest review cycle; mentor two interns.",
    ],
  },
  {
    eyebrow: "May 2024 - Aug 2025",
    company: "smallcase",
    title: "Software Development Engineer 1 - Frontend",
    href: "https://www.smallcase.com",
    bullets: [
      "Prime contributor to the payments modal on a leading retail-investment platform, powering checkout for ~65% of company revenue by integrating multiple microservices into a seamless, robust payment flow.",
      "Refactored complex legacy codebases and added automations, improving performance, readability, and developer productivity while reducing technical debt.",
      "Recognized among the organization's leading performers of the year.",
    ],
  },
  {
    eyebrow: "Jan 2024 - Apr 2024",
    company: "smallcase",
    title: "Frontend Engineer Intern",
    href: "https://www.smallcase.com",
    bullets: [
      "Designed scalable Next.js architecture for the B2B business, and improved page-load times through code splitting, lazy loading, and caching.",
    ],
  },
  {
    eyebrow: "Oct 2023 - Jan 2024",
    company: "Euromonitor International",
    title: "Frontend Engineer Intern",
    href: "https://www.euromonitor.com",
    bullets: [
      "Built a ticket-management application in React.js; rated a top performer with a cumulative score of 34/35.",
    ],
  },
  {
    eyebrow: "May 2023 - Nov 2023",
    company: "Drone AI",
    title: "Founding Engineering Intern",
    href: "https://aidronesoftware.com",
    bullets: [
      "Developed responsive React.js web applications as one of the first engineers on the team.",
    ],
  },
] as const;

export const stackGroups = [
  {
    label: "Site Stack",
    items: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Server Actions",
      "Custom CSS",
    ],
  },
  {
    label: "Backend",
    items: [
      "Java 21",
      "Spring Boot",
      "Spring Data JPA",
      "PostgreSQL",
      "Bean Validation",
    ],
  },
  {
    label: "Engineering Tooling",
    items: ["ESLint", "Prettier", "Static generation", "Lighthouse audit"],
  },
] as const;

export const achievements = [
  "Meta Frontend & App Professional Certification (12 months)",
  "Scaler Frontend Certification - ranked 1st in a batch of 150 students",
  "TOEFL iBT: 118/120 (2026)",
] as const;

export const publications = [
  {
    eyebrow: "Preprint · 2026",
    title:
      "Accessibility and Semantic Quality Regressions in AI-Assisted React Development: An Empirical Study",
    venue: "Zenodo",
    doiHref: "https://doi.org/10.5281/zenodo.20482307",
    replicationHref:
      "https://github.com/SomilKSharma/ai-react-accessibility-study",
    // arXivHref: pending Kästner's endorsement — uncomment once live
    description:
      "Empirical study measuring how AI coding tools (Cursor, Copilot) affect accessibility violations and code complexity in React/TypeScript projects. Uses difference-in-differences with Tobit regression across axe-core audits and AST analysis. Key finding: axe violations show no statistically significant increase attributable to AI assistance; document structure violations are the predominant category.",
  },
] as const;

export const packages = [
  {
    eyebrow: "npm · Open Source",
    title: "qualm-a11y",
    npmHref: "https://www.npmjs.com/package/qualm-a11y",
    githubHref: "https://github.com/SomilKSharma/qualm",
    description:
      "Static AST-level analyzer for LLM-generated React/TypeScript code. Implements the empirical accessibility quality taxonomy from Sharma (2026). Supports SARIF and JSON output for CI/CD pipelines, with a --research-mode flag aligned to the study's violation categories.",
    stats: [
      { label: "Version", value: "1.0.2" },
      { label: "License", value: "MIT" },
      { label: "Engine", value: "Node ≥18" },
      { label: "CLI", value: "qualm-a11y" },
    ],
  },
] as const;

export const education = [
  {
    eyebrow: "Master's",
    school: "Woolf University",
    details: ["MS, Computer Science"],
  },
  {
    eyebrow: "Integrated Bachelor's & Master's",
    school: "BITS Pilani",
    details: ["Physics (Theoretical & Computational)"],
  },
] as const;
