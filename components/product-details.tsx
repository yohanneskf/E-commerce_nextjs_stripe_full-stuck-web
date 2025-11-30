"use client";
import Stripe from "stripe";
import Image from "next/image";
import { Button } from "./ui/button";
import { useCartStore } from "@/store/cart-store";

interface props {
  product: Stripe.Product;
}

export const ProductDetiles = ({ product }: props) => {
  const { items, addItem, removeItem } = useCartStore();
  const price = product.default_price as Stripe.Price;
  const cartItem = items.find((item) => item.Id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;
  const onAddItem = () => {
    addItem({
      Id: product.id,
      name: product.name,
      price: price.unit_amount ? price.unit_amount / 100 : 0,
      quantity: 1,
      imageUrl: product.images[0] || null,
    });
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 p-4 sm:p-6 lg:p-8">
      <div className="relative w-full overflow-hidden rounded-xl shadow-2xl bg-gray-100">
        <div className="h-96 w-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={400}
            height={400}
            className="h-full w-full object-cover rounded-xl"
          />
        </div>
      </div>

      <div className="space-y-6">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          {product.name}
        </h1>

        {product.description && (
          <p className="text-lg text-gray-600 leading-relaxed pt-2 border-t border-gray-200">
            {product.description}
          </p>
        )}

        {price && price.unit_amount && (
          <p className="text-3xl font-bold text-indigo-600 pt-4">
            ${(price.unit_amount / 100).toFixed(2)}
          </p>
        )}

        <div className="flex items-center space-x-4 pt-6">
          <span className="text-lg font-medium text-gray-700">Quantity:</span>

          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
            <Button
              className="h-10 w-10 p-0 rounded-none bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
              onClick={() => removeItem(product.id)}
            >
              -
            </Button>

            <span className="px-4 py-2 text-lg font-semibold text-gray-900">
              {quantity}
            </span>

            <Button
              className="h-10 w-10 p-0 rounded-none bg-indigo-600 text-white hover:bg-indigo-700 transition"
              onClick={onAddItem}
            >
              +
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
