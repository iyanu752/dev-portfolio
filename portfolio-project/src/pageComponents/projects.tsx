import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, CircleDot } from "lucide-react";
import juno from "@/assets/Juno.png";

export default function Project() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const categories = [
    "ALL",
    "FRONTEND/FULLSTACK",
    "API",
    "VS CODE EXTENSIONS",
    "GITHUB CONTRIBUTIONS",
  ] as const;

  const projects = [
    {
      id: 1,
      title: "EXPERT LISTING",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&h=650&fit=crop",
      link: "/expertlisting",
      route: "https://expert-listing-orpin.vercel.app/",
      description: "Verified real-estate search system with a cleaner property discovery flow.",
      categories: ["FRONTEND/FULLSTACK"],
      type: "Website Design",
      useImage: false,
    },
    {
      id: 2,
      title: "E-COMMERCE API",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900&h=650&fit=crop",
      link: "/ecommerceapi",
      route: "https://dev-portfolio-eosin-pi.vercel.app/ecommerceapi",
      description: "Production-minded API starter with Redis, Docker, Paystack, and MongoDB.",
      categories: ["API"],
      type: "Backend System",
      useImage: false,
    },
    {
      id: 3,
      title: "TEMPO",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&h=650&fit=crop",
      link: "/tempo",
      route: "https://dev-portfolio-eosin-pi.vercel.app/tempo",
      description: "AI-assisted VS Code extension focused on faster code completion workflows.",
      categories: ["VS CODE EXTENSIONS"],
      type: "Extension",
      useImage: false,
    },
    {
      id: 4,
      title: "JUNO",
      image: juno,
      link: "/juno",
      route: "https://juno.build/",
      description: "Serverless tooling contribution with strong ownership and self-hosting control.",
      categories: ["GITHUB CONTRIBUTIONS", "FRONTEND/FULLSTACK"],
      type: "Open Source",
      useImage: true,
    },
    {
      id: 5,
      title: "AGROMAT",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=900&h=650&fit=crop",
      link: "/agromat",
      route: "https://agromat.vercel.app",
      description: "Agricultural commerce platform connecting inventory, buyers, and investment flows.",
      categories: ["FRONTEND/FULLSTACK"],
      type: "Fullstack",
      useImage: false,
    },
    {
      id: 6,
      title: "SPEEDTYPE",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&h=650&fit=crop",
      link: "/speedtype",
      route: "https://speedtype-five.vercel.app",
      description: "Typing trainer designed as a focused practice loop with lightweight game cues.",
      categories: ["FRONTEND/FULLSTACK"],
      type: "Interactive",
      useImage: false,
    },
  ];

  const filteredProjects =
    selectedCategory === "ALL"
      ? projects
      : projects.filter((project) => project.categories.includes(selectedCategory));

  return (
    <section className="px-4 py-10 text-white md:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden border border-white/15">
        <div className="blue-band grid gap-6 p-5 md:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-title"
          >
            Selected
            <br />
            <span className="text-[#d6ff00]">Works</span>
          </motion.h2>
          <div className="grid gap-5">
            <p className="max-w-2xl text-lg font-semibold uppercase leading-6 text-white md:text-2xl md:leading-8">
              A compact archive of product interfaces, backend systems, extensions, and open-source contributions.
            </p>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`tech-button ${selectedCategory === category ? "tech-button--solid" : ""}`}
                >
                  <CircleDot className="h-4 w-4" />
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 bg-[#111] md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.link}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group border-b border-r border-white/15 bg-[#111] transition-colors duration-200 hover:bg-[#f4f1e9] hover:text-[#111]"
            >
              <div className="relative aspect-[1.28] overflow-hidden bg-[#104bff]">
                {project.useImage ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover grayscale transition duration-300 group-hover:grayscale-0"
                  />
                ) : (
                  <iframe
                    src={project.route}
                    title={project.title}
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02] border-0"
                  />
                )}
                <div className="absolute inset-0 bg-[#104bff]/25 mix-blend-color group-hover:bg-transparent" />
                <div className="absolute left-4 top-4 rounded-full bg-[#d6ff00] px-3 py-1 font-terminal text-[0.65rem] uppercase tracking-[0.08em] text-[#111]">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="grid min-h-64 content-between gap-8 p-5 md:p-6">
                <div>
                  <p className="font-terminal text-xs uppercase tracking-[0.08em] text-[#d6ff00] group-hover:text-[#104bff]">
                    {project.type}
                  </p>
                  <h3 className="editorial-word mt-3 text-[clamp(3.2rem,7vw,5.8rem)]">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-6 text-[#a8a8a0] group-hover:text-[#333] md:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-end justify-between gap-5">
                  <div className="flex flex-wrap gap-2">
                    {project.categories.map((category) => (
                      <span key={category} className="tech-chip">
                        {category}
                      </span>
                    ))}
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#104bff] text-white transition group-hover:bg-[#111]">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <a href="/menu" className="lime-band flex items-center justify-between gap-4 p-5 font-black uppercase md:p-6">
          View Complete Project Index
          <ArrowUpRight className="h-6 w-6" />
        </a>
      </div>
    </section>
  );
}
