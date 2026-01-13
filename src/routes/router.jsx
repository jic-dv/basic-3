import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import AboutPage from "../pages/about/AboutPage";
import ContactPage from "../pages/contact/ContactPage";
import HomePage from "../pages/home/HomePage";
import NotFoundPage from "../pages/not-found/NotFoundPage";
import PropertiesPage from "../pages/properties/PropertiesPage";
import PropertyDetails from "../pages/property-details/PropertyDetails";
import ServicesPage from "../pages/services/ServicesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "propiedades", element: <PropertiesPage /> },
      { path: "propiedades/:id", element: <PropertyDetails /> },
      { path: "nosotros", element: <AboutPage /> },
      { path: "servicios", element: <ServicesPage /> },
      { path: "contacto", element: <ContactPage /> },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
