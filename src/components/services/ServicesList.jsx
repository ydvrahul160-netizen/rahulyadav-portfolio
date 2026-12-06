import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  Code2,
  Server,
  Layers3,
  MonitorSmartphone,
  Wrench,
  ArrowUpRight,
  Database,
  Globe,
  Braces,
  Layout,
  Smartphone,
  Tablet,
  Monitor,
  Zap,
  Check,
} from "lucide-react";

const services = [
  {
    title: "Frontend Development",
    subtitle: "Interfaces that make an impression.",
    description:
      "Modern, interactive and responsive user interfaces built with thoughtful layouts, smooth interactions and clean code.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS"],
    icon: Code2,
    features: [
      "Modern user interfaces",
      "Interactive components",
      "Responsive layouts",
      "Clean, maintainable code",
    ],
    visual: "frontend",
  },
  {
    title: "Backend Development",
    subtitle: "The technology behind your website.",
    description:
      "Reliable backend systems with REST APIs, authentication and database integration to power your web applications.",
    technologies: ["Node.js", "Express.js", "MongoDB"],
    icon: Server,
    features: [
      "REST API development",
      "Authentication systems",
      "Database integration",
      "Server-side functionality",
    ],
    visual: "backend",
  },
  {
    title: "Full Stack Development",
    subtitle: "Complete solutions, built end to end.",
    description:
      "Complete web applications connecting frontend interfaces, backend functionality and databases into one product.",
    technologies: ["MERN Stack", "REST APIs", "JWT"],
    icon: Layers3,
    features: [
      "Frontend and backend",
      "Complete web applications",
      "API integration",
      "Database connectivity",
    ],
    visual: "fullstack",
  },
  {
    title: "Responsive Web Design",
    subtitle: "One experience. Every screen.",
    description:
      "Websites that adapt smoothly to mobile phones, tablets, laptops and desktops without compromising usability.",
    technologies: ["HTML5", "CSS3", "Tailwind CSS"],
    icon: MonitorSmartphone,
    features: [
      "Mobile-first layouts",
      "Tablet and desktop support",
      "Flexible layouts",
      "Cross-screen consistency",
    ],
    visual: "responsive",
  },
  {
    title: "Website Improvement",
    subtitle: "Make your existing website better.",
    description:
      "Improve existing websites through UI updates, bug fixes, responsive corrections and practical performance improvements.",
    technologies: ["React.js", "CSS", "Performance"],
    icon: Wrench,
    features: [
      "UI and layout improvements",
      "Bug fixing",
      "Responsive corrections",
      "Performance improvements",
    ],
    visual: "improvement",
  },
];

const ease = [0.22, 1, 0.36, 1];

const scrollViewport = {
  once: false,
  amount: 0.2,
  margin: "0px 0px -40px 0px",
};

const PreviewFrame = ({ children }) => (
  <div className="w-full border border-black/10 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.07)] sm:p-5">
    {children}
  </div>
);

/* ----------------------------------
   Service visual previews
---------------------------------- */

const ServiceVisual = ({ type, reducedMotion }) => {
  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease },
      };

  if (type === "frontend") {
    return (
      <motion.div {...reveal}>
        <PreviewFrame>
          <div className="flex items-center justify-between border-b border-black/10 pb-3">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 bg-[#176c4b]" />
              <div className="h-2 w-16 bg-black/70" />
            </div>

            <div className="flex gap-2">
              <span className="h-1.5 w-5 bg-black/10" />
              <span className="h-1.5 w-5 bg-black/10" />
              <span className="h-1.5 w-5 bg-black/10" />
            </div>
          </div>

          <div className="grid grid-cols-[1fr_0.8fr] items-center gap-4 py-5">
            <div>
              <div className="h-3 w-full bg-[#222]" />
              <div className="mt-2 h-3 w-3/4 bg-[#222]" />
              <div className="mt-3 h-1.5 w-full bg-black/10" />
              <div className="mt-1.5 h-1.5 w-4/5 bg-black/10" />

              <motion.div
                initial={reducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease }}
                className="mt-4 h-7 w-20 origin-left bg-[#176c4b]"
              />
            </div>

            <div className="flex aspect-square items-center justify-center bg-[#e8eeea]">
              <Layout
                size={38}
                strokeWidth={1.2}
                className="text-[#176c4b]"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <div className="h-8 flex-1 bg-[#f1f1f1]" />
            <div className="h-8 flex-1 bg-[#f1f1f1]" />
            <div className="h-8 flex-1 bg-[#f1f1f1]" />
          </div>
        </PreviewFrame>
      </motion.div>
    );
  }

  if (type === "backend") {
    return (
      <motion.div {...reveal}>
        <PreviewFrame>
          <div className="flex items-center justify-between gap-2">
            {[
              { icon: Globe, label: "CLIENT" },
              { icon: Server, label: "SERVER" },
              { icon: Database, label: "DATABASE" },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                    ease,
                  }}
                  className="flex flex-1 flex-col items-center gap-2"
                >
                  <div className="flex h-12 w-12 items-center justify-center border border-[#176c4b]/20 bg-[#edf2ee] text-[#176c4b]">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <span className="text-[8px] font-semibold tracking-wider text-black/45">
                    {item.label}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 bg-[#edf2ee] py-3">
            <span className="h-1.5 w-1.5 bg-[#176c4b]" />
            <span className="text-[10px] font-medium text-[#176c4b]">
              Connected system
            </span>
          </div>
        </PreviewFrame>
      </motion.div>
    );
  }

  if (type === "fullstack") {
    return (
      <motion.div {...reveal}>
        <PreviewFrame>
          <div className="space-y-2">
            {[
              { icon: Layout, title: "Frontend", detail: "User interface" },
              { icon: Braces, title: "Backend", detail: "Application logic" },
              { icon: Database, title: "Database", detail: "Data management" },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                    ease,
                  }}
                  className="flex items-center gap-3 border border-black/10 p-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center bg-[#edf2ee] text-[#176c4b]">
                    <Icon size={18} />
                  </div>

                  <div className="flex-1">
                    <p className="text-[11px] font-semibold">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[9px] text-black/40">
                      {item.detail}
                    </p>
                  </div>

                  <Check size={14} className="text-[#176c4b]" />
                </motion.div>
              );
            })}
          </div>
        </PreviewFrame>
      </motion.div>
    );
  }

  if (type === "responsive") {
    return (
      <motion.div {...reveal}>
        <PreviewFrame>
          <div className="flex items-end justify-center gap-3 py-1">
            {[
              { icon: Smartphone, width: "w-12", height: "h-24" },
              { icon: Tablet, width: "w-16", height: "h-32" },
              { icon: Monitor, width: "w-24", height: "h-28" },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                    ease,
                  }}
                  className={`${item.width} ${item.height} flex flex-col items-center justify-between border border-black/15 bg-[#f8f8f8] p-2`}
                >
                  <div className="h-1 w-5 bg-[#176c4b]" />

                  <div className="flex w-full flex-1 flex-col justify-center gap-1.5">
                    <div className="h-5 w-full bg-[#dce5df]" />
                    <div className="h-1 w-full bg-black/15" />
                    <div className="h-1 w-3/4 bg-black/10" />
                  </div>

                  <Icon size={14} className="text-black/40" />
                </motion.div>
              );
            })}
          </div>
        </PreviewFrame>
      </motion.div>
    );
  }

  return (
    <motion.div {...reveal}>
      <PreviewFrame>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] text-black/45">Website health</p>
            <p className="mt-1 text-xl font-semibold tracking-tight">
              Improvements
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center bg-[#edf2ee] text-[#176c4b]">
            <Zap size={23} />
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {[
            { label: "UI refinement", width: "90%" },
            { label: "Responsive layout", width: "100%" },
            { label: "Code optimization", width: "80%" },
          ].map((item, index) => (
            <div key={item.label}>
              <div className="mb-1.5 flex justify-between text-[9px] text-black/50">
                <span>{item.label}</span>
                <Check size={12} className="text-[#176c4b]" />
              </div>

              <div className="h-1.5 bg-black/[0.06]">
                <motion.div
                  initial={reducedMotion ? false : { width: 0 }}
                  animate={{ width: item.width }}
                  transition={{
                    duration: 0.9,
                    delay: index * 0.15,
                    ease,
                  }}
                  className="h-full bg-[#176c4b]"
                />
              </div>
            </div>
          ))}
        </div>
      </PreviewFrame>
    </motion.div>
  );
};

/* ----------------------------------
   Main component
---------------------------------- */

const ServicesList = () => {
  const [activeService, setActiveService] = useState(0);
  const reducedMotion = useReducedMotion();

  const active =
    activeService >= 0 ? services[activeService] : null;

  const revealTransition = {
    duration: reducedMotion ? 0 : 0.8,
    ease,
  };

  return (
    <section
      id="services-list"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#176c4b] px-5 py-28 text-white sm:px-10 sm:py-32"
    >
      {/* Top white-to-green blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white via-white/40 to-transparent"
      />

      {/* Bottom green-to-white blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/40 to-transparent"
      />

      {/* Subtle background rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-40 h-80 w-80 rounded-full border border-white/[0.07]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-52 h-56 w-56 rounded-full border border-white/[0.07]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 55 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={scrollViewport}
          transition={revealTransition}
          className="mb-12 max-w-2xl sm:mb-16"
        >
          <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
            <span className="h-px w-8 bg-white/75" />
            What I Offer
          </p>

          <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
            The right solution
            <span className="block text-white/55">
              for your next idea.
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
            Explore the services I offer to turn your ideas into
            functional, engaging and reliable digital experiences.
          </p>
        </motion.div>

        {/* Service layout */}
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left service list */}
          <div className="flex min-h-[510px] flex-col border-t border-white/25">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isActive = activeService === index;

              return (
                <motion.div
                  key={service.title}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, x: -35 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={scrollViewport}
                  transition={{
                    duration: reducedMotion ? 0 : 0.65,
                    delay: reducedMotion ? 0 : index * 0.09,
                    ease,
                  }}
                  className={`flex flex-1 flex-col justify-center border-b transition-colors duration-300 ${
                    isActive
                      ? "border-white"
                      : "border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveService(isActive ? -1 : index)
                    }
                    aria-expanded={isActive}
                    aria-controls={`service-mobile-${index}`}
                    className="group flex w-full items-center gap-4 py-5 text-left sm:py-6"
                  >
                    <motion.span
                      whileHover={reducedMotion ? {} : { scale: 1.08 }}
                      whileTap={reducedMotion ? {} : { scale: 0.94 }}
                      className={`flex h-12 w-12 shrink-0 items-center justify-center transition-colors duration-300 ${
                        isActive
                          ? "bg-white text-[#176c4b]"
                          : "bg-white/10 text-white group-hover:bg-white/20"
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.6} />
                    </motion.span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-sm font-semibold tracking-tight transition-colors sm:text-base ${
                          isActive ? "text-white" : "text-white/85"
                        }`}
                      >
                        {service.title}
                      </span>

                      <span className="mt-1.5 block text-[10px] text-white/55 sm:text-[11px]">
                        {service.subtitle}
                      </span>
                    </span>

                    <motion.span
                      animate={{
                        rotate: isActive ? 45 : 0,
                      }}
                      transition={{ duration: 0.3, ease }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors duration-300 ${
                        isActive
                          ? "border-white bg-white text-[#176c4b]"
                          : "border-white/25 text-white/65 group-hover:border-white group-hover:text-white"
                      }`}
                    >
                      <ArrowUpRight size={16} />
                    </motion.span>
                  </button>

                  {/* Mobile accordion */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`service-mobile-${index}`}
                        initial={
                          reducedMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.4,
                          ease,
                        }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="pb-6 pl-0 sm:pl-16">
                          <p className="text-xs leading-6 text-white/75">
                            {service.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {service.technologies.map((technology) => (
                              <span
                                key={technology}
                                className="border border-white/25 bg-white/10 px-2.5 py-1.5 text-[9px] text-white/85"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>

                          <div className="mt-5 grid grid-cols-1 gap-2">
                            {service.features.map((feature) => (
                              <span
                                key={feature}
                                className="flex items-center gap-2 text-[10px] text-white/75"
                              >
                                <Check size={12} />
                                {feature}
                              </span>
                            ))}
                          </div>

                          <a
                            href="/#contact"
                            className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold text-white"
                          >
                            Discuss this service
                            <ArrowUpRight size={14} />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right desktop detail panel */}
          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 45, scale: 0.97 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={scrollViewport}
            transition={{
              duration: reducedMotion ? 0 : 0.9,
              delay: reducedMotion ? 0 : 0.15,
              ease,
            }}
            className="hidden min-w-0 lg:block"
          >
            <div className="relative flex h-full min-h-[510px] flex-col overflow-hidden border border-white bg-white p-6 text-[#171717] xl:p-8">
              {/* Panel header */}
              <div className="flex shrink-0 items-center justify-between border-b border-black/10 pb-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#176c4b]">
                  Service overview
                </span>

                <span className="text-[10px] text-black/35">
                  {active
                    ? `0${activeService + 1} / 05`
                    : "SELECT SERVICE"}
                </span>
              </div>

              {/* Panel content */}
              <div className="relative min-h-0 flex-1">
                <AnimatePresence mode="wait">
                  {active && (
                    <motion.div
                      key={activeService}
                      initial={
                        reducedMotion
                          ? false
                          : { opacity: 0, y: 18 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reducedMotion
                          ? {}
                          : { opacity: 0, y: -12 }
                      }
                      transition={{
                        duration: reducedMotion ? 0 : 0.4,
                        ease,
                      }}
                      className="absolute inset-0 flex flex-col overflow-hidden"
                    >
                      {/* Visual */}
                      <div className="flex h-[190px] shrink-0 items-center justify-center overflow-hidden border-b border-black/10 py-4">
                        <div className="w-full max-w-[340px]">
                          <ServiceVisual
                            type={active.visual}
                            reducedMotion={reducedMotion}
                          />
                        </div>
                      </div>

                      {/* Description */}
                      <div className="shrink-0 pt-5">
                        <h3 className="text-xl font-semibold tracking-tight">
                          {active.title}
                        </h3>

                        <p className="mt-2 min-h-[48px] text-xs leading-6 text-black/55">
                          {active.description}
                        </p>
                      </div>

                      {/* Features */}
                      <div className="mt-5 shrink-0">
                        <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-black/40">
                          What it includes
                        </p>

                        <div className="grid grid-cols-2 gap-x-3 gap-y-3">
                          {active.features.map((feature, index) => (
                            <motion.div
                              key={feature}
                              initial={
                                reducedMotion
                                  ? false
                                  : { opacity: 0, x: -8 }
                              }
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.3,
                                delay: index * 0.06,
                                ease,
                              }}
                              className="flex min-w-0 items-center gap-2"
                            >
                              <Check
                                size={13}
                                className="shrink-0 text-[#176c4b]"
                              />

                              <span className="text-[10px] leading-4 text-black/65">
                                {feature}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Technologies */}
                      <div className="mt-auto flex min-h-[58px] shrink-0 flex-wrap content-end gap-2 border-t border-black/10 pt-4">
                        {active.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="border border-black/10 bg-[#f5f5f5] px-3 py-2 text-[9px] font-medium text-black/55"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="mt-4 shrink-0">
                        <a
                          href="/#contact"
                          className="group flex w-fit items-center gap-2 bg-[#176c4b] px-5 py-3 text-[10px] font-semibold text-white transition-colors duration-300 hover:bg-[#10543a]"
                        >
                          Discuss this service

                          <ArrowUpRight
                            size={14}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!active && (
                  <div className="absolute inset-0 flex items-center justify-center text-center">
                    <div>
                      <p className="text-sm font-medium text-black/60">
                        Explore a service
                      </p>

                      <p className="mt-2 text-xs text-black/35">
                        Select any service to view its details.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 35 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={scrollViewport}
          transition={revealTransition}
          className="mt-12 flex flex-col gap-4 border-t border-white/25 pt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-white/75">
            Have something different in mind?
          </p>

          <a
            href="/#contact"
            className="group flex w-fit items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-white/70"
          >
            Let's discuss your project

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesList;