"use client";
import { ProductCard } from "./product-card";
import { useState } from "react";

interface ProductListProps {
  products: {
    id: string;
    name: string;
    description: string;
    price: string | number;
    image: string;
    rating: number;
    numReviews: number;
  }[];
}

export const ProductList = ({ products }: ProductListProps) => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const filteredProducts = products.filter((product) => {
    const nameMatch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const descriptionMatch = product.description
      ? product.description.toLowerCase().includes(searchTerm.toLowerCase())
      : false;
    return nameMatch || descriptionMatch;
  });

  return (
    <div className="bg-white p-6 rounded-sm shadow-sm">
      <div className="mb-6 flex items-center justify-between border-b pb-4">
        <h1 className="text-2xl font-bold">Results</h1>
        <div className="relative w-full max-w-sm">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#007185] text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
