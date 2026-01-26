import prisma from "@/lib/prisma";
import { ProductDetails } from "@/components/product-details";
import { notFound } from "next/navigation";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    notFound();
  }

  // Convert Decimal to number for the component safely
  const plainProduct = {
    ...product,
    price: product.price.toString(), // Components handle string/number
  };

  return (
    <div className="bg-[#f0f2f2] min-h-screen pb-10">
      <ProductDetails product={plainProduct} />
    </div>
  );
}
