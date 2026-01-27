"use server";
import { stripe } from "@/lib/stripe";
import { redirect } from "next/navigation";
import { CartItem } from "@/store/cart-store";
import { auth } from "@/auth";

export const checkoutAction = async (FormData: FormData): Promise<void> => {
  const sessionUser = await auth();

  if (!sessionUser || !sessionUser.user) {
    redirect("/login");
  }

  const itemsData = FormData.get("items") as string;
  const items = JSON.parse(itemsData);

  const line_items = items.map((item: CartItem) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: item.name,
      },
      unit_amount: Math.round(item.price * 100),
    },
    quantity: item.quantity,
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: line_items,
    mode: "payment",
    customer_email: sessionUser.user.email!,
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout`,
    metadata: {
      userId: (sessionUser.user as any).id,
      items: JSON.stringify(
        items.map((item: CartItem) => ({
          id: item.Id,
          quantity: item.quantity,
          price: item.price,
        })),
      ),
    },
    shipping_address_collection: {
      allowed_countries: ["US", "CA", "GB"],
    },
  });

  redirect(session.url!);
};
