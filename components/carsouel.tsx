"use client";
import { useEffect, useState } from "react";
import Stripe from "stripe";
import { Card, CardContent, CardTitle } from "./ui/card";
import Link from "next/link";
import Image from "next/image";

interface props {
  products: Stripe.Product[];
}

export const Carousel = ({ products }: props) => {
  const [current, setCurrent] = useState<number>(0);

  useEffect(() => {
    if (products.length === 0) return;

    const interval = setInterval(() => {
      setCurrent((prevCurrent) => (prevCurrent + 1) % products.length);
    }, 1000);

    return () => clearInterval(interval);
  }, [products.length]);

  if (products.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        No products available for carousel.
      </div>
    );
  }

  const currentProduct = products[current];
  const price = currentProduct.default_price as Stripe.Price;

  return (
    <Link href={`/products/${currentProduct.id}`} className="block">
      <Card className="relative overflow-hidden rounded-xl shadow-2xl transition-all duration-300 hover:shadow-indigo-400/50">
        <div className="relative h-96 w-full">
          <Image
            src={currentProduct.images[0]}
            alt={currentProduct.name}
            key={currentProduct.id}
            fill
            className="object-cover animate-fadeIn duration-700"
          />
        </div>

        <CardContent
          className="absolute bottom-0 w-full p-6 
                                flex flex-col items-center text-center 
                                bg-gradient-to-t from-black/80 to-transparent"
        >
          <CardTitle className="text-3xl font-extrabold text-white mb-2">
            {currentProduct.name}
          </CardTitle>

          {price && price.unit_amount && (
            <p className="text-2xl font-bold text-indigo-400">
              ${(price.unit_amount / 100).toFixed(2)}
            </p>
          )}
        </CardContent>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setCurrent(index);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === current
                  ? "bg-indigo-400 w-6"
                  : "bg-gray-400 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </Card>
    </Link>
  );
};
