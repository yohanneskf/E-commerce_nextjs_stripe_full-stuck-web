import Link from "next/link";
import SignupForm from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <div className="flex flex-col items-center pt-8 pb-12 bg-white min-h-screen">
      <Link href="/" className="mb-6">
        <div className="flex items-center">
          <span className="text-3xl font-bold text-black">Amazon</span>
          <span className="text-sm pt-2 text-[#febd69]">.clone</span>
        </div>
      </Link>

      <SignupForm />

      <div className="border-t border-gray-200 mt-6 pt-6 flex flex-col items-center w-[350px]">
        <p className="text-sm">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-[#0066c0] hover:underline hover:text-[#c45500]"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
