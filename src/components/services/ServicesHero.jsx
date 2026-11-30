import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";

const ServicesHero = () => {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-20 pt-32 sm:px-10 sm:pb-28 sm:pt-40">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-32 h-[400px] w-[400px] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-[300px] w-[300px] rounded-full bg-green-500/10 blur-[100px]" />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(16,185,129,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.5)_1px,transparent_1px)] [background-size:55px_55px]" />
      </div>

      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2">
            <Sparkles size={14} className="text-emerald-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-500 sm:text-sm">
              What I Do
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-8 max-w-5xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Turning ideas into
            <span className="block bg-gradient-to-r from-emerald-400 via-green-500 to-teal-400 bg-clip-text text-transparent">
              digital experiences.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-base leading-8 opacity-65 sm:text-lg">
            I create modern, responsive and user-focused web applications
            using the MERN stack. From frontend experiences to backend
            functionality, I focus on building solutions that are clean,
            practical and reliable.
          </p>

          {/* Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-4">

            <a
              href="#services-list"
              className="group inline-flex items-center gap-3 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-emerald-500/30"
            >
              Explore Services

              <ArrowDownRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </a>

            <span className="text-sm opacity-50">
              Let's build something meaningful.
            </span>

          </div>

          {/* Bottom Highlight */}
          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[var(--border)] pt-7 sm:mt-20">
            {["Frontend Development", "MERN Stack", "Responsive Design"].map(
              (item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-medium tracking-wide opacity-60 sm:text-sm">
                    {item}
                  </span>
                </div>
              )
            )}
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default ServicesHero;
