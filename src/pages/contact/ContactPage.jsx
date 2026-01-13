import { useMemo } from "react";
import contactData from "../../data/contact-data/contact-data-01";
import contactMediaData from "../../data/contact-media-data/contact-media-data-01";
import socialMediaData from "../../data/social-media-data/social-media-data-01";
import HeroCarousel from "../home/sections/HeroCarousel";
import ContactSection from "./ContactSection";

const ContactPage = () => {
  const heroSlides = useMemo(
    () => Object.values(contactData.content.hero.carousel),
    []
  );

  return (
    <>
      <HeroCarousel slides={heroSlides}></HeroCarousel>

      <ContactSection
        socialMediaData={socialMediaData}
        contactMediaData={contactMediaData}
      />
    </>
  );
};

export default ContactPage;
