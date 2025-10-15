import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react"; // lightweight icons

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/news", label: "News" },
    { path: "/contact", label: "Contact" },
  ];

  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-md text-base font-medium transition-colors ${
      isActive
        ? "bg-blue-100 text-blue-600"
        : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
    }`;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-20">
      <div className="container mx-auto flex justify-between items-center py-3 px-4 md:px-6">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">MyNewsApp</h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-4">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClass} end>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-700 rounded hover:bg-gray-100 focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-white shadow-inner">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={linkClass}
              end
              onClick={() => setIsOpen(false)} // close menu on click
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
