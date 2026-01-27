import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import prisma from "@/lib/prisma";
import Stripe from "stripe";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get("Stripe-Signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );
  } catch (error: any) {
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  if (event.type === "checkout.session.completed") {
    const userId = session.metadata?.userId;
    const items = JSON.parse(session.metadata?.items || "[]");

    if (!userId) {
      return new NextResponse("User ID missing in metadata", { status: 400 });
    }

    try {
      await prisma.order.create({
        data: {
          userId,
          stripeSessionId: session.id,
          customerEmail:
            session.customer_details?.email ||
            (session as any).customer_email ||
            null,
          totalPrice: (session.amount_total || 0) / 100,
          isPaid: true,
          paidAt: new Date(),
          paymentMethod: "stripe",
          shippingAddress: ((session as any).shipping_details as any) || {},
          items: {
            create: items.map((item: any) => ({
              productId: item.id,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
      });
    } catch (error) {
      console.error("Order creation error:", error);
      return new NextResponse("Error creating order", { status: 500 });
    }
  }

  return new NextResponse(null, { status: 200 });
}
