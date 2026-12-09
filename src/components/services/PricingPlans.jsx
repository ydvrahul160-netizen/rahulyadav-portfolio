import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Check,
  ArrowUpRight,
  Code2,
  Layers3,
  Rocket,
  Sparkles,
} from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Everything you need to establish your online presence.",
    price: "4,999",
    icon: Code2,
    features: [
      "Up to 3 Website Pages",
      "Responsive Design",
      "Modern UI Layout",
      "Contact Form",
      "Basic SEO Setup",
      "Deployment Support",
    ],
    timeline: "3–5 Days",
    revisions: "2 Revisions",
    popular: false,
  },
  {
    name: "Professional",
    description: "A complete website experience for growing businesses.",
    price: "9,999",
    icon: Layers3,
    features: [
      "Up to 6 Website Pages",
      "Custom UI Design",
      "Interactive Animations",
      "Contact Form Integration",
      "SEO & Performance Setup",
      "Deployment Support",
    ],
    timeline: "5–10 Days",
    revisions: "3 Revisions",
    popular: true,
  },
  {
    name: "Premium",
    description: "Advanced functionality for ambitious digital projects.",
    price: "19,999",
    icon: Rocket,
    features: [
      "Custom Website Development",
      "Frontend & Backend",
      "Database Integration",
      "Authentication System",
      "API Integration",
      "Deployment Support",
    ],
    timeline: "2–4 Weeks",
    revisions: "3 Revisions",
    popular: false,
  },
];

const PlanCard = ({ plan, index, onSelect }) => {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  const scaleValue = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const scale = useSpring(scaleValue, {
    stiffness: 100,
    damping: 25,
    mass: 0.4,
  });

  const Icon = plan.icon;

  return (
    <motion.article
      ref={cardRef}
      style={{
        top: `calc(100px + ${index * 18}px)`,
        zIndex: index + 1,
        scale,
        transformOrigin: "top center",
      }}
      className="sticky mb-6 border border-white/10 bg-[#101211] p-6 text-white shadow-[0_-5px_25px_rgba(0,0,0,0.08),0_15px_35px_rgba(0,0,0,0.12)] transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(0,0,0,0.2)] sm:p-8 lg:p-10"
    >
      {/* Card Top */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
        <div className="flex items-center gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center ${
              plan.popular
                ? "bg-emerald-600 text-white"
                : "bg-white/[0.07] text-white/75"
            }`}
          >
            <Icon size={22} strokeWidth={1.7} />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                {plan.name}
              </h3>

              {plan.popular && (
                <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                  <Sparkles size={11} />
                  Popular Choice
                </span>
              )}
            </div>

            <p className="mt-1 text-xs text-white/45 sm:text-sm">
              {plan.description}
            </p>
          </div>
        </div>

        <div className="sm:text-right">
          <p className="text-[10px] uppercase tracking-[0.15em] text-white/40">
            Starting from
          </p>

          <div className="mt-1 flex items-baseline gap-1 sm:justify-end">
            <span className="text-xl font-medium">₹</span>
            <span className="text-4xl font-semibold tracking-tight sm:text-5xl">
              {plan.price}
            </span>
            <span className="text-sm text-white/40">+</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="my-7 h-px bg-white/10" />

      {/* Features and Details */}
      <div className="grid gap-8 md:grid-cols-[1fr_0.65fr] md:items-end">
        <div>
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.17em] text-white/40">
            What's Included
          </p>

          <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {plan.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-3 text-xs text-white/75 sm:text-sm"
              >
                <Check
                  size={15}
                  strokeWidth={2}
                  className="shrink-0 text-emerald-400"
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 pt-5 md:border-l md:border-t-0 md:pl-7 md:pt-0">
          <div className="flex items-center justify-between">
            <span className="text-xs text-white/40">Delivery Time</span>
            <span className="text-xs font-medium text-white/85">
              {plan.timeline}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-white/40">Revisions</span>
            <span className="text-xs font-medium text-white/85">
              {plan.revisions}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(plan.name)}
            className={`group mt-1 flex w-full items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold transition-colors duration-300 ${
              plan.popular
                ? "bg-emerald-600 text-white hover:bg-emerald-500"
                : "border border-white/20 text-white hover:border-emerald-500 hover:text-emerald-400"
            }`}
          >
            Get Started
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>

      {/* Card Number */}
      <span className="absolute bottom-5 right-6 text-[10px] tracking-widest text-white/20 sm:bottom-7 sm:right-8">
        0{index + 1} / 03
      </span>
    </motion.article>
  );
};

const PricingPlans = () => {
  const handlePlanSelection = (planName) => {
    sessionStorage.setItem("selectedPackage", planName);

    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="pricing"
      className="relative scroll-mt-24 bg-[var(--bg)] px-5 py-16 text-[var(--text)] transition-colors duration-300 sm:px-10 sm:py-24"
    >
      {/* Background Decorative Rings */}

      {/* Left Side Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-32 h-80 w-80 rounded-full border border-black/[0.07] dark:border-white/[0.08]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-44 h-56 w-56 rounded-full border border-black/[0.07] dark:border-white/[0.08]"
      />

      {/* Right Side Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full border border-black/[0.07] dark:border-white/[0.08]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-32 h-56 w-56 rounded-full border border-black/[0.07] dark:border-white/[0.08]"
      />
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
              <span className="h-px w-8 bg-emerald-700 dark:bg-emerald-400" />
              Investment
            </p>

            <h2 className="text-3xl font-semibold tracking-[-0.05em] sm:text-4xl lg:text-5xl">
              Transparent pricing.
              <span className="mt-1 block opacity-40">No surprises.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 opacity-55">
            Choose a package that fits your project. Every solution is tailored
            to your requirements.
          </p>
        </motion.div>

        {/* Sticky Stacking Cards */}
        <div className="relative">
          {plans.map((plan, index) => (
            <PlanCard
              key={plan.name}
              plan={plan}
              index={index}
              onSelect={handlePlanSelection}
            />
          ))}
        </div>

        {/* Custom Project */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-col justify-between gap-5 border border-[var(--text)]/10 bg-[var(--text)]/[0.04] p-6 transition-colors duration-300 sm:flex-row sm:items-center sm:px-8"
        >
          <div>
            <h3 className="text-base font-semibold">
              Have something different in mind?
            </h3>

            <p className="mt-2 text-sm opacity-55">
              Let's discuss your requirements and create a custom solution.
            </p>
          </div>

          <button
            type="button"
            onClick={() => handlePlanSelection("Custom Project")}
            className="group inline-flex w-fit shrink-0 items-center gap-2 bg-[#171717] px-5 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Get a Custom Quote
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </motion.div>

        {/* Note */}
        <p className="mt-5 text-center text-[11px] opacity-45">
          Final pricing depends on project scope, features and complexity.
        </p>
      </div>
    </section>
  );
};

export default PricingPlans;
