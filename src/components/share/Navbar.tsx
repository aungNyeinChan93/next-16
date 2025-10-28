"use client";

import React, { useState } from "react";
import { Menu, X, House, User, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const navlinks = [
  { name: "home", path: "/", icon: <House /> },
  { name: "profile", path: "/profile", icon: <User /> },
  { name: "setting", path: "/setting", icon: <Settings /> },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md  w-full top-0 left-0 z-50 ">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <div className="text-2xl font-bold text-blue-600">
          My<span className="text-gray-800">App</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          {navlinks?.map((l) => (
            <Link
              href={`${l.path}`}
              key={l.name}
              className={` ${
                pathname == l.path ? "text-indigo-00" : null
              } hover:text-red-600 transition capitalize tracking-wider `}
            >
              {l.name}
            </Link>
          ))}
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
              <a href="#" className="hover:text-blue-600 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600 transition">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600 transition">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
