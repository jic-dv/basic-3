import { useMemo } from "react";
import aboutData from "../../data/about-data/about-data-01";
import homeData from "../../data/home-data/home-data-01";
import servicesData from "../../data/services-data/services-data-01";
import AboutSection from "../about/AboutSection";
import ServicesSection from "../services/ServicesSection";
import HeroSection from "./sections/HeroSection";

const HomePage = () => {
  const heroSlides = useMemo(
    () => Object.values(homeData.content.hero.carousel),
    []
  );

  return (
    <>
      {/* Hero Section */}
      <HeroSection slides={heroSlides} />

      {/* About Section */}
      <AboutSection data={aboutData.content.main.section1} />

      {/* Services Section */}
      <ServicesSection data={servicesData.content.main.section1} />
    </>
  );
};

export default HomePage;

// import AboutSection from "./sections/AboutSection";
// import HeroSection from "./sections/HeroSection";
// import ServicesSection from "./sections/ServicesSection";

// const HomePage = () => {
//   return (
//     <>
//       {/* Section 1 */}
//       <HeroSection data={homeData.}/>

//       {/* About Section - Continuar aca */}
//       <AboutSection />

//       {/* Services Section - Continuar aca */}
//       <ServicesSection />
//     </>
//   );
// };

// export default HomePage;
