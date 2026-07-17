import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm text-slate-500">
              A private, secure home for every important document in your life —
              from passports to family photos.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
            <div>
              <h4 className="font-semibold text-slate-900">Product</h4>
              <ul className="mt-3 space-y-2 text-slate-500">
                <li>
                  <a href="/#features" className="hover:text-slate-900">
                    Features
                  </a>
                </li>
                <li>
                  <a href="/#security" className="hover:text-slate-900">
                    Security
                  </a>
                </li>
                <li>
                  <a href="/#how" className="hover:text-slate-900">
                    How it works
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">Company</h4>
              <ul className="mt-3 space-y-2 text-slate-500">
                <li>
                  <a href="/#faq" className="hover:text-slate-900">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="/#security" className="hover:text-slate-900">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">Get started</h4>
              <ul className="mt-3 space-y-2 text-slate-500">
                <li>
                  <a href="/signup" className="hover:text-slate-900">
                    Create account
                  </a>
                </li>
                <li>
                  <a href="/login" className="hover:text-slate-900">
                    Sign in
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-100 pt-6 text-sm text-slate-400">
          © {new Date().getFullYear()} My Safest Vault. Built as a demo project. Do
          not store real sensitive documents in this demo instance.
        </div>
      </div>
    </footer>
  );
}
