import React from "react";
import {Link} from 'react-router-dom'

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-6 py-12">
      {/* ===== Header ===== */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">About Us</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover who we are, what we believe in, and why we’re passionate
          about bringing you the best shopping experience.
        </p>
      </div>

      {/* ===== About Content ===== */}
      <div className="max-w-4xl bg-white shadow-lg rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Welcome to <span className="text-indigo-600">E-Shope</span>
        </h2>

        <p className="text-gray-600 leading-relaxed mb-4">
          At <strong>E-Shope</strong>, our mission is to make online shopping
          fast, easy, and enjoyable. We’re committed to providing top-quality
          products, seamless checkout experiences, and customer satisfaction.
        </p>

        <p className="text-gray-600 leading-relaxed mb-4">
          Founded with a vision to empower shoppers across Pakistan, we’ve grown
          into a trusted online marketplace offering everything from fashion and
          electronics to home essentials — all in one place.
        </p>

        <p className="text-gray-600 leading-relaxed">
          We believe in quality, trust, and community. Every product you find on
          E-Shope is hand-selected to meet our strict quality standards. Thank
          you for being part of our journey!
        </p>

        <div className="mt-6">
  <Link to="/shop">
    <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-lg transition duration-200 cursor-pointer">
      Explore Our Shop
    </button>
  </Link>
</div>

      </div>

      
      <div className="mt-20 max-w-6xl text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Promise</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-3">
              Quality Products
            </h3>
            <p className="text-gray-600">
              We partner with trusted brands to ensure that every product you
              buy is reliable, durable, and worth your money.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-3">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              We make sure your orders are delivered quickly and safely so you
              can enjoy your purchase without delay.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-3">
              Customer Support
            </h3>
            <p className="text-gray-600">
              Our support team is always ready to help — whether it’s tracking
              your order or answering your product questions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
