
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    // remove user + helper key
    localStorage.removeItem("dailyUser");
    localStorage.removeItem("loggedInMobile");
    setUser(null);
    nav("/auth");
  };

  return (
    <nav className="fixed top-0 left-0 w-full shadow-md bg-teal-500 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-white text-2xl font-bold tracking-wide drop-shadow-md">
          Daily<span className="text-yellow-300">Expenses</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-white text-lg font-medium">
          <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link to="/graph" className="hover:text-yellow-300 transition">Graph</Link>
          <Link to="/filter" className="hover:text-yellow-300 transition">Filter</Link>
          <Link to="/about" className="hover:text-yellow-300 transition">About</Link>

          {user ? (
            <button
              onClick={handleLogout}
              className="bg-white text-teal-600 px-6 py-2 rounded-full shadow hover:bg-yellow-300 hover:text-black transition"
            >
              Logout
            </button>
          ) : (
            <Link to="/auth">
              <button className="bg-white text-teal-600 px-6 py-2 rounded-full shadow hover:bg-yellow-300 hover:text-black transition">
                Login
              </button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-white text-3xl" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden bg-white shadow-xl rounded-b-xl overflow-hidden transition-all duration-500 ${open ? "max-h-96" : "max-h-0"}`}>
        <div className="flex flex-col text-gray-800 text-lg font-medium py-4 px-6 space-y-4">
          <Link onClick={() => setOpen(false)} to="/">Home</Link>
          <Link onClick={() => setOpen(false)} to="/graph">Graph</Link>
          <Link onClick={() => setOpen(false)} to="/filter">Filter</Link>
          <Link onClick={() => setOpen(false)} to="/about">About</Link>

          {user ? (
            <button onClick={() => { setOpen(false); handleLogout(); }} className="w-full bg-teal-600 text-white py-2 rounded-full shadow hover:bg-teal-700 transition">
              Logout
            </button>
          ) : (
            <Link onClick={() => setOpen(false)} to="/auth">
              <button className="w-full bg-teal-600 text-white py-2 rounded-full shadow hover:bg-teal-700 transition">
                Login
              </button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
