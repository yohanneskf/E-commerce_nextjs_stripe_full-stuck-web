"use client";

import Link from "next/link";
import { loginAction } from "@/lib/actions/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setError(null);
    setLoading(true);

    try {
      const result = await loginAction(formData);
      if (result?.error) {
        setError(result.error);
      } else {
        // If no error, the server action probably redirects,
        // but just in case:
        router.refresh();
        router.push("/");
      }
    } catch (e) {
      // Auth.js redirects throw errors, this is normal
      if (e instanceof Error && e.message === "NEXT_REDIRECT") {
        throw e; // Let Next.js handle the redirect
      }
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-[350px] border border-gray-300 rounded-lg p-6 flex flex-col bg-white">
      <h1 className="text-3xl font-normal mb-4">Sign in</h1>

      {error && (
        <div className="border border-[#c45500] bg-white p-3 rounded-sm mb-4 flex gap-3 items-center">
          <span className="text-[#c45500] text-2xl font-serif italic">!</span>
          <div className="flex flex-col">
            <span className="text-[#c45500] text-sm font-bold">
              There was a problem
            </span>
            <span className="text-xs">{error}</span>
          </div>
        </div>
      )}

      <form action={handleSubmit} className="space-y-4">
        <div className="flex flex-col space-y-1">
          <label className="text-sm font-bold">
            Email or mobile phone number
          </label>
          <input
            type="email"
            name="email"
            className="border border-gray-400 rounded-sm px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#e77600] focus:border-[#e77600] transition shadow-sm text-black"
            required
          />
        </div>

        <div className="flex flex-col space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold">Password</label>
            <span className="text-[#0066c0] text-xs hover:underline cursor-pointer">
              Forgot your password?
            </span>
          </div>
          <input
            type="password"
            name="password"
            className="border border-gray-400 rounded-sm px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#e77600] focus:border-[#e77600] transition shadow-sm text-black"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#f0c14b] border border-[#a88734] hover:bg-[#f4d078] py-1.5 rounded-sm text-sm font-medium shadow-sm transition active:bg-[#f7dfa5] disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <p className="text-[12px] mt-4 leading-normal">
        By continuing, you agree to Amazon's Clone{" "}
        <span className="text-[#0066c0] hover:underline cursor-pointer">
          Conditions of Use
        </span>{" "}
        and{" "}
        <span className="text-[#0066c0] hover:underline cursor-pointer">
          Privacy Notice
        </span>
        .
      </p>
    </div>
  );
}
