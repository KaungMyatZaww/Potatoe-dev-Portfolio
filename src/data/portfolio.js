// ---------------------------------------------------------------------------
// Single source of truth for the portfolio content. Previously these arrays
// were declared inside each component, which made the sections impossible to
// restyle consistently.
//
// Every claim here must match the résumé in /public. The résumé is the source
// of truth: if a number or a job title changes, it changes in both places.
// ---------------------------------------------------------------------------

export const navLinks = [
  { id: "hero", label: "Home", index: "00" },
  { id: "about", label: "About", index: "01" },
  { id: "experience", label: "Experience", index: "02" },
  { id: "skills", label: "Skills", index: "03" },
  { id: "project", label: "Projects", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
];

export const experience = [
  {
    company: "KME Solutions",
    position: "Software Engineer",
    duration: "2025 September — Present",
    location: "Yangon, Myanmar",
    description:
      "Sole developer of 1875 Baydin x U9, a telco billing platform built from scratch and running in production with 133,740 registered users and 115,734 active accounts — direct-carrier billing, scheduled subscription renewals, queued retries with backoff, refunds, and customer/admin portals. Also built BizFlow CRM Desktop, an offline-first Electron/React CRM with key-pair-signed licensing and a release dashboard, and owned five modules in a greenfield enterprise CRM. Maintains legacy PHP systems and handles Linux deployment and operations.",
    technologies: [
      "TypeScript",
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "Prisma",
      "React",
      "Electron",
      "Laravel",
      "PHP",
      "MySQL",
      "Docker",
      "Nginx",
      "PM2",
      "AWS",
      "Linux",
    ],
  },
  {
    company: "Myanmar Information Technology (MIT)",
    position: "Web Developer",
    duration: "2024 November — 2025 September",
    location: "Yangon, Myanmar",
    description:
      "Maintained and upgraded an HR/payroll platform for five client organizations covering 1,000–3,000 employee records in total (Angular, Express). Upgraded import/export, reporting, employee CRUD, position history and position-revert workflows; contributed to attendance workflow logic, a knowledge-base pagination fix, the WebView mobile version and feature flags. Implemented a semantic-version comparator before SQL migrations, fixing string-ordering bugs where 1.10.2 sorted below 1.9.0.",
    technologies: ["Angular", "Express", "Node.js", "PostgreSQL"],
  },
];

// Skill marks are flat SVGs tinted to the site ink palette so the lane rows stay
// legible on the dark surface. SQL, REST APIs and AWS have no official mark and
// carry no `logo`: they render as the name alone, aligned with every other name
// in the row. No invented badges.
//
// Every tool belongs to exactly one lane, and the lane order below is the order
// the section renders — client to infrastructure, following the request path.
export const skillLanes = [
  { id: "client", label: "Client" },
  { id: "api", label: "API" },
  { id: "data", label: "Data" },
  { id: "runtime", label: "Runtime & Languages" },
  { id: "infra", label: "Infra" },
];

export const skills = [
  { name: "React", lane: "client", logo: "/images/skills/react.svg" },
  { name: "Next.js", lane: "client", logo: "/images/skills/nextdotjs.svg" },
  { name: "Angular", lane: "client", logo: "/images/skills/angular.svg" },
  { name: "Vue.js", lane: "client", logo: "/images/skills/vuedotjs.svg" },
  { name: "React Native", lane: "client", logo: "/images/skills/react.svg" },
  { name: "Tailwind CSS", lane: "client", logo: "/images/skills/tailwindcss.svg" },

  { name: "REST APIs", lane: "api" },
  { name: "Socket.io", lane: "api", logo: "/images/skills/socketdotio.svg" },
  { name: "NestJS", lane: "api", logo: "/images/skills/nestjs.svg" },
  { name: "Express", lane: "api", logo: "/images/skills/express.svg" },
  { name: "Laravel", lane: "api", logo: "/images/skills/laravel.svg" },

  { name: "PostgreSQL", lane: "data", logo: "/images/skills/postgresql.svg" },
  { name: "MySQL", lane: "data", logo: "/images/skills/mysql.svg" },
  { name: "MongoDB", lane: "data", logo: "/images/skills/mongodb.svg" },
  { name: "Redis", lane: "data", logo: "/images/skills/redis.svg" },
  { name: "SQLite", lane: "data", logo: "/images/skills/sqlite.svg" },
  { name: "Prisma", lane: "data", logo: "/images/skills/prisma.svg" },
  { name: "Sequelize", lane: "data", logo: "/images/skills/sequelize.svg" },

  { name: "TypeScript", lane: "runtime", logo: "/images/skills/typescript.svg" },
  { name: "JavaScript", lane: "runtime", logo: "/images/skills/javascript.svg" },
  { name: "PHP", lane: "runtime", logo: "/images/skills/php.svg" },
  { name: "SQL", lane: "runtime" },
  { name: "Node.js", lane: "runtime", logo: "/images/skills/nodedotjs.svg" },

  { name: "Docker", lane: "infra", logo: "/images/skills/docker.svg" },
  { name: "Nginx", lane: "infra", logo: "/images/skills/nginx.svg" },
  { name: "PM2", lane: "infra", logo: "/images/skills/pm2.svg" },
  { name: "Linux", lane: "infra", logo: "/images/skills/linux.svg" },
  { name: "AWS", lane: "infra" },
  { name: "DigitalOcean", lane: "infra", logo: "/images/skills/digitalocean.svg" },
  { name: "Git", lane: "infra", logo: "/images/skills/git.svg" },
];

// ---------------------------------------------------------------------------
// Proof cards — the tools that carry a receipt, not just a name.
//
// Every line here is supplied copy, not generated. Keep it that way: if a card
// needs a placeholder again, a `TODO` prefix renders with a dashed underline so
// it cannot ship unnoticed.
// ---------------------------------------------------------------------------
export const skillProof = [
  {
    name: "NestJS",
    logos: ["/images/skills/nestjs.svg"],
    evidence:
      "Built the carrier billing platform essentially solo, serving up to 10,000 users a day.",
    project: "1875 × U9",
  },
  {
    name: "PostgreSQL",
    logos: ["/images/skills/postgresql.svg"],
    evidence:
      "Replaced a sequential renewal loop with concurrent workers using FOR UPDATE SKIP LOCKED.",
    project: "1875 × U9",
  },
  {
    name: "React / Next.js",
    logos: ["/images/skills/react.svg", "/images/skills/nextdotjs.svg"],
    evidence:
      "Built dashboard and reporting views with revenue breakdowns and pagination.",
    project: "1875 Admin",
  },
];

// ---------------------------------------------------------------------------
// Projects.
//
// Order matters: the home gallery renders the first FEATURED_PROJECT_COUNT
// entries, so production work sits at the top and personal projects at the
// bottom. Projects without a public `url` render a "Private" marker. Drop a
// screenshot in public/images/projects/ and set `image` to use it; otherwise
// the ink plate covers are used.
// ---------------------------------------------------------------------------

export const projects = [
  {
    name: "1875 Baydin x U9 — Direct Carrier Billing",
    url: "",
    summary:
      "A telco billing platform built from scratch as sole developer: DCB charges, scheduled subscription renewals, queued retries with backoff, refunds, and customer/admin portals. In production with 133,740 registered users and 115,734 active accounts.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Redis"],
    year: "2026",
  },
  {
    name: "BizFlow CRM Desktop",
    url: "",
    summary:
      "An offline-first desktop CRM for service businesses: customers, appointments, billing and wallets, staff roles, daily closing, reporting, automatic backup/restore, Burmese/English localisation, and key-pair-signed licensing with a release dashboard.",
    stack: ["Electron", "React", "TypeScript", "SQLite"],
    year: "2026",
  },
  {
    name: "Enterprise CRM System",
    url: "",
    summary:
      "Owned five modules in a greenfield, team-built CRM: sales pipeline, tasks, configurable invoice and proposal PDFs, commission calculations, and individual/team sales-target assignment.",
    stack: ["Next.js", "NestJS", "MySQL", "Prisma", "Socket.io"],
    year: "2026",
  },
  {
    name: "Levitate Club CRM",
    url: "",
    summary:
      "Internal CRM for a nightclub to manage customer profiles, track check-ins, visits and spend, handle table reservations, and control staff access with role-based permissions and audit logging.",
    stack: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    year: "2026",
  },
  {
    name: "Telecom Top-Up Gateway",
    url: "",
    summary:
      "Maintained a production Laravel top-up platform for Myanmar operators (MPT, U9, Mytel, Atom) — fixed retry and balance defects, stabilised transaction-status and merchant-balance APIs, and supported operator gateways, bulk Excel top-ups and the admin panel.",
    stack: ["Laravel", "MySQL", "Vue.js", "Docker"],
    year: "2026",
  },
  {
    name: "BOOM Viber Messaging Platform",
    url: "",
    summary:
      "Maintained and extended an enterprise Viber/SMS bulk messaging system with real-time chat, contact groups, credit billing, and admin portals.",
    stack: ["React", "NestJS", "MySQL", "Socket.io"],
    year: "2025",
  },
  {
    name: "DUGRO Chatbot & Admin Suite",
    url: "",
    summary:
      "Revamped the end-to-end Facebook Messenger bot flow while maintaining the admin panel, registration portals, and APIs.",
    stack: ["Laravel", "NestJS", "React", "MySQL"],
    year: "2025",
  },
  {
    name: "1875 Baydin x KBZPay — Astrology PWA",
    url: "",
    summary:
      "Maintained a production Myanmar astrology platform (tarot, love-match, daily horoscope) across Vue and Node services.",
    stack: ["Vue.js", "Node.js", "Express", "MySQL"],
    year: "2025",
  },
  {
    name: "ZayOS Commerce Workspace",
    url: "",
    summary:
      "A multi-tenant sales and operations workspace for local commerce teams with unified inbox, orders, customers, deliveries, and a SaaS platform console.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Socket.io"],
    year: "2026",
  },
  {
    name: "Social Media Platform",
    url: "https://github.com/KaungMyatZaww/Social-media-full-stack/tree/master",
    summary:
      "A social networking site where users create profiles, post updates, and interact with others.",
    stack: ["React", "Node.js", "Express", "MySQL"],
    year: "2024",
  },
  {
    name: "Real Estate System",
    url: "https://github.com/KaungMyatZaww/Real-Estate/tree/master",
    summary:
      "A full-stack real estate platform enabling users to browse properties, make inquiries, and chat with agents in real time.",
    stack: ["React", "Node.js", "MongoDB", "Socket.io"],
    year: "2024",
  },
  {
    name: "Weather App",
    url: "",
    summary:
      "A responsive weather application that fetches and displays real-time weather data for any location.",
    stack: ["JavaScript", "SCSS"],
    year: "2023",
  },
];

/** How many projects the home gallery shows before the "More Projects" tile. */
export const FEATURED_PROJECT_COUNT = 2;

export const socials = [
  { label: "GitHub", url: "https://github.com/KaungMyatZaww" },
  { label: "LinkedIn", url: "https://linkedin.com/in/kaungmyat-zaw" },
];

export const contactEmail = "kaungmyatzawdev@gmail.com";
