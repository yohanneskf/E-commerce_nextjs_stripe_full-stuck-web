"use client";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useState, useEffect } from "react";
import Image from "next/image";

const heroImages = [
  "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_45M_v2_1x._CB432458380_.jpg",
  "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_Computers_1x._CB432469748_.jpg",
  "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_Toys_en_US_1x._CB432458600_.jpg",
];

export const AmazonHero = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[600px] overflow-hidden">
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#eaeded] to-transparent h-full" />

      <div
        className="flex transition-transform duration-500 ease-out h-full"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {heroImages.map((src, i) => (
          <div key={i} className="min-w-full h-full relative">
            <Image
              src={src}
              alt={`Hero ${i}`}
              fill
              priority={i === 0}
              className="object-cover object-top"
            />
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-0 top-0 bottom-0 z-20 px-4 hover:border-2 border-white focus:outline-none"
      >
        <ChevronLeftIcon className="h-12 w-12 text-black/70" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-0 top-0 bottom-0 z-20 px-4 hover:border-2 border-white focus:outline-none"
      >
        <ChevronRightIcon className="h-12 w-12 text-black/70" />
      </button>
    </div>
  );
};
