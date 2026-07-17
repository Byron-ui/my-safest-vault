import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getSession } from "@/lib/auth";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardClient } from "@/components/dashboard/dashboard-client";

export const metadata: Metadata = {
  title: "Dashboard — My Safest Vault",
};

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const firstName = session.name.split(" ")[0];

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader email={session.email} active="vault" />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome back, {firstName} 👋
          </h1>
          <p className="mt-1 text-slate-600">
            Manage and access all your important documents in one secure place.
          </p>
        </div>
        <DashboardClient />
      </main>
    </div>
  );
}
