// ─────────────────────────────────────────────────────────────────────────────
// EDIT YOUR PORTFOLIO HERE
// This is the single source of truth for everything shown on the site.
// Replace the placeholder text (marked TODO) with your real information.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Taís Santos",
  // Your photo: save the image as /public/profile.jpg (or .png) and keep this path.
  // If the file is missing, the site shows your initials instead — no broken image.
  photo: "/profile.jpeg",
  role: "Software Development Engineer in Test (SDET)",
  tagline:
    "With 6+ years of experience in QA, including manual and automated testing, I build quality engineering into modern web, mobile, and API products, designing test automation and CI/CD pipelines with the right tools for each stack, plus AI-assisted workflows that help teams ship faster and safer.",
  location: "Open to remote",
  available: true, // shows the status badge below
  availableText: "Open to connect",
  email: "tais.santos.dev@gmail.com",
  // Resume file lives in /public. PDF is recommended for recruiters; .docx works too.
  // Leave it as "" to hide the button entirely.
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/tais-santos-dev",
    linkedin: "https://www.linkedin.com/in/ta%C3%ADs-santos-3202931b1",
    whatsapp: "https://wa.me/5515997817243", // +55 15 99781-7243
  },
  // 2–4 short paragraphs about you, written for international recruiters.
  about: [
    "I'm a Software Development Engineer in Test (SDET) with 6+ years of experience in QA, including manual and automated testing, who builds quality into modern products end to end. I'm comfortable across the stack and pick the right framework for each problem (Playwright, Cypress, Appium, Selenium WebDriver, REST Assured, and contract testing) instead of betting on a single tool.",
    "My work spans end-to-end, API, and mobile testing, plus performance, accessibility, and security, with active participation throughout the Software Development Lifecycle (SDLC), from test strategy to production validation and monitoring.",
    "I'm polyglot across TypeScript, JavaScript, and Python, and I wire automation into CI/CD (GitHub Actions, Azure DevOps) with Docker, quality gates, and static analysis so feedback stays fast and reliable.",
    "I also leverage AI-assisted workflows and intelligent agents to accelerate test generation, data creation, failure analysis, and root cause investigation. I'm ISTQB CTFL certified and fluent in English and Portuguese.",
  ],
};

export type Skill = { name: string; items: string[] };

export const skills: Skill[] = [
  {
    name: "Test Automation & Frameworks",
    items: ["Framework design", "Playwright", "Cypress", "Appium", "PyTest", "Selenium WebDriver", "TypeScript", "JavaScript", "Python", "Java"],
  },
  {
    name: "API & Data",
    items: ["Postman", "REST APIs", "REST Assured", "JMeter", "SQL", "MySQL Workbench", "DBeaver", "MongoDB"],
  },
  {
    name: "CI/CD & Quality Gates",
    items: ["GitHub Actions", "Azure DevOps", "Docker", "SonarQube", "Static Analysis", "Monorepos"],
  },
  {
    name: "AI-Assisted Testing",
    items: ["Test generation", "Test data creation", "Failure analysis", "Root cause investigation", "Intelligent agents"],
  },
  {
    name: "Quality Engineering",
    items: ["Test Strategy & Planning", "BDD Modeling", "Risk-Based Testing", "Test Data Management", "Production Monitoring", "Quality Metrics"],
  },
  {
    name: "Testing & Methodologies",
    items: ["E2E", "Regression", "Integration", "Exploratory", "Accessibility", "Usability", "Agile Scrum", "Kanban", "Jira", "Zephyr", "Shift-Left", "Continuous Testing", "ISTQB CTFL"],
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    company: "AB InBev",
    role: "Mobile QA Automation Engineer",
    period: "Jun 2026 to Present",
    location: "Belgium",
    highlights: [
      "Design, build, and maintain mobile automated tests with Appium, Python, and PyTest, covering end-to-end user journeys across multiple markets and application configurations for AB InBev's global apps.",
      "Own Health Check and Regression suites executed on real devices and cloud-based device farms (LambdaTest), integrated into CI/CD pipelines for continuous feedback on every build.",
      "Continuously improve the automation framework for stability, maintainability, and execution efficiency, and triage failures to separate real product defects from flaky tests, test data gaps, and environment issues.",
      "Perform manual testing on Android and iOS during each release validation window, complementing automated coverage.",
      "Collaborate with global teams. Primary focus on mobile automation, also contributing to web testing with Selenium WebDriver and Java.",
    ],
  },
  {
    company: "Conexa Saúde",
    role: "QA Automation Engineer / SDET",
    period: "Sep 2021 to May 2026",
    location: "Full-time, Remote",
    highlights: [
      "Built and executed automated Web and API tests with Playwright + TypeScript and Cypress + JavaScript, owning the full quality cycle from test planning to release delivery with a strong focus on user experience.",
      "Designed and built custom AI agents and skills to accelerate test scenario creation, generate test data, and support log analysis and fault identification, cutting manual effort and boosting productivity.",
      "Ran functional, non-functional, exploratory, and regression testing across web, iOS, and Android applications.",
      "Active in Scrum and Kanban ceremonies, backlog organization, and bug analysis; tools: Postman, Jira, Git/GitLab/GitHub, DBeaver.",
    ],
  },
  {
    company: "D&D Tech Solutions",
    role: "QA Analyst",
    period: "Feb 2020 to Sep 2021",
    location: "Solar Coca-Cola, Brazil",
    highlights: [
      "Worked across multiple squads simultaneously for the Solar Coca-Cola client, owning deliverable quality from requirements to post-production validation.",
      "Planned and executed functional, non-functional, regression, and exploratory tests for web and mobile (iOS/Android), keeping fully traceable test documentation.",
      "Mentored junior QAs and ran feature demos for stakeholders; tools: Azure DevOps, Postman, MySQL Workbench.",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
};

// Pulled from github.com/tais-santos-dev. Reorder or trim as you like.
export const projects: Project[] = [
  {
    title: "QA Automation Agents",
    description:
      "Playwright + TypeScript E2E suite for OrangeHRM with CI/CD quality gates and AI-powered agents for failure analysis, coverage reporting, and test generation.",
    tags: ["Playwright", "TypeScript", "AI Agents", "CI/CD"],
    github: "https://github.com/tais-santos-dev/qa-automation-agents",
    featured: true,
  },
  {
    title: "QA AI Testing",
    description:
      "Testing framework for AI systems: automated prompt injection, hallucination detection, LLM consistency checks, and OWASP LLM Top 10 validation using LLM-as-Judge with calibrated rubrics and golden datasets.",
    tags: ["LLM-as-Judge", "OWASP LLM Top 10", "Prompt Injection"],
    github: "https://github.com/tais-santos-dev/qa-ai-testing",
    featured: true,
  },
  {
    title: "QA Automation Security",
    description:
      "QA suite with a security layer covering XSS, SQL injection, auth bypass, and OWASP Top 10 validation, integrated into a Playwright CI/CD pipeline with AI-powered analysis.",
    tags: ["OWASP Top 10", "Security", "Playwright"],
    github: "https://github.com/tais-santos-dev/qa-automation-security",
    featured: true,
  },
  {
    title: "QA Performance",
    description:
      "Performance testing with AI analysis covering automated load testing, Core Web Vitals monitoring, latency regression detection between deploys, and executive reports using k6, Lighthouse, and Claude.",
    tags: ["k6", "Lighthouse", "Core Web Vitals"],
    github: "https://github.com/tais-santos-dev/qa-performance",
  },
  {
    title: "QA Accessibility",
    description:
      "Automated accessibility testing with AI for WCAG 2.1 A/AA/AAA validation, using the Playwright accessibility tree plus Claude for semantic analysis, violation explanation, and remediation guidance.",
    tags: ["WCAG 2.1", "Accessibility", "Playwright"],
    github: "https://github.com/tais-santos-dev/qa-accessibility",
  },
  {
    title: "QA Mobile",
    description:
      "Cross-device mobile E2E testing with Playwright mobile viewports and Appium, AI-powered visual regression detection, and gesture interaction testing for iOS and Android.",
    tags: ["Appium", "Mobile", "Visual Regression"],
    github: "https://github.com/tais-santos-dev/qa-mobile",
  },
  {
    title: "QA Data Quality",
    description:
      "Data quality framework with AI agents for schema validation, completeness checks, statistical drift detection, and business rule enforcement across data pipelines using Python, Great Expectations, and Claude.",
    tags: ["Python", "Great Expectations", "Data Quality"],
    github: "https://github.com/tais-santos-dev/qa-data-quality",
  },
];
