import React from "react";
import MenCategory from "../assets/menCategory.jpeg";
import WomenCategory from "../assets/womenCategory.jpeg";
import KidCategory from "../assets/kidsCategory.jpeg";

const CategorySection = () => {
  const categories = [
    { img: MenCategory, title: "Men", alt: "Men Category" },
    { img: WomenCategory, title: "Women", alt: "Women Category" },
    { img: KidCategory, title: "Kids", alt: "Kids Category" },
  ];

  return (
    <div className="bg-white py-14">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={category.img}
                  alt={category.alt}
                  className="w-full h-72 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="py-5 flex flex-col items-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {category.title}
                </h3>
                <button className="bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-2 rounded-full transition-all duration-300 cursor-pointer">
                  View All
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
