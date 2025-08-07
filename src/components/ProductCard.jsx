// src/components/Navbar.jsx
"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link
          href="/"
          className="text-xl font-semibold text-gray-800 hover:text-blue-600"
        >
          Product Gallery
        </Link>
        <div className="space-x-4">
          <Link href="/products" className="text-gray-600 hover:text-blue-600">
            All Products
          </Link>
          {/* Add more links here if needed */}
        </div>
      </div>
    </nav>
  );
}
