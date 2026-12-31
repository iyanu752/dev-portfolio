export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  contribution: string;
  details: string[];
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "myproof-africa",
    number: "01",
    title: "MyProof Africa",
    category: "Product engineering",
    summary: "Digital receipts and transaction verification for African businesses.",
    contribution: "Built the customer application and backend API, including receipt verification, payments, subscriptions, and an internal admin dashboard.",
    details: [
      "Delivered PDF and email receipt flows, CSV imports, inventory, authentication, and subscription features.",
      "Partnered with the founder on strategy, launch, and fundraising. The team raised NGN 1.2 million and the platform generated over NGN 55 million worth of receipts.",
    ],
    stack: ["Web application", "Backend API", "Payments", "Subscriptions"],
    links: [{ label: "Visit product", href: "https://myproof.online/" }],
  },
];

export const experience = [
  {
    role: "Full-Stack Software Engineer",
    company: "SNARP",
    period: "Oct 2026 - Present",
    summary: "All-in-one business platform combining mail, meetings, documents, CRM, accounting and HR under a single flat subscription.",
    points: [
      "Built full-stack HR modules for the Workforce suite covering recruitment, employee management, attendance and learning.",
      "Designed KPI tracking and multi-stage performance appraisals with approval workflows, scoring logic and reporting.",
      "Built payroll tooling with configurable tax and pension calculations, plus salary advance workflows with approval handling.",
      "Engineered asynchronous CSV/Excel import pipelines with data validation and real-time progress updates for large uploads.",
    ],
  },
  {
    role: "Full-Stack Software Developer",
    company: "ATB Technologies (Notch CRM)",
    period: "Sep 2023 - Aug 2026",
    summary: "Central CRM hub unifying marketing, sales and customer service teams for enterprise clients.",
    points: [
      "Built and maintained an enterprise CRM serving FirstBank, FCMB, Leadway Assurance and NLPC PFA, handling 5-10k requests per minute.",
      "Owned a critical production incident caused by an unplanned Mongoose major-version upgrade; traced it to deprecated API usage and refactored the affected modules to restore uptime.",
      "Removed a Redis single point of failure that caused a full outage, implementing a database fallback to keep the service running during cache failures.",
      "Built a lead management workflow with Kanban board (leads to contacts, companies and deals), reducing manual handling time.",
      "Built booking forms replacing Calendly (saving $2,880+ per year) and integrated TikTok and LinkedIn Business APIs to centralise social feeds, comments and messages in the CRM.",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Devpally",
    period: "Jun 2023 - Sep 2023",
    summary: "Nigerian technology talent incubator focused on cohort programmes, MVP development and startup acceleration.",
    points: [
      "Integrated a customer care chatbot, improving response times and reducing support load; refactored the frontend with responsive patterns and bundle-size optimisations.",
    ],
  },
];
