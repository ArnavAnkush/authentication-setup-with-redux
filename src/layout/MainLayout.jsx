import React from "react";
import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <div>
      <nav>NavBar</nav>
      <Outlet />
    </div>
  );
};

export default MainLayout;
