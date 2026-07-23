import { motion } from "framer-motion";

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

          <div className="grid gap-4">
            <p className="max-w-xl text-xl font-semibold uppercase leading-7 md:text-3xl md:leading-9">
              Angular, React, NestJS, Node.js, MongoDB, PostgreSQL, Redis, Docker, Azure DevOps, and Grafana.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
