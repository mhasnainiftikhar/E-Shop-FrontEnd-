import React, { useEffect } from "react";
import { Categories, mockData } from "../assets/mockData";
import Heroimage from "../assets/heroimage.jpg";
import InfoSection from "../components/InfoSection";
import CategorySection from "../components/CategorySection";
import { setProducts } from "../redux/productSlice";
import { useDispatch, useSelector } from "react-redux";
import BrandSection from "../components/BrandSection";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.products);

  useEffect(() => {
    dispatch(setProducts(mockData));
  }, [dispatch]);

  return (
    <div className="w-full">
      {/* ===== Categories Section ===== */}
      <div className="bg-gray-50 py-14">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            SHOP BY CATEGORIES
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 text-center">
            {Categories.map((category, index) => (
              <li
                key={index}
                className="bg-white border border-gray-200 hover:border-indigo-500 text-gray-700 font-medium py-4 rounded-lg cursor-pointer transition shadow-sm hover:shadow-md hover:-translate-y-1"
              >
                {category}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ===== Hero Section ===== */}
      <div className="relative w-full h-[500px]">
        <img
          src={Heroimage}
          alt="Hero"
          className="w-full h-full object-cover rounded-none shadow-md"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white px-6">
          <p className="text-lg md:text-xl font-light tracking-wide mb-2">
            Shopping With e-Shop
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            WELCOME TO E-SHOP
          </h2>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-full transition cursor-pointer">
            SHOP NOW
          </button>
        </div>
      </div>

      {/* ===== Info Section ===== */}
      <InfoSection />

      {/* ===== Category Section (Custom Component) ===== */}
      <CategorySection />

      {/* ===== Top Products Section ===== */}
      <div className="bg-indigo-50 py-14">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
      TOP PRODUCTS
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {products.slice(0, 10).map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </div>
</div>

      <BrandSection/>
    </div>
  );
};

export default Home;
