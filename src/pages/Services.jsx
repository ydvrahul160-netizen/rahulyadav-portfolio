import { useEffect } from "react";

import ServicesHero from "../components/services/ServicesHero";
import ServicesList from "../components/services/ServicesList";
import DevelopmentProcess from "../components/services/DevelopmentProcess";
import ServicesCTA from "../components/services/ServicesCTA";

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <ServicesHero />
      <ServicesList />
      <DevelopmentProcess />
      <ServicesCTA />
    </main>
  );
};

export default Services;