import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";

const ProjectCards = ({
  title,
  description,
  image,
  tech = [],
  live,
  github,
}) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-gray-200 bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#151515] sm:p-4">

      {/* Project Image */}
      <div className="relative shrink-0 overflow-hidden rounded-[19px] bg-gray-100 dark:bg-[#202020]">
        <img
          src={image}
          alt={`${title} project preview`}
          loading="lazy"
          className="h-[240px] w-full object-cover sm:h-[250px] lg:h-[260px]"
        />

        {live && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-green-700 shadow-sm backdrop-blur-sm dark:bg-black/80 dark:text-green-400">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            Live
          </span>
        )}
      </div>

      {/* Project Details */}
      <div className="flex flex-1 flex-col px-1 pt-4">

        {/* Category */}
        <p className="mb-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
          {tech.length > 0 ? tech.slice(0, 2).join(" · ") : "Web Development"}
        </p>

        {/* Title */}
        <h3 className="mb-2 line-clamp-1 text-lg font-bold tracking-tight text-gray-900 dark:text-white">
          {title}
        </h3>

        {/* Description */}
        <p className="mb-4 line-clamp-2 min-h-[44px] text-sm leading-[1.6] text-gray-500 dark:text-gray-400">
          {description}
        </p>

        {/* Technologies */}
        {tech.length > 0 && (
          <div className="mb-5 flex flex-wrap gap-1.5">
            {tech.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-[11px] font-medium text-gray-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-gray-300"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">

          {/* Live Demo */}
          {live ? (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gray-950 px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              Live Demo
              <FaArrowUpRightFromSquare className="text-[10px]" />
            </a>
          ) : (
            <span className="cursor-not-allowed rounded-full bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-400 dark:bg-white/[0.06] dark:text-gray-500">
              Unavailable
            </span>
          )}

          {/* GitHub */}
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} on GitHub`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-800 transition-colors duration-200 hover:bg-gray-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            >
              <FaGithub className="text-base" />
            </a>
          ) : (
            <span
              aria-label="Private repository"
              className="flex h-9 w-9 shrink-0 cursor-not-allowed items-center justify-center rounded-full bg-gray-100 text-gray-400 dark:bg-white/[0.06] dark:text-gray-500"
            >
              <FaGithub className="text-base" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCards;