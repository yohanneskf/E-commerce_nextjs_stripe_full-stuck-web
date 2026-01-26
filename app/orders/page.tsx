import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default async function OrdersPage() {
  const session = await auth();

  if (!session || !session.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;

  const orders = await prisma.order.findMany({
    where: { userId },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-[1000px] mx-auto p-4 lg:p-8">
      <nav className="flex text-sm text-gray-600 mb-4 gap-2">
        <Link href="/" className="hover:underline">
          Your Account
        </Link>
        <span>›</span>
        <span className="text-[#c45500]">Your Orders</span>
      </nav>

      <h1 className="text-3xl font-normal mb-6 text-black">Your Orders</h1>

      <div className="flex border-b border-gray-300 mb-6 gap-8">
        <span className="pb-2 border-b-2 border-[#e47911] font-bold">
          Orders
        </span>
        <span className="pb-2 text-gray-600 cursor-pointer hover:text-black">
          Buy Again
        </span>
        <span className="pb-2 text-gray-600 cursor-pointer hover:text-black">
          Not Yet Shipped
        </span>
        <span className="pb-2 text-gray-600 cursor-pointer hover:text-black">
          Cancelled
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white p-8 border border-gray-200 rounded-sm text-center">
          <p className="text-lg">You haven't placed any orders yet.</p>
          <Link
            href="/products"
            className="text-[#007185] hover:underline hover:text-[#C7511F] mt-2 block"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border border-gray-300 rounded-lg overflow-hidden bg-white shadow-sm"
            >
              {/* Order Header */}
              <div className="bg-[#f0f2f2] p-4 flex flex-wrap justify-between text-xs text-gray-600 gap-4 border-b border-gray-300">
                <div className="flex gap-8">
                  <div>
                    <p className="uppercase font-bold mb-1">Order Placed</p>
                    <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="uppercase font-bold mb-1">Total</p>
                    <p className="text-black font-medium">
                      ${Number(order.totalPrice).toFixed(2)}
                    </p>
                  </div>
                  <div className="hidden sm:block">
                    <p className="uppercase font-bold mb-1">Ship To</p>
                    <div className="group relative">
                      <p className="text-[#007185] cursor-pointer hover:text-[#C7511F] hover:underline">
                        {session.user?.name}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="uppercase font-bold mb-1">
                    Order # {order.id.slice(-12).toUpperCase()}
                  </p>
                  <p className="text-[#007185] cursor-pointer hover:text-[#C7511F] hover:underline">
                    View order details
                  </p>
                </div>
              </div>

              {/* Order Content */}
              <div className="p-4 flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold">Delivered</h2>
                </div>

                {order.items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-24 w-24 flex-shrink-0 bg-gray-50 border border-gray-200 rounded-sm p-1">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="flex-grow">
                      <Link
                        href={`/products/${item.product.id}`}
                        className="text-[#007185] hover:text-[#C7511F] hover:underline font-medium line-clamp-2"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-gray-600 mt-1">
                        Sold by: Amazon Clone Retail
                      </p>
                      <p className="text-sm font-bold mt-2 text-[#b12704]">
                        ${Number(item.price).toFixed(2)}
                      </p>

                      <div className="mt-4 flex gap-4">
                        <button className="bg-[#ffd814] hover:bg-[#f7ca00] text-black px-4 py-1 rounded-full text-xs font-medium border border-[#fcd200] shadow-sm">
                          Buy it again
                        </button>
                        <button className="bg-white hover:bg-gray-100 text-black px-4 py-1 rounded-full text-xs font-medium border border-gray-300 shadow-sm">
                          View your item
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white border-t border-gray-200 p-3 hover:bg-gray-50 cursor-pointer text-center text-sm font-medium">
                <span className="text-[#007185]">Archive order</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
