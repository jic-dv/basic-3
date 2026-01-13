import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AppProviders from "./providers/AppProviders";

// CSS Imports
import { RouterProvider } from "react-router-dom";
import "./assets/css/index.css";
import "./assets/css/normalize.css";
import "./assets/css/notFoundPage.css";
import "./assets/css/swiper.css";
import "./assets/css/tailwind.css";

import { router } from "./routes/router.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>
);
