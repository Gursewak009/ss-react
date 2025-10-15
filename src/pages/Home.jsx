import React from "react";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="container text-center">
        <p className="text-gray-700">
          This React + Tailwind app demonstrates routing, modular components, and API integration
          with caching.
        </p>
      </div>
    </>
  );
}
