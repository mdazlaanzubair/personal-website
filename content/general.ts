export interface SocialLink {
  label: string
  handle: string
  /** Compact handle for narrow rail rows. */
  shortHandle?: string
  href: string
  external?: boolean
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  companyUrl: string
  location: string
  timeframe: string
  summary: string
  /** One-paragraph version used on the About timeline. */
  brief: string
  highlights: string[]
  stack: string[]
  ndaNote?: string
}

export interface EducationItem {
  degree: string
  institution: string
  institutionUrl: string
  location: string
  timeframe: string
  focus: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface ResearchPaper {
  id: string
  status: "published" | "ready-to-submit"
  statusLabel: string
  year: string
  title: string
  authors: string
  authorRole: string
  venue: string
  doi?: string
  doiUrl?: string
  repoUrl?: string
  summary: string
  metrics: Array<{ label: string; value: string }>
  /** Condensed copy for cards; every figure also appears in summary or metrics. */
  card: {
    title: string
    /** Short venue name for the card tag; empty until published. */
    journal: string
    authors: string
    venue: string
    meta: string
    /** One plain-language sentence shown on the Research page card. */
    takeaway: string
    summary: string
  }
}

export interface InquiryTopicOption {
  value: "role" | "advisory" | "research" | "writing" | "other"
  label: string
  description: string
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mdazlaanzubair.com"

export const IDENTITY = {
  fullName: "Muhammad Azlaan Zubair",
  shortName: "Azlaan Zubair",
  handle: "mdazlaanzubair",
  role: "Product Engineer",
  subtitle:
    "AI systems, production frontend architecture, and peer-reviewed AI research",
  tagline: "AI systems and peer-reviewed research",
  intro:
    "Building fast, reliable web and AI products. 5+ years shipping production frontend and full-stack software, backed by peer-reviewed AI4SE research.",
  headline:
    "Product Engineer building fast, reliable web and AI products, backed by 5+ years of production frontend and full-stack delivery and peer-reviewed AI research.",
  shortBio:
    "I build production web and AI interfaces end-to-end (Next.js, React 19, TypeScript, SSE/WebSockets) and publish peer-reviewed research on LLM evaluation and efficient computer vision.",
  email: "mdazlaanzubair@gmail.com",
  location: "Karachi, Pakistan",
  locationNote: "Karachi, Pakistan (Remote & EU Relocation)",
  timezone: "PKT (UTC+5)",
  overlapNote: "Overlaps EU, UK, and US morning working hours.",
  availability:
    "Open to remote global roles, EU relocation, and funded PhD or RA labs.",
  experienceFloor: "5+ years shipping production web & AI products",
  avatar: "/content-assets/brand/headshot.webp",
  portrait: "/content-assets/brand/headshot.webp",
  logoLight: "/AZ-logo-light.svg",
  logoDark: "/AZ-logo-dark.svg",
} as const

export const VERIFIED_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    handle: "github.com/mdazlaanzubair",
    shortHandle: "github.com/mdazlaanzubair",
    href: "https://github.com/mdazlaanzubair",
    external: true,
  },
  {
    label: "LinkedIn",
    handle: "linkedin.com/in/mdazlaanzubair",
    shortHandle: "in/mdazlaanzubair",
    href: "https://linkedin.com/in/mdazlaanzubair",
    external: true,
  },
  {
    label: "Google Scholar",
    handle: "M. A. Zubair",
    href: "https://scholar.google.com/citations?user=K7XC7-MAAAAJ",
    external: true,
  },
  {
    label: "Email",
    handle: "mdazlaanzubair@gmail.com",
    href: "mailto:mdazlaanzubair@gmail.com",
    external: false,
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Product & Frontend",
    items: [
      "React 19",
      "Next.js App Router",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "HTML/CSS (LTR & RTL)",
      "Grails / GSP",
    ],
  },
  {
    category: "Backend & Real-Time",
    items: [
      "Node.js",
      "Express",
      "Next.js API Routes",
      "REST APIs",
      "WebSockets",
      "Server-Sent Events (SSE)",
      "MongoDB",
      "Microsoft Graph API",
      "MSAL & OAuth 2.0",
    ],
  },
  {
    category: "AI, Evaluation & Automation",
    items: [
      "LLM Evaluation & Prompt Engineering",
      "RAG",
      "LangChain",
      "Multi-Agent Workflows",
      "PyTorch",
      "Ultralytics YOLO",
      "Python",
      "n8n",
      "Chrome Extensions (Manifest V3)",
    ],
  },
]

export const PM_WORKBENCH_FEATURED = {
  company: "PM Workbench AI",
  companyUrl: "https://pmworkbench.ai/",
  role: "Software Engineer",
  timeframe: "Dec 2025 to Present",
  location: "US Startup (Remote)",
  badge: "Current Role (NDA-Scoped)",
  cardBadges: ["Current Role · US Startup", "NDA-Scoped"],
  cardSummary:
    "Production frontend architecture in Next.js App Router, React 19, TypeScript, TanStack Query, Zustand; live SSE streaming chat, WebSocket job progress with REST fallback, and multi-source ingestion UI.",
  workSummary:
    "Owned production frontend architecture in Next.js App Router, React 19, TypeScript, TanStack Query, and Zustand; engineered live SSE chat streaming, WebSocket job progress with REST polling fallback, and multi-source ingestion UI (Slack, Google Drive, Fireflies, URLs, uploads).",
  cardStack: ["Next.js", "React 19", "TypeScript", "SSE", "WebSockets"],
  summary:
    "An AI product for product managers that turns multi-source customer feedback into grouped problems and issues.",
  highlights: [
    "Owned the production frontend architecture end-to-end using Next.js App Router, React 19, TypeScript, TanStack Query, and Zustand across feedback tables, AI chat, document editor, and job history.",
    "Engineered resilient real-time AI interfaces: live SSE streaming for AI chat responses and WebSocket progress tracking for long-running async jobs with automatic REST polling fallback on socket drops.",
    "Built the multi-source ingestion UI and supporting Next.js API routes for Slack, Google Drive, Fireflies, URL links, and file uploads with queue management, validation, and live progress tracking.",
  ],
  stack: [
    "Next.js App Router",
    "React 19",
    "TypeScript",
    "TanStack Query",
    "Zustand",
    "SSE & WebSockets",
  ],
  ndaNote:
    "Product architecture and engineering ownership summarized under NDA. Screenshots, source code, and internal usage figures are withheld.",
} as const

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "pm-workbench-ai",
    role: "Software Engineer",
    company: "PM Workbench AI",
    companyUrl: "https://pmworkbench.ai/",
    location: "US Startup (Remote)",
    timeframe: "Dec 2025 to Present",
    summary:
      "Building an AI product for product managers that turns multi-source customer feedback into grouped problems and issues.",
    brief:
      "I own the production frontend, built with Next.js, React 19 and TypeScript, including the feedback tables, AI chat, document editor and job history. I built live chat streaming with SSE, job progress over WebSockets with REST polling as a fallback, and the import screens and API routes for Slack, Google Drive, Fireflies, links and file uploads.",
    highlights: [
      "Owned the production frontend architecture end-to-end using Next.js App Router, React 19, TypeScript, TanStack Query (server state), and Zustand (client state) across feedback tables, AI chat, document editor, and job history.",
      "Engineered resilient real-time AI interfaces with live SSE chat streaming and WebSocket job progress tracking backed by automatic REST polling fallback on socket drops.",
      "Built the multi-source ingestion UI and supporting Next.js API routes for Slack, Google Drive, Fireflies, URL links, and file uploads, including upload queue management, client/server validation, and live progress tracking.",
    ],
    stack: [
      "Next.js",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "SSE",
      "WebSockets",
    ],
    ndaNote: "Summary scoped for employer confidentiality.",
  },
  {
    id: "cobone-advantage-gcc",
    role: "Frontend Developer",
    company: "Cobone & Advantage GCC (ME Digital Group)",
    companyUrl: "https://www.cobone.com/en/deals/dubai",
    location: "Dubai, UAE (Remote)",
    timeframe: "Sep 2024 to Dec 2025",
    summary:
      "Led frontend rebranding and internal marketing automation across two live GCC e-commerce platforms.",
    brief:
      "Rebranded Cobone, a live 7 to 8 year old Grails and Java platform, page by page and released it in phases. Updated 20 to 25 Advantage GCC screens across 8 user flows, in left-to-right and right-to-left layouts. Also built two internal tools for the marketing team: an HTML email generator, and a campaign site generator in English and Arabic.",
    highlights: [
      "Rebranded the live 7 to 8 year old Cobone e-commerce platform page by page without replacing its Grails/Java server-rendered stack, covering home, category, deal, offer, terms, about, and customer account pages plus branded email templates.",
      "Built two standalone internal marketing tools adopted in daily operations: an HTML email generator with live deal data preview and SMTP export, and a campaign site generator turning deal IDs into self-contained English and Arabic (RTL) HTML landing pages.",
      "Delivered frontend rebranding on Advantage GCC across roughly 20 to 25 visible screens and 8 user flows (offer search, deal details, registration/login, checkout, Cobone API-connected business lead form, landing pages, static pages, and account management) with LTR and RTL Tailwind CSS output.",
    ],
    stack: [
      "Grails / GSP",
      "Tailwind CSS",
      "JavaScript",
      "HTML/CSS (LTR & RTL)",
      "SMTP Templates",
    ],
  },
  {
    id: "yallacompare",
    role: "Frontend Developer",
    company: "YallaCompare",
    companyUrl: "https://yallacompare.com/ae/en-us",
    location: "Dubai, UAE (Contract)",
    timeframe: "Jun 2024 to Aug 2024",
    summary:
      "Modernized live insurance quote flows into React single-page applications wired to existing backend REST APIs.",
    brief:
      "Rebuilt the live Health and Travel insurance quote journeys in React, replacing .NET and jQuery forms that reloaded the page at every step. I designed and built the Health journey, and built the Travel journey end to end, both on the existing REST APIs.",
    highlights: [
      "Migrated two live insurance quote journeys (Health and Travel) from legacy .NET and jQuery full-page-reload forms into multi-step React single-page applications.",
      "Designed and built the Health insurance quote journey, and built and integrated the Travel journey end-to-end against unchanged backend REST APIs.",
    ],
    stack: ["React", "JavaScript", "REST APIs", ".NET / jQuery Migration"],
  },
  {
    id: "transviti",
    role: "Frontend Developer",
    company: "Transviti",
    companyUrl: "https://www.linkedin.com/company/transviti/about/",
    location: "Riyadh, Saudi Arabia (Remote)",
    timeframe: "Oct 2023 to Jun 2024",
    summary:
      "Delivered enterprise identity sync and workflow automation for workforce and logistics systems.",
    brief:
      "Researched how to connect a legal audit firm's task platform to Microsoft Entra ID, and recommended Microsoft Graph API. Implemented sign-in with MSAL and OAuth 2.0, and worked on a two-way employee sync, so admins no longer enter the same person twice. Also built workflow automation for workforce and logistics teams.",
    highlights: [
      "Researched enterprise identity integration options for a legal audit firm client (unnamed under NDA), recommended Microsoft Graph API, implemented MSAL / OAuth 2.0 sign-in, and built a two-way employee record sync with Microsoft Entra ID.",
      "Eliminated duplicate directory data entry and kept employee records consistent across both systems while supporting broader workforce and logistics automation.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Microsoft Graph API",
      "MSAL",
      "OAuth 2.0",
      "Microsoft Entra ID",
    ],
  },
  {
    id: "suparco",
    role: "IT Assistant",
    company: "SUPARCO",
    companyUrl: "https://suparco.gov.pk/",
    location: "Karachi, Pakistan",
    timeframe: "Feb 2020 to Oct 2023",
    summary:
      "Built internal React web applications and document approval automation for Pakistan's national space agency.",
    brief:
      "Built internal web applications in React and automated document approval workflows for Pakistan's national space agency. Delivered responsive interfaces that work across browsers, and took part in agile sprints, code review and IT modernization projects.",
    highlights: [
      "Built internal React web applications and automated document approval workflows.",
      "Delivered responsive, cross-browser interfaces.",
      "Took part in agile sprints, code review, and IT modernization projects.",
    ],
    stack: ["React", "Responsive UI", "Workflow Automation"],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    degree: "MS in Software Engineering",
    institution:
      "National University of Computer and Emerging Sciences (FAST-NUCES)",
    institutionUrl: "https://khi.nu.edu.pk/",
    location: "Karachi, Pakistan",
    timeframe: "Aug 2024 to Dec 2026",
    focus:
      "AI for Software Engineering (AI4SE), LLM evaluation, and efficient computer vision.",
  },
  {
    degree: "BS in Software Engineering",
    institution: "Ilma University",
    institutionUrl: "https://ilmauniversity.edu.pk/",
    location: "Karachi, Pakistan",
    timeframe: "Sep 2016 to Oct 2020",
    focus:
      "Software engineering foundations, web application development, and systems design.",
  },
]

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "applied-soft-computing-2026",
    status: "published",
    statusLabel: "Published (2026)",
    year: "2026",
    title:
      "Evaluating AI reasoning and prompt engineering in automated test case generation: A comparative study of GPT-4o, O1 models, and human QA",
    authors:
      "Zubair, M. A., Bouchelligua, W., Danish, S., Ahmad, S., & Ksibi, A.",
    authorRole: "1st Author",
    venue: "Applied Soft Computing (Elsevier), Vol. 201, 115708",
    doi: "10.1016/j.asoc.2026.115708",
    doiUrl: "https://doi.org/10.1016/j.asoc.2026.115708",
    repoUrl: "https://github.com/mdazlaanzubair/8x7b-nexus-test-gen",
    summary:
      "Benchmarked 12 experimental groups (human QA, 8 GPT-4o prompt variants, and 3 o1 variants) across 11 software applications and 3,682 generated test cases scored on Coverage, Clarity, Edge/Negative Cases, and Non-Functional Coverage. ANOVA (F ≈ 8.09, p = 4.08e-14) with Bonferroni t-tests and Kruskal-Wallis/Dunn robustness checks showed that o1's 3 to 5% marginal quality gains rarely justify roughly 3x compute cost over well-prompted GPT-4o.",
    metrics: [
      { label: "Test Cases", value: "3,682" },
      { label: "Applications", value: "11 apps" },
      { label: "ANOVA", value: "F ≈ 8.09, p = 4.08e-14" },
      { label: "Cost Trade-off", value: "3-5% gain vs ~3x cost" },
    ],
    card: {
      title:
        "Evaluating AI reasoning and prompt engineering in automated test case generation",
      journal: "Applied Soft Computing",
      takeaway:
        "Across 3,682 generated test cases from 11 apps, o1's 3 to 5% quality gain rarely justified roughly 3x the compute cost of well-prompted GPT-4o.",
      authors: "M. A. Zubair, W. Bouchelligua, S. Danish, S. Ahmad, A. Ksibi",
      venue: "Applied Soft Computing (Elsevier) · Vol. 201, 115708",
      meta: "Applied Soft Computing, Elsevier Vol. 201 · 3,682 test cases",
      summary:
        "12 experimental groups across 11 apps and 3,682 test cases (ANOVA F ≈ 8.09, p = 4.08e-14). o1's 3 to 5% marginal gain rarely justifies roughly 3x compute cost over well-prompted GPT-4o.",
    },
  },
  {
    id: "cureus-aig-2026",
    status: "published",
    statusLabel: "Published (2026)",
    year: "2026",
    title:
      "An Empirical Analysis of Consumer Risk Perceptions in Artificial Intelligence (AI) Applications: AI-Driven Information Governance (AIG)",
    authors: "Batool, R., & Zubair, M. A.",
    authorRole: "2nd Author",
    venue:
      "Cureus Journal of Business and Economics (Springer Nature), 3: es44404-026-00278-8",
    doi: "10.7759/s44404-026-00278-8",
    doiUrl: "https://doi.org/10.7759/s44404-026-00278-8",
    summary:
      "Surveyed n = 300 respondents and modeled latent constructs via SPSS and AMOS 26 (CFA/SEM). Established algorithmic opacity as the primary mediator linking loss of user agency to perceived algorithmic inequity and discomfort (beta = 0.228, p < 0.001).",
    metrics: [
      { label: "Sample Size", value: "n = 300" },
      { label: "Mediation Path", value: "β = 0.228" },
      { label: "Significance", value: "p < 0.001" },
      { label: "Method", value: "CFA / SEM (AMOS 26)" },
    ],
    card: {
      title: "Consumer risk perceptions in AI applications (AIG)",
      journal: "Cureus",
      takeaway:
        "In a survey of 300 respondents, algorithmic opacity mediated the link between lost user agency and perceived algorithmic inequity.",
      authors: "R. Batool, M. A. Zubair",
      venue:
        "Cureus Journal of Business and Economics (Springer Nature) · 3: es44404-026-00278-8",
      meta: "Cureus, Springer Nature · n = 300 CFA/SEM",
      summary:
        "CFA/SEM analysis of n = 300 respondents (SPSS and AMOS 26) showing that algorithmic opacity mediates the relationship between lost user agency and perceived algorithmic inequity (beta = 0.228, p < 0.001).",
    },
  },
  {
    id: "ms-deep-censornet-lite-2026",
    status: "ready-to-submit",
    statusLabel: "Prepared, Ready to Submit (2026)",
    year: "2026",
    title:
      "MS Deep CensorNet Lite: A Context-Aware Multimodal YOLO Framework for Real-Time Harmful Content Detection",
    authors:
      "Zubair, M. A., AlSolami, E., Zamani, M. (NYU), Memon, Z. A., & Alshdadi, A. A.",
    authorRole: "1st Author",
    venue: "Prepared manuscript (Tech Science Press draft)",
    summary:
      "Extended YOLOv11 with DSCAFM, LSDDH, AIoU loss, and the paired harmful/benign CHIS dataset for real-time visual moderation. Achieved statistically significant improvements over YOLOv11 (p = 0.012) and YOLOv12 (p = 0.015) while sustaining real-time frame rates.",
    metrics: [
      { label: "mAP@0.5", value: "89.6%" },
      { label: "Harmful Recall", value: "90.0%" },
      { label: "False Censorship", value: "1.8%" },
      { label: "Throughput", value: "58.2 FPS (17.2 ms)" },
    ],
    card: {
      title: "MS Deep CensorNet Lite",
      journal: "",
      takeaway:
        "A real-time harmful-content detector built on YOLOv11, reaching 90% harmful recall with a 1.8% false censorship rate.",
      authors:
        "M. A. Zubair, E. AlSolami, M. Zamani (NYU), Z. A. Memon, A. A. Alshdadi",
      venue: "",
      meta: "",
      summary:
        "Extended YOLOv11 with DSCAFM, LSDDH, and AIoU loss on the paired CHIS dataset: 89.6% mAP@0.5, 90% harmful recall, and a 1.8% false censorship rate at 58.2 FPS (17.2 ms/frame).",
    },
  },
  {
    id: "yolov12-fire-ahfin-2026",
    status: "ready-to-submit",
    statusLabel: "Prepared, Ready to Submit (2026)",
    year: "2026",
    title:
      "Efficient UAV-Based Fire and Smoke Detection via Attention-Enhanced Multi-Scale Feature Fusion (YOLOv12-Fire-AHFIN)",
    authors: "Danish, S., Zubair, M. A., Fayaz, M., Dang, L. M., & Moon, H.",
    authorRole: "2nd Author",
    venue:
      "Prepared manuscript (target: IEEE Transactions on Industrial Informatics)",
    summary:
      "Designed an attention-enhanced multi-scale feature fusion architecture for aerial wildfire and smoke detection on UAV imagery. Improved accuracy over YOLOv12m on D-Fire and generalized strongly to FASDD-UAV.",
    metrics: [
      { label: "D-Fire mAP@0.5", value: "93.96% (+6.30 pp)" },
      { label: "mAP@0.5:0.95", value: "71.41% (+8.50 pp)" },
      { label: "FASDD-UAV Test", value: "0.927 mAP@50" },
      { label: "FASDD-UAV Val", value: "0.974 mAP@50" },
    ],
    card: {
      title: "YOLOv12-Fire-AHFIN",
      journal: "",
      takeaway:
        "Detects fire and smoke in drone imagery, reaching 93.96% mAP@0.5 on D-Fire, 6.30 points above YOLOv12m.",
      authors: "S. Danish, M. A. Zubair, M. Fayaz, L. M. Dang, H. Moon",
      venue: "Target: IEEE Transactions on Industrial Informatics",
      meta: "",
      summary:
        "93.96% mAP@0.5 (+6.30 pp) and 71.41% mAP@0.5:0.95 (+8.50 pp) over YOLOv12m on D-Fire; 0.927 test mAP@50 on FASDD-UAV.",
    },
  },
]

export const WRITING_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "ai-evaluation", label: "AI & Evaluation" },
  { id: "product-frontend", label: "Product & Frontend" },
  { id: "research-notes", label: "Research Notes" },
  { id: "analyze", label: "Analyze" },
  { id: "automate", label: "Automate" },
  { id: "build", label: "Build" },
  { id: "compare", label: "Compare" },
  { id: "engineer-growth", label: "Engineer Growth" },
  { id: "uncategorized", label: "Uncategorized" },
] as const

export const INQUIRY_TOPICS: InquiryTopicOption[] = [
  {
    value: "role",
    label: "Product / AI Engineering Role",
    description:
      "Remote global or EU-relocation Product, Senior Frontend, Full-Stack, or AI Engineer roles.",
  },
  {
    value: "advisory",
    label: "Technical Advisory / Product Audit",
    description:
      "Architecture review, frontend performance audit, or AI interface evaluation.",
  },
  {
    value: "research",
    label: "Research Collaboration",
    description:
      "Funded PhD or RA lab openings, AI4SE benchmarks, LLM evaluation, or computer vision research.",
  },
  {
    value: "writing",
    label: "Paid Technical Writing",
    description:
      "Deep technical articles, evaluation guides, or engineering documentation.",
  },
  {
    value: "other",
    label: "Other",
    description: "General inquiries, speaking, or direct introductions.",
  },
]
