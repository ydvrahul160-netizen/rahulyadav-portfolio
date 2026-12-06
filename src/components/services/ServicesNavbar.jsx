import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ArrowUpRight,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

const navLinks = [
  { name: "Services", href: "#services-list" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

const ServicesNavbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const closeMenu = () => setShowMenu(false);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const handleSectionClick = (event, href) => {
    event.preventDefault();
    closeMenu();

    const target = document.querySelector(href);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const navClass =
    "text-[13px] font-bold text-black transition-colors hover:text-[#159b5b]";

  return (
    <nav className="fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="relative mx-auto flex w-full max-w-[1400px] items-center justify-between border border-black/10 bg-white px-4 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.05)] sm:px-7 sm:py-3.5 lg:px-9">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="shrink-0 text-[25px] font-bold tracking-[-1.5px] text-black sm:text-[28px]"
          style={{ fontFamily: "'Brush Script MT', 'Segoe Script', cursive" }}
        >
          Rahul Yadav 
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 lg:flex">
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={navClass}
          >
            Home
          </NavLink>

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(event) =>
                handleSectionClick(event, link.href)
              }
              className={navClass}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href="#contact"
            onClick={(event) =>
              handleSectionClick(event, "#contact")
            }
            className="group inline-flex items-center gap-3 bg-[#20c879] px-5 py-3 text-[13px] font-bold text-black transition-colors hover:bg-[#17b96d]"
          >
            Let's Discuss
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setShowMenu((prev) => !prev)}
          aria-label={showMenu ? "Close menu" : "Open menu"}
          aria-expanded={showMenu}
          aria-controls="services-mobile-menu"
          className={`flex h-10 w-10 items-center justify-center border transition-colors lg:hidden ${
            showMenu
              ? "border-black bg-black text-white"
              : "border-black/10 bg-white text-black hover:bg-black/5"
          }`}
        >
          {showMenu ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Backdrop */}
      {showMenu && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={closeMenu}
          className="fixed inset-0 -z-10 bg-black/20 lg:hidden"
        />
      )}

      {/* Mobile Menu */}
      <div
        id="services-mobile-menu"
        aria-hidden={!showMenu}
        className={`absolute left-3 right-3 top-[calc(100%+8px)] mx-auto max-w-[1400px] border border-black/10 bg-white shadow-[0_16px_40px_rgba(0,0,0,0.12)] transition-all duration-200 sm:left-6 sm:right-6 lg:hidden ${
          showMenu
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 pointer-events-none opacity-0"
        }`}
      >
        <div className="p-5 sm:p-7">

         

          {/* Navigation Links */}
          <div>
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className="group flex items-center justify-between border-b border-black/10 py-4 text-sm font-bold text-black transition-colors hover:text-[#159b5b]"
            >
              <span className="flex items-center gap-4">
                Home
              </span>
              <ArrowRight size={15} className="text-[#777]" />
            </NavLink>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(event) =>
                  handleSectionClick(event, link.href)
                }
                className="group flex items-center justify-between border-b border-black/10 py-4 text-sm font-bold text-black transition-colors hover:text-[#159b5b]"
              >
                <span className="flex items-center gap-4">
                  
                  {link.name}
                </span>

                <ArrowRight
                  size={15}
                  className="text-[#777] transition-transform group-hover:translate-x-1 group-hover:text-[#159b5b]"
                />
              </a>
            ))}
          </div>

          {/* Mobile CTA */}
          <a
            href="#contact"
            onClick={(event) =>
              handleSectionClick(event, "#contact")
            }
            className="group mt-6 flex min-h-12 items-center justify-between bg-[#20c879] px-5 py-3.5 text-sm font-bold text-black transition-colors hover:bg-[#17b96d]"
          >
            <span>Let's Discuss Your Project</span>
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default ServicesNavbar;