import {
  Code2,
  Server,
  Layers3,
  MonitorSmartphone,
  Wrench,
} from "lucide-react";

import ServiceCard from "./ServiceCard";

const services = [
  {
    title: "Frontend Development",
    description:
      "Building responsive and interactive user interfaces with clean code and thoughtful design for a smooth user experience.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS"],
    icon: Code2,
  },
  {
    title: "Backend Development",
    description:
      "Developing reliable server-side applications, REST APIs, authentication systems, and database integrations.",
    technologies: ["Node.js", "Express.js", "MongoDB"],
    icon: Server,
  },
  {
    title: "Full Stack Development",
    description:
      "Creating complete web applications by connecting modern frontend interfaces with powerful backend functionality.",
    technologies: ["MERN Stack", "REST APIs", "JWT"],
    icon: Layers3,
  },
  {
    title: "Responsive Web Design",
    description:
      "Creating websites that adapt smoothly to mobile phones, tablets, laptops, and desktop screens.",
    technologies: ["HTML5", "CSS3", "Tailwind CSS"],
    icon: MonitorSmartphone,
  },
  {
    title: "Website Improvement",
    description:
      "Improving existing websites through UI enhancements, responsive fixes, bug resolution, and performance improvements.",
    technologies: ["React.js", "CSS", "Performance"],
    icon: Wrench,
  },
];

const ServicesList = () => {
  return (
    <section
      id="services-list"
      className="relative scroll-mt-28 overflow-hidden px-5 py-20 sm:px-10 sm:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-80 w-80 rounded-full bg-emerald-500/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-14 max-w-2xl sm:mb-16">

          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-emerald-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-500 sm:text-sm">
              What I Offer
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Solutions designed
            <span className="block bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              to make a difference.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-8 opacity-65 sm:text-base">
            From engaging frontend experiences to complete full-stack
            applications, I build practical digital solutions focused
            on usability, performance and reliability.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm opacity-60">
            Have a project in mind?
          </p>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-500 transition-colors hover:text-emerald-400"
          >
            Let's discuss your project
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default ServicesList;