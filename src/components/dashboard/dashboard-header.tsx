import Link from "next/link";
import { Logo } from "@/components/logo";
import { LogoutButton } from "@/components/logout-button";

export function DashboardHeader({
  email,
  active,
}: {
  email: string;
  active: "vault" | "settings";
}) {
  const linkClass = (key: "vault" | "settings") =>
    `text-sm font-medium ${
      active === key
        ? "text-indigo-600"
        : "text-slate-500 hover:text-slate-900"
    }`;

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-6 sm:flex">
            <Link href="/dashboard" className={linkClass("vault")}>
              My Vault
            </Link>
            <Link href="/dashboard/settings" className={linkClass("settings")}>
              Settings
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-slate-500 sm:block">{email}</span>
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
