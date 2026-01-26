import { ProductList } from "@/components/product-list";
import prisma from "@/lib/prisma";

interface PrismaProduct {
  id: string;
  name: string;
  description: string;
  price: { toString(): string };
  image: string;
  rating: number;
  numReviews: number;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const productsRaw = await prisma.product.findMany({
    where: category
      ? {
          category: {
            slug: category,
          },
        }
      : {},
  });

  const products = (productsRaw as unknown as PrismaProduct[]).map((p) => ({
    ...p,
    price: p.price.toString(),
  }));

  return (
    <div className="bg-[#f0f2f2] min-h-screen">
      <div className="max-w-[1500px] mx-auto p-4 lg:p-6">
        <ProductList products={products} />
      </div>
    </div>
  );
}
