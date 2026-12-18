"use client";

import { useState } from "react";

export default function ProductSearch() {
  const products = [
    "Laptop",
    "Mobile",
    "Camera",
    "Keyboard",
    "Mouse",
    "Monitor",
  ];

  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Products</h2>

      {filteredProducts.map((product) => (
        <p key={product}>{product}</p>
      ))}
    </div>
  );
}