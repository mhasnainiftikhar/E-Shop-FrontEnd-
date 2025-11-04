import React from "react";
import {
  FaShippingFast,
  FaHeadset,
  FaUndoAlt,
  FaCreditCard,
  FaLock,
} from "react-icons/fa";

const InfoSection = () => {
  const infoItems = [
    {
      icon: <FaShippingFast className="text-3xl text-red-500" />,
      title: "Free Shipping",
      description: "Get your orders delivered with no extra cost.",
    },
    {
      icon: <FaHeadset className="text-3xl text-red-500" />,
      title: "24/7 Support",
      description: "We’re here to help anytime, day or night.",
    },
    {
      icon: <FaUndoAlt className="text-3xl text-red-500" />,
      title: "Easy Returns",
      description: "Hassle-free returns within 14 days.",
    },
    {
      icon: <FaCreditCard className="text-3xl text-red-500" />,
      title: "Secure Payment",
      description: "Your transactions are encrypted and safe.",
    },
    {
      icon: <FaLock className="text-3xl text-red-500" />,
      title: "100% Safe Checkout",
      description: "Shop with confidence on our secure platform.",
    },
  ];

  return (
    <div className="bg-white py-14 border-t border-gray-100 cursor-pointer">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
        {infoItems.map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-red-200"
          >
            <div className="flex justify-center mb-4">{item.icon}</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoSection;
