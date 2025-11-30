"use client";
import Stripe from "stripe";
import { ProductCard } from "./product-card";
import { useState } from "react";

interface props {
  products: Stripe.Product[];
}

export const ProductList = ({ products }: props) => {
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
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8 flex justify-center">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-xl rounded-lg border border-gray-300 px-5 py-3 
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                     transition duration-200 shadow-md"
        />
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {filteredProducts.map((product, key) => {
          return (
            <li key={key}>
              <ProductCard product={product} />
            </li>
          );
        })}
      </ul>
    </div>
  );
};
