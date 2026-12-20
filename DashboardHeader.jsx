import React from "react";

export default function DashboardHeader() {
  return (
    <header className="flex flex-col gap-4 border-b border-slate-800 bg-slate-950 px-5 py-5 text-white sm:flex-row sm:items-center sm:justify-between lg:px-8">
      <div>
        <p className="text-sm font-medium text-cyan-400">WORLD SIMULATION PLATFORM</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          WorldForge Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Create, explore, and control AI-powered virtual environments.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Simulator ready
        </span>

        <button
          type="button"
          className="rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-950/30 transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-950"
          onClick={() => window.dispatchEvent(new CustomEvent("worldforge:new-world"))}
        >
          + Create New World
        </button>
      </div>
    </header>
  );
}
