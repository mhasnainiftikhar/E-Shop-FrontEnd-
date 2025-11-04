import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/eshope.png";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import LoginModal from "./LoginModal";
import {setSearchTerm} from '../redux/productSlice'

const Navbar = () => {
  const products = useSelector((state) => state.cart.products);
  const [showLogin, setShowLogin] = useState(false);
  const [search,setSearch]=useState()
  const dispatch=useDispatch()
  const navigate=useNavigate()

  const handleSearch=(e)=>{
    e.preventDefault()
    dispatch(setSearchTerm(search))
    navigate('filter-data')

  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
    
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
      
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="E-Shope Logo"
              className="h-10 w-auto object-contain cursor-pointer"
            />
          </Link>
        </div>

      
        <div className="flex-1 max-w-lg mx-6 hidden sm:block">
          <form className="flex items-center bg-gray-100 rounded-full shadow-inner overflow-hidden"
          onSubmit={handleSearch}>
            <input
            onChange={(e)=>setSearch(e.target.value)}
              type="text"
              placeholder="Search Product..."
              className="flex-1 px-4 py-2 bg-transparent outline-none text-gray-700"
            />
            <button
              type="submit"
              className="px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center transition cursor-pointer"
            >
              <FaSearch />
            </button>
          </form>
        </div>

       
        <div className="flex items-center gap-4">
        
          <Link
            to="/cart"
            className="relative text-gray-700 hover:text-indigo-600 transition"
          >
            <FaShoppingCart className="text-2xl" />
            {products.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                {products.length}
              </span>
            )}
          </Link>

          
          <button
            onClick={() => setShowLogin(true)}
            className="hidden md:block text-gray-700 hover:text-indigo-600 font-medium transition"
          >
            Login | Register
          </button>

          
          <button
            onClick={() => setShowLogin(true)}
            className="block md:hidden text-gray-700 hover:text-indigo-600 transition cursor-pointer"
          >
            <FaUser className="text-2xl" />
          </button>
        </div>
      </div>

    
      <div className="flex items-center justify-center space-x-10 py-4 border-t border-gray-100">
        {["Home", "Shop", "Contact", "About"].map((item, idx) => (
          <Link
            key={idx}
            to={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
            className="text-gray-700 font-medium hover:text-indigo-600 transition-colors duration-200 relative group"
          >
            {item}
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        ))}
      </div>

      
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </nav>
  );
};

export default Navbar;
