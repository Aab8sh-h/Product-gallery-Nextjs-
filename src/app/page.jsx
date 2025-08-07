"use client";

import { useState } from "react";
import Link from "next/link";
import products from "@/data/products.json";

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="pt-20 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow rounded-md overflow-hidden hover:shadow-md transition"
          >
            <img
              src={product.url}
              alt={product.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-800">
                {product.title}
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                {product.description}
              </p>

              <Link href={`/product/${product.id}`}>
                <button className="mt-4 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700">
                  View
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
