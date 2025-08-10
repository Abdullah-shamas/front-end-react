import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);
  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed w-full z-50 bg-black text-white shadow-lg">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <h1 className="text-2xl font-bold">
          <Link to="/" onClick={closeMenu}>GLINT</Link>
        </h1>

        {/* Hamburger icon - always visible */}
        <button
          onClick={toggleMenu}
          className="text-3xl focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* Navigation Menu - shows on toggle */}
      {open && (
        <nav className="bg-black border-t border-gray-700">
          <ul className="flex flex-col gap-6 p-6 text-lg">
            <li>
              <Link to="/" onClick={closeMenu} className="hover:text-green-400">Home</Link>
            </li>
            <li>
              <Link to="/about" onClick={closeMenu} className="hover:text-green-400">About</Link>
            </li>
            <li>
              <Link to="/services" onClick={closeMenu} className="hover:text-green-400">Services</Link>
            </li>
            <li>
              <Link to="/portfolio" onClick={closeMenu} className="hover:text-green-400">Portfolio</Link>
            </li>
            <li>
              <Link to="/contact" onClick={closeMenu} className="hover:text-green-400">Contact</Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
