import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-[#0078ad] text-white pt-10 pb-6">
      <div className="max-w-[1184px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-0 mb-8">
          
          {/* Logo & Brand */}
          <div className="flex flex-col gap-2">
            <img
              src="https://www.jiomart.com/assets/ds2web/images/Jiomart-logo-ds2.0.svg?v=24"
              alt="Logo"
              className="h-8 w-auto"
            />
            <p className="text-sm md:text-base max-w-[200px]">
              Your one-stop shop for all essentials, electronics, fashion, and more!
            </p>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="font-semibold">Shop</h3>
              <a href="#" className="text-sm hover:underline">Products</a>
              <a href="#" className="text-sm hover:underline">Categories</a>
              <a href="#" className="text-sm hover:underline">Deals</a>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-semibold">About</h3>
              <a href="#" className="text-sm hover:underline">Our Story</a>
              <a href="#" className="text-sm hover:underline">Careers</a>
              <a href="#" className="text-sm hover:underline">Blog</a>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-semibold">Support</h3>
              <a href="#" className="text-sm hover:underline">Contact Us</a>
              <a href="#" className="text-sm hover:underline">FAQ</a>
              <a href="#" className="text-sm hover:underline">Returns</a>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-semibold">Follow Us</h3>
              <div className="flex gap-3 mt-2">
                <a href="#" className="hover:text-gray-200"><FaFacebookF /></a>
                <a href="#" className="hover:text-gray-200"><FaTwitter /></a>
                <a href="#" className="hover:text-gray-200"><FaInstagram /></a>
                <a href="#" className="hover:text-gray-200"><FaYoutube /></a>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/30 pt-6">
          <p className="text-sm">Subscribe to our newsletter</p>
          <div className="flex gap-2 w-full sm:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2 rounded-l-md outline-none text-black w-full sm:w-64"
            />
            <button className="bg-white text-[#0078ad] px-4 py-2 rounded-r-md font-semibold hover:bg-gray-200">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-6 text-center text-xs text-white/70">
          &copy; {new Date().getFullYear()} YourStore. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
