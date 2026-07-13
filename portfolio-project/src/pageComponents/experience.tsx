import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      name: "FULLSTACK DEVELOPER",
      place: "ATB TECH / NOTCH CRM",
      year: "2023-PRESENT",
      link: "https://atb.tech/",
    },
    {
      name: "FRONTEND DEVELOPER",
      place: "DEVPALLY",
      year: "2022",
      link: "https://www.linkedin.com/company/devpally/posts/?feedView=all",
    },
    {
      name: "CONTENT DEVELOPER",
      place: "UNIVERSITY OF LAGOS",
      year: "2021",
      link: "https://unilag.edu.ng/",
    },
  ];

  return (
    <section className="px-4 py-10 text-white md:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden border border-white/15">
        <div className="grid bg-[#111] lg:grid-cols-[0.34fr_1fr_0.18fr]">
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
              <a
                key={experience.name}
                href={experience.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 p-5 transition hover:bg-white md:grid-cols-[0.2fr_1fr_0.45fr_auto] md:items-center md:p-7"
              >
                <span className="font-terminal text-xs uppercase tracking-[0.08em] text-[#104bff]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl font-black uppercase md:text-4xl">{experience.name}</h3>
                  <p className="mt-2 text-sm font-semibold uppercase text-[#555]">{experience.place}</p>
                </div>
                <span className="font-terminal text-xs uppercase tracking-[0.08em] text-[#111]/70">
                  {experience.year}
                </span>
                <span className="flex h-11 w-11 items-center justify-center bg-[#104bff] text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>

          <a
            href="/contact"
            className="blue-band flex min-h-24 items-center justify-center p-5 font-terminal text-xs uppercase tracking-[0.08em] [writing-mode:vertical-rl] max-lg:[writing-mode:horizontal-tb]"
          >
            Start a project
            <ArrowUpRight className="mt-3 h-5 w-5 max-lg:ml-3 max-lg:mt-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
