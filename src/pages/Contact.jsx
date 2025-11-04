import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-6 py-12">
      {/* ===== Header ===== */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">Contact Us</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We’re here to help! Reach out to us for any inquiries, feedback, or support.
        </p>
      </div>

      {/* ===== Contact Content ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl w-full">
        {/* ===== Contact Form ===== */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Send us a message
          </h2>
          <form className="space-y-5">
            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition duration-200"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* ===== Contact Info ===== */}
        <div className="bg-indigo-600 text-white rounded-2xl p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-2xl" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-gray-200">+92 123 456 7890</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-2xl" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-gray-200">support@eshope.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-2xl" />
              <div>
                <h3 className="font-semibold">Address</h3>
                <p className="text-gray-200">
                  123 E-Shope Street, Karachi, Pakistan
                </p>
              </div>
            </div>
          </div>

          {/* ===== Optional Map Section ===== */}
          <div className="mt-8">
            <iframe
              title="Map"
              className="w-full h-48 rounded-lg border-0"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.013281447859!2d67.0011!3d24.8607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e3a7b71d8e3%3A0xacf635b1168c6db4!2sKarachi!5e0!3m2!1sen!2s!4v1616179784134!5m2!1sen!2s"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
