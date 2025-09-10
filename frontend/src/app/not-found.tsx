import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <section className="card p-6 max-w-lg w-full" role="alert" aria-live="assertive">
        <header className="mb-2">
          <h1 className="text-2xl font-bold">404 – Page Not Found</h1>
          <p className="text-slate-600 mt-1">
            The page you’re looking for doesn’t exist.
          </p>
        </header>
        <Link href="/" className="btn btn-primary inline-block mt-3">Go home</Link>
      </section>
    </main>
  );
}
