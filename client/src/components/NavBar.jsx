import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import Dashboard from "./Dashboard";

const NavBar = () => {
  const [dashboardOpen, setDashboardOpen] = useState(false);

  return (
    <>
      <nav className="p-4 shadow-md flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <img
            src={logo}
            alt="Zyra Logo"
            className="h-12 w-auto object-contain"
          />{" "}
          <span className="text-3xl font-bold text-pink-700">Zyra</span>
        </Link>
        <div className="space-x-4">
          <Link to="/" className="text-pink-700 hover:underline">
            Home
          </Link>
          <Link
            to="/about"
            className="text-gray-700 hover:text-pink-600 font-medium"
          >
            About
          </Link>
          <Link
            to="/contacts"
            className="text-gray-700 hover:text-pink-600 font-medium"
          >
            Emergency Contacts
          </Link>

          {/* Dashboard button opens sidebar */}
          <button
            onClick={() => setDashboardOpen(true)}
            className="text-gray-600 hover:underline"
          >
            Dashboard
          </button>
        </div>
      </nav>

      {/* Sliding Dashboard sidebar */}
      <Dashboard
        isOpen={dashboardOpen}
        onClose={() => setDashboardOpen(false)}
      />
    </>
  );
};

export default NavBar;
