"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative bg-cover bg-center h-screen flex items-center justify-center text-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1950&q=80')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50" />

      {/* Hero content */}
      <div className="relative z-10 text-white max-w-2xl">
        <h1 className="text-5xl font-bold mb-4">Find Your Dream Home</h1>
        <p className="text-lg text-gray-200 mb-8">
          Discover premium properties crafted to match your lifestyle and
          budget.
        </p>
        <Link
          href="/properties"
          className="inline-block px-8 py-3 bg-blue-600 text-white text-lg rounded-xl hover:bg-blue-700 transition"
        >
          Browse Properties
        </Link>
      </div>
    </section>
  );
}
