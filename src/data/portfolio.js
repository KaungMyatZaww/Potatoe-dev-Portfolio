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

// Skill marks are flat SVGs tinted to the site ink palette so the specimen
// sheet stays legible on the dark surface. Entries without an official mark
// (SQL, REST APIs, AWS) fall back to the `short` monogram.
export const skills = [
  { name: "TypeScript", category: "Language", logo: "/images/skills/typescript.svg" },
  { name: "JavaScript", category: "Language", logo: "/images/skills/javascript.svg" },
  { name: "PHP", category: "Language", logo: "/images/skills/php.svg" },
  { name: "SQL", category: "Language", short: "SQL" },

  { name: "React", category: "Frontend", logo: "/images/skills/react.svg" },
  { name: "Next.js", category: "Frontend", logo: "/images/skills/nextdotjs.svg" },
  { name: "Angular", category: "Frontend", logo: "/images/skills/angular.svg" },
  { name: "Vue.js", category: "Frontend", logo: "/images/skills/vuedotjs.svg" },
  { name: "React Native", category: "Mobile", logo: "/images/skills/react.svg" },
  { name: "Tailwind CSS", category: "Frontend", logo: "/images/skills/tailwindcss.svg" },

  { name: "Node.js", category: "Backend", logo: "/images/skills/nodedotjs.svg" },
  { name: "NestJS", category: "Backend", logo: "/images/skills/nestjs.svg" },
  { name: "Express", category: "Backend", logo: "/images/skills/express.svg" },
  { name: "Laravel", category: "Backend", logo: "/images/skills/laravel.svg" },
  { name: "REST APIs", category: "Backend", short: "REST" },
  { name: "Socket.io", category: "Backend", logo: "/images/skills/socketdotio.svg" },

  { name: "PostgreSQL", category: "Database", logo: "/images/skills/postgresql.svg" },
  { name: "MySQL", category: "Database", logo: "/images/skills/mysql.svg" },
  { name: "MongoDB", category: "Database", logo: "/images/skills/mongodb.svg" },
  { name: "Redis", category: "Database", logo: "/images/skills/redis.svg" },
  { name: "SQLite", category: "Database", logo: "/images/skills/sqlite.svg" },
  { name: "Prisma", category: "Database", logo: "/images/skills/prisma.svg" },
  { name: "Sequelize", category: "Database", logo: "/images/skills/sequelize.svg" },

  { name: "Docker", category: "Infrastructure", logo: "/images/skills/docker.svg" },
  { name: "Nginx", category: "Infrastructure", logo: "/images/skills/nginx.svg" },
  { name: "PM2", category: "Infrastructure", logo: "/images/skills/pm2.svg" },
  { name: "Linux", category: "Infrastructure", logo: "/images/skills/linux.svg" },
  { name: "AWS", category: "Infrastructure", short: "AWS" },
  { name: "DigitalOcean", category: "Infrastructure", logo: "/images/skills/digitalocean.svg" },
  { name: "Git", category: "Infrastructure", logo: "/images/skills/git.svg" },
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
