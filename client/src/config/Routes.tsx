import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Home from "../pages/Home";
import Materials from "../pages/Materials";
import Shops from "../pages/Shops";
import BOQCalculator from "../pages/BOQCalculator";
import Consultation from "../pages/Consultation";
import Pricing from "../pages/Pricing";
import NotFound from "../pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "materials", element: <Materials /> },
      { path: "shops", element: <Shops /> },
      { path: "boq", element: <BOQCalculator /> },
      { path: "consultation", element: <Consultation /> },
      { path: "pricing", element: <Pricing /> },
    ],
  },
]);
