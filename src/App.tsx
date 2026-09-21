import About from "./About";
import Events from "./Events";
import Mentorship from "./Mentorship";
//import FsNav from "./FsNavigation";
import Home from "./Home";
import React, { useEffect } from "react";
import ReactDOM from 'react-dom/client';
import { HashRouter, Route, Routes, Navigate, useLocation } from "react-router-dom";
function App() {
  return (
    <HashRouter>
      <div>
        {/* <FsNavigation /> */}
        <ScrollHandler />
        <Routes>
          {/* Redirect "/" to "/home" */}
          <Route path="/" element={<Navigate to="/home" />} />
          {/* Define the "home" route */}
          <Route path="/home" element={<Home />} />
          <Route path="/mentorship" element={<Mentorship />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />

          
          {/* <Route path="/About/*" element={<About />} />
          <Route path="/Events/*" element={<Events />} />
          <Route path="/Membership/*" element={<Membership />} /> */}
        </Routes>
      </div>
    </HashRouter>
  );
}

function ScrollHandler() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}
export default App;
