"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const AuthNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">
          My<span className="text-gray-800">App</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium items-center">
          <li>
            <a href="/dashboard" className="hover:text-blue-600 transition">
              Dashboard
            </a>
          </li>
          <li>
            <a href="/profile" className="hover:text-blue-600 transition">
              Profile
            </a>
          </li>
          <li>
            <a href="/settings" className="hover:text-blue-600 transition">
              Settings
            </a>
          </li>
          <li>
            <button
              onClick={() => alert("Logout clicked")}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Logout
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-700 hover:text-blue-600"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <ul className="flex flex-col items-center py-4 space-y-4 font-medium text-gray-700">
            <li>
              <a
                href="/dashboard"
                className="hover:text-blue-600 transition"
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </a>
            </li>
            <li>
              <a
                href="/profile"
                className="hover:text-blue-600 transition"
                onClick={() => setIsOpen(false)}
              >
                Profile
              </a>
            </li>
            <li>
              <a
                href="/settings"
                className="hover:text-blue-600 transition"
                onClick={() => setIsOpen(false)}
              >
                Settings
              </a>
            </li>
            <li>
              <button
                onClick={() => alert("Logout clicked")}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default AuthNavbar;
