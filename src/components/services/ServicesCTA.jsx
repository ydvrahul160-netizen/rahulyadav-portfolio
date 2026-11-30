import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const ServicesCTA = () => {
  return (
    <section
      id="contact"
      className="relative scroll-mt-28 overflow-hidden px-5 py-20 sm:px-10 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-emerald-500/20 bg-gradient-to-br from-emerald-500/[0.12] via-[var(--card)] to-teal-500/[0.08] px-6 py-16 text-center shadow-2xl shadow-emerald-500/[0.04] sm:px-12 sm:py-24"
      >
        {/* Background Effects */}
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-emerald-500/15 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-teal-500/10 blur-[100px]" />

        {/* Decorative Border */}
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-white/[0.04]" />

        <div className="relative z-10 mx-auto max-w-2xl">

          {/* Icon */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-500 shadow-lg shadow-emerald-500/10"
          >
            <MessageCircle size={29} strokeWidth={1.7} />
          </motion.div>

          {/* Label */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-2">
            <Sparkles size={14} className="text-emerald-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">
              Have a Project?
            </span>
          </div>

          {/* Heading */}
          <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Let's build something
            <span className="block bg-gradient-to-r from-emerald-400 via-green-500 to-teal-400 bg-clip-text text-transparent">
              meaningful together.
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 opacity-65 sm:text-base">
            Have an idea, a project, or a website in mind?
            Let's discuss your requirements and turn your
            vision into a functional digital experience.
          </p>

          {/* CTA */}
          <Link
            to="/#contact"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-emerald-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-emerald-500/30"
          >
            Start a Conversation

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

          {/* Bottom Text */}
          <p className="mt-7 text-xs tracking-wide opacity-45">
            Let's turn your idea into reality.
          </p>

        </div>
      </motion.div>
    </section>
  );
};

export default ServicesCTA;