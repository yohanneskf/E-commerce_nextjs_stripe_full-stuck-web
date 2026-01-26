"use client";
import Image from "next/image";
import { Button } from "./ui/button";
import { useCartStore } from "@/store/cart-store";

interface ProductDetailsProps {
  product: {
    id: string;
    name: string;
    description: string;
    price: string | number;
    image: string;
    rating: number;
    numReviews: number;
  };
}

export const ProductDetails = ({ product }: ProductDetailsProps) => {
  const { items, addItem, removeItem } = useCartStore();
  const cartItem = items.find((item) => item.Id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const onAddItem = () => {
    addItem({
      Id: product.id,
      name: product.name,
      price: Number(product.price),
      quantity: 1,
      imageUrl: product.image,
    });
  };

  return (
    <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 bg-white shadow-sm mt-4">
      {/* Images Column */}
      <div className="lg:col-span-5 flex justify-center bg-[#f8f8f8] p-10 rounded-sm">
        <div className="relative w-full aspect-square">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain"
          />
        </div>
      </div>

      {/* Info Column */}
      <div className="lg:col-span-4 space-y-4">
        <h1 className="text-2xl font-medium text-gray-900 border-b pb-2">
          {product.name}
        </h1>

        <div className="flex items-center gap-1">
          <span className="text-sm font-bold text-[#007185]">
            {product.rating} out of 5 stars
          </span>
          <div className="flex text-orange-400 text-xs">
            {"★".repeat(Math.round(product.rating))}
            {"☆".repeat(5 - Math.round(product.rating))}
          </div>
          <span className="text-sm text-[#007185] ml-1">
            {product.numReviews} ratings
          </span>
        </div>

        <div className="border-b pb-4">
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-medium mt-1">$</span>
            <span className="text-3xl font-medium">
              {Math.floor(Number(product.price))}
            </span>
            <span className="text-sm font-medium">
              {(Number(product.price) % 1).toFixed(2).split(".")[1]}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">Inclusive of all taxes</p>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-sm text-gray-700">About this item</h3>
          <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
            {product.description}
          </p>
        </div>
      </div>

      {/* Buy Box Column */}
      <div className="lg:col-span-3">
        <div className="border border-gray-300 rounded-lg p-4 space-y-4">
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-medium mt-1">$</span>
            <span className="text-2xl font-medium">
              {Number(product.price).toFixed(2)}
            </span>
          </div>

          <div className="text-sm space-y-1">
            <p className="text-[#007600] font-medium">In Stock</p>
            <p className="text-gray-600">Ships from Amazon.clone</p>
            <p className="text-gray-600">Sold by Amazon.clone</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-2 border rounded-md">
              <span className="text-sm">Quantity:</span>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => removeItem(product.id)}
                  className="text-xl font-bold"
                >
                  -
                </button>
                <span className="font-bold">{quantity}</span>
                <button onClick={onAddItem} className="text-xl font-bold">
                  +
                </button>
              </div>
            </div>

            <Button
              onClick={onAddItem}
              className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-black border border-[#fcd200] rounded-full font-normal"
            >
              Add to Cart
            </Button>

            <Button className="w-full bg-[#ffa41c] hover:bg-[#fa8914] text-black border border-[#ff8f00] rounded-full font-normal">
              Buy Now
            </Button>
          </div>

          <div className="pt-4 flex items-center gap-2 text-xs text-blue-600">
            <Image
              src="/secure-payment.png"
              alt="Secure"
              width={16}
              height={16}
              className="opacity-50"
            />
            <span>Secure transaction</span>
          </div>
        </div>
      </div>
    </div>
  );
};
