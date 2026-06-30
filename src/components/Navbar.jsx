import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import { SiX } from 'react-icons/si';
import logo from '../assets/image/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const linkClass = ({ isActive }) =>
    isActive
      ? "bg-[var(--custom-brown)] text-[var(--custom-cream)] font-bold px-3 py-1 rounded transition-all duration-300"
      : "text-[var(--custom-brown)] hover:text-[var(--custom-brown-hover)] border-b-2 border-transparent hover:border-[var(--custom-brown)] font-semibold px-3 py-1 rounded transition-all duration-300";

  return (
    <nav className="bg-[var(--custom-cream)] shadow-md relative">
      <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo far left */}
          <div className="flex items-center pl-0 sm:pl-4">
            <img
              src={logo}
              alt="MySite Logo"
              className="h-20 sm:h-24 md:h-32 w-auto"
            />
          </div>

          {/* Centered Menu */}
          <div className="hidden md:flex flex-1 justify-center">
            <ul className="flex space-x-8">
              <li><NavLink to="/" className={linkClass}>Home</NavLink></li>
              <li><NavLink to="/about" className={linkClass}>About</NavLink></li>
              <li><NavLink to="/horoscope" className={linkClass}>Horoscope</NavLink></li>
              <li><NavLink to="/services" className={linkClass}>Services</NavLink></li>
              <li><NavLink to="/contact" className={linkClass}>Contact</NavLink></li>
            </ul>
          </div>

          {/* Social icons far right */}
          <div className="hidden md:flex space-x-6 pr-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[var(--custom-brown)] hover:text-[var(--custom-brown-hover)]">
              <FaInstagram size={24} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-[var(--custom-brown)] hover:text-[var(--custom-brown-hover)]">
              <FaFacebookF size={24} />
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-[var(--custom-brown)] hover:text-[var(--custom-brown-hover)]">
              <SiX size={24} />
            </a>
          </div>

          {/* Hamburger Button for Mobile */}
          <div className="flex md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className="text-[var(--custom-brown)] hover:text-[var(--custom-brown-hover)] focus:outline-none"
            >
              {isOpen ? (
                <span className="text-3xl">&#10005;</span> 
              ) : (
                <span className="text-3xl">&#9776;</span> 
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-max-height duration-300 bg-[var(--custom-cream)] shadow-md px-4 ${
          isOpen ? "max-h-96 py-2" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col space-y-2">
          <li><NavLink to="/" className={linkClass} onClick={toggleMenu}>Home</NavLink></li>
          <li><NavLink to="/about" className={linkClass} onClick={toggleMenu}>About</NavLink></li>
          <li><NavLink to="/horoscope" className={linkClass} onClick={toggleMenu}>Horoscope</NavLink></li>
          <li><NavLink to="/services" className={linkClass} onClick={toggleMenu}>Services</NavLink></li>
          <li><NavLink to="/contact" className={linkClass} onClick={toggleMenu}>Contact</NavLink></li>
        </ul>

        {/* Mobile Social Media Icons */}
        <div className="flex justify-center space-x-4 mt-4">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[var(--custom-brown)] hover:text-[var(--custom-brown-hover)]">
            <FaInstagram size={24} />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-[var(--custom-brown)] hover:text-[var(--custom-brown-hover)]">
            <FaFacebookF size={24} />
          </a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-[var(--custom-brown)] hover:text-[var(--custom-brown-hover)]">
            <SiX size={24} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;