// app/product/[id]/page.jsx
"use client";

import { useParams, useRouter } from "next/navigation";
import products from "@/data/products.json";

export default function ProductDetails() {
  const { id } = useParams();
  const router = useRouter();

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <div className="p-6 text-center text-xl">Product not found.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded">
      <button
        onClick={() => router.back()}
        className="mb-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-sm rounded"
      >
        ← Back
      </button>

      <img
        src={product.url}
        alt={product.title}
        className="w-full h-80 object-cover rounded mb-6"
      />
      <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
      <p className="text-gray-700">{product.longDescription}</p>
    </div>
  );
}
