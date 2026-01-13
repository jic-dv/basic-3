import { Outlet } from "react-router-dom";
import Footer from "../components/footer/Footer";
import Navbar from "../components/nav/Navbar";
import ScrollToHash from "../components/ui/ScrollToHash";
import ScrollToTop from "../components/ui/ScrollToUp";
import ScrollToUpButton from "../components/ui/ScrollToUpButton";

const MainLayout = () => {
  return (
    <div className="min-h-dvh bg-white">
      <Navbar />
      <ScrollToTop />
      <ScrollToHash />

      <main className="">
        <Outlet />
      </main>

      <ScrollToUpButton />
      <Footer />
    </div>
  );
};

export default MainLayout;
