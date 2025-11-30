"use client";
import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { checkoutAction } from "./chackout-action";

export default function CheckoutPage() {
  const { addItem, removeItem, items } = useCartStore();

  const total = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  // Check for empty cart (No CSS changes here, it's already polished)
  if (total === 0 || items.length === 0) {
    return (
      <div className="text-center py-20 px-4">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
          🛒 Your Cart is Empty
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Please add some products to your cart before proceeding to checkout.
        </p>
        <Button
          asChild
          className="bg-indigo-600 hover:bg-indigo-700 transition duration-200 shadow-md hover:shadow-lg focus:ring-4 focus:ring-indigo-300 focus:ring-offset-2" // MODIFICATION: Added focus ring for accessibility
        >
          <Link href="/products">Go to Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-8 border-b-2 border-indigo-600 inline-block pb-1">
        Checkout
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 border-b pb-3">
            Shopping Cart ({totalItems} items){" "}
          </h2>

          <ul className="space-y-6 divide-y divide-gray-200">
            {items.map((item) => (
              <li
                key={item.Id}
                className="md:flex inline justify-between items-center pt-6 first:pt-0 hover:bg-gray-50 transition duration-150 rounded-lg p-2 -mx-2 hover:shadow-sm"
              >
                <div className="flex items-center space-x-4 min-w-0">
                  <div className="flex flex-col truncate">
                    <span className="text-lg font-semibold text-gray-900 block hover:text-indigo-600 transition truncate">
                      {item.name}
                    </span>
                    <span className="text-sm text-gray-500">
                      Unit Price:
                      <span className="font-medium">
                        ${item.price.toFixed(2)}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-8 flex-shrink-0 mt-2 md:mt-0">
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500">
                    <Button
                      className="h-9 w-9 p-0 rounded-none bg-gray-100 text-gray-700 hover:bg-gray-200 transition focus:z-10 focus:ring-2 focus:ring-indigo-500" // MODIFICATION: Added focus ring to individual button
                      onClick={() => removeItem(item.Id)}
                    >
                      -
                    </Button>
                    <span className="px-4 py-1 text-md font-medium text-gray-900">
                      {item.quantity}
                    </span>
                    <Button
                      className="h-9 w-9 p-0 rounded-none bg-indigo-600 text-white hover:bg-indigo-700 transition focus:z-10 focus:ring-2 focus:ring-indigo-500" // MODIFICATION: Added focus ring to individual button
                      onClick={() =>
                        addItem({
                          ...item,
                          quantity: 1,
                        })
                      }
                    >
                      +
                    </Button>
                  </div>

                  <span className="text-lg font-bold text-gray-900 w-24 text-right">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-1">
          <Card className="shadow-2xl rounded-xl border-gray-100 sticky top-20">
            <CardHeader className="bg-indigo-50 border-b border-indigo-100 rounded-t-xl">
              <CardTitle className="text-xl font-extrabold text-indigo-700">
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalItems} items):</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 border-b border-gray-100 pb-3">
                <span>Shipping:</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>

              <div className="flex justify-between font-extrabold text-2xl text-gray-900 pt-3">
                <span>Order Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <form action={checkoutAction}>
                <input
                  type="hidden"
                  name="items"
                  value={JSON.stringify(items)}
                />
                <Button
                  className="w-full mt-6 bg-green-600 text-white text-lg py-3 h-auto hover:bg-green-700 transition-colors duration-200 rounded-lg shadow-lg focus:ring-4 focus:ring-green-300 focus:ring-offset-2"
                  type="submit"
                >
                  Proceed to Payment
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
