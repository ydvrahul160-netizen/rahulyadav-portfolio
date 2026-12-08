import { useEffect, useState } from "react";
import { m } from "motion/react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

import { projects } from "../assets/assets";
import ProjectCards from "../components/ProjectCards";


const AllProjects = () => {
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    // Projects load hone ka simulation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <m.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="theme-bg min-h-screen pt-36 pb-20 sm:pt-40 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <Link
  to="/"
  className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-sky-300"
>
  <FaArrowLeft />
  Back to Home
</Link>

        {/* Header */}
        <div className="mb-12 text-center">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-yellow-600 dark:text-yellow-500">
              My Work
            </p>

            <h2 className="text-3xl font-semibold tracking-[-0.05em] text-gray-900 dark:text-white sm:text-4xl">
              All Projects
              <span className="text-yellow-500">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-gray-500 dark:text-gray-400 sm:pb-1">
            A collection of digital experiences built with modern technologies,
            thoughtful design and practical functionality.
          </p>
        </div>

        {/* Projects Area */}
        {loading ? (
          // Loader sirf yahan chalega
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-700 border-t-sky-400" />

              <p className="text-sm text-gray-400">Loading projects...</p>
            </div>
          </div>
        ) : (
          // Projects
          <m.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project, index) => (
              <m.div
                key={project.id || index}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 30,
                  },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      ease: "easeOut",
                    },
                  },
                }}
              >
                <ProjectCards {...project} />
              </m.div>
            ))}
          </m.div>
        )}
      </div>
    </m.section>
  );
};

export default AllProjects;
