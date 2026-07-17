import Link from "next/link";
import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Create your account — My Safest Vault",
};

export default function SignupPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Logo />
          <h1 className="mt-8 text-2xl font-bold tracking-tight text-slate-900">
            Create your free account
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Start storing your important documents securely in minutes.
          </p>
          <div className="mt-8">
            <AuthForm mode="signup" />
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
      <div className="relative hidden bg-gradient-to-br from-indigo-600 to-violet-700 lg:block">
        <div className="flex h-full flex-col justify-center px-12 text-white">
          <h2 className="text-3xl font-bold leading-tight">
            One secure home for every document that matters.
          </h2>
          <ul className="mt-8 space-y-4 text-indigo-100">
            {[
              "Passports, IDs, certificates and photos in one place",
              "Private by default — only you can access your files",
              "Access and download from any device, anytime",
            ].map((s) => (
              <li key={s} className="flex items-start gap-3">
                <span className="mt-1 text-emerald-300">✓</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
