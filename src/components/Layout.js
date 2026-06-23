import React from 'react';
import Header from '../components/Header';
import Slider from '../components/Slider';
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Slider />
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;