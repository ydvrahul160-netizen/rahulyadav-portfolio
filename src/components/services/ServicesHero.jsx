import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Code2, Globe2, ShoppingBag, Zap } from "lucide-react";

const highlights = [
  { value: "01", label: "Frontend Experiences", icon: Code2 },
  { value: "02", label: "Full Stack Development", icon: ShoppingBag },
  { value: "03", label: "Responsive Websites", icon: Globe2 },
  { value: "04", label: "Custom Solutions", icon: Zap },
];

const ServicesHero = () => {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.65,
      delay: shouldReduceMotion ? 0 : delay,
      ease: "easeOut",
    },
  });

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--bg)] px-5 pb-8 pt-28 text-[var(--text)] transition-colors duration-300 sm:px-10 sm:pt-32 lg:px-16">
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

      {/* Main Composition */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center py-10">
        {/* Intro */}
        <motion.p
          {...reveal()}
          className="relative z-20 mb-8 text-center text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--text)] opacity-60 sm:mb-10 sm:text-[11px] sm:tracking-[0.25em]"
        >
          Creative Development For A Digital World
        </motion.p>

        {/* Browser Artwork */}
        <motion.div
          {...reveal(0.1)}
          className="absolute left-1/2 top-1/2 z-0 h-[230px] w-[145px] -translate-x-1/2 -translate-y-1/2 sm:h-[310px] sm:w-[200px] lg:h-[360px] lg:w-[235px]"
        >
          <p className="mt-3 text-center text-[8px] font-medium uppercase tracking-[0.2em] text-[var(--text)] opacity-50">
            Designed to perform · RY
          </p>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          {...reveal(0.15)}
          className="pointer-events-none relative z-10"
        >
          <h1 className="text-center text-[clamp(2.8rem,9.5vw,9rem)] font-black uppercase leading-[0.9] tracking-[-0.075em] text-[var(--text)]">
            <span className="block">Digital</span>

            <span className="block opacity-55">Experiences</span>
          </h1>
        </motion.div>

        {/* CTA */}
        <motion.div
          {...reveal(0.25)}
          className="relative z-20 mt-16 flex justify-center sm:mt-20 lg:mt-24"
        >
          <a
            href="#services-list"
            className="group inline-flex items-center gap-3 bg-[#20c879] px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.17em] text-black transition-colors duration-200 hover:bg-[#17b96d] sm:px-8 sm:py-4 sm:text-xs"
          >
            Discover What I Do
            <ArrowDownRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1"
            />
          </a>
        </motion.div>
      </div>

      {/* Bottom Highlights */}
      <motion.div
        {...reveal(0.1)}
        className="relative z-20 mx-auto mt-auto grid w-full max-w-6xl grid-cols-2 gap-x-5 gap-y-6 border-t border-[var(--text)]/15 pt-6 transition-colors duration-300 sm:grid-cols-4 sm:gap-8 sm:pt-7"
      >
        {highlights.map(({ value, label, icon: Icon }) => (
          <div key={value} className="min-w-0">
            <div className="mt-2 flex items-center gap-2.5">
              <Icon
                size={17}
                strokeWidth={1.6}
                className="shrink-0 text-[#20b875]"
              />

              <p className="text-[10px] font-semibold uppercase leading-5 tracking-[0.08em] text-[var(--text)] opacity-75 sm:text-xs sm:tracking-[0.12em]">
                {label}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default ServicesHero;
