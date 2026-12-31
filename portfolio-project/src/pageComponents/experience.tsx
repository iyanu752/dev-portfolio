import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Software Engineer",
    company: "SNARP",
    year: "Oct 2026 - Present",
    link: "",
    summary: "Building HR and payroll tools for an all-in-one business platform spanning mail, meetings, documents, CRM, and accounting.",
    highlights: [
      "Built recruitment, employee management, attendance, and learning modules for the Workforce suite.",
      "Designed KPI tracking, multi-stage appraisals, approval workflows, scoring, and reporting.",
      "Delivered configurable tax and pension calculations, salary advances, and asynchronous CSV/Excel imports with progress updates.",
    ],
  },
  {
    role: "Full Stack Software Developer",
    company: "ATB Technologies / Notch CRM",
    year: "Sep 2023 - Aug 2026",
    link: "https://atb.tech/",
    summary: "Built an enterprise CRM for financial institutions including FirstBank, FCMB, Leadway Assurance, and NLPC PFA.",
    highlights: [
      "Supported 5-10k requests per minute across the CRM platform.",
      "Resolved a production outage after a Mongoose major-version upgrade and added database fallback for Redis failures.",
      "Built lead management workflows, custom booking forms saving $2,880+ annually, and TikTok and LinkedIn Business integrations.",
    ],
  },
  {
    role: "Front End Developer",
    company: "Devpally",
    year: "Jun 2023 - Sep 2023",
    link: "https://www.linkedin.com/company/devpally/posts/?feedView=all",
    summary: "Worked on product interfaces for a Nigerian technology ecosystem builder and talent incubator.",
    highlights: [
      "Integrated a customer care chatbot to improve response times and reduce support load.",
      "Refactored the frontend with responsive patterns and bundle-size optimisations.",
    ],
  },
  {
    role: "Software Engineer (Project)",
    company: "MyProof Africa",
    year: "Project",
    link: "https://myproof.africa/",
    summary: "Built a digital receipt and transaction verification platform for African businesses.",
    highlights: [
      "Delivered the web app, backend API, payments, subscriptions, receipt verification, and internal admin dashboard.",
      "Built PDF and email receipt delivery, CSV imports, inventory, and authentication.",
      "Partnered on strategy, launch, and fundraising; helped raise ₦1.2 million and generate over ₦55 million in receipts.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="px-4 py-10 text-white md:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden border border-white/15">
        <div className="grid bg-[#111] lg:grid-cols-[0.3fr_1fr]">
          <div className="lime-band p-5 md:p-8">
            <p className="editorial-word text-[clamp(4rem,9vw,7rem)]">
              Work
              <br />
              Log
            </p>
            <BriefcaseBusiness className="mt-10 h-10 w-10" />
          </div>

          <div className="cream-band divide-y divide-[#111]/15">
            {experiences.map((experience, index) => (
              <article key={experience.company} className="grid gap-5 p-5 md:p-7">
                <div className="grid gap-4 md:grid-cols-[0.12fr_1fr_0.34fr_auto] md:items-start">
                  <span className="font-terminal text-xs uppercase tracking-[0.08em] text-[#104bff]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-2xl font-black uppercase md:text-4xl">{experience.role}</h3>
                    <p className="mt-2 text-sm font-semibold uppercase text-[#555]">{experience.company}</p>
                  </div>
                  <span className="font-terminal text-xs uppercase tracking-[0.08em] text-[#111]/70">
                    {experience.year}
                  </span>
                  {experience.link && (
                    <a
                      href={experience.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-11 items-center justify-center bg-[#104bff] text-white"
                      aria-label={`Open ${experience.company}`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-[0.12fr_1fr]">
                  <span />
                  <div>
                    <p className="max-w-3xl text-sm font-semibold leading-6 text-[#222] md:text-base">
                      {experience.summary}
                    </p>
                    <ul className="mt-4 grid gap-2 text-sm leading-6 text-[#444]">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3">
                          <span className="mt-2 h-2 w-2 shrink-0 bg-[#104bff]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
