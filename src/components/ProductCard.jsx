import React from "react";
import { FaPlus, FaStar } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(addToCart(product));

    // Modern success toast
    toast.success(`${product.name} added to cart!`, {
      icon: "🛒",
      style: {
        borderRadius: "8px",
        background: "#1cb026ff",
        color: "#fff",
      },
    });
  };

  return (
    <div
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 overflow-hidden border border-gray-100 cursor-pointer"
    >
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-gray-800 font-semibold text-lg mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-indigo-600 font-bold text-lg mb-2">
          ${product.price}
        </p>
        <div className="flex items-center gap-1 text-yellow-400 mb-4">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} />
          ))}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition"
        >
          <FaPlus className="text-sm" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
