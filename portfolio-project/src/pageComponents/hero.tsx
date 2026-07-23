import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

const links = [
  { label: "About Me", href: "/about", solid: true },
  {
    label: "Resume",
    href: "https://drive.google.com/file/d/1elKabKn7AZxVtUfDmR9y853ODmf5zVdN/view?usp=sharing",
  },
  { label: "Github", href: "https://github.com/iyanu752" },
  {
    label: "Linkedin",
    href: "https://www.linkedin.com/in/ahmed-iyanuoluwa-b4111a26a",
  },
];

const focusAreas = ["Angular / React", "NestJS / Node.js", "CRM Platforms", "Database Optimisation"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-28 text-white md:px-6 md:pt-32">
      <div className="mx-auto max-w-7xl border border-white/15 bg-[#111]">
        <div className="grid min-h-[calc(100vh-8rem)] overflow-hidden lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative flex flex-col justify-between gap-10 p-5 md:p-8 lg:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-sm font-black uppercase">Software Engineer</span>
              </div>
              <p className="max-w-[17rem] font-terminal text-[0.72rem] uppercase leading-5 tracking-[0.08em] text-[#f4f1e9]/75">
                Full-stack engineer building enterprise CRM platforms, backend systems, and workflow automation.
              </p>
            </div>

            <div>
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="editorial-word text-[clamp(6rem,22vw,17rem)]"
              >
                Portfolio
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="mt-2 flex flex-wrap items-end gap-3"
              >
                <div>
                  <p className="editorial-word text-[clamp(3.1rem,8vw,6.8rem)] text-white">Iyanu</p>
                  <p className="editorial-word -mt-2 text-[clamp(3.1rem,8vw,6.8rem)] text-[#d6ff00]">Ahmed</p>
                </div>
                {/* <a href="mailto:iyanu752@gmail.com" className="tech-button tech-button--solid mb-3">
                  Email
                  <ArrowUpRight className="h-4 w-4" />
                </a> */}
              </motion.div>
            </div>

            <div className="grid gap-6 md:grid-cols-[0.85fr_1fr]">
              <div className="space-y-3">
                {focusAreas.map((area) => (
                  <div key={area} className="flex items-center gap-3 font-terminal text-xs uppercase tracking-[0.08em]">
                    <ArrowUpRight className="h-4 w-4 text-[#d6ff00]" />
                    {area}
                  </div>
                ))}
              </div>
              <div className="grid gap-3 border-l border-white/20 pl-5 font-terminal text-xs uppercase tracking-[0.08em] text-[#f4f1e9]/80">
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#d6ff00]" />
                  iyanu752@gmail.com
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#d6ff00]" />
                  08109338677
                </p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[34rem] overflow-hidden bg-[#104bff]">
            <div className="absolute inset-x-0 top-0 z-10 flex justify-between p-5 font-terminal text-[0.68rem] uppercase tracking-[0.08em] text-white/90 md:p-8">
              <span>2026 / Engineering work</span>
              <span>Lagos GMT+1</span>
            </div>
            <div className="absolute inset-x-8 bottom-16 top-20 bg-[#d6ff00]" />
            <div className="absolute -right-14 top-16 h-[34rem] w-[34rem] border-[5rem] border-[#111] opacity-95" />
            <div className="absolute bottom-0 left-0 right-0 bg-[#111] p-5 md:p-8">
              <p className="editorial-word text-[clamp(4rem,11vw,9rem)] leading-[0.75] text-[#f51d16]">
                Build
                <br />
                Scale
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {links.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className={`tech-button ${item.solid ? "tech-button--solid" : ""}`}
                  >
                    {item.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <div className="absolute right-7 top-1/2 hidden h-48 w-8 -translate-y-1/2 bg-[repeating-linear-gradient(180deg,#f4f1e9_0_4px,transparent_4px_9px)] md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
