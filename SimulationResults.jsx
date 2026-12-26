import React, { useState } from "react";

const demoResults = [
  {
    id: "WF-007",
    title: "Forest World",
    environment: "Forest",
    weather: "Sunny",
    time: "Morning",
    status: "Completed",
    description: "A green forest environment with a clear river and open paths.",
    objects: ["Trees", "River", "Mountains"],
    createdAt: "Today, 11:20 AM",
  },
  {
    id: "WF-006",
    title: "Desert World",
    environment: "Desert",
    weather: "Cloudy",
    time: "Afternoon",
    status: "Completed",
    description: "A wide desert landscape with dunes and a cloudy sky.",
    objects: ["Dunes", "Rocks", "Cactus"],
    createdAt: "Today, 10:05 AM",
  },
];

function ResultCard({ result, onSelect }) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
            {result.id}
          </p>
          <h3 className="mt-1 text-lg font-bold text-white">{result.title}</h3>
          <p className="mt-1 text-xs text-slate-500">{result.createdAt}</p>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/20">
          {result.status}
        </span>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-400">
        {result.description}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-950 p-3">
          <p className="text-xs text-slate-500">Environment</p>
          <p className="mt-1 text-sm font-medium text-slate-200">{result.environment}</p>
        </div>
        <div className="rounded-xl bg-slate-950 p-3">
          <p className="text-xs text-slate-500">Weather / Time</p>
          <p className="mt-1 text-sm font-medium text-slate-200">{result.weather} · {result.time}</p>
        </div>
      </div>

      <div className="mt-4">
        <p className="mb-2 text-xs font-medium text-slate-500">World objects</p>
        <div className="flex flex-wrap gap-2">
          {result.objects.map((object) => (
            <span key={object} className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300">
              {object}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect?.(result)}
        className="mt-5 w-full rounded-xl border border-cyan-500/40 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/10"
      >
        View Result Details
      </button>
    </article>
  );
}

export default function SimulationResults({ results = demoResults, onSelectResult }) {
  const [selectedResult, setSelectedResult] = useState(null);

  const handleSelect = (result) => {
    setSelectedResult(result);
    onSelectResult?.(result);
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Output Center</p>
          <h2 className="mt-1 text-2xl font-bold text-white">Simulation Results</h2>
          <p className="mt-1 text-sm text-slate-400">Explore the results produced by your world simulations.</p>
        </div>
        <span className="w-fit rounded-full bg-slate-800 px-3 py-1.5 text-xs text-slate-300">
          {results.length} results
        </span>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {results.map((result) => (
            <ResultCard key={result.id} result={result} onSelect={handleSelect} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/50 px-5 py-12 text-center">
          <div className="text-3xl" aria-hidden="true">🌍</div>
          <h3 className="mt-3 font-semibold text-white">No results yet</h3>
          <p className="mt-1 text-sm text-slate-400">Run a simulation to see its output here.</p>
        </div>
      )}

      {selectedResult && (
        <div role="dialog" aria-modal="true" aria-labelledby="result-details-title" className="rounded-2xl border border-cyan-500/30 bg-slate-950 p-5 text-white">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-cyan-400">Selected simulation</p>
              <h3 id="result-details-title" className="mt-1 text-lg font-bold">{selectedResult.title}</h3>
            </div>
            <button type="button" onClick={() => setSelectedResult(null)} aria-label="Close result details" className="rounded-lg px-3 py-1 text-slate-400 hover:bg-slate-800 hover:text-white">✕</button>
          </div>
          <p className="mt-3 text-sm text-slate-300">{selectedResult.description}</p>
          <p className="mt-3 text-xs text-slate-500">
            ID: {selectedResult.id} · {selectedResult.environment} · {selectedResult.weather} · {selectedResult.time}
          </p>
        </div>
      )}

      <p className="text-xs text-slate-500">
        Sample frontend results are included for demonstration. Pass real simulation results through the results prop when your API is connected.
      </p>
    </section>
  );
}
