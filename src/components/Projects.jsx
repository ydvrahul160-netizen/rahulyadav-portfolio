import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

import { projects } from "../assets/assets";
import ProjectCards from "./ProjectCards";

const Projects = () => {
  return (
    <section
      id="projects"
      className="overflow-hidden bg-gray-100 px-3 py-16 text-gray-900 dark:bg-[#080808] dark:text-white sm:px-5 sm:py-24 lg:px-8"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end sm:gap-8 ">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-yellow-600 dark:text-yellow-500">
              My Work
            </p>

            <h2 className="text-3xl font-semibold tracking-[-0.05em] text-gray-900 dark:text-white sm:text-4xl">
              The Projects
              <span className="text-yellow-500">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-gray-500 dark:text-gray-400 sm:pb-1">
            A collection of digital experiences built with modern technologies,
            thoughtful design and practical functionality.
          </p>
        </div>
        <div className="border-t border-gray-300 px-3 pb-6 pt-3 dark:border-white/10 sm:px-7 sm:pb-7"></div>

        {/* Projects Horizontal Layout */}
        <div className="projects-track flex items-stretch gap-5 overflow-x-auto scroll-smooth pb-5 snap-x snap-mandatory sm:gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id || index}
              className="w-[100%] shrink-0 snap-start sm:w-[48%] lg:w-[calc((100%-3rem)/3)]"
            >
              <ProjectCards {...project} />
            </div>
          ))}
        </div>

        {/* View All Projects */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-gray-700 dark:border-white/10 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            View All Projects
            <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
