import React from "react";

const stats = [
  { label: "Worlds Created", value: "12", detail: "Virtual environments", icon: "🌍" },
  { label: "Actions Applied", value: "48", detail: "Simulation commands", icon: "⚡" },
  { label: "Active Simulations", value: "02", detail: "Currently running", icon: "◉" },
  { label: "Success Rate", value: "96%", detail: "Demo simulation results", icon: "✓" },
];

export default function DashboardStats() {
  return (
    <section aria-labelledby="dashboard-stats-title" className="w-full">
      <div className="mb-4">
        <h2 id="dashboard-stats-title" className="text-lg font-semibold text-white">
          Simulation Overview
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          A quick overview of your WorldForge workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg shadow-black/10 transition duration-200 hover:-translate-y-1 hover:border-cyan-500/40"
          >
            <div className="flex items-start justify-between">
              <p className="text-sm font-medium text-slate-400">{stat.label}</p>
              <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-xl text-cyan-300">
                {stat.icon}
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight text-white">{stat.value}</p>
            <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
          </article>
        ))}
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Demo values for the frontend prototype; connect these cards to live
        simulation data when the backend is available.
      </p>
    </section>
  );
}
