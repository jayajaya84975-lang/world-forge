import React, { useState } from "react";

const suggestions = [
  "Create a green forest with tall mountains",
  "Change the weather to rainy",
  "Turn the environment into nighttime",
  "Add a river and a waterfall",
];

export default function ActionInput({ onGenerate, isGenerating = false }) {
  const [command, setCommand] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedCommand = command.trim();
    if (!trimmedCommand || isGenerating) return;

    onGenerate?.(trimmedCommand);
    setCommand("");
  };

  return (
    <section className="w-full rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-xl sm:p-5">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
          AI command center
        </p>
        <h2 className="mt-1 text-xl font-bold text-white">Describe your world</h2>
        <p className="mt-1 text-sm text-slate-400">
          Enter an instruction to request a change to your virtual environment.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="world-command" className="sr-only">
          Describe how you want to change your world
        </label>
        <textarea
          id="world-command"
          rows={4}
          value={command}
          onChange={(event) => setCommand(event.target.value)}
          placeholder="Describe how you want to change your world..."
          disabled={isGenerating}
          className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 disabled:opacity-60"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Be specific about the environment and changes you want.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setCommand("")}
              disabled={!command || isGenerating}
              className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Clear
            </button>
            <button
              type="submit"
              disabled={!command.trim() || isGenerating}
              className="rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isGenerating ? "Processing..." : "Generate World"}
            </button>
          </div>
        </div>
      </form>

      <div className="mt-5">
        <h3 className="mb-2 text-sm font-semibold text-slate-300">
          Try an example command
        </h3>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setCommand(suggestion)}
              disabled={isGenerating}
              className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-2 text-left text-xs text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-200 disabled:opacity-50"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
