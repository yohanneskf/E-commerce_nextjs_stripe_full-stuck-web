import prisma from "@/lib/prisma";
import { AmazonHero } from "@/components/amazon-hero";
import { CategoryCard as CardComponent } from "@/components/category-card";
import Link from "next/link";
import Image from "next/image";

interface PrismaProduct {
  id: string;
  name: string;
  description: string;
  price: { toString(): string };
  image: string;
  rating: number;
  numReviews: number;
}

export default async function Home() {
  const categories = await prisma.category.findMany({
    take: 8,
  });

  const featuredProductsRaw = await prisma.product.findMany({
    where: { isFeatured: true },
    take: 10,
  });

  const featuredProducts = (
    featuredProductsRaw as unknown as PrismaProduct[]
  ).map((p) => ({
    ...p,
    price: p.price.toString(),
  }));

  return (
    <div className="pb-10">
      <AmazonHero />

      <div className="max-w-[1500px] mx-auto px-4 -mt-64 relative z-20">
        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {categories.map((category) => (
            <CardComponent
              key={category.id}
              title={category.name}
              image={category.image || "/placeholder-image.jpg"}
              linkText="Shop now"
              href={`/products?category=${category.slug}`}
            />
          ))}
          {/* Fill remaining slots if any or add special cards */}
          {categories.length < 4 && (
            <CardComponent
              title="Deals & Promotions"
              image="https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Dashboard/Fuji_Dash_Deals_1x._SY304_CB430401028_.jpg"
              linkText="See all deals"
              href="/products"
            />
          )}
        </div>

        {/* Featured Products Horizontal Scroll */}
        <div className="bg-white p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Featured items you may like</h2>
            <Link
              href="/products"
              className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline"
            >
              See all products
            </Link>
          </div>
          <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="min-w-[200px] flex flex-col group"
              >
                <div className="relative h-48 w-full mb-2 bg-[#f8f8f8] p-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain transition-transform group-hover:scale-105"
                  />
                </div>
                <span className="text-sm font-medium line-clamp-2 mb-1 group-hover:text-[#C7511F]">
                  {product.name}
                </span>
                <div className="flex items-center mb-1">
                  <div className="flex text-orange-400 text-xs">
                    {"★".repeat(Math.floor(product.rating))}
                    {"☆".repeat(5 - Math.floor(product.rating))}
                  </div>
                  <span className="text-xs text-[#007185] ml-1">
                    {product.numReviews}
                  </span>
                </div>
                <span className="text-lg font-bold">
                  ${Number(product.price).toFixed(2)}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Secondary Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <CardComponent
            title="Electronics"
            image="https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Dashboard/Fuji_Dash_Electronics_1x._SY304_CB432774322_.jpg"
            linkText="See more"
            href="/products?category=electronics"
          />
          <CardComponent
            title="Computers & Accessories"
            image="https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Dashboard/Fuji_Dash_PC_1x._SY304_CB431585962_.jpg"
            linkText="Shop now"
            href="/products?category=electronics"
          />
          <CardComponent
            title="Beauty Picks"
            image="https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Dashboard/Fuji_Dash_Beauty_1x._SY304_CB432774322_.jpg"
            linkText="Shop now"
            href="/products?category=beauty"
          />
          <div className="bg-white p-5 flex flex-col shadow-sm">
            <h2 className="text-xl font-bold mb-3 text-black">
              Sign in for the best experience
            </h2>
            <button className="bg-[#ffd814] hover:bg-[#f7ca00] py-2 rounded-lg text-sm font-medium mb-4 shadow-sm border border-[#fcd200]">
              Sign in securely
            </button>
            <div className="mt-auto">
              <Image
                src="https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/October/Fuji_D2_45M_en_US_1x._CB418309979_.jpg"
                alt="Promo"
                width={300}
                height={200}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
