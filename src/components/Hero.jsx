import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-white py-12 sm:py-16 lg:py-20 rounded-lg mb-10">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-700 mb-4 leading-snug">
          Welcome to MyNewsApp
        </h1>
        <p className="text-gray-600 sm:text-lg lg:text-xl mb-6">
          Stay informed with the latest headlines across technology, business, sports, and more.
        </p>
        <div className="flex justify-center">
          <Link
            to="/news"
            className="bg-blue-600 text-white px-6 py-3 rounded-md text-sm sm:text-base font-medium hover:bg-blue-700 transition"
          >
            Explore News
          </Link>
        </div>
      </div>
    </section>
  );
}
