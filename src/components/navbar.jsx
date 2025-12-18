import { Link } from "react-router-dom";

import React, { useState } from "react";

function Navbar() {
    
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-green-500 shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        {/* Desktop Menu */}

        <ul className="hidden md:flex space-x-8 py-4 text-white">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/About">About</Link></li>
          <li><Link to="/services">Services</Link></li>
        </ul>

        {/* Mobile Button Container */}
        <div className="md:hidden flex items-center justify-between py-4">
          <button
            className="outline-none mobile-menu-button"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24" // Crucial for SVG visibility
              xmlns="www.w3.org"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu List */}
        <div className={`${isOpen ? "block" : "hidden"} md:hidden pb-4 text-white`}>
          <ul className="flex flex-col space-y-2">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/About">About</Link></li>
            <li><Link to="/services">Services</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
