import SuburbanLogo from "../assets/SuburbanLogo.png"
import { NavLink } from "react-router-dom"

const Navbar = () => {
  return (
    <div>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-3 flex-shrink-0 relative z-10 bg-transparent">
        {/* Logo */}
        <NavLink to="/">
          <img src={SuburbanLogo} alt="Suburban Logo" className="h-8 w-auto" />
        </NavLink>

        {/* Nav Links */}
        <div className="hidden md:flex items-center space-x-8">
          <NavLink
            to="/why-suburban"
            className={({ isActive }) =>
              `transition-colors font-medium ${
                isActive ? "text-red-400" : "text-white hover:text-gray-300"
              }`
            }
          >
            Why Suburban
          </NavLink>

          <NavLink
            to="/solutions"
            className={({ isActive }) =>
              `transition-colors font-medium ${
                isActive ? "text-red-400" : "text-white hover:text-gray-300"
              }`
            }
          >
            Solutions
          </NavLink>

          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              `transition-colors font-medium ${
                isActive ? "text-red-400" : "text-white hover:text-gray-300"
              }`
            }
          >
            Pricing
          </NavLink>

          <NavLink
            to="/resources"
            className={({ isActive }) =>
              `transition-colors font-medium ${
                isActive ? "text-red-400" : "text-white hover:text-gray-300"
              }`
            }
          >
            Resources
          </NavLink>

          <NavLink
            to="/job_listing"
            className={({ isActive }) =>
              `transition-colors font-medium ${
                isActive ? "text-red-400" : "text-white hover:text-gray-300"
              }`
            }
          >
            Jobs
          </NavLink>
        </div>

        {/* Buttons */}
        <div className="flex items-center space-x-3">
          <button className="border border-white text-white px-6 py-2 rounded-full font-medium transition-colors text-sm hover:bg-white/10">
            Book a demo
          </button>
          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm">
            Try for free
          </button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
