import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
} from "react-icons/fa";
import logo from "../assets/eshope.png";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* ===== Logo & Description ===== */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Link to="/" className="flex items-center gap-2">
              <img
                src={logo}
                alt="E-Shope Logo"
                className="h-10 w-auto object-contain cursor-pointer"
              />
              <h2 className="text-white font-semibold text-xl">E-SHOPE</h2>
            </Link>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Your one-stop online shop for the latest trends in fashion,
            electronics, and lifestyle. We deliver quality with speed and care.
          </p>
          <div className="flex items-center gap-4 mt-5">
            <a href="#" className="hover:text-indigo-500 transition">
              <FaFacebookF size={18} />
            </a>
            <a href="#" className="hover:text-indigo-500 transition">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="hover:text-indigo-500 transition">
              <FaTwitter size={18} />
            </a>
          </div>
        </div>

        {/* ===== Shop Links ===== */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Shop</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/shop" className="hover:text-indigo-500 transition">
                All Products
              </Link>
            </li>
            <li>
              <Link to="/men" className="hover:text-indigo-500 transition">
                Men’s Fashion
              </Link>
            </li>
            <li>
              <Link to="/women" className="hover:text-indigo-500 transition">
                Women’s Fashion
              </Link>
            </li>
            <li>
              <Link to="/kids" className="hover:text-indigo-500 transition">
                Kids
              </Link>
            </li>
          </ul>
        </div>

        {/* ===== Customer Service ===== */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">
            Customer Service
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/contact" className="hover:text-indigo-500 transition">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-indigo-500 transition">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/returns" className="hover:text-indigo-500 transition">
                Returns
              </Link>
            </li>
            <li>
              <Link to="/shipping" className="hover:text-indigo-500 transition">
                Shipping Info
              </Link>
            </li>
          </ul>
        </div>

        {/* ===== Newsletter ===== */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">
            Join Our Newsletter
          </h3>
          <p className="text-sm text-gray-400 mb-4">
            Stay updated with exclusive deals and product launches.
          </p>
          <form className="flex items-center bg-gray-800 rounded-full overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-3 py-2 text-sm bg-transparent outline-none text-gray-200"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-sm font-medium transition cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* ===== Divider ===== */}
      <div className="border-t border-gray-700 mt-10 pt-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} E-Shope. All Rights Reserved.
          </p>
          <div className="flex items-center gap-3 text-gray-500">
            <FaCcVisa size={30} />
            <FaCcMastercard size={30} />
            <FaCcPaypal size={30} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
