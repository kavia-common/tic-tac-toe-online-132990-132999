"use client";

import React from "react";
import Game from "@/components/Game";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <div className="container mx-auto px-4 py-10">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Tic Tac Toe
          </h1>
          <p className="text-slate-600 mt-2">
            Play versus a friend or challenge the computer.
          </p>
        </header>
        <section className="max-w-3xl mx-auto">
          <Game />
        </section>
        <footer className="text-center text-xs text-slate-400 mt-10">
          Built with Next.js • Your progress resets on refresh
        </footer>
      </div>
    </main>
  );
}
