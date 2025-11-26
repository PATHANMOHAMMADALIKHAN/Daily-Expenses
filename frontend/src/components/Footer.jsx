import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-300 text-slate-700 pt-10 pb-6 mt-12">

      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">

        {/* BRAND */}
        <div>
          <h2 className="text-3xl font-bold tracking-wide text-slate-900">
            Daily<span className="text-teal-600">Expenses</span>
          </h2>
          <p className="text-slate-600 mt-3">
            Track your expenses with clean charts, smart filters, and insights.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-5 mt-5 text-2xl text-slate-800">
            <FaFacebook className="cursor-pointer hover:text-teal-600 transition" />
            <FaInstagram className="cursor-pointer hover:text-teal-600 transition" />
            <FaTwitter className="cursor-pointer hover:text-teal-600 transition" />
            <FaLinkedin className="cursor-pointer hover:text-teal-600 transition" />
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-slate-900">Quick Links</h3>
          <ul className="space-y-2 text-slate-600">
            <li><Link className="hover:text-teal-600 transition" to="/">Home</Link></li>
            <li><Link className="hover:text-teal-600 transition" to="/graph">Graph</Link></li>
            <li><Link className="hover:text-teal-600 transition" to="/filter">Filter</Link></li>
            <li><Link className="hover:text-teal-600 transition" to="/about">About</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-slate-900">Contact</h3>
          <p className="text-slate-600">📍 Hyderabad, India</p>
          <p className="text-slate-600 mt-2">📞 +91 98765 43210</p>
          <p className="text-slate-600 mt-2">📧 support@dailyexpenses.com</p>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-slate-600 mt-10 border-t border-slate-300 pt-4">
        © {new Date().getFullYear()}
        <span className="font-semibold text-slate-900"> DailyExpenses</span> — All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;
