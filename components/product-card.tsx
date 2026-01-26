import Link from "next/link";
import Image from "next/image";

interface ProductCardProps {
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

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link
      href={`/products/${product.id}`}
      className="block h-full bg-white p-4 group border border-transparent hover:border-gray-200 shadow-sm hover:shadow-md transition-all"
    >
      <div className="relative h-64 w-full mb-3 bg-[#f8f8f8] flex items-center justify-center overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-2 transition-transform group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col flex-grow">
        <h3 className="text-sm font-medium line-clamp-2 mb-1 group-hover:text-[#C7511F]">
          {product.name}
        </h3>

        <div className="flex items-center mb-1">
          <div className="flex text-orange-400 text-sm">
            {"★".repeat(Math.round(product.rating))}
            {"☆".repeat(5 - Math.round(product.rating))}
          </div>
          <span className="text-xs text-[#007185] ml-1">
            {product.numReviews}
          </span>
        </div>

        <div className="flex items-baseline gap-1 mt-auto">
          <span className="text-xs font-bold self-start mt-1">$</span>
          <span className="text-2xl font-bold">
            {Math.floor(Number(product.price))}
          </span>
          <span className="text-xs font-bold leading-none mb-1">
            {(Number(product.price) % 1).toFixed(2).split(".")[1]}
          </span>
        </div>

        <div className="mt-1 flex items-center gap-1">
          <span className="text-[10px] font-bold text-white bg-blue-500 px-1 rounded-sm">
            Prime
          </span>
          <span className="text-xs text-gray-500">
            Get it as soon as tomorrow
          </span>
        </div>
      </div>
    </Link>
  );
};
