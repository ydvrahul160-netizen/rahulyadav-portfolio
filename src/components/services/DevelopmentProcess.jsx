import { motion } from "framer-motion";
import {
  Lightbulb,
  ClipboardList,
  Code2,
  Rocket,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Understanding",
    description:
      "Understanding your goals, requirements, and the problem your project needs to solve.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Planning the structure, features, technologies, and overall development approach.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Development",
    description:
      "Writing clean code, building features, and bringing the planned experience to life.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Testing & Delivery",
    description:
      "Testing functionality, fixing issues, and preparing the application for deployment.",
    icon: Rocket,
  },
];

const DevelopmentProcess = () => {
  return (
    <section
      id="development-process"
      className="relative scroll-mt-28 overflow-hidden px-5 py-20 sm:px-10 sm:py-28"
    >
      {/* Background Effect */}
      <div className="pointer-events-none absolute -right-40 top-1/3 h-80 w-80 rounded-full bg-emerald-500/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-14 max-w-2xl sm:mb-16">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-emerald-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-500 sm:text-sm">
              My Workflow
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            From concept to
            <span className="block bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              successful delivery.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-8 opacity-65 sm:text-base">
            A clear and structured approach helps me turn your ideas
            into reliable digital experiences, one step at a time.
          </p>
        </div>

        {/* Process Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/[0.06] sm:p-7"
              >
                {/* Top Row */}
                <div className="flex items-center justify-between">
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-500 transition-all duration-300 group-hover:bg-emerald-500 group-hover:text-white">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-semibold tracking-widest text-emerald-500/60">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="mt-8 text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-emerald-500">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 opacity-65">
                  {step.description}
                </p>

                {/* Bottom Indicator */}
                <div className="mt-8 flex items-center justify-between border-t border-[var(--border)] pt-5">
                  <span className="text-xs font-medium uppercase tracking-wider opacity-40">
                    Step {step.number}
                  </span>

                  <ArrowRight
                    size={17}
                    className="text-emerald-500 opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default DevelopmentProcess;