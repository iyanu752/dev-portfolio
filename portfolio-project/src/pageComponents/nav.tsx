import { ArrowUpRight, Menu as MenuIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut", delay: 0.15 }}
      className="fixed left-0 top-0 z-50 w-full px-4 py-4 md:px-6"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between border border-white/15 bg-[#101010]/90 px-4 py-3 backdrop-blur-xl md:px-6">
        <a href="/" className="flex items-center gap-3">
          <span className="symbol-mark h-11 w-11 shrink-0" />
          <div>
            <p className="font-terminal text-[0.65rem] uppercase tracking-[0.08em] text-[#d6ff00]">Web Developer</p>
            <span className="mt-1 flex items-center gap-2 text-xl font-black uppercase text-white">
              Jacx Portfolio
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-3 md:flex">
          <a href="/about" className="tech-button">
            About
          </a>
          <a href="/menu" className="tech-button tech-button--solid">
            Menu
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <a href="/menu" className="tech-button md:hidden">
          <MenuIcon className="h-4 w-4" />
          Menu
        </a>
      </div>
    </motion.nav>
  );
}
