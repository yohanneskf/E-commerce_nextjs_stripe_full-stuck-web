"use client";
import Link from "next/link";
import { useEffect } from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";

export default function SuccessPage() {
  const { clearCart } = useCartStore();

  useEffect(() => {
    // Clear the cart when the success page is loaded
    clearCart();
  }, [clearCart]);

  return (
    <div className="max-w-xl mx-auto py-20 px-4 sm:px-6 lg:px-8 text-center">
      <CheckCircleIcon className="h-20 w-20 text-green-500 mx-auto mb-6 animate-pulse" />{" "}
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
        Payment Successful! 🎉
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Thank you for your purchase. Your order is being processed and a
        confirmation email will be sent shortly.
      </p>
      <div className="space-y-4 sm:space-y-0 sm:space-x-4">
        <Button
          asChild
          className="w-full sm:w-auto bg-indigo-600 text-white text-lg py-3 hover:bg-indigo-700 transition duration-200 shadow-lg"
        >
          <Link href="/products">Continue Shopping</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="w-full sm:w-auto border-gray-300 text-gray-700 hover:bg-gray-50 transition duration-200"
        >
          <Link href="/">Go back to Home</Link>
        </Button>
      </div>
    </div>
  );
}
