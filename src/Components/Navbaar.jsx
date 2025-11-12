import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbaar = () => {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-purple-800 text-white shadow-lg sticky top-0 z-50 ">
      
      {/* Logo */}
      <img
        src="/logo.png"
        alt="logo"
        className="h-16 w-auto cursor-pointer transition-transform duration-300 hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]"
      />

      {/* Menu Links */}
      <div className="flex items-center gap-10 text-lg font-semibold uppercase">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 underline underline-offset-4" : "hover:text-gray-200"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/explore"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 underline underline-offset-4" : "hover:text-gray-200"
          }
        >
          Explore
        </NavLink>

        <NavLink
          to="/product"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 underline underline-offset-4" : "hover:text-gray-200"
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/gifting"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 underline underline-offset-4" : "hover:text-gray-200"
          }
        >
          Gifting
        </NavLink>

        <NavLink
          to="/cadbury"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 underline underline-offset-4" : "hover:text-gray-200"
          }
        >
          Cadbury FC
        </NavLink>

        
      </div>
    </nav>
  )
}

export default Navbaar
