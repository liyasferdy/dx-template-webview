import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HeroUIProvider } from "@heroui/react";
import "./style.css";
import App from "./App";
import Dashboard from "./pages/Dashboard";
import NotFoundException from "./pages/404";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Menyusun rute aplikasi
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFoundException />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
    errorElement: <NotFoundException />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HeroUIProvider>
      <RouterProvider router={router} />
    </HeroUIProvider>
  </StrictMode>
);
