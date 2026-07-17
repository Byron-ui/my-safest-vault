"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES } from "@/lib/validation";
import { formatBytes, formatDate } from "@/lib/format";

type Doc = {
  id: string;
  name: string;
  category: string;
  mimeType: string;
  size: number;
  createdAt: string;
};

const categoryColors: Record<string, string> = {
  Passport: "bg-indigo-100 text-indigo-700",
  "ID / License": "bg-violet-100 text-violet-700",
  Certificate: "bg-emerald-100 text-emerald-700",
  Photo: "bg-amber-100 text-amber-700",
  Financial: "bg-sky-100 text-sky-700",
  Medical: "bg-rose-100 text-rose-700",
  Other: "bg-slate-100 text-slate-600",
};

export function DashboardClient() {
  const [docs, setDocs] = useState<Doc[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<string>("Passport");
  const [file, setFile] = useState<File | null>(null);
  const [filter, setFilter] = useState<string>("All");
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function loadDocs() {
    try {
      const res = await fetch("/api/documents");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setDocs(data.documents);
    } catch {
      setError("Could not load your documents.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDocs();
  }, []);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!file) {
      setError("Please choose a file to upload.");
      return;
    }
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("category", category);
      const res = await fetch("/api/documents", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Upload failed.");
        return;
      }
      setDocs((prev) => [data.document, ...prev]);
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Permanently delete this document? This cannot be undone."))
      return;
    const res = await fetch(`/api/documents/${id}`, { method: "DELETE" });
    if (res.ok) {
      setDocs((prev) => prev.filter((d) => d.id !== id));
    } else {
      setError("Could not delete the document.");
    }
  }

  const filtered = useMemo(
    () => (filter === "All" ? docs : docs.filter((d) => d.category === filter)),
    [docs, filter],
  );

  const totalSize = useMemo(
    () => docs.reduce((sum, d) => sum + d.size, 0),
    [docs],
  );

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* Upload panel */}
      <div className="lg:col-span-1">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Upload a document
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Add a passport, ID, certificate, photo and more.
          </p>
          <form onSubmit={handleUpload} className="mt-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                File
              </label>
              <input
                ref={fileInputRef}
                type="file"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="mt-1.5 block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
              />
            </div>
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={uploading}
              className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {uploading ? "Uploading…" : "Upload document"}
            </button>
          </form>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-6">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-2xl font-bold text-slate-900">{docs.length}</p>
              <p className="text-xs text-slate-500">Documents stored</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-2xl font-bold text-slate-900">
                {formatBytes(totalSize)}
              </p>
              <p className="text-xs text-slate-500">Total size</p>
            </div>
          </div>
        </div>
      </div>

      {/* Documents list */}
      <div className="lg:col-span-2">
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Your documents
            </h2>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            >
              <option value="All">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="p-10 text-center text-sm text-slate-400">
              Loading your documents…
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-slate-100 text-2xl">
                📂
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                {docs.length === 0
                  ? "No documents yet"
                  : "Nothing in this category"}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {docs.length === 0
                  ? "Upload your first document to get started."
                  : "Try a different category filter."}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {filtered.map((doc) => (
                <li
                  key={doc.id}
                  className="flex items-center justify-between gap-4 p-4 sm:px-6"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-slate-50 text-lg">
                      {doc.mimeType.startsWith("image/") ? "🖼️" : "📄"}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">
                        {doc.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatBytes(doc.size)} · {formatDate(doc.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`hidden rounded-full px-2.5 py-1 text-xs font-medium sm:inline ${
                        categoryColors[doc.category] ?? categoryColors.Other
                      }`}
                    >
                      {doc.category}
                    </span>
                    <a
                      href={`/api/documents/${doc.id}`}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                      Download
                    </a>
                    <button
                      onClick={() => handleDelete(doc.id)}
                      className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
