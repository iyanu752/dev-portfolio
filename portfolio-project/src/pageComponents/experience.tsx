import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

const experiences = [
  {
    role: "Software Engineer / Founding Engineer",
    company: "MYProof Africa",
    year: "Apr 2026 - Present",
    link: "https://myproof.africa/",
    summary: "Built and deployed a digital receipt and transaction verification platform for everyday African businesses.",
    highlights: [
      "Owned the customer web app, backend API, receipt verification system, subscriptions, and internal admin command center.",
      "Built receipt creation, PDF/email delivery, CSV imports, inventory, authentication, payments, and admin operations.",
      "Partnered on product strategy, launch, and fundraising, helping raise N1.2m and generate over N55m worth of receipts.",
    ],
  },
  {
    role: "Full Stack Software Developer",
    company: "ATB Technologies / Notch CRM",
    year: "Sep 2023 - Present",
    link: "https://atb.tech/",
    summary: "Built enterprise CRM features for financial institutions including FirstBank, FCMB, Leadway Assurance, and NLPC PFA.",
    highlights: [
      "Served 300+ users and led implementations that increased platform adoption by 35%.",
      "Migrated the database layer from Mongoose v6 to v8, improving query performance by 20% and reducing errors by 15%.",
      "Designed Redis-based failover for 99.9% uptime and automated lead assignment, cutting routing time from 2 minutes to 20 seconds.",
    ],
  },
  {
    role: "Front End Developer",
    company: "Devpally",
    year: "Jun 2023 - Sep 2023",
    link: "https://www.linkedin.com/company/devpally/posts/?feedView=all",
    summary: "Worked on product interfaces for a Nigerian technology ecosystem builder and talent incubator.",
    highlights: [
      "Integrated an NLP-powered AI chatbot for 24/7 support, reducing average response time by 60%.",
      "Refactored the frontend with responsive patterns and bundle-size optimisations, improving load performance by 35%.",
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
                  <a
                    href={experience.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center bg-[#104bff] text-white"
                    aria-label={`Open ${experience.company}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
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
