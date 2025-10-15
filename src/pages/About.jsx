import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-blue-700">
        About Us
      </h2>

      <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
        We build lightweight, educational React applications that demonstrate clean architecture,
        modular components, and seamless API integration. Our goal is to help developers learn by
        example and create apps that are both functional and maintainable.
      </p>

      <div className="mt-6">
        <h3 className="text-2xl sm:text-3xl font-semibold text-blue-600 mb-4">
          Connect With Us
        </h3>
        <div className="flex justify-center gap-4">
          <a
            href="#"
            className="text-white bg-blue-600 hover:bg-blue-700 p-3 rounded-full transition"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
          <a
            href="#"
            className="text-white bg-blue-400 hover:bg-blue-500 p-3 rounded-full transition"
            aria-label="Twitter"
          >
            <FaTwitter />
          </a>
          <a
            href="#"
            className="text-white bg-pink-500 hover:bg-pink-600 p-3 rounded-full transition"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            href="#"
            className="text-white bg-blue-700 hover:bg-blue-800 p-3 rounded-full transition"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </div>
  );
}
