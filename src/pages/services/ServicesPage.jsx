import { useMemo } from "react";
import servicesData from "../../data/services-data/services-data-01";
import HeroCarousel from "../home/sections/HeroCarousel";
import ServicesSection from "./ServicesSection";

const ServicesPage = () => {
  const heroSlides = useMemo(
    () => Object.values(servicesData.content.hero.carousel),
    []
  );

  return (
    <>
      <HeroCarousel slides={heroSlides} />
      <ServicesSection data={servicesData.content.main.section1} />
    </>
  );
};

export default ServicesPage;
