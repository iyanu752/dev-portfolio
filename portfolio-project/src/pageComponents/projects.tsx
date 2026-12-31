import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, CircleDot } from "lucide-react";

export default function Project() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const categories = [
    "ALL",
    "FRONTEND/FULLSTACK",
    "API",
    "GITHUB CONTRIBUTIONS",
  ] as const;

  const projects = [
    {
      id: 4,
      title: "MYPROOF AFRICA",
      link: "https://myproof.africa/",
      description: "Digital receipts and transaction verification with subscriptions, payments, inventory, and an internal admin dashboard.",
      categories: ["FRONTEND/FULLSTACK"],
      type: "Fullstack Product",
      stack: "Web App / Backend API / Payments",
    },
    {
      id: 1,
      title: "JUNO",
      link: "/juno",
      description: "Serverless tooling contribution with strong ownership and self-hosting control.",
      categories: ["GITHUB CONTRIBUTIONS", "FRONTEND/FULLSTACK"],
      type: "Open Source",
      stack: "Open Source / Serverless / Frontend",
    },
    {
      id: 2,
      title: "E-COMMERCE API",
      link: "/ecommerceapi",
      description: "Production-minded API starter with Redis, Docker, Paystack, and MongoDB.",
      categories: ["API"],
      type: "Backend System",
      stack: "Node.js / Express / Redis / Docker",
    },
    {
      id: 3,
      title: "EXPERT LISTING",
      link: "/expertlisting",
      description: "Real-estate discovery platform with verified listings, cleaner search flows, and trust-focused property browsing.",
      categories: ["FRONTEND/FULLSTACK"],
      type: "Fullstack Product",
      stack: "React / API Integration / UI Systems",
    },
  ];

  const filteredProjects =
    selectedCategory === "ALL"
      ? projects
      : projects.filter((project) => project.categories.includes(selectedCategory));

  return (
    <section className="px-4 py-10 text-white md:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden border border-white/15 bg-[#111]">
        <div className="grid gap-6 border-b border-white/15 p-5 md:p-8 lg:grid-cols-[0.72fr_1fr] lg:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-title3 text-[#f4f1e9]"
          >
            Selected
            <br />
            <span className="text-[#d6ff00]">Works</span>
          </motion.h2>

          <div className="grid gap-5 lg:justify-items-end">
            <p className="max-w-2xl text-base font-semibold uppercase leading-6 text-white/80 md:text-xl md:leading-7 lg:text-right">
              Product work across frontend systems, APIs, tooling, and open source.
            </p>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 border px-3 py-2 font-terminal text-[0.68rem] uppercase tracking-[0.08em] transition ${
                    selectedCategory === category
                      ? "border-[#d6ff00] bg-[#d6ff00] text-[#111]"
                      : "border-white/15 bg-transparent text-white/70 hover:border-[#104bff] hover:bg-[#104bff] hover:text-white"
                  }`}
                >
                  <CircleDot className="h-4 w-4" />
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="divide-y divide-white/15">
          {filteredProjects.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.link}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="group grid gap-5 bg-[#111] p-5 transition-colors duration-200 hover:bg-[#f4f1e9] hover:text-[#111] md:grid-cols-[0.12fr_1fr_0.42fr_auto] md:items-center md:p-7"
            >
              <span className="font-terminal text-xs uppercase tracking-[0.08em] text-[#d6ff00] group-hover:text-[#104bff]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-terminal text-xs uppercase tracking-[0.08em] text-[#d6ff00] group-hover:text-[#104bff]">
                    {project.type}
                  </p>
                  <span className="hidden h-px w-8 bg-white/20 group-hover:bg-[#111]/20 sm:block" />
                  <p className="font-terminal text-xs uppercase tracking-[0.08em] text-white/45 group-hover:text-[#555]">
                    {project.categories[0]}
                  </p>
                </div>
                <h3 className="editorial-word mt-3 text-[clamp(3rem,7vw,5.6rem)]">
                  {project.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#a8a8a0] group-hover:text-[#333] md:text-base">
                  {project.description}
                </p>
              </div>

              <p className="max-w-sm font-terminal text-xs uppercase leading-5 tracking-[0.08em] text-white/55 group-hover:text-[#555]">
                {project.stack}
              </p>

              <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#104bff] text-white transition group-hover:bg-[#111]">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </motion.a>
          ))}
        </div>

        <a href="/menu" className="flex items-center justify-between gap-4 border-t border-white/15 bg-[#d6ff00] p-5 font-black uppercase text-[#111] md:p-6">
          View Complete Project Index
          <ArrowUpRight className="h-6 w-6" />
        </a>
      </div>
    </section>
  );
}
