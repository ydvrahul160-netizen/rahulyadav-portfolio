import { useState, useEffect, useRef } from "react";
import { m, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";

import { FaWhatsapp } from "react-icons/fa";
import {
  FaBars,
  FaXmark,
  FaHouse,
  FaUser,
  FaCode,
  FaFolderOpen,
  FaBriefcase,
  FaEnvelope,
  FaGear,
} from "react-icons/fa6";

import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showFeaturePopup, setShowFeaturePopup] = useState(false);

  const settingsRef = useRef(null);

  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  const closeMenu = () => {
    setShowMenu(false);
    setShowSettings(false);
  };

  // Close menu with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        setShowFeaturePopup(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // Close settings on outside click
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(event.target)
      ) {
        setShowSettings(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = showMenu ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [showMenu]);

  // Navigation links
 const navigation = [
  { name: "Home", href: "/", icon: FaHouse, route: true },
  { name: "Pricing", href: "/services#pricing", icon: FaBriefcase, route: true },
  { name: "Services", href: "/services#services-list", icon: FaBriefcase, route: true },
];

  // Desktop navigation style
  const navClass = `relative text-[13px] font-bold transition-colors duration-300 group ${
    isDark
      ? "text-gray-300 hover:text-[#20c879]"
      : "text-black hover:text-[#159b5b]"
  }`;

  const underlineClass = `absolute -bottom-1 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full ${
    isDark ? "bg-[#20c879]" : "bg-[#159b5b]"
  }`;

  // Mobile navigation style
  const mobileClass = `group flex items-center justify-between border-b py-4 text-sm font-bold transition-colors duration-300 ${
    isDark
      ? "border-white/10 text-gray-200 hover:text-[#20c879]"
      : "border-black/10 text-black hover:text-[#159b5b]"
  }`;

  const handleNavigation = () => {
    closeMenu();
  };

  return (
    <nav className="fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4">
      

      {/* ================= MAIN NAVBAR ================= */}

      <div
        className={`relative mx-auto flex w-full max-w-[1400px] items-center justify-between border px-4 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-colors duration-300 sm:px-7 sm:py-3.5 lg:px-9 ${
          isDark
            ? "border-white/10 bg-[#161b22]"
            : "border-black/10 bg-white"
        }`}
      >
        {/* Logo */}

        <Link
          to="/"
          onClick={handleNavigation}
          className={`shrink-0 text-[25px] font-bold tracking-[-1.5px] transition-colors duration-300 sm:text-[28px] ${
            isDark ? "text-white" : "text-black"
          }`}
          style={{
            fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
          }}
        >
          Rahul Yadav
        </Link>

        {/* ================= DESKTOP NAVIGATION ================= */}

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 xl:gap-9 lg:flex">

          {navigation.map((item) =>
            item.route ? (
              <Link
                key={item.name}
                to={item.href}
                onClick={closeMenu}
                className={navClass}
              >
                {item.name}
                <span className={underlineClass} />
              </Link>
            ) : (
              <a
                key={item.name}
                href={item.href}
                className={navClass}
                onClick={handleNavigation}
              >
                {item.name}
                <span className={underlineClass} />
              </a>
            )
          )}

        </div>

        {/* ================= RIGHT ACTIONS ================= */}

        <div className="hidden items-center gap-3 lg:flex">

          {/* WhatsApp */}

          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className={`flex h-10 w-10 items-center justify-center border transition-all duration-300 ${
              isDark
                ? "border-green-500/30 bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white"
                : "border-green-500/30 bg-green-500/10 text-green-600 hover:bg-green-500 hover:text-white"
            }`}
          >
            <FaWhatsapp className="text-lg" />
          </a>

          {/* Let's Discuss */}

          <a
            href="#contact"
            onClick={handleNavigation}
            className="group inline-flex items-center gap-3 bg-[#20c879] px-5 py-3 text-[13px] font-bold text-black transition-colors hover:bg-[#17b96d]"
          >
            Let's Discuss

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* Settings */}

          <div className="relative" ref={settingsRef}>

            <button
              type="button"
              onClick={() => setShowSettings((prev) => !prev)}
              aria-label="Settings"
              aria-expanded={showSettings}
              className={`flex h-10 w-10 items-center justify-center border transition-all duration-300 ${
                showSettings
                  ? "rotate-45 border-[#20c879] bg-[#20c879] text-black"
                  : isDark
                    ? "border-white/10 text-white hover:border-[#20c879] hover:text-[#20c879]"
                    : "border-black/10 text-black hover:border-[#159b5b] hover:text-[#159b5b]"
              }`}
            >
              <FaGear
                className={`text-[17px] transition-transform duration-300 ${
                  showSettings ? "-rotate-45" : ""
                }`}
              />
            </button>

            {/* Settings Dropdown */}

            <AnimatePresence>
              {showSettings && (
                <m.div
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className={`absolute right-0 top-full z-50 mt-4 w-60 border p-3 shadow-2xl ${
                    isDark
                      ? "border-white/10 bg-[#161b22]"
                      : "border-black/10 bg-white"
                  }`}
                >
                  <div
                    className={`flex items-center justify-between border-b px-3 py-3 ${
                      isDark ? "border-white/10" : "border-black/10"
                    }`}
                  >
                    <div>
                      <p
                        className={`text-sm font-bold ${
                          isDark ? "text-white" : "text-black"
                        }`}
                      >
                        Settings
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Customize your experience
                      </p>
                    </div>

                    <button
                      onClick={() => setShowSettings(false)}
                      aria-label="Close settings"
                      className="flex h-8 w-8 items-center justify-center text-gray-400 transition hover:text-red-500"
                    >
                      <FaXmark />
                    </button>
                  </div>

                  {/* Theme */}

                  <button
                    onClick={toggleTheme}
                    className={`mt-3 w-full px-3 py-3 text-left text-sm transition ${
                      isDark
                        ? "text-gray-300 hover:bg-white/5"
                        : "text-gray-700 hover:bg-black/5"
                    }`}
                  >
                    {isDark ? "☀ Light Theme" : "☾ Dark Theme"}
                  </button>

                  {/* Animations */}

                  <button
                    onClick={() => setShowFeaturePopup(true)}
                    className={`mt-1 w-full px-3 py-3 text-left text-sm transition ${
                      isDark
                        ? "text-gray-300 hover:bg-white/5"
                        : "text-gray-700 hover:bg-black/5"
                    }`}
                  >
                    Animations
                  </button>

                  {/* Accent Color */}

                  <button
                    onClick={() => setShowFeaturePopup(true)}
                    className={`mt-1 w-full px-3 py-3 text-left text-sm transition ${
                      isDark
                        ? "text-gray-300 hover:bg-white/5"
                        : "text-gray-700 hover:bg-black/5"
                    }`}
                  >
                    Accent Color
                  </button>
                </m.div>
              )}
            </AnimatePresence>

          </div>
        </div>

        {/* ================= MOBILE TOGGLE ================= */}

        <button
          type="button"
          onClick={() => setShowMenu((prev) => !prev)}
          aria-label={showMenu ? "Close menu" : "Open menu"}
          aria-expanded={showMenu}
          aria-controls="portfolio-mobile-menu"
          className={`flex h-10 w-10 items-center justify-center border transition-colors duration-300 lg:hidden ${
            showMenu
              ? "border-black bg-black text-white"
              : isDark
                ? "border-white/10 text-white hover:bg-white/10"
                : "border-black/10 bg-white text-black hover:bg-black/5"
          }`}
        >
          {showMenu ? <FaXmark size={20} /> : <FaBars size={19} />}
        </button>

      </div>

      {/* ================= MOBILE BACKDROP ================= */}

      <AnimatePresence>
        {showMenu && (
          <m.button
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
            className="fixed inset-0 -z-10 bg-black/30 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* ================= MOBILE MENU ================= */}

      <AnimatePresence>
        {showMenu && (
          <m.div
            id="portfolio-mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`absolute left-3 right-3 top-[calc(100%+8px)] z-50 mx-auto max-h-[calc(100vh-110px)] max-w-[1400px] overflow-y-auto border shadow-[0_16px_40px_rgba(0,0,0,0.12)] sm:left-6 sm:right-6 lg:hidden ${
              isDark
                ? "border-white/10 bg-[#161b22]"
                : "border-black/10 bg-white"
            }`}
          >
            <div className="p-5 sm:p-7">

              {/* Mobile Header */}

              <div
                className={`mb-3 border-b pb-5 ${
                  isDark ? "border-white/10" : "border-black/10"
                }`}
              >
                <h2
                  className={`text-xl font-bold ${
                    isDark ? "text-white" : "text-black"
                  }`}
                >
                  Rahul Yadav
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  MERN Stack Developer
                </p>
              </div>

              {/* Navigation Links */}

              <div>
                {navigation.map((item) => {
                  const Icon = item.icon;

                  const content = (
                    <>
                      <span className="flex items-center gap-4">
                        <Icon className="text-base" />
                        {item.name}
                      </span>

                      <ArrowRight
                        size={15}
                        className="text-gray-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#20c879]"
                      />
                    </>
                  );

                  return item.route ? (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={closeMenu}
                      className={mobileClass}
                    >
                      {content}
                    </Link>
                  ) : (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={closeMenu}
                      className={mobileClass}
                    >
                      {content}
                    </a>
                  );
                })}
              </div>

              {/* Settings */}

              <div
                className={`mt-5 border-b pb-4 ${
                  isDark ? "border-white/10" : "border-black/10"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setShowSettings((prev) => !prev)}
                  className={`flex w-full items-center justify-between py-3 text-sm font-bold transition-colors ${
                    isDark
                      ? "text-gray-200 hover:text-[#20c879]"
                      : "text-black hover:text-[#159b5b]"
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <FaGear />
                    Settings
                  </span>

                  <span
                    className={`transition-transform duration-300 ${
                      showSettings ? "rotate-180" : ""
                    }`}
                  >
                    ↓
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {showSettings && (
                    <m.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`mt-2 border p-2 ${
                          isDark
                            ? "border-white/10 bg-white/[0.03]"
                            : "border-black/10 bg-black/[0.02]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={toggleTheme}
                          className={`w-full px-3 py-3 text-left text-sm transition ${
                            isDark
                              ? "text-gray-300 hover:bg-white/5"
                              : "text-gray-700 hover:bg-black/5"
                          }`}
                        >
                          {isDark ? "☀ Light Theme" : "☾ Dark Theme"}
                        </button>

                        <button
                          type="button"
                          onClick={() => setShowFeaturePopup(true)}
                          className={`w-full px-3 py-3 text-left text-sm transition ${
                            isDark
                              ? "text-gray-300 hover:bg-white/5"
                              : "text-gray-700 hover:bg-black/5"
                          }`}
                        >
                          Animations
                        </button>

                        <button
                          type="button"
                          onClick={() => setShowFeaturePopup(true)}
                          className={`w-full px-3 py-3 text-left text-sm transition ${
                            isDark
                              ? "text-gray-300 hover:bg-white/5"
                              : "text-gray-700 hover:bg-black/5"
                          }`}
                        >
                          Accent Color
                        </button>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile CTA */}

              <a
                href="#contact"
                onClick={closeMenu}
                className="group mt-6 flex min-h-12 items-center justify-between bg-[#20c879] px-5 py-3.5 text-sm font-bold text-black transition-colors hover:bg-[#17b96d]"
              >
                <span>Let's Discuss Your Project</span>

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              

              {/* Copyright */}

              <p
                className={`mt-5 text-center text-[10px] ${
                  isDark ? "text-white/30" : "text-gray-400"
                }`}
              >
                © 2026 Rahul Yadav
              </p>

            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* ================= UNDER DEVELOPMENT POPUP ================= */}

      <AnimatePresence>
        {showFeaturePopup && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowFeaturePopup(false)}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 px-4 backdrop-blur-md"
          >
            <m.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 25,
              }}
              onClick={(event) => event.stopPropagation()}
              className={`w-full max-w-sm border p-6 shadow-2xl ${
                isDark
                  ? "border-white/10 bg-[#161b22]"
                  : "border-black/10 bg-white"
              }`}
            >
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center bg-[#20c879]/10 text-3xl">
                  🚧
                </div>
              </div>

              <h2
                className={`text-center text-2xl font-bold ${
                  isDark ? "text-white" : "text-black"
                }`}
              >
                Under Development
              </h2>

              <p className="mt-3 text-center text-sm leading-7 text-gray-500">
                This feature is currently under development and will be
                available in the next update.
              </p>

              <button
                onClick={() => setShowFeaturePopup(false)}
                className="mt-6 w-full bg-[#20c879] py-3 font-bold text-black transition-colors hover:bg-[#17b96d]"
              >
                Got it
              </button>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

export default Navbar;