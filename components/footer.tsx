"use client";
import Link from "next/link";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#232f3e] text-white">
      {/* Back to top */}
      <div
        className="bg-[#37475a] hover:bg-[#485769] text-center py-4 cursor-pointer text-sm font-medium transition"
        onClick={scrollToTop}
      >
        Back to top
      </div>

      {/* Main footer content */}
      <div className="max-w-[1000px] mx-auto py-12 px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <h3 className="font-bold text-base">Get to Know Us</h3>
          <ul className="text-sm space-y-2 text-[#DDD]">
            <li className="hover:underline cursor-pointer">Careers</li>
            <li className="hover:underline cursor-pointer">Blog</li>
            <li className="hover:underline cursor-pointer">About Amazon</li>
            <li className="hover:underline cursor-pointer">
              Investor Relations
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-base">Make Money with Us</h3>
          <ul className="text-sm space-y-2 text-[#DDD]">
            <li className="hover:underline cursor-pointer">
              Sell products on Amazon
            </li>
            <li className="hover:underline cursor-pointer">
              Sell on Amazon Business
            </li>
            <li className="hover:underline cursor-pointer">
              Become an Affiliate
            </li>
            <li className="hover:underline cursor-pointer">
              Advertise Your Products
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-base">Amazon Payment Products</h3>
          <ul className="text-sm space-y-2 text-[#DDD]">
            <li className="hover:underline cursor-pointer">
              Amazon Business Card
            </li>
            <li className="hover:underline cursor-pointer">Shop with Points</li>
            <li className="hover:underline cursor-pointer">
              Reload Your Balance
            </li>
            <li className="hover:underline cursor-pointer">
              Amazon Currency Converter
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-base">Let Us Help You</h3>
          <ul className="text-sm space-y-2 text-[#DDD]">
            <li className="hover:underline cursor-pointer">
              Amazon and COVID-19
            </li>
            <li className="hover:underline cursor-pointer">Your Account</li>
            <li className="hover:underline cursor-pointer">Your Orders</li>
            <li className="hover:underline cursor-pointer">
              Shipping Rates & Policies
            </li>
            <li className="hover:underline cursor-pointer">Help</li>
          </ul>
        </div>
      </div>

      {/* Bottom section */}
      <div className="border-t border-[#3a4553] pt-8 pb-12 text-center space-y-4">
        <div className="flex items-center justify-center gap-10">
          <Link href="/" className="flex items-center p-2  rounded-sm">
            <span className="text-2xl font-bold">Amazon</span>
            <span className="text-sm font-normal pt-2 text-[#febd69]">
              .clone
            </span>
          </Link>
          <div className="flex items-center gap-2 border border-gray-500 px-4 py-1.5 rounded-sm text-sm">
            <span>English</span>
          </div>
          <div className="flex items-center gap-2 border border-gray-500 px-4 py-1.5 rounded-sm text-sm">
            <span>$ USD - U.S. Dollar</span>
          </div>
        </div>
      </div>

      <div className="bg-[#131a22] py-8 text-center text-[12px] text-[#DDD]">
        <div className="flex justify-center gap-4 mb-2">
          <span className="hover:underline cursor-pointer">
            Conditions of Use
          </span>
          <span className="hover:underline cursor-pointer">Privacy Notice</span>
          <span className="hover:underline cursor-pointer">
            Your Ads Privacy Choices
          </span>
        </div>
        <p>© 1996-2026, Amazon.clone.com, Inc. or its affiliates</p>
      </div>
    </footer>
  );
};
