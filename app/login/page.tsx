import Link from "next/link";
import LoginForm from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center pt-8 pb-12 bg-white min-h-screen">
      <Link href="/" className="mb-6">
        <div className="flex items-center">
          <span className="text-3xl font-bold text-black">Amazon</span>
          <span className="text-sm pt-2 text-[#febd69]">.clone</span>
        </div>
      </Link>

      <LoginForm />

      <div className="w-[350px] mt-6">
        <div className="relative flex py-4 items-center">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="flex-shrink mx-3 text-gray-500 text-xs">
            New to Amazon?
          </span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <Link
          href="/signup"
          className="w-full bg-white border border-gray-400 hover:bg-[#f7fafa] py-1.5 rounded-sm text-sm font-medium shadow-sm text-center block transition focus:ring-1 focus:ring-[#e77600] active:bg-[#f0f2f2]"
        >
          Create your Amazon account
        </Link>
      </div>
    </div>
  );
}
