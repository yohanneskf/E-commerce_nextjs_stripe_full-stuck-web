import Link from "next/link";
import Stripe from "stripe";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import Image from "next/image";

interface props {
  product: Stripe.Product;
}

export const ProductCard = ({ product }: props) => {
  const price = product.default_price as Stripe.Price;

  return (
    <Link href={`/products/${product.id}`} className="block h-full group">
      <Card className="h-full flex flex-col rounded-xl shadow-md border border-gray-200 transition-all duration-300 ease-in-out group-hover:border-indigo-500 pt-0">
        <div className="relative h-72 w-full overflow-hidden rounded-t-xl">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={400}
            height={400}
            className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.03]"
          />
        </div>

        <CardHeader className="p-4  pb-0 pt-0  flex-grow">
          <CardTitle className="text-lg font-extrabold text-gray-900 truncate">
            {product.name}
          </CardTitle>
        </CardHeader>

        <CardContent className="p-4 pb-0 pt-0 flex flex-col">
          {product.description && (
            <p className="text-sm text-gray-500 mb-0 line-clamp-2">
              {product.description}
            </p>
          )}

          {price && price.unit_amount && (
            <p className="text-xl font-bold text-indigo-600 mb-4">
              ${(price.unit_amount / 100).toFixed(2)}
            </p>
          )}
          <Button className="w-full bg-indigo-600 text-white transition-colors duration-200 hover:bg-indigo-700">
            View Details
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
};
