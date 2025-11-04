import React from "react";
import brand1 from "../assets/brands/brand1.png";
import brand2 from "../assets/brands/brand2.png";
import brand3 from "../assets/brands/brand3.png";
import brand4 from "../assets/brands/brand4.png";
import brand5 from "../assets/brands/brand5.png";
import brand6 from "../assets/brands/brand6.png";
import brand7 from "../assets/brands/brand7.png";
import brand8 from "../assets/brands/brand8.png";
import brand9 from "../assets/brands/brand9.png";
import brand10 from "../assets/brands/brand10.png";

const BrandSection = () => {
  const brands = [
    brand1,
    brand2,
    brand3,
    brand4,
    brand5,
    brand6,
    brand7,
    brand8,
    brand9,
    brand10,
    brand1,
    brand2,
    brand3,
    brand4,
    brand5,
  ];

  return (
    <section className="bg-gray-50 py-10 overflow-hidden mb-10 mt-10">
      <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-800 mb-8">
        Trusted by Leading Brands
      </h2>

      <div className="relative w-full overflow-hidden">
        <div className="flex gap-12 animate-marquee">
          {brands.map((brand, index) => (
            <img
              key={index}
              src={brand}
              alt={`Brand ${index}`}
              className="h-12 w-auto object-contain opacity-70 hover:opacity-100 transition"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
