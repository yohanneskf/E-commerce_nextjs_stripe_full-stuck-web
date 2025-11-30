import Image from "next/image";
import { stripe } from "../lib/stripe";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Carousel } from "@/components/carsouel";

export default async function Home() {
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 5,
  });

  const heroImageSrc =
    products.data.length > 0
      ? products.data[0].images[0]
      : "/placeholder-image.jpg";

  return (
    <div className="pt-8 pb-16 px-4 sm:px-6 lg:px-8">
      <section className="rounded-xl bg-gray-50 py-16 mb-12 shadow-lg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 items-center justify-items-center gap-12 lg:grid-cols-2">
          <div className="max-w-lg space-y-6 text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
              Welcome to My E-commerce Store
            </h2>

            <p className="text-lg text-gray-700">
              Discover the latest products at the best prices.
            </p>

            <Button
              asChild
              variant="default"
              className="mt-4 inline-flex items-center justify-center rounded-full px-8 py-3 
                         bg-indigo-600 text-white text-lg font-semibold transition duration-300 
                         shadow-lg hover:bg-indigo-700 hover:shadow-xl"
            >
              <Link href="/products"> Browse All Products</Link>
            </Button>
          </div>

          <div className="w-full max-w-sm sm:max-w-md lg:max-w-none">
            <Image
              src={heroImageSrc}
              alt="E-commerce Hero Image showing the featured product"
              width={500}
              height={500}
              className="rounded-xl object-cover shadow-2xl w-full h-auto"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-6">
          Featured Items
        </h2>
        <Carousel products={products.data} />
      </section>
    </div>
  );
}
