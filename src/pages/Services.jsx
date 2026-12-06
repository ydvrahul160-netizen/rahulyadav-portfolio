import { useEffect } from "react";

import ServicesHero from "../components/services/ServicesHero";
import ServicesList from "../components/services/ServicesList";
import ServicesCTA from "../components/services/ServicesCTA";
import PricingPlans from "../components/services/PricingPlans";

import FeaturedProjects from "../components/services/FeaturedProjects";
import ServicesFAQ from "../components/services/ServicesFAQ";
import ServicesContact from "../components/services/ServicesContact";
import ServicesFooter from "../components/services/ServicesFooter";


const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <ServicesHero />
      <ServicesList />
      <PricingPlans />
      
      <FeaturedProjects />
      <ServicesFAQ />
      <ServicesCTA />
      <ServicesContact />
      <ServicesFooter />
    </main>
  );
};

export default Services;