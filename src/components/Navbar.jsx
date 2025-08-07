"use client";

import { useState, useEffect } from "react";

export default function Navbar({ onSearch, onSort }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    onSearch?.(searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    onSort?.(sortOrder);
  }, [sortOrder]);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow z-10 h-16 flex items-center justify-between px-6">
      {/* Logo / Title */}
      <h1 className="text-xl font-bold text-gray-800">Product Gallery</h1>
    </nav>
  );
}
