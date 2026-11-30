import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaXmark } from "react-icons/fa6";

const navLinks = [
  { name: "Services", href: "#services-list" },
  { name: "Process", href: "#development-process" },
  { name: "Contact", href: "#contact" },
];

const ServicesNavbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const handleHomeClick = () => {
    window.scrollTo(0, 0);
    setShowMenu(false);
  };

  return (
    <nav className="fixed w-full z-50 py-8 flex justify-center px-3 sm:px-6 pt-3 sm:pt-6">
      <div
        className=" w-full max-w-[1400px] rounded-2xl 
          px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center relative  dark:shadow-white/5"
      >

        {/* Logo */}
        <div>
          <a
            href="#"
            className="text-3xl font-semibold text-primary light-navbar-rahul"
            style={{
              fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
            }}
          >
            Rahul
            <span
              className="text-yellow-400"
              style={{
                fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
              }}
            >
              Yadav
            </span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          <Link
            to="/"
            onClick={handleHomeClick}
            className="theme-heading relative font-sm text-xl text-gray-300 hover:text-yellow-400 transition duration-300 group"
          >
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="theme-heading relative font-sm text-xl text-gray-300 hover:text-yellow-400 transition duration-300 group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setShowMenu(!showMenu)}
          className="flex h-10 w-10 items-center justify-center rounded-xl transition hover:bg-black/10 dark:hover:bg-white/10 lg:hidden"
          aria-label={showMenu ? "Close menu" : "Open menu"}
        >
          {showMenu ? <FaXmark size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {showMenu && (
        <div className="absolute right-4 top-20 flex w-[220px] flex-col gap-4 rounded-2xl border border-black/10 bg-[var(--bg)] p-5 shadow-xl dark:border-white/10 lg:hidden">

          <Link
            to="/"
            onClick={handleHomeClick}
             className="theme-heading relative font-sm text-xl text-gray-300 hover:text-yellow-400 transition duration-300 group"
          >
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setShowMenu(false)}
               className="theme-heading relative font-sm text-xl text-gray-300 hover:text-yellow-400 transition duration-300 group"
            >
              {link.name} 
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>                 
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default ServicesNavbar;



<Link
  to="/services"
  className="theme-heading relative font-sm text-xl text-gray-300 hover:text-yellow-400 transition duration-300 group"
>
  Services
  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
</Link>