import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ServiceCard = ({ service, index }) => {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/[0.07] sm:p-7"
    >
      {/* Hover Background */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-emerald-500/0 blur-[70px] transition-all duration-500 group-hover:bg-emerald-500/15" />

      {/* Card Header */}
      <div className="relative flex items-center justify-between">
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-500 transition-all duration-300 group-hover:border-emerald-500/40 group-hover:bg-emerald-500 group-hover:text-white">
          <Icon size={25} strokeWidth={1.8} />
        </div>

        <span className="text-sm font-medium tracking-widest text-emerald-500/60">
          0{index + 1}
        </span>
      </div>

      {/* Card Content */}
      <div className="relative flex flex-1 flex-col">
        <h3 className="mt-7 text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-emerald-500 sm:text-2xl">
          {service.title}
        </h3>

        <p className="mt-4 text-sm leading-7 opacity-65">
          {service.description}
        </p>

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-2">
          {service.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[var(--border)] bg-emerald-500/[0.03] px-3 py-1.5 text-xs font-medium opacity-75 transition-colors duration-300 group-hover:border-emerald-500/20"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-500 transition-all duration-300 hover:gap-3 hover:text-emerald-400"
        >
          Discuss a Project

          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>
      </div>
    </motion.article>
  );
};

export default ServiceCard;