import React from "react";

const backgrounds = {
  Forest: "from-emerald-950 via-green-800 to-sky-900",
  Desert: "from-amber-900 via-orange-700 to-yellow-600",
  Mountain: "from-slate-800 via-slate-600 to-sky-800",
  Ocean: "from-blue-950 via-blue-700 to-cyan-500",
  City: "from-slate-950 via-indigo-950 to-violet-900",
};

const scenes = {
  Forest: ["🌲", "🌳", "🌿"],
  Desert: ["🌵", "🏜️", "☀️"],
  Mountain: ["🏔️", "⛰️", "🌲"],
  Ocean: ["🌊", "⛵", "🐚"],
  City: ["🏙️", "🌆", "🌃"],
};

export default function WorldPreview({
  worldName = "Untitled World",
  environment = "Forest",
  weather = "Sunny",
  timeOfDay = "Afternoon",
}) {
  const background = backgrounds[environment] || backgrounds.Forest;
  const objects = scenes[environment] || scenes.Forest;

  return (
    <section className="w-full rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-xl sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Simulation workspace
          </p>
          <h2 className="mt-1 text-xl font-bold text-white">{worldName}</h2>
          <p className="mt-1 text-sm text-slate-400">
            Preview of your current virtual environment
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Preview ready
        </span>
      </div>

      <div
        className={`relative min-h-64 overflow-hidden rounded-xl bg-gradient-to-b ${background} p-5 sm:min-h-80`}
        role="img"
        aria-label={`${environment} environment, ${weather} weather, ${timeOfDay}`}
      >
        <div className="absolute right-8 top-8 h-14 w-14 rounded-full bg-yellow-200/80 shadow-[0_0_45px_rgba(253,224,71,0.45)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-black/20" />

        <div className="relative z-10 flex h-52 items-end justify-around text-5xl sm:h-64 sm:text-6xl">
          {objects.map((object, index) => (
            <span
              key={`${object}-${index}`}
              className="drop-shadow-lg transition-transform duration-300 hover:-translate-y-2"
            >
              {object}
            </span>
          ))}
        </div>

        <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-2">
          {[environment, weather, timeOfDay].map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/20 bg-slate-950/50 px-3 py-1 text-xs font-medium text-white backdrop-blur"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        Frontend demonstration preview. Connect it to the simulation engine
        to display generated world data and visuals.
      </p>
    </section>
  );
}
