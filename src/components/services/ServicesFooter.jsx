import { Link } from "react-router-dom";

const ServicesFooter = () => {
  const navigation = [
    { name: "Home", href: "/" },
    { name: "Services", href: "#services-list" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScroll = (event, href) => {
    if (!href.startsWith("#")) return;

    event.preventDefault();

    document.querySelector(href)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <footer className="bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">

        {/* Navigation */}
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          {navigation.map((item) => (
            <div key={item.name}>
              {item.href === "/" ? (
                <Link
                  to="/"
                  className="text-sm font-medium text-[var(--text)]/65 transition-colors hover:text-[#20c879]"
                >
                  {item.name}
                </Link>
              ) : (
                <a
                  href={item.href}
                  onClick={(event) => handleScroll(event, item.href)}
                  className="text-sm font-medium text-[var(--text)]/65 transition-colors hover:text-[#20c879]"
                >
                  {item.name}
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-7">
          <a
            href="https://github.com/ydvrahul160-netizen"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[var(--text)]/75 transition-colors hover:text-[#20c879]"
          >
            GitHub <span className="ml-1">↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/rahulyadav-77dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[var(--text)]/75 transition-colors hover:text-[#20c879]"
          >
            LinkedIn <span className="ml-1">↗</span>
          </a>
        </div>

      </div>
    </footer>
  );
};

export default ServicesFooter;