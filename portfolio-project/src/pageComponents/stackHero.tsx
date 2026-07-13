import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Stack() {
  return (
    <section className="px-4 py-10 text-white md:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden border border-white/15">
        <div className="cream-band grid gap-8 p-5 md:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="font-terminal text-xs uppercase tracking-[0.08em] text-[#104bff]">
              Tools / Systems / Discipline
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
              className="section-title mt-4"
            >
              Skills
              <br />
              <span className="text-[#104bff]">I Use</span>
            </motion.h2>
          </div>

          <div className="grid gap-5">
            <p className="max-w-xl text-xl font-semibold uppercase leading-7 md:text-3xl md:leading-9">
              Clean interfaces, practical APIs, fast builds, and enough taste to make the work feel intentional.
            </p>
            <a href="/about" className="tech-button w-fit bg-[#104bff] text-white">
              About My Process
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
