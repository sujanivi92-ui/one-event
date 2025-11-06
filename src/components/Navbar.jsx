import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png"; // ✅ replace with your "One Event" logo image

const Navbar = () => {
  const links = [
    { name: "Home", path: "/" },
    { name: "Venue", path: "/venue" },
    { name: "Supplier", path: "/supplier" },
    { name: "Media", path: "/media" },
    { name: "About", path: "/about" },
    { name: "Contact Us", path: "/contact" },
    { name: "Login", path: "/login" },
    { name: "Sign Up", path: "/signup" },
  ];

  return (
    <header className="w-full bg-white border-b border-gray-200 shadow-sm fixed top-0 left-0 z-50">
      <nav className="max-w-7xl mx-auto flex justify-between items-end px-8 py-3">
        {/* ✅ Logo */}
        <div className="flex items-center space-x-2 select-none">
          <img src={logo} alt="One Event Logo" className="h-24 w-full" />
        </div>

        {/* ✅ Navigation Links */}
        <ul className="hidden md:flex space-x-10 text-[15px] font-medium">
          {links.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-black font-semibold border-b-2 border-[#1A1363] pb-1"
                    : "text-[#000000] hover:text-[#1A1363] transition-all duration-200"
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* ✅ Mobile Hamburger (optional for later) */}
        <button className="md:hidden text-[#1A1363]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            className="w-7 h-7"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
