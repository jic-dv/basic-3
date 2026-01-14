import { Outlet } from "react-router-dom";
import Footer from "../components/footer/Footer";
import Navbar from "../components/nav/Navbar";
import ScrollToHash from "../components/ui/ScrollToHash";
import ScrollToTop from "../components/ui/ScrollToUp";
import ScrollToUpButton from "../components/ui/ScrollToUpButton";
import WhatsAppFloatingButton from "../components/ui/WhatsAppFloatingButton";
import contactMediaData from "../data/contact-media-data/contact-media-data-01";

const MainLayout = () => {
  return (
    <div className="min-h-dvh bg-white">
      <Navbar />
      <ScrollToTop />
      <ScrollToHash />

      <main>
        <Outlet />
      </main>

      <ScrollToUpButton />
      <WhatsAppFloatingButton phone={contactMediaData.whatsApp} />
      <Footer />
    </div>
  );
};

export default MainLayout;
