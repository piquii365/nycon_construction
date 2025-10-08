import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr_auto] p-0 m-0 box-border">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
