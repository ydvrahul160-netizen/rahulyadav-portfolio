import { useEffect } from "react";
import { m } from "motion/react";

const name = "RAHUL YADAV";

const PortfolioIntro = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <m.div
      className="
        fixed inset-0 z-[9999]
        flex items-center justify-center
        overflow-hidden
        bg-[#fafafa] dark:bg-[#080808]
      "
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.025,
        filter: "blur(8px)",
      }}
      transition={{
        duration: 0.85,
        ease: [0.76, 0, 0.24, 1],
      }}
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          w-[500px] h-[300px]
          rounded-full
          bg-neutral-300/20
          dark:bg-white/[0.025]
          blur-[120px]
          pointer-events-none
        "
      />

      {/* Main Content */}
      <div className="relative z-10 w-full px-5 flex flex-col items-center">

        {/* Brand Label */}
        <m.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mb-9
            flex items-center gap-3
            text-[10px] md:text-xs
            font-medium
            tracking-[0.35em]
            text-gray-500 dark:text-gray-500
          "
        >
          <span className="w-6 h-px bg-gray-400 dark:bg-gray-600" />

          INDEPENDENT DEVELOPER

          <span className="w-6 h-px bg-gray-400 dark:bg-gray-600" />
        </m.div>

        {/* Name Reveal */}
        <div className="flex items-center justify-center overflow-hidden px-2">

          <div className="flex whitespace-nowrap">

            {name.split("").map((letter, index) => (
              <m.span
                key={index}
                className="
                  inline-block
                  text-[clamp(2rem,7vw,6.5rem)]
                  font-semibold
                  tracking-[0.08em]
                  leading-none
                  text-[#171717]
                  dark:text-[#f5f5f5]
                "
                initial={{
                  opacity: 0,
                  y: 45,
                  filter: "blur(12px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.55 + index * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </m.span>
            ))}

          </div>
        </div>

        {/* Animated Signature Line */}
        <div className="relative mt-8 w-[180px] md:w-[260px] h-px overflow-hidden">

          <div className="absolute inset-0 bg-gray-200 dark:bg-white/10" />

          <m.div
            className="absolute inset-0 bg-[#171717] dark:bg-white"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 1.1,
              delay: 1.4,
              ease: [0.76, 0, 0.24, 1],
            }}
            style={{ transformOrigin: "left" }}
          />

        </div>

        {/* Tagline */}
        {/* <m.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 1.7,
          }}
          className="
            mt-6
            text-[9px] md:text-[11px]
            font-medium
            tracking-[0.25em]
            text-gray-500 dark:text-gray-500
            text-center
          "
        >
          IDEAS INTO INTERFACES.
        </m.p> */}

      </div>

      {/* Bottom Branding */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.8,
          delay: 2,
        }}
        className="
          absolute bottom-8
          left-0 right-0
          flex items-center justify-center
        "
      >
        <span
          className="
            text-[9px]
            tracking-[0.3em]
            font-medium
            text-gray-400 dark:text-gray-600
          "
        >
          © RYFORM — EST. 2026
        </span>
      </m.div>

    </m.div>
  );
};

export default PortfolioIntro;