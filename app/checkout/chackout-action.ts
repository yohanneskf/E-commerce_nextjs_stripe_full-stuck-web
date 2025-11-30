"use server";
import { stripe } from "@/lib/stripe";
import { redirect } from "next/navigation";
import { CartItem } from "@/store/cart-store";

export const checkoutAction = async (FormData: FormData): Promise<void> => {
  const itemsData = FormData.get("items") as string;
  const items = JSON.parse(itemsData);
  const line_items = items.map((item: CartItem) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: item.name,
        // You can add more product details here if needed
      },
      unit_amount: Math.round(item.price * 100), // Stripe expects amount in cents
    },
    quantity: item.quantity,
  }));
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: line_items,
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout`,
  });
  redirect(session.url!);
};
// Extract form data
