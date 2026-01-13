import { useMemo } from "react";
import aboutData from "../../data/about-data/about-data-01";
import HeroCarousel from "../home/sections/HeroCarousel";
import AboutSection from "./AboutSection";

const AboutPage = () => {
  const heroSlides = useMemo(
    () => Object.values(aboutData.content.hero.carousel),
    []
  );

  return (
    <>
      <HeroCarousel slides={heroSlides} />
      <AboutSection data={aboutData.content.main.section1} />
    </>
  );
};

export default AboutPage;
