import Link from "next/link";
import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Sign in — My Safest Vault",
};

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Logo />
          <h1 className="mt-8 text-2xl font-bold tracking-tight text-slate-900">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Sign in to access your secure document vault.
          </p>
          <div className="mt-8">
            <AuthForm mode="login" />
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            New to My Safest Vault?{" "}
            <Link
              href="/signup"
              className="font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
      <div className="relative hidden bg-gradient-to-br from-indigo-600 to-violet-700 lg:block">
        <div className="flex h-full flex-col justify-center px-12 text-white">
          <h2 className="text-3xl font-bold leading-tight">
            Your documents, safe and always within reach.
          </h2>
          <p className="mt-6 text-indigo-100">
            My Safest Vault keeps your passports, IDs, certificates and photos
            protected and organised — accessible whenever you need them.
          </p>
        </div>
      </div>
    </div>
  );
}
