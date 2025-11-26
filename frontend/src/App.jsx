


import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Graph from "./pages/Graph";
import Filter from "./pages/Filter";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  // lazy init from localStorage
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("dailyUser")) || null;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar user={user} setUser={setUser} />

      <div className="flex-1 pt-24">
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/graph" element={<Graph user={user} />} />
          <Route path="/filter" element={<Filter user={user} />} />
          <Route path="/about" element={<About user={user} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/auth" element={<Auth onLogin={setUser} />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;
