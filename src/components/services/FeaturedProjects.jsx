import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const projects = [
  {
    name: "Meru Lead Manager",
    category: "Full Stack Application",
    description:
      "A platform to manage, organize and track leads through a clean and user-friendly dashboard.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    image: "",
  },
  {
    name: "InterviewPilot",
    category: "AI Interview Platform",
    description:
      "An AI-powered platform designed to make interview preparation more interactive and effective.",
    stack: ["React", "Firebase", "Redux", "MongoDB"],
    image: "",
  },
  {
    name: "AI Code Reviewer",
    category: "Developer Tool",
    description:
      "An AI-based code review tool that analyzes code and provides useful feedback and suggestions.",
    stack: ["React", "Node.js", "Express", "Gemini AI"],
    image: "",
  },
  {
    name: "AI Code Reviewer",
    category: "Developer Tool",
    description:
      "An AI-based code review tool that analyzes code and provides useful feedback and suggestions.",
    stack: ["React", "Node.js", "Express", "Gemini AI"],
    image: "",
  },
  {
    name: "AI Code Reviewer",
    category: "Developer Tool",
    description:
      "An AI-based code review tool that analyzes code and provides useful feedback and suggestions.",
    stack: ["React", "Node.js", "Express", "Gemini AI"],
    image: "",
  },
  {
    name: "AI Code Reviewer",
    category: "Developer Tool",
    description:
      "An AI-based code review tool that analyzes code and provides useful feedback and suggestions.",
    stack: ["React", "Node.js", "Express", "Gemini AI"],
    image: "",
  },
  {
    name: "AI Code Reviewer",
    category: "Developer Tool",
    description:
      "An AI-based code review tool that analyzes code and provides useful feedback and suggestions.",
    stack: ["React", "Node.js", "Express", "Gemini AI"],
    image: "",
  },
];

const FeaturedProjects = () => {
  const scrollRef = useRef(null);

  const scrollProjects = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction * scrollRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden px-5 py-14 sm:px-10 sm:py-16">
      {/* Subtle background rings */}
      {/* Background Decorative Rings */}

      {/* Left Side Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-32 h-80 w-80 rounded-full border border-white/[0.08]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-44 h-56 w-56 rounded-full border border-white/[0.08]"
      />

      
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-500">
              Selected Work
            </p>

            <h2 className="text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
              Things I've built
              <span className="text-emerald-500">.</span>
            </h2>
          </div>

          <div className="flex items-end justify-between gap-5">
            <p className="max-w-sm text-sm leading-6 text-[var(--text)]/50">
              A few projects that bring together design, development and
              practical functionality.
            </p>

            {/* Desktop Scroll Controls */}
            <div className="hidden shrink-0 gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollProjects(-1)}
                aria-label="Scroll projects left"
                className="flex h-10 w-10 items-center justify-center border border-[var(--text)]/20 transition-colors hover:bg-[var(--text)] hover:text-[var(--bg)]"
              >
                <ArrowLeft size={17} />
              </button>

              <button
                type="button"
                onClick={() => scrollProjects(1)}
                aria-label="Scroll projects right"
                className="flex h-10 w-10 items-center justify-center border border-[var(--text)]/20 transition-colors hover:bg-[var(--text)] hover:text-[var(--bg)]"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Project Scroll */}
        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 [scrollbar-color:rgba(128,128,128,0.5)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:bg-neutral-400 [&::-webkit-scrollbar-track]:bg-neutral-200/40"
          aria-label="Featured projects"
          tabIndex={0}
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group rounded-2xl flex w-[85%] shrink-0 snap-start flex-col overflow-hidden bg-[#080808] text-white transition-transform duration-300 hover:-translate-y-1 sm:w-[48%] lg:w-[calc((100%-2.5rem)/3)]"
            >
              {/* Screenshot Area */}
              <div className="relative m-3 mb-0 flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#141414]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.name} project preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <span className="text-xs tracking-wide text-white/25">
                    Project Preview
                  </span>
                )}

                <span className="absolute right-3 top-3 bg-black/70 px-3 py-1 text-[9px] uppercase tracking-wider text-white/60">
                  {project.category}
                </span>
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col p-5 pt-5">
                <h3 className="text-xl font-semibold tracking-tight">
                  {project.name}
                </h3>

                <p className="mt-2 min-h-[60px] text-[13px] leading-5 text-white/50">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-white/[0.07] px-3 py-1.5 text-[10px] text-white/65"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between pt-6">
                  <span className="text-[10px] uppercase tracking-widest text-white/30">
                    Personal Project
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="text-emerald-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile Scroll Hint */}
        <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-[var(--text)]/35 sm:hidden">
          Swipe to explore projects →
        </p>
      </div>
    </section>
  );
};

export default FeaturedProjects;
