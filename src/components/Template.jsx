// import React from 'react'

import { Outlet } from "react-router-dom"
import Header from "./Header"
import Navbar from "./Navbar";
import { useState } from "react";

const Template = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <Header setMenuOpen={setMenuOpen} />
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <Outlet />
    </>
    
  )
}

export default Template
