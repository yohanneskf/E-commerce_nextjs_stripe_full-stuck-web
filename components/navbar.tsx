"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ShoppingCartIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useCartStore } from "@/store/cart-store";
import { Button } from "./ui/button";

export const Navebar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items } = useCartStore();
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    // Closes mobile menu if screen size increases past 'md' breakpoint
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Utility to handle closing the mobile menu on link click
  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm ring-1 ring-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-4 sm:px-6 lg:px-8">
        {/* LOGO/BRAND LINK */}
        <Link
          href="/"
          className="text-2xl font-extrabold text-indigo-600 hover:text-indigo-700 transition duration-150"
        >
          My E-commerce Store
        </Link>

        {/* DESKTOP NAVIGATION LINKS */}
        <div className="hidden md:flex items-center space-x-8 text-gray-700">
          <Link
            href="/"
            className="text-base font-medium transition duration-150 hover:text-indigo-600"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-base font-medium transition duration-150 hover:text-indigo-600"
          >
            Products
          </Link>
          <Link
            href="/checkout"
            className="text-base font-medium transition duration-150 hover:text-indigo-600"
          >
            Checkout
          </Link>
        </div>

        {/* UTILITY ICONS (CART & MOBILE MENU TOGGLE) */}
        {/* This div is the key area for alignment and preventing hydration issues */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* CART ICON AND BADGE */}
          <Link
            href="/checkout"
            // Ensures the class is applied consistently
            className="relative p-1.5 rounded-full hover:bg-gray-100 transition duration-150"
          >
            <ShoppingCartIcon className="h-6 w-6 text-gray-700 hover:text-indigo-600" />

            {/* The cart badge is conditionally rendered based on 'totalItems > 0' 
                which is client-side data (from useCartStore).
                This conditional render is a common trigger for hydration issues.
                Since this badge *must* be client-rendered, no modification is needed 
                here besides ensuring the classes are clean.
            */}
            {totalItems > 0 && (
              <span
                className="absolute -top-1 -right-1 inline-flex items-center justify-center 
                             h-5 w-5 text-xs font-bold leading-none text-white bg-red-600 rounded-full 
                             transform translate-x-1/4 -translate-y-1/4"
              >
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>

          {/* MOBILE MENU BUTTON (Visible only on non-desktop screens) */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              className="p-1.5 hover:bg-gray-100 transition duration-150"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <XMarkIcon className="h-6 w-6 text-gray-700" />
              ) : (
                <Bars3Icon className="h-6 w-6 text-gray-700" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition duration-150"
              onClick={closeMobileMenu}
            >
              Home
            </Link>
            <Link
              href="/products"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition duration-150"
              onClick={closeMobileMenu}
            >
              Products
            </Link>
            <Link
              href="/checkout"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition duration-150"
              onClick={closeMobileMenu}
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
