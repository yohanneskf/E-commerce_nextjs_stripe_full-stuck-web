"use client";

import Link from "next/link";
import { signupAction } from "@/lib/actions/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupForm() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const result = await signupAction(formData);
      if (result?.error) {
        setError(result.error);
      } else if (result?.success) {
        setSuccess(result.success);
        // Automatically redirect to login after a short delay
        setTimeout(() => router.push("/login"), 2000);
      }
    } catch (e) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-[350px] border border-gray-300 rounded-lg p-6 flex flex-col bg-white">
      <h1 className="text-3xl font-normal mb-4">Create account</h1>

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

      {success && (
        <div className="border border-green-600 bg-white p-3 rounded-sm mb-4 flex gap-3 items-center">
          <span className="text-green-600 text-2xl">✓</span>
          <div className="flex flex-col">
            <span className="text-green-600 text-sm font-bold">Success</span>
            <span className="text-xs">{success}</span>
          </div>
        </div>
      )}

      <form action={handleSubmit} className="space-y-4">
        <div className="flex flex-col space-y-1">
          <label className="text-sm font-bold">Your name</label>
          <input
            type="text"
            name="name"
            placeholder="First and last name"
            className="border border-gray-400 rounded-sm px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#e77600] focus:border-[#e77600] transition shadow-sm text-black"
            required
          />
        </div>

        <div className="flex flex-col space-y-1">
          <label className="text-sm font-bold">Mobile number or email</label>
          <input
            type="email"
            name="email"
            className="border border-gray-400 rounded-sm px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#e77600] focus:border-[#e77600] transition shadow-sm text-black"
            required
          />
        </div>

        <div className="flex flex-col space-y-1">
          <label className="text-sm font-bold">Password</label>
          <input
            type="password"
            name="password"
            placeholder="At least 6 characters"
            className="border border-gray-400 rounded-sm px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#e77600] focus:border-[#e77600] transition shadow-sm text-black"
            required
            minLength={6}
          />
          <p className="text-[12px] text-gray-600 flex items-center gap-1">
            <span className="text-[#0066c0] italic font-serif">i</span>{" "}
            Passwords must be at least 6 characters.
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#f0c14b] border border-[#a88734] hover:bg-[#f4d078] py-1.5 rounded-sm text-sm font-medium shadow-sm transition active:bg-[#f7dfa5] disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Create your Amazon account"}
        </button>
      </form>

      <p className="text-[12px] mt-4 leading-normal">
        By creating an account, you agree to Amazon's Clone{" "}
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
