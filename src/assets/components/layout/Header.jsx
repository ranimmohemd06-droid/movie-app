import React from 'react'
import { Link, NavLink } from 'react-router'
import { useTheme } from '../../../hooks/useTheme'

const Header = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="flex justify-between items-center px-8 py-5 bg-black text-white shadow-lg">

      <Link to="/" className="text-2xl font-bold text-red-600">
        🎬 MovieApp
      </Link>

      <nav className="flex gap-6">
        <NavLink to="/" className="hover:text-red-500">
          Home
        </NavLink>

        <NavLink to="/movie" className="hover:text-red-500">
          Movies
        </NavLink>
      </nav>

      <button
        onClick={toggleTheme}
        className="bg-gray-800 px-3 py-2 rounded-lg hover:bg-gray-700"
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>

    </header>
  )
}

export default Header