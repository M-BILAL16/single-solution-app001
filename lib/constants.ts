export const navLinks = [
  { label: "Industries", href: "/#industries" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Workflows", href: "/#workflows" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];

export const industries = [
  // {
  //   title: "Technology & SaaS",
  //   eyebrow: "Scale",
  //   summary: "Product sites, onboarding, and tools for teams that ship fast.",
  //   description:
  //     "We build marketing sites, product onboarding, internal dashboards, and automations for SaaS teams that need to move from idea to production without scattered vendors.",
  //   deliverables: ["Product marketing sites", "Dashboards & portals", "AI-assisted workflows"],
  // },
  // {
  //   title: "Legal Services",
  //   eyebrow: "Counsel",
  //   summary: "Credible web presence and secure intake for law firms.",
  //   description:
  //     "We help legal teams present practice areas clearly, capture consultations safely, and give clients a professional experience from first visit through follow-up.",
  //   deliverables: ["Practice-area websites", "Consultation intake", "Secure client portals"],
  // },
  {
    title: "Healthcare & Wellness",
    eyebrow: "Care",
    summary: "Patient-friendly sites, booking, and content for care teams.",
    description:
      "Accessible, compliant experiences for clinics, providers, and wellness brands.",
    deliverables: ["Patient UX", "Booking", "Content"],
  },
  {
    title: "Retail & E-commerce",
    eyebrow: "Sell",
    summary: "Storefronts and campaigns built to convert and retain.",
    description:
      "Product pages, checkout, and campaigns that turn traffic into repeat orders.",
    deliverables: ["Conversion pages", "Checkout UX", "Campaigns"],
  },
  // {
  //   title: "Real Estate & Property",
  //   eyebrow: "Convert",
  //   summary: "Listings, lead capture, and follow-up for property teams.",
  //   description:
  //     "We build listing experiences, inquiry routing, and portals for brokers and developers competing in fast-moving local markets.",
  //   deliverables: ["Listing experiences", "Lead routing", "Investor & tenant portals"],
  // },
  {
    title: "Education & Training",
    eyebrow: "Teach",
    summary: "Enrollment, learning portals, and content that scales teaching.",
    description:
      "Enrollment journeys and learning portals for schools, coaches, and courses.",
    deliverables: ["Enrollment", "Portals", "Community"],
  },
  {
    title: "Finance & Insurance",
    eyebrow: "Comply",
    summary: "Trust-first design for regulated products and advisory firms.",
    description:
      "Compliant flows, clear UX, and reporting for regulated financial teams.",
    deliverables: ["Compliant UX", "Applications", "Reporting"],
  },
  // {
  //   title: "Manufacturing & Logistics",
  //   eyebrow: "Operate",
  //   summary: "B2B sites, partner tools, and ops workflows that stay connected.",
  //   description:
  //     "We support production and logistics teams with partner portals, workflow tools, and digital presence that keeps vendors, orders, and delivery visible.",
  //   deliverables: ["B2B presence", "Partner dashboards", "Ops & inventory automations"],
  // },
];

export const counterStats = [
  {
    id: "shipped",
    value: 40,
    suffix: "+",
    label: "Digital products & platforms delivered",
    description:
      "Static sites, web apps, automations, and production AI — designed, built, and launched end to end.",
    accent: "main",
    layout: "featured",
    ring: 92,
  },
  {
    id: "support",
    display: "24/7",
    label: "Monitoring & support",
    description: "Eyes on every system we build.",
    accent: "brand",
    layout: "accent",
  },
  {
    id: "models",
    value: 25,
    suffix: "+",
    label: "AI models trained & deployed",
    accent: "main",
    layout: "standard",
  },
  {
    id: "ontime",
    value: 98,
    suffix: "%",
    label: "On-time delivery",
    accent: "main",
    layout: "standard",
  },
  {
    id: "rating",
    value: 4.9,
    decimals: 1,
    suffix: "/5",
    label: "Average client rating",
    accent: "main",
    layout: "standard",
  },
  {
    id: "industries",
    value: 12,
    suffix: "+",
    label: "Industries served",
    accent: "main",
    layout: "standard",
  },
] as const;

export const services = [
  {
    title: "Brand Strategy and Identity",
    eyebrow: "Position",
    description:
      "Clarify the message, market position, and visual system so every touchpoint feels intentional.",
    deliverables: ["Messaging", "Identity systems", "Launch assets"],
  },
  {
    title: "Website Design and Development",
    eyebrow: "Presence",
    description:
      "High-performing marketing sites designed for trust, speed, conversion, and maintainable growth.",
    deliverables: ["UX direction", "Next.js builds", "CMS-ready structure"],
  },
  {
    title: "Web Apps and Product Development",
    eyebrow: "Product",
    description:
      "Custom interfaces, dashboards, portals, and internal tools built around real business workflows.",
    deliverables: ["Product UX", "Frontend systems", "Integrations"],
  },
  {
    title: "AI Automation and Business Systems",
    eyebrow: "Systems",
    description:
      "Automations that remove repetitive work while keeping people in control of important decisions.",
    deliverables: ["AI workflows", "Ops automations", "Human review loops"],
  },
  {
    title: "Marketing Funnels and Conversion Systems",
    eyebrow: "Conversion",
    description:
      "Connected paths from first impression to qualified inquiry, with clear handoffs and tracking.",
    deliverables: ["Landing pages", "Lead flows", "Follow-up logic"],
  },
  {
    title: "SEO and Growth Infrastructure",
    eyebrow: "Growth",
    description:
      "Technical foundations, content structure, analytics, and iteration loops for sustainable visibility.",
    deliverables: ["Technical SEO", "Analytics", "Content architecture"],
  },
  {
    title: "CRM, Operations, and Workflow Automation",
    eyebrow: "Operations",
    description:
      "Connect your website, CRM, booking, onboarding, notifications, and reporting into one flow.",
    deliverables: ["CRM setup", "Booking flows", "Team notifications"],
  },
  {
    title: "Ongoing Optimization and Support",
    eyebrow: "Improve",
    description:
      "Continue refining performance, clarity, conversion, automation, and customer experience after launch.",
    deliverables: ["Roadmaps", "Testing", "Maintenance"],
  },
];

export const portfolioProjects = [
  {
    title: "HiPeople – AI-Powered Hiring Intelligence",
    shortTitle: "HiPeople",
    summary: "AI hiring assessments and reference checks",
    website: "https://hipeople.io/",
    description:
      "Contributed to HiPeople’s intelligent hiring platform by integrating AI-driven candidate assessments, automated reference checks, and personalized insights. Built scalable backend systems and deployed NLP models to evaluate candidate fit and team compatibility — resulting in faster hiring and more accurate decisions.",
    image: "/projects/hipeopleio.png",
  },
  {
    title: "BloodGPT – AI-Powered Blood Test Insights",
    shortTitle: "BloodGPT",
    summary: "Plain-language AI blood test insights",
    website: "https://bloodgpt.com/",
    description:
      "Developed an AI platform that interprets blood test results in simple, user-friendly language. Integrated GPT-based models and medical data sources to explain lab values, identify potential causes, and recommend next steps — improving healthcare clarity for users.",
    image: "/projects/bloodgpt.png",
  },
  // {
  //   title: "BookingBee – AI Scheduling & Booking Assistant",
  //   shortTitle: "BookingBee",
  //   summary: "GPT scheduling and calendar automation",
  //   website: "https://bookingbee.ai/",
  //   description:
  //     "Built an AI-based scheduling assistant that automates appointment booking with real-time availability and conversational interaction. Integrated calendar APIs, time-zone logic, and GPT-powered chat to create a seamless and efficient experience for users.",
  //   image: "/projects/bookingbee.png",
  // },
  {
    title: "VentureKit.ai – AI Startup Planning Assistant",
    shortTitle: "VentureKit",
    summary: "AI business plans and pitch decks",
    website: "https://www.venturekit.ai/",
    description:
      "Developed a platform that helps founders instantly generate business plans, pitch decks, and market research. Implemented GPT models for structured content creation and built a modern, intuitive UI that enables rapid idea validation.",
    image: "/projects/venturekit.png",
  },
  // {
  //   title: "Wunderflats – Furnished Apartment Rental Platform",
  //   shortTitle: "Wunderflats",
  //   summary: "Furnished rental search and booking platform",
  //   website: "https://wunderflats.com/",
  //   description:
  //     "Enhanced and optimized a large-scale rental platform for furnished apartments. Implemented advanced search, booking management, and secure landlord dashboards — improving performance, UX, and conversion rates.",
  //   image: "/projects/wunderflats.png",
  // },
  {
    title: "Eduaide.AI – AI-Powered Teaching Assistant Platform",
    shortTitle: "Eduaide",
    summary: "AI lesson plans for educators",
    website: "https://www.eduaide.ai/",
    description:
      "Created a solution that helps teachers generate lesson plans and assessments using GPT-based models. Built real-time editing tools and adaptive content workflows — helping educators save time and personalize learning.",
    image: "/projects/eduadeai.png",
  },
  // {
  //   title: "AI Lawyer – Smart Legal Assistant Platform",
  //   shortTitle: "AI Lawyer",
  //   summary: "Automated legal drafting and translation",
  //   website: "https://ailawyer.pro/",
  //   description:
  //     "Developed an AI legal assistant that automates document drafting, translation, and comparison. Used GPT-based NLP models to streamline workflows — improving legal accessibility and reducing document turnaround time by over 70%.",
  //   image: "/projects/ailawyer.png",
  // },
  // {
  //   title: "Earkick – Real-Time AI Mental Health Tracker",
  //   shortTitle: "Earkick",
  //   summary: "Real-time AI mental health tracking",
  //   website: "https://earkick.com/",
  //   description:
  //     "Built a privacy-first mental health app that analyzes voice inputs to track mood and stress levels in real time. Implemented AI-based emotion detection and seamless cross-platform UX to encourage proactive mental-health management.",
  //   image: "/projects/earkick.png",
  // },
] as const;

export const workflowSteps = [
  {
    title: "Diagnose",
    description:
      "Understand the business, audience, current systems, and growth blockers before making decisions.",
  },
  {
    title: "Design",
    description:
      "Create the strategy, structure, visual direction, and user experience that anchors the work.",
  },
  {
    title: "Build",
    description:
      "Develop websites, automations, apps, and digital systems with clean execution and care.",
  },
  {
    title: "Connect",
    description:
      "Integrate tools, workflows, analytics, and business processes so the system works together.",
  },
  {
    title: "Launch",
    description:
      "Deploy, test, optimize, and prepare the experience for real customers and internal teams.",
  },
  {
    title: "Improve",
    description:
      "Refine performance, conversion, automation, and growth with a practical improvement loop.",
  },
];

export const bentoItems = [
  {
    id: "web",
    eyebrow: "01",
    title: "Web Development & Automations",
    description:
      "Marketing sites, funnels, and connected workflows built for speed, clarity, and conversion.",
    stat: "Launch-ready in weeks",
    layout: "featured" as const,
    icon: "globe",
  },
  {
    id: "mobile",
    eyebrow: "02",
    title: "Mobile Applications",
    description:
      "Native-feel mobile experiences designed for performance and real-world usage.",
    stat: "iOS & Android",
    layout: "wide" as const,
    icon: "smartphone",
  },
  {
    id: "staff",
    eyebrow: "03",
    title: "Staff Augmentation",
    description:
      "Skilled developers embedded in your team with clear onboarding and delivery rhythm.",
    stat: "Flexible capacity",
    layout: "compact" as const,
    icon: "users",
  },
  {
    id: "partner",
    eyebrow: "One partner",
    title: "Every growth layer, connected",
    description:
      "Strategy, build, automation, and AI under one roof—no scattered vendors.",
    stat: "5 disciplines",
    layout: "accent" as const,
    icon: "layers",
  },
  {
    id: "llm",
    eyebrow: "04",
    title: "LLM Training",
    description:
      "Models and data pipelines tuned to your domain, tone, and quality bar.",
    stat: "Domain-aware AI",
    layout: "wide" as const,
    icon: "brain",
  },
  {
    id: "ai",
    eyebrow: "05",
    title: "Custom AI Solutions",
    description:
      "Agents, copilots, and integrations shaped around how your team actually works.",
    stat: "Production-ready",
    layout: "tall" as const,
    icon: "sparkles",
  },
] as const;

export const capabilityColumns = [
  "Strategy",
  "Design",
  "Engineering",
  "Automation",
  "Growth",
];

export const capabilityRows = [
  "Discovery",
  "Systems planning",
  "Interface design",
  "Frontend development",
  "Backend integrations",
  "AI workflows",
  "Analytics",
  "Conversion optimization",
];

export const caseStudies = [
  {
    label: "Service Business",
    title: "A disconnected service brand became one clear digital system.",
    summary:
      "Rebuilt the positioning, website structure, lead path, and CRM handoff so the business could present itself with more confidence.",
    challenge:
      "The brand, website copy, and inquiry process felt like separate projects.",
    solution:
      "Created a premium web presence with clearer messaging, conversion-focused pages, and a cleaner lead intake workflow.",
    impact: ["Sharper positioning", "Better inquiry quality", "Reusable content system"],
    tags: ["Brand", "Website", "CRM"],
  },
  {
    label: "Growth Website",
    title: "A launch-ready website connected to the sales journey.",
    summary:
      "Designed and built a high-trust marketing site where every section leads visitors toward a clear next step.",
    challenge:
      "The old experience explained services, but did not guide prospects toward action.",
    solution:
      "Planned the page structure, interaction model, intake path, and follow-up handoff as one connected customer journey.",
    impact: ["Clearer conversion path", "Faster launch", "Easier iteration"],
    tags: ["UX", "Next.js", "Lead flow"],
  },
  {
    label: "Operations",
    title: "Manual intake steps became a repeatable automation workflow.",
    summary:
      "Connected forms, qualification, CRM updates, booking links, and team notifications into one smoother process.",
    challenge:
      "Team members were manually copying lead details between tools and losing context.",
    solution:
      "Built a workflow that routes new inquiries, updates the CRM, triggers follow-up, and gives the team immediate visibility.",
    impact: ["Less admin work", "Cleaner handoffs", "Fewer missed leads"],
    tags: ["CRM", "Automation", "Operations"],
  },
  {
    label: "Product Build",
    title: "An internal app turned scattered team work into a dashboard.",
    summary:
      "Built a focused web app for tracking requests, tasks, documents, and status updates in one place.",
    challenge:
      "Project details lived across messages, spreadsheets, and disconnected documents.",
    solution:
      "Designed a secure dashboard with role-based views, workflow stages, and simple reporting for daily decisions.",
    impact: ["Centralized visibility", "Faster approvals", "Cleaner reporting"],
    tags: ["Web app", "Dashboard", "Workflow"],
  },
];

export const completedProjects = [
  {
    category: "Web App",
    title: "Client Portal and Project Hub",
    description:
      "A branded portal where clients can view milestones, share assets, approve work, and keep communication organized.",
    stack: ["Next.js", "Auth", "Dashboard"],
    features: ["Milestone tracking", "Asset requests", "Approval workflow"],
  },
  {
    category: "Automation",
    title: "AI Lead Qualification Engine",
    description:
      "An intake system that scores leads, routes inquiries, updates CRM records, and prepares the team before calls.",
    stack: ["AI", "CRM", "Email"],
    features: ["Lead scoring", "Smart routing", "Auto follow-up"],
  },
  {
    category: "Website",
    title: "Premium Conversion Website",
    description:
      "A high-performance service website with polished motion, clear positioning, analytics, and conversion-ready sections.",
    stack: ["Next.js", "SEO", "Analytics"],
    features: ["Service pages", "Contact flow", "Performance setup"],
  },
  {
    category: "Dashboard",
    title: "Operations Command Center",
    description:
      "A custom dashboard for tasks, team visibility, customer activity, and workflow status across the business.",
    stack: ["React", "API", "Reports"],
    features: ["Status boards", "Team assignments", "Live reporting"],
  },
  {
    category: "Ecommerce",
    title: "Product Launch Storefront",
    description:
      "A clean storefront experience built around product storytelling, fast checkout paths, and campaign landing pages.",
    stack: ["Commerce", "CMS", "UX"],
    features: ["Product pages", "Campaign pages", "Checkout flow"],
  },
  {
    category: "Staffing System",
    title: "Talent Deployment Workflow",
    description:
      "A staffing workflow for matching roles, screening developers, onboarding talent, and tracking delivery progress.",
    stack: ["Workflow", "Portal", "CRM"],
    features: ["Role matching", "Developer pipeline", "Progress tracking"],
  },
];

export const workflowCards = [
  {
    title: "Lead Capture",
    trigger: "New website inquiry",
    automation: "Qualification form routes the lead by service need and urgency.",
    output: "CRM record, follow-up email, booking link, internal notification.",
    impact: "Cleaner intake with fewer dropped opportunities.",
  },
  {
    title: "Booking Flow",
    trigger: "Qualified prospect selects a project type",
    automation: "Calendar rules, reminders, and prep questions are generated automatically.",
    output: "Booked call with context already attached.",
    impact: "Less admin before the first meaningful conversation.",
  },
  {
    title: "Client Onboarding",
    trigger: "Proposal is approved",
    automation: "Workspace, kickoff checklist, asset requests, and milestone plan are created.",
    output: "Client portal and internal project board.",
    impact: "A more confident start for both teams.",
  },
  {
    title: "Content System",
    trigger: "New campaign or service page",
    automation: "Content brief, SEO checklist, design notes, and approval steps are linked.",
    output: "Publish-ready content workflow.",
    impact: "Consistent content without scattered drafts.",
  },
  {
    title: "CRM Automation",
    trigger: "Lead status changes",
    automation: "Follow-up timing, owner assignments, and next actions update automatically.",
    output: "CRM hygiene and visible pipeline movement.",
    impact: "Teams know what to do next without manual chasing.",
  },
  {
    title: "Analytics Dashboard",
    trigger: "Website and campaign activity",
    automation: "Events, sources, conversions, and workflow stages are collected.",
    output: "Performance view for decisions.",
    impact: "Clearer optimization after launch.",
  },
];

export const trustBlocks = [
  "Clear scope before build",
  "Weekly progress visibility",
  "Performance-first implementation",
  "Clean handoff and documentation",
  "Maintainable systems",
  "Accessible user experiences",
];

export const testimonials = [
  {
    quote:
      "Single Solution connected our product, automation, and AI work into one clear delivery path. The team understood the business problem before touching the build.",
    name: "Maya R.",
    role: "Founder",
    company: "HealthTech Platform",
    rating: 5,
    outcome: "AI workflow launched",
    metric: "3x faster handoff",
    tags: ["AI", "Product", "Automation"],
  },
  {
    quote:
      "They gave us more than a website. We got a cleaner system for content, inquiries, and internal follow-up that our team could actually manage.",
    name: "Daniel K.",
    role: "Operations Lead",
    company: "Professional Services Firm",
    rating: 5,
    outcome: "Connected operations",
    metric: "Less manual work",
    tags: ["Website", "Ops", "Content"],
  },
  {
    quote:
      "The developers blended into our workflow quickly. Communication was direct, the work was structured, and the delivery stayed visible from week one.",
    name: "Aisha M.",
    role: "Product Manager",
    company: "SaaS Team",
    rating: 5,
    outcome: "Team capacity added",
    metric: "2 devs onboarded",
    tags: ["Staffing", "Web App", "Delivery"],
  },
  {
    quote:
      "Their strongest point was clarity. Every screen, workflow, and automation had a reason behind it, which made decisions easier for our team.",
    name: "Omar S.",
    role: "Managing Partner",
    company: "Legal Services",
    rating: 5,
    outcome: "Clearer client journey",
    metric: "70% faster docs",
    tags: ["Legal", "Automation", "UX"],
  },
] as const;
