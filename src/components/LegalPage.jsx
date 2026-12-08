import { m } from "motion/react";
import { FaArrowLeft, FaArrowUpRightFromSquare, FaPlus } from "react-icons/fa6";
import { Link } from "react-router-dom";

const LegalPage = ({
  badge,
  title,
  highlightedTitle,
  description,
  lastUpdated,
  sections,
  closingTitle,
  closingDescription,
}) => {
  return (
    <m.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-100 px-4 pb-20 pt-32 text-gray-900 dark:bg-[#080808] dark:text-white sm:px-6 sm:pt-36"
    >
      <div className="mx-auto max-w-5xl">

        {/* Back Link */}
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400"
        >
          <FaArrowLeft className="text-xs" />
          Back to Portfolio
        </Link>

        {/* Hero */}
        <div className="mb-12 py-6 sm:py-10">

          <span className="mb-5 inline-flex rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-xs font-semibold tracking-wide text-green-700 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-400">
            {badge}
          </span>

          <h1 className="mb-5 text-3xl font-bold tracking-tight sm:text-5xl">
            {title}{" "}
            <span className="text-green-600 dark:text-green-400">
              {highlightedTitle}
            </span>
          </h1>

          <p className="max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400 sm:text-base">
            {description}
          </p>

          <div className="mt-8 border-t border-gray-100 pt-6 text-xs text-gray-500 dark:border-white/10 dark:text-gray-400">
            Last updated: {lastUpdated}
          </div>
        </div>

        {/* Accordion */}
        <div className="grid gap-6 lg:grid-cols-[230px_1fr]">

          {/* Sidebar */}
          <aside className="h-fit rounded-[24px] border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-[#151515] lg:sticky lg:top-28">

            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-gray-400">
              On this page
            </p>

            <nav className="flex flex-col gap-4">
              {sections.map((section, index) => (
                <a
                  key={section.title}
                  href={`#legal-section-${index}`}
                  className="text-sm text-gray-500 transition hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <div className="space-y-3">

            {sections.map((section, index) => (
              <details
                key={section.title}
                id={`legal-section-${index}`}
                className="group scroll-mt-28 overflow-hidden border-b border-gray-200 transition-colors duration-300 dark:border-white/10"
              >

                {/* Accordion Heading */}
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-7 [&::-webkit-details-marker]:hidden">

                  <h2 className="text-base font-bold leading-relaxed sm:text-lg">
                    {section.title}
                  </h2>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-500 transition-all duration-300 group-open:rotate-45 group-open:border-green-500 group-open:bg-green-500 group-open:text-black dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300 dark:group-open:border-green-500 dark:group-open:bg-green-500 dark:group-open:text-black">
                    <FaPlus className="text-xs" />
                  </span>

                </summary>

                {/* Expandable Content */}
                <div className="border-t border-gray-100 px-5 pb-6 pt-5 dark:border-white/10 sm:px-7 sm:pb-7">

                  {section.content && (
                    <p className="text-sm leading-8 text-gray-500 dark:text-gray-400 sm:text-base">
                      {section.content}
                    </p>
                  )}

                  {section.points && (
                    <ul className="mt-4 space-y-3">
                      {section.points.map((point, pointIndex) => (
                        <li
                          key={pointIndex}
                          className="flex gap-3 text-sm leading-7 text-gray-500 dark:text-gray-400 sm:text-base"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.note && (
                    <p className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm leading-7 text-green-800 dark:border-green-500/20 dark:bg-green-500/[0.06] dark:text-green-300">
                      {section.note}
                    </p>
                  )}

                </div>
              </details>
            ))}

            {/* Contact CTA */}
            <div className="mt-6 rounded-[24px] bg-[#111111] p-7 text-white dark:bg-[#202020] sm:p-9">

              <h2 className="mb-3 text-xl font-bold">
                {closingTitle}
              </h2>

              <p className="mb-6 text-sm leading-7 text-gray-400">
                {closingDescription}
              </p>

              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-green-400"
              >
                Contact Me
                <FaArrowUpRightFromSquare className="text-xs" />
              </Link>

            </div>
          </div>
        </div>
      </div>
    </m.main>
  );
};

export default LegalPage;