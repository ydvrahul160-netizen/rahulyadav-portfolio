import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, LazyMotion, domAnimation } from "motion/react";

import Navbar from "./components/Navbar";
import ServicesNavbar from "./components/services/ServicesNavbar";
import PortfolioIntro from "./components/PortfolioIntro";
import ClickSparkles from "./components/ClickSparkles";

const Home = lazy(() => import("./pages/Home"));
const Resume = lazy(() => import("./pages/Resume"));
const AllProjects = lazy(() => import("./pages/AllProjects"));
const Services = lazy(() => import("./pages/Services"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));

const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));

const App = () => {
  const location = useLocation();
  const [showIntro, setShowIntro] = useState(true);

  // Handle navigation to page sections through URL hashes
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }

    let attempts = 0;
    let animationFrame;

    const scrollToSection = () => {
      const sectionId = decodeURIComponent(location.hash.slice(1));
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        return;
      }

      // Wait for lazy-loaded page content to render
      if (attempts < 30) {
        attempts++;
        animationFrame = requestAnimationFrame(scrollToSection);
      }
    };

    animationFrame = requestAnimationFrame(scrollToSection);

    return () => cancelAnimationFrame(animationFrame);
  }, [location.pathname, location.hash]);

  return (
    <LazyMotion features={domAnimation}>
      <>
        <ClickSparkles />

        <AnimatePresence>
          {showIntro && (
            <PortfolioIntro onComplete={() => setShowIntro(false)} />
          )}
        </AnimatePresence>

        {location.pathname === "/services" ? (
          <ServicesNavbar />
        ) : (
          location.pathname !== "/resume" && <Navbar />
        )}

        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/projects" element={<AllProjects />} />
            <Route path="/services" element={<Services />} />
            <Route
              path="/terms-and-conditions"
              element={<TermsAndConditions />}
            />

            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          </Routes>
        </Suspense>
      </>
    </LazyMotion>
  );
};

export default App;
