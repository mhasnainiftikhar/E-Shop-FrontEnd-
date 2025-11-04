import React from "react";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

const Filter = () => {
  // ✅ Fixed selector to match your store key
  const filterProducts = useSelector((state) => state.product.filterData);
  const searchTerm = useSelector((state) => state.product.searchTerm);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 md:px-20">
      {/* ===== Header ===== */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-semibold text-gray-800">
          {searchTerm
            ? `Search Results for "${searchTerm}"`
            : "Filtered Products"}
        </h2>
        <p className="text-gray-500 mt-2">
          {filterProducts?.length > 0
            ? `Found ${filterProducts.length} product${
                filterProducts.length > 1 ? "s" : ""
              }`
            : "No products match your filter."}
        </p>
      </div>

      {/* ===== Product Grid ===== */}
      {filterProducts && filterProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filterProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center mt-20">
          <img
            src="https://cdn-icons-png.flaticon.com/512/7486/7486760.png"
            alt="No products found"
            className="w-32 h-32 mb-6 opacity-70"
          />
          <h3 className="text-xl font-semibold text-gray-700">
            No Products Found
          </h3>
          <p className="text-gray-500 mt-2">
            Try searching for something else or check back later.
          </p>
        </div>
      )}
    </div>
  );
};

export default Filter;
