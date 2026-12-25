import React, { useMemo, useState } from "react";

const sampleRuns = [
  {
    id: "WF-006",
    name: "Forest Environment",
    prompt: "Create a peaceful forest with a flowing river",
    environment: "Forest",
    status: "Completed",
    date: "Today, 10:30 AM",
    duration: "00:42",
  },
  {
    id: "WF-005",
    name: "Desert Exploration",
    prompt: "Generate a wide desert with cloudy weather",
    environment: "Desert",
    status: "Completed",
    date: "Today, 09:15 AM",
    duration: "00:36",
  },
  {
    id: "WF-004",
    name: "Mountain Landscape",
    prompt: "Build a mountain environment during sunset",
    environment: "Mountain",
    status: "Processing",
    date: "Yesterday, 04:20 PM",
    duration: "—",
  },
  {
    id: "WF-003",
    name: "Ocean World",
    prompt: "Create an ocean scene with small islands",
    environment: "Ocean",
    status: "Failed",
    date: "Yesterday, 11:05 AM",
    duration: "00:08",
  },
];

const statusStyles = {
  Completed: "bg-emerald-500/10 text-emerald-400 ring-emerald-500/20",
  Processing: "bg-amber-500/10 text-amber-400 ring-amber-500/20",
  Failed: "bg-rose-500/10 text-rose-400 ring-rose-500/20",
};

export default function SimulationHistory({
  runs = sampleRuns,
  onReplay,
  onView,
}) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const visibleRuns = useMemo(() => {
    const query = search.trim().toLowerCase();

    return runs.filter((run) => {
      const matchesStatus = filter === "All" || run.status === filter;
      const matchesSearch =
        !query ||
        run.name.toLowerCase().includes(query) ||
        run.prompt.toLowerCase().includes(query) ||
        run.environment.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [runs, filter, search]);

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 text-white shadow-xl sm:p-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Activity
          </p>
          <h2 className="mt-1 text-xl font-bold">Simulation History</h2>
          <p className="mt-1 text-sm text-slate-400">
            Review previous world simulation runs.
          </p>
        </div>
        <span className="w-fit rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
          {visibleRuns.length} {visibleRuns.length === 1 ? "run" : "runs"}
        </span>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search simulations..."
          aria-label="Search simulations"
          className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-500"
        />
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          aria-label="Filter by status"
          className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
        >
          <option>All</option>
          <option>Completed</option>
          <option>Processing</option>
          <option>Failed</option>
        </select>
      </div>

      <div className="space-y-3">
        {visibleRuns.length > 0 ? (
          visibleRuns.map((run) => (
            <article
              key={run.id}
              className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-slate-700"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-slate-100">{run.name}</h3>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ${
                        statusStyles[run.status] || statusStyles.Processing
                      }`}
                    >
                      {run.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{run.prompt}</p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span>{run.id}</span>
                    <span>{run.environment}</span>
                    <span>{run.date}</span>
                    <span>Duration: {run.duration}</span>
                  </div>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => onView?.(run)}
                    className="rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-800"
                  >
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => onReplay?.(run)}
                    disabled={run.status === "Processing"}
                    className="rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Replay
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-xl border border-dashed border-slate-700 px-4 py-10 text-center">
            <p className="font-medium text-slate-300">No simulations found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try another search term or status filter.
            </p>
          </div>
        )}
      </div>
      <p className="mt-4 text-xs text-slate-500">
        Demo history data. Connect this component to your backend/API to show
        real simulation records.
      </p>
    </section>
  );
}
