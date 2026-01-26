"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ShoppingCartIcon,
  Bars3Icon,
  XMarkIcon,
  MagnifyingGlassIcon,
  UserIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import { useCartStore } from "@/store/cart-store";
import { Button } from "./ui/button";

export const Navebar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items } = useCartStore();
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#131921] text-white">
      {/* Top Bar */}
      <div className="max-w-[1500px] mx-auto flex items-center gap-4 py-2 px-4">
        {/* LOGO */}
        <Link
          href="/"
          className="flex items-center p-2 border border-transparent hover:border-white rounded-sm"
        >
          <span className="text-2xl font-bold">Amazon</span>
          <span className="text-sm font-normal pt-2 text-[#febd69]">
            .clone
          </span>
        </Link>

        {/* Deliver to (Desktop) */}
        <div className="hidden lg:flex flex-col p-2 border border-transparent hover:border-white rounded-sm cursor-pointer">
          <span className="text-xs text-gray-400 ml-5">Deliver to</span>
          <div className="flex items-center gap-1">
            <MapPinIcon className="h-4 w-4" />
            <span className="text-sm font-bold">Ethiopia</span>
          </div>
        </div>

        {/* SEARCH BAR (Desktop) */}
        <div className="hidden md:flex flex-grow items-center h-10 rounded-md overflow-hidden bg-white">
          <div className="bg-[#f3f3f3] text-gray-700 px-4 h-full flex items-center text-sm border-r border-gray-300 cursor-pointer hover:bg-gray-200">
            All
          </div>
          <input
            type="text"
            className="flex-grow px-4 text-black focus:outline-none"
            placeholder="Search Amazon.clone"
          />
          <div className="bg-[#febd69] hover:bg-[#f3a847] p-2 cursor-pointer h-full flex items-center px-4">
            <MagnifyingGlassIcon className="h-6 w-6 text-black" />
          </div>
        </div>

        {/* Right Links */}
        <div className="flex items-center gap-1 lg:gap-4 ml-auto">
          {/* Account */}
          <Link
            href="/login"
            className="flex flex-col p-2 border border-transparent hover:border-white rounded-sm"
          >
            <span className="text-xs">Hello, sign in</span>
            <span className="text-sm font-bold flex items-center">
              Account & Lists
            </span>
          </Link>

          {/* Orders */}
          <Link
            href="/orders"
            className="hidden sm:flex flex-col p-2 border border-transparent hover:border-white rounded-sm"
          >
            <span className="text-xs">Returns</span>
            <span className="text-sm font-bold">& Orders</span>
          </Link>

          {/* CART */}
          <Link
            href="/checkout"
            className="relative flex items-end p-2 border border-transparent hover:border-white rounded-sm"
          >
            <div className="relative">
              <ShoppingCartIcon className="h-8 w-8" />
              {totalItems > 0 && (
                <span className="absolute -top-1 right-2 inline-flex items-center justify-center h-5 w-5 text-xs font-bold text-black bg-[#f08804] rounded-full">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </div>
            <span className="text-sm font-bold hidden lg:inline ml-1">
              Cart
            </span>
          </Link>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              className="p-1 hover:bg-gray-800 text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <Bars3Icon className="h-7 w-7" />
            </Button>
          </div>
        </div>
      </div>

      {/* SEARCH BAR (Mobile) */}
      <div className="md:hidden px-4 pb-2">
        <div className="flex items-center h-10 rounded-md overflow-hidden bg-white">
          <input
            type="text"
            className="flex-grow px-4 text-black focus:outline-none"
            placeholder="Search Amazon.clone"
          />
          <div className="bg-[#febd69] p-2 h-full flex items-center px-4">
            <MagnifyingGlassIcon className="h-5 w-5 text-black" />
          </div>
        </div>
      </div>

      {/* Bottom Bar (Desktop Only) */}
      <div className="hidden md:flex bg-[#232f3e] px-4 py-1 gap-4 text-sm font-medium items-center">
        <div className="flex items-center gap-1 p-2 border border-transparent hover:border-white rounded-sm cursor-pointer">
          <Bars3Icon className="h-5 w-5" />
          <span>All</span>
        </div>
        <Link
          href="/products"
          className="p-2 border border-transparent hover:border-white rounded-sm"
        >
          Browse Products
        </Link>
        <span className="p-2 border border-transparent hover:border-white rounded-sm cursor-pointer">
          Customer Service
        </span>
        <span className="p-2 border border-transparent hover:border-white rounded-sm cursor-pointer">
          Registry
        </span>
        <span className="p-2 border border-transparent hover:border-white rounded-sm cursor-pointer">
          Gift Cards
        </span>
        <span className="p-2 border border-transparent hover:border-white rounded-sm cursor-pointer">
          Sell
        </span>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/50">
          <div className="w-4/5 h-full bg-white text-black">
            <div className="bg-[#232f3e] text-white p-4 flex items-center gap-4">
              <UserIcon className="h-6 w-6" />
              <span className="text-lg font-bold">Hello, sign in</span>
              <XMarkIcon
                className="h-6 w-6 ml-auto cursor-pointer"
                onClick={closeMobileMenu}
              />
            </div>
            <div className="py-4 px-6 space-y-4">
              <Link
                href="/"
                className="block text-lg font-medium"
                onClick={closeMobileMenu}
              >
                Home
              </Link>
              <Link
                href="/products"
                className="block text-lg font-medium"
                onClick={closeMobileMenu}
              >
                Products
              </Link>
              <Link
                href="/orders"
                className="block text-lg font-medium"
                onClick={closeMobileMenu}
              >
                Your Orders
              </Link>
              <div className="border-t pt-4">
                <span className="text-lg font-bold">Shop by Department</span>
                <div className="mt-2 space-y-2">
                  <span className="block text-gray-600">Electronics</span>
                  <span className="block text-gray-600">Fashion</span>
                  <span className="block text-gray-600">Home & Kitchen</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
