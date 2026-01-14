import React from 'react'
import { FiMenu, FiSearch, FiShoppingCart } from "react-icons/fi";
import { Link } from 'react-router-dom';
import useCartStore from "../store/cartStore";

function Navbar() {
  const totalItems = useCartStore((state) => state.totalItems());

  return (
    <nav className="bg-[#0078ad] shadow sticky top-0 z-50">
      <div className="flex items-center justify-between px-3 sm:px-5 md:px-8 py-3">

        {/* Logo (Desktop only) */}
        <div className="hidden md:block shrink-0">
          <Link to="/">
            <img
              src="https://www.jiomart.com/assets/ds2web/images/Jiomart-logo-ds2.0.svg?v=24"
              alt="logo"
              className="cursor-pointer"
            />
          </Link>
        </div>

        {/* Search Bar */}
        <div
          className="
            flex items-center bg-[#0c5273] rounded-full
            flex-1
            px-3 py-1.5
            sm:flex-none sm:w-[420px]
            md:w-[580px]
            mx-2 sm:mx-4
          "
        >
          <FiSearch size={18} className="text-white" />
          <input
            type="text"
            placeholder="Search in JioMart"
            className="
              bg-transparent pl-2 w-full text-white outline-none
              placeholder-white text-sm sm:text-base
            "
          />
          <FiMenu size={18} className="text-white cursor-pointer ml-2" />
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link to="/cart" className="relative">

          <FiShoppingCart
            className="text-white cursor-pointer"
            size={20}
            
          />
          {totalItems > 0 && (
    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
      {totalItems}
    </span>
  )}
        </Link>
          <Link to="/login">
            <div className="flex items-center gap-1 sm:gap-2 text-white cursor-pointer">
              <img
                src="https://www.jiomart.com/assets/ds2web/jds-icons/new-ds2-profile-icon.svg"
                alt="Profile"
                className="h-5 w-5 sm:h-6 sm:w-6"
              />

              {/* Text hidden only on very small screens */}
              <span className="hidden sm:block text-sm md:text-base font-medium">
                Sign In
              </span>
            </div>
          </Link>

        </div>

      </div>
    </nav>
  )
}

export default Navbar;
