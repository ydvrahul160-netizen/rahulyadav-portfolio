import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "What kind of websites do you build?",
    answer:
      "I build modern business websites, portfolios, landing pages and full-stack web applications using modern technologies.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "Pricing starts from ₹4,999. The final cost depends on your requirements, features and project complexity.",
  },
  {
    question: "How long does development take?",
    answer:
      "A simple website may take 3–5 days, while larger projects can take 2–4 weeks depending on their scope.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Yes. Every website is designed to provide a responsive experience across mobile, tablet and desktop screens.",
  },
  {
    question: "Can I request changes after delivery?",
    answer:
      "Yes. Revisions are included according to the selected package. Additional changes can be discussed separately.",
  },
];

const ServicesFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="relative px-5 py-14 sm:px-10 sm:py-16">
      {/* Background Decorative Rings */}

      

      {/* Right Side Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full border border-black/[0.07] dark:border-white/[0.08]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-32 h-56 w-56 rounded-full border border-black/[0.07] dark:border-white/[0.08]"
      />
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* Heading */}
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-500">
            Good to know
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl">
            Questions?
            <span className="block text-[var(--text)]/40">Answered.</span>
          </h2>

          <p className="mt-4 max-w-xs text-sm leading-6 text-[var(--text)]/50">
            A few things you might want to know before we get started.
          </p>
        </div>

        {/* Accordion */}
        <div>
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className="border-b border-[var(--border)] first:border-t"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 py-5 text-left"
                >
                  <span className="text-sm font-medium tracking-tight transition-colors hover:text-emerald-500 sm:text-base">
                    {faq.question}
                  </span>

                  <Plus
                    size={18}
                    className={`shrink-0 text-[var(--text)]/50 transition-transform duration-300 ${
                      isOpen ? "rotate-45 text-emerald-500" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-5 pr-8 text-[13px] leading-6 text-[var(--text)]/55">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesFAQ;
