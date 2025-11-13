import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react"; // for hamburger icons

const Navbaar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-purple-800 text-white shadow-lg sticky top-0 z-50">
      {/* Logo */}
      <img
        src="/logo.png"
        alt="logo"
        className="h-14 w-auto cursor-pointer transition-transform duration-300 hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]"
      />

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-10 text-lg font-semibold uppercase">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 underline underline-offset-4"
              : "hover:text-gray-200"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/explore"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 underline underline-offset-4"
              : "hover:text-gray-200"
          }
        >
          Explore
        </NavLink>

        <NavLink
          to="/product"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 underline underline-offset-4"
              : "hover:text-gray-200"
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/gifting"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 underline underline-offset-4"
              : "hover:text-gray-200"
          }
        >
          Gifting
        </NavLink>

        <NavLink
          to="/cadbury"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 underline underline-offset-4"
              : "hover:text-gray-200"
          }
        >
          Cadbury FC
        </NavLink>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={30} /> : <Menu size={30} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-20 left-0 w-full bg-purple-900 flex flex-col items-center gap-6 py-6 text-lg font-semibold uppercase shadow-lg md:hidden transition-all duration-300">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-yellow-300 underline underline-offset-4"
                : "hover:text-gray-200"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/explore"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-yellow-300 underline underline-offset-4"
                : "hover:text-gray-200"
            }
          >
            Explore
          </NavLink>

          <NavLink
            to="/product"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-yellow-300 underline underline-offset-4"
                : "hover:text-gray-200"
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/gifting"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-yellow-300 underline underline-offset-4"
                : "hover:text-gray-200"
            }
          >
            Gifting
          </NavLink>

          <NavLink
            to="/cadbury"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-yellow-300 underline underline-offset-4"
                : "hover:text-gray-200"
            }
          >
            Cadbury FC
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbaar;
