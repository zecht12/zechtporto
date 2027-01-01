/** Every piece of text, colour and image path on the site lives in this file. */

export const profile = {
  brand: "Zecht",
  name: "Gilang Prima Ertansyah",
  nameLines: ["Gilang Prima", "Ertansyah"],
  role: "Full Stack Web Developer",
  github: "https://github.com/zecht12",
  cv: "/cv.pdf",
  cvFileName: "CV_Gilang_Prima_Ertansyah.pdf",
  photo: "/images/gilang.webp",
  portrait: "/images/profile.webp",
  location: "Surakarta, Central Java, Indonesia",
  logo: "/images/logo.webp",
};

export const hero = {
  giantTitle: "FULL STACK",
  hint: "Scroll or click the monitor",
  hintTouch: "Scroll or tap the monitor",
  /* The monitor on the opening screen shows the first three projects below. */
  screenTitle: "My top projects",
  enterLabel: "View my projects",
  bg: "#0D1530",
  fg: "#F7F4EE",
  titleColor: "#FF7A1A",
};

export type Shot = { src: string; label: string };

export type Project = {
  id: string;
  name: string;
  /** Short name for the thumbnail of a project that has no screenshot. */
  short?: string;
  giantTitle: string;
  tagline: string;
  summary: string;
  role: string;
  features: string[];
  stack: string[];
  /** Labels floating around the monitor. */
  labels: string[];
  bg: string;
  fg: string;
  /** Image on the monitor. Leave it out to show a title card instead. */
  screen?: string;
  gallery: Shot[];
  note?: string;
  link?: { label: string; href: string };
};

const role = "Lead and sole Full Stack Web Developer";
const githubProfile = { label: "My GitHub profile", href: profile.github };

export const projects: Project[] = [
  {
    id: "erp",
    name: "ATMI IGI Center Internal Management System",
    giantTitle: "FACTORY ERP",
    tagline: "One platform for administration, management and production at ATMI IGI Center.",
    summary:
      "An internal platform that brings administrative, managerial and production work together, from warehouse logistics and attendance to OEE and IoT machine monitoring. It connects with Odoo, hrd.id and MQTT energy meters.",
    role,
    features: [
      "15+ modules with permission-based access control",
      "Odoo integration over XML-RPC: manufacturing orders, BoM, receipts, deliveries, stock transfers and maintenance",
      "hrd.id attendance sync five times a day, with Excel and PDF reports",
      "Production and OEE module: operator kiosk, PPIC and management dashboards, TV displays",
      "IoT machine and energy monitoring with ESP32/ADW300 over REST and MQTT",
      "Automatic Beebox-to-Odoo stock sync",
      "Executive dashboard with an A3 print view and Cp/Cpk calculation",
    ],
    stack: ["Laravel", "PHP", "Bootstrap", "MySQL"],
    labels: ["Laravel", "MySQL", "Odoo", "MQTT"],
    bg: "#075E91",
    fg: "#F7F4EE",
    screen: "/images/erp-dashboard.webp",
    gallery: [
      { src: "/images/erp-dashboard.webp", label: "Main menu" },
      { src: "/images/erp-oee.webp", label: "OEE dashboard" },
      { src: "/images/erp-login.webp", label: "Sign-in page" },
    ],
    note: "This is an internal company system, so there is no public demo.",
  },
  {
    id: "pos",
    name: "Kasir POS",
    giantTitle: "DESKTOP POS",
    tagline: "An offline Windows cashier app for retail stores, sold to a client.",
    summary:
      "A point-of-sale desktop app that works offline on a local database. Designed in Figma, built with Flutter and sold to a client.",
    role,
    features: [
      "Separate Admin and Cashier roles",
      "Discounts, receivables and payables",
      "Stock opname",
      "Receipt printing (58/80 mm and A4–A6) and barcode labels",
      "Profit reports and Excel export/import",
      "PBKDF2-HMAC-SHA256 password hashing",
      "70+ automated tests",
    ],
    stack: ["Flutter", "Dart", "SQLite", "Figma"],
    labels: ["Flutter", "Dart", "SQLite", "Figma"],
    bg: "#0F5C54",
    fg: "#F7F4EE",
    screen: "/images/pos-dashboard.webp",
    gallery: [
      { src: "/images/pos-dashboard.webp", label: "Dashboard" },
      { src: "/images/pos-login.webp", label: "Sign-in screen" },
      { src: "/images/pos-item.webp", label: "Edit item" },
      { src: "/images/pos-users.webp", label: "User accounts" },
    ],
    link: githubProfile,
  },
  {
    id: "alumni",
    name: "Alumni & Tracer Study",
    giantTitle: "ALUMNI HUB",
    tagline: "A school alumni platform with tracer study, events and real-time chat.",
    summary:
      "A web platform for a school's alumni, designed in Figma across 25+ screens and built with Laravel.",
    role,
    features: [
      "Email verification and admin approval",
      "Tracer study with five career statuses",
      "Job vacancies, news, gallery and student admission (PPDB) information",
      "Paid event tickets with QR check-in",
      "Real-time helpdesk chat",
      "PDF export and access control",
    ],
    stack: ["Laravel", "MySQL", "Tailwind CSS", "Reverb"],
    labels: ["Laravel", "MySQL", "Tailwind", "Reverb"],
    bg: "#FF7A1A",
    fg: "#0D1530",
    screen: "/images/alumni-home.webp",
    gallery: [
      { src: "/images/alumni-home.webp", label: "Home page" },
      { src: "/images/alumni-login.webp", label: "Sign-in page" },
      { src: "/images/alumni-figma.webp", label: "Figma screens" },
    ],
    link: githubProfile,
  },
  {
    id: "literacrypto",
    name: "Literacrypto",
    giantTitle: "CRYPTO CLUB",
    tagline: "A membership web app for a crypto learning community.",
    summary: "A membership web application for a crypto learning community, built with Next.js, Supabase and Prisma.",
    role,
    features: [],
    stack: ["Next.js", "Supabase", "Prisma"],
    labels: ["Next.js", "Supabase", "Prisma"],
    bg: "#1F1F23",
    fg: "#F7F4EE",
    screen: "/images/literacrypto.webp",
    gallery: [{ src: "/images/literacrypto.webp", label: "Home page" }],
    link: githubProfile,
  },
  {
    id: "ai-nime",
    name: "AI-Nime",
    short: "AI",
    giantTitle: "ANIME FINDER",
    tagline: "Anime discovery built on the AniList API, with full account sign-in.",
    summary:
      "An anime discovery platform that reads from the AniList API and caches the results locally. Accounts run on NextAuth.",
    role,
    features: ["AniList API with local caching", "Email verification", "Two-factor authentication", "Password reset"],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Cloudinary"],
    labels: ["Next.js", "Prisma", "PostgreSQL", "Cloudinary"],
    bg: "#4B2A8A",
    fg: "#F7F4EE",
    gallery: [],
    link: githubProfile,
  },
  {
    id: "book-market",
    name: "Used Book Marketplace",
    short: "BOOK",
    giantTitle: "BOOK MARKET",
    tagline: "A mobile marketplace for used books, built by a team of four.",
    summary: "A mobile marketplace for used books, built in a team of four as a course final project.",
    role: `${role}, in a team of four`,
    features: [
      "Book listings with image upload",
      "Cart",
      "Real-time chat between buyer and seller",
      "QRIS payment through Midtrans",
      "Order tracking from payment through packing and shipping to review",
    ],
    stack: ["Flutter", "Supabase", "Midtrans"],
    labels: ["Flutter", "Supabase", "Midtrans"],
    bg: "#F7F4EE",
    fg: "#0D1530",
    gallery: [],
    link: githubProfile,
  },
  {
    id: "mini-lms",
    name: "Mini LMS",
    short: "LMS",
    giantTitle: "MINI LMS",
    tagline: "A mobile learning app with a course catalog and ordered lessons.",
    summary:
      "A team project: a mobile learning app, with a Next.js site for its privacy policy and terms of service.",
    role: `${role}, team project`,
    features: [
      "Onboarding and a searchable course catalog",
      "Enrollment and ordered lessons",
      "Notifications and profile photo upload",
      "Admin role to manage courses and lessons",
    ],
    stack: ["Flutter", "Supabase", "Provider", "Next.js"],
    labels: ["Flutter", "Supabase", "Provider", "Next.js"],
    bg: "#A8E6CF",
    fg: "#0D1530",
    gallery: [],
    link: githubProfile,
  },
];

export const ticker = ["Laravel", "Odoo", "Next.js", "Flutter", "MQTT", "MySQL", "PostgreSQL", "Figma"];

export type Branch = "education" | "atmi-igi" | "freelance";

export type Commit = {
  branch: Branch;
  /** Position on the time axis. */
  date: string;
  message?: string;
  title: string;
  place: string;
  period: string;
  points: string[];
  stats?: { value: number; suffix: string; label: string }[];
};

export const career = {
  command: "git log --career",
  intro: "Study, a company job and freelance work, running side by side.",
  checkout: "git checkout -b your-project",
  checkoutNote: "The next branch can be yours.",
  educationEnd: { date: "2026", text: "Degree programme, 2022 – 2026" },
  commits: {
    enrol: {
      branch: "education",
      date: "2022",
      title: "Bachelor's Degree in Informatics Engineering",
      place: "Universitas Duta Bangsa Surakarta",
      period: "2022 – 2026",
      points: [],
    },
    intern: {
      branch: "atmi-igi",
      date: "Jul 2025",
      title: "Internship Full Stack Programmer",
      place: "PT. ATMI IGI Center, Surakarta",
      period: "Jul 2025 – Dec 2025",
      points: [
        "Inventory management, system monitoring, global scheduling, Beebox view and work standards",
        "Monitored application performance and fixed reported bugs",
      ],
    },
    freelance: {
      branch: "freelance",
      date: "Jul 2025",
      title: "Freelance Software Developer",
      place: "Self-employed",
      period: "Jul 2025 – Present",
      points: [
        "Custom web and desktop software, from Figma design to delivery",
        "Cashier (POS) application designed, built and sold to a client",
        "School alumni and tracer study website",
      ],
      stats: [
        { value: 70, suffix: "+", label: "automated tests" },
        { value: 25, suffix: "+", label: "Figma screens" },
      ],
    },
    fulltime: {
      branch: "atmi-igi",
      date: "Jan 2026",
      message: "merge: internship into full-time",
      title: "Full Stack Web Developer",
      place: "PT. ATMI IGI Center, Surakarta",
      period: "Jan 2026 – Present",
      points: [
        "Laravel ERP and internal management platform with permission-based access control",
        "Odoo integration over XML-RPC",
        "hrd.id attendance sync with Excel and PDF reports",
        "Production and OEE module: operator kiosk, PPIC and management dashboards, TV displays",
        "IoT machine and energy monitoring with ESP32/ADW300 over REST and MQTT",
        "Automatic Beebox-to-Odoo stock sync",
        "Executive dashboard with an A3 print view and Cp/Cpk calculation",
      ],
      stats: [
        { value: 15, suffix: "+", label: "ERP modules" },
        { value: 5, suffix: "×", label: "attendance syncs a day" },
      ],
    },
  } satisfies Record<string, Commit>,
};

export const contact = {
  title: "GET IN TOUCH",
  phone: { label: "Phone / WhatsApp", value: "085865130221", href: "https://wa.me/6285865130221" },
  email: { label: "Email", value: "zecht13@gmail.com", href: "mailto:zecht13@gmail.com" },
  links: [
    { label: "LinkedIn", value: "gilang-prima-ertansyah", href: "https://www.linkedin.com/in/gilang-prima-ertansyah/" },
    { label: "GitHub", value: "zecht12", href: profile.github },
  ],
  location: { label: "Location", value: "Surakarta, Central Java, Indonesia" },
};
