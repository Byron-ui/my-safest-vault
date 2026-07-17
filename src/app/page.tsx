import Link from "next/link";
import { getSession } from "@/lib/auth";
import { siteConfig } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  alternateName: "My safest vault",
  url: siteConfig.url,
  description: siteConfig.description,
};

const features = [
  {
    title: "One secure home for everything",
    desc: "Passports, national IDs, driver's licenses, certificates, insurance papers, photos and more — organised in a single place.",
    icon: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
  },
  {
    title: "Smart categories",
    desc: "Tag each file as a passport, certificate, photo or financial record so you can find what you need in seconds.",
    icon: "M7 7h.01M7 3h5a2 2 0 0 1 1.41.59l7 7a2 2 0 0 1 0 2.82l-5 5a2 2 0 0 1-2.82 0l-7-7A2 2 0 0 1 5 12V7a2 2 0 0 1 2-2Z",
  },
  {
    title: "Access from anywhere",
    desc: "Your documents follow you across devices. Upload from your laptop, download on your phone whenever you need them.",
    icon: "M12 18h.01M8 21h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2Z",
  },
  {
    title: "Private by default",
    desc: "Every account is isolated. Only you can see, download or delete the files you upload — no exceptions.",
    icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z",
  },
  {
    title: "Fast uploads",
    desc: "Drag, drop and done. Upload documents and images in a couple of clicks with instant confirmation.",
    icon: "M12 19V6m0 0-5 5m5-5 5 5M5 21h14",
  },
  {
    title: "You are in control",
    desc: "Download or permanently delete any document at any time. Your data is always yours to manage.",
    icon: "M20 6 9 17l-5-5",
  },
];

const useCases = [
  { label: "Passports & visas", emoji: "🛂" },
  { label: "IDs & licenses", emoji: "🪪" },
  { label: "Certificates", emoji: "🎓" },
  { label: "Family photos", emoji: "🖼️" },
  { label: "Bank & tax papers", emoji: "🏦" },
  { label: "Medical records", emoji: "🩺" },
];

const steps = [
  {
    n: "1",
    title: "Create your free account",
    desc: "Sign up with your name, email and a password in under a minute.",
  },
  {
    n: "2",
    title: "Upload your documents",
    desc: "Add passports, IDs, certificates or photos and pick a category for each.",
  },
  {
    n: "3",
    title: "Access them anytime",
    desc: "View, download or delete your files securely from any device, whenever you need.",
  },
];

const faqs = [
  {
    q: "Is My Safest Vault free?",
    a: "Yes. Creating an account and storing your documents in this app is completely free.",
  },
  {
    q: "Who can see my files?",
    a: "Only you. Each account is fully isolated and access to every file requires you to be signed in.",
  },
  {
    q: "What kinds of files can I store?",
    a: "Documents (PDF, Word), images (JPG, PNG) and most common file types up to the configured size limit per file.",
  },
  {
    q: "Can I delete my documents?",
    a: "Absolutely. You can permanently delete any file from your dashboard at any time.",
  },
];

export default async function Home() {
  const session = await getSession();
  const authed = !!session;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader authed={authed} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(99,102,241,0.18),transparent)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
              🔒 Your documents, safe and always within reach
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Store every important document in one secure place
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-600">
              My Safest Vault gives everyone a private, organised home for
              passports, IDs, certificates, photos and more. Sign up free and
              access your files from anywhere, anytime.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={authed ? "/dashboard" : "/signup"}
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                {authed ? "Open your vault" : "Create your free account"}
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                See how it works
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <Check /> No credit card
              </span>
              <span className="flex items-center gap-2">
                <Check /> Private by default
              </span>
              <span className="flex items-center gap-2">
                <Check /> Free to use
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-medium text-slate-400">
                  My Vault
                </span>
              </div>
              <div className="mt-6 space-y-3">
                {[
                  { name: "Passport.pdf", tag: "Passport", color: "bg-indigo-100 text-indigo-700" },
                  { name: "Driver-License.jpg", tag: "ID / License", color: "bg-violet-100 text-violet-700" },
                  { name: "Degree-Certificate.pdf", tag: "Certificate", color: "bg-emerald-100 text-emerald-700" },
                  { name: "Family-Trip.png", tag: "Photo", color: "bg-amber-100 text-amber-700" },
                ].map((f) => (
                  <div
                    key={f.name}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-slate-500 shadow-sm">
                        📄
                      </span>
                      <span className="text-sm font-medium text-slate-700">
                        {f.name}
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${f.color}`}
                    >
                      {f.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:block">
              <p className="text-xs text-slate-400">Encrypted at rest</p>
              <p className="text-sm font-semibold text-slate-800">
                🔐 Only you have access
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use cases strip */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p className="text-center text-sm font-medium uppercase tracking-wider text-slate-400">
            Keep every kind of document in one place
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {useCases.map((u) => (
              <div
                key={u.label}
                className="flex flex-col items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-4 text-center"
              >
                <span className="text-2xl">{u.emoji}</span>
                <span className="text-sm font-medium text-slate-600">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to stay organised
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Powerful features that make managing your important documents simple
            and stress-free.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                >
                  <path d={f.icon} />
                </svg>
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Security */}
      <section id="security" className="bg-slate-900 py-20 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium">
              🛡️ Security first
            </span>
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              Built to keep your documents private
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Your files belong to you and only you. My Safest Vault is designed
              around privacy from the ground up.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Passwords are hashed with bcrypt — never stored in plain text.",
                "Signed, HTTP-only session cookies protect your account.",
                "Every document is scoped to your account and inaccessible to others.",
                "Delete any file permanently whenever you choose.",
              ].map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-emerald-300">
                    <Check />
                  </span>
                  <span className="text-slate-200">{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { k: "Private", v: "Account-scoped access" },
              { k: "Hashed", v: "bcrypt passwords" },
              { k: "Anywhere", v: "Access on any device" },
              { k: "Yours", v: "Delete anytime" },
            ].map((c) => (
              <div
                key={c.k}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <p className="text-2xl font-bold text-white">{c.k}</p>
                <p className="mt-2 text-sm text-slate-300">{c.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Get started in three simple steps
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            From sign-up to secure storage in just a few minutes.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.n}
              className="relative rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-indigo-600 text-lg font-bold text-white">
                {s.n}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <div className="mt-10 space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-slate-200 bg-slate-50 p-5 [&_summary]:cursor-pointer"
              >
                <summary className="flex list-none items-center justify-between text-base font-semibold text-slate-900">
                  {f.q}
                  <span className="ml-4 text-slate-400 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 px-8 py-14 text-center shadow-xl">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your documents deserve a safe home
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
            Join My Safest Vault today and keep everything that matters protected and
            within reach.
          </p>
          <Link
            href={authed ? "/dashboard" : "/signup"}
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-8 py-3 text-base font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
          >
            {authed ? "Open your vault" : "Create your free account"}
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function Check() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
