import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Radio, Sparkles } from "lucide-react";

const links = [
  { label: "About Me", href: "/about", solid: true },
  {
    label: "Resume",
    href: "https://drive.google.com/file/d/1fvNU9Voo_Wh5ZLamhHiY4LWjqV91My_l/view?usp=sharing",
  },
  { label: "Github", href: "https://github.com/iyanu752" },
  {
    label: "Linkedin",
    href: "https://www.linkedin.com/in/ahmed-iyanuoluwa-b4111a26a",
  },
];

const services = ["Websites", "UI Engineering", "Backend APIs", "Interactive Products"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-28 text-white md:px-6 md:pt-32">
      <div className="mx-auto max-w-7xl border border-white/15 bg-[#111]">
        <div className="grid min-h-[calc(100vh-8rem)] overflow-hidden lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative flex flex-col justify-between gap-10 p-5 md:p-8 lg:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="symbol-mark h-10 w-10" />
                <span className="text-sm font-black uppercase">Software Developer</span>
              </div>
              <p className="max-w-[17rem] font-terminal text-[0.72rem] uppercase leading-5 tracking-[0.08em] text-[#f4f1e9]/75">
                I design and build digital systems that feel bold, usable, and impossible to ignore.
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
                <a href="/contact" className="tech-button tech-button--solid mb-3">
                  Build With Me
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            </div>

            <div className="grid gap-6 md:grid-cols-[0.85fr_1fr]">
              <div className="space-y-3">
                {services.map((service) => (
                  <div key={service} className="flex items-center gap-3 font-terminal text-xs uppercase tracking-[0.08em]">
                    <ArrowUpRight className="h-4 w-4 text-[#d6ff00]" />
                    {service}
                  </div>
                ))}
              </div>
              <div className="grid gap-3 border-l border-white/20 pl-5 font-terminal text-xs uppercase tracking-[0.08em] text-[#f4f1e9]/80">
                <p className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#d6ff00]" />
                  Based in Lagos, Nigeria
                </p>
                <p className="flex items-center gap-3">
                  <Radio className="h-4 w-4 text-[#d6ff00]" />
                  Available for freelance
                </p>
                <p className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-[#d6ff00]" />
                  Frontend / Fullstack / APIs
                </p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[34rem] overflow-hidden bg-[#104bff]">
            <div className="absolute inset-x-0 top-0 z-10 flex justify-between p-5 font-terminal text-[0.68rem] uppercase tracking-[0.08em] text-white/90 md:p-8">
              <span>2026 / Selected work</span>
              <span>Jacx Studio</span>
            </div>
            <div className="absolute inset-x-8 bottom-16 top-20 bg-[#d6ff00]" />
            <div className="absolute -right-14 top-16 h-[34rem] w-[34rem] border-[5rem] border-[#111] opacity-95" />
            <div className="absolute bottom-0 left-0 right-0 bg-[#111] p-5 md:p-8">
              <p className="editorial-word text-[clamp(4rem,11vw,9rem)] leading-[0.75] text-[#f51d16]">
                Bold
                <br />
                Useful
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
