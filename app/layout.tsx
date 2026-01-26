import type { Metadata } from "next";
import "./globals.css";
import { Navebar } from "../components/navbar";
import { Footer } from "../components/footer";
import NextAuthSessionProvider from "../components/providers/session-provider";

export const metadata: Metadata = {
  title: "Amazon Clone",
  description:
    "A professional e-commerce storefront built with Next.js, Prisma, and Stripe.",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#eaeded] text-gray-900 antialiased font-sans">
        <NextAuthSessionProvider>
          <Navebar />

          <main className="flex-grow w-full bg-[#eaeded]">{children}</main>

          <Footer />
        </NextAuthSessionProvider>
      </body>
    </html>
  );
}
