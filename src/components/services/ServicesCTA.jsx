import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const ServicesCTA = () => {
  return (
    <section className="px-5 py-12 sm:px-10 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-[#080808] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16"
      >
        <div className="flex flex-col justify-between gap-9 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-6 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Have something in mind?
            </p>

            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
              Your next idea
              <span className="block text-white/35">
                starts here.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-6 text-white/45">
              Every great project starts with a conversation.
              Tell me what you're thinking, and let's make it happen.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-4 md:items-end">
            <Link
              to="#contact"
              className="group inline-flex items-center gap-8 rounded-full bg-white px-6 py-4 text-xs font-semibold text-black transition-all duration-300 hover:bg-emerald-400"
            >
              Let's Talk

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <span className="text-[10px] tracking-wide text-white/30">
              Open to new projects
            </span>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-5">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/35">
            Let's build something meaningful.
          </span>

          <span className="text-xs font-semibold tracking-widest text-white/20">
            RY.
          </span>
        </div>
      </motion.div>
    </section>
  );
};

export default ServicesCTA;