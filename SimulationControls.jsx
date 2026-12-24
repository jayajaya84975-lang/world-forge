import React, { useState } from "react";

const weatherOptions = ["Sunny", "Rainy", "Cloudy", "Snowy", "Stormy"];
const timeOptions = ["Morning", "Afternoon", "Evening", "Night"];
const environmentOptions = ["Forest", "Desert", "Mountain", "Ocean", "City"];
const objectOptions = ["Trees", "Buildings", "Rivers", "Mountains", "Lakes"];

function OptionGroup({ title, options, selected, onSelect }) {
  return (
    <div>
      <h3 className="mb-2 text-sm font-semibold text-slate-200">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={selected === option}
            onClick={() => onSelect(option)}
            className={`rounded-lg border px-3 py-2 text-sm transition ${
              selected === option
                ? "border-cyan-400 bg-cyan-500/15 text-cyan-200"
                : "border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SimulationControls({ onSettingsChange, onObjectsChange }) {
  const [weather, setWeather] = useState("Sunny");
  const [timeOfDay, setTimeOfDay] = useState("Afternoon");
  const [environment, setEnvironment] = useState("Forest");
  const [objects, setObjects] = useState(["Trees"]);

  const changeSetting = (key, value, setter) => {
    setter(value);
    const current = { weather, timeOfDay, environment };
    onSettingsChange?.({ ...current, [key]: value });
  };

  const addObject = (object) => {
    const updated = objects.includes(object) ? objects : [...objects, object];
    setObjects(updated);
    onObjectsChange?.(updated);
  };

  const removeObject = (object) => {
    const updated = objects.filter((item) => item !== object);
    setObjects(updated);
    onObjectsChange?.(updated);
  };

  return (
    <section className="w-full rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-xl sm:p-5">
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
          World configuration
        </p>
        <h2 className="mt-1 text-xl font-bold text-white">Simulation Controls</h2>
        <p className="mt-1 text-sm text-slate-400">
          Choose conditions and objects for your virtual environment.
        </p>
      </div>

      <div className="space-y-5">
        <OptionGroup title="Weather" options={weatherOptions} selected={weather}
          onSelect={(value) => changeSetting("weather", value, setWeather)} />
        <div className="border-t border-slate-800" />
        <OptionGroup title="Time of day" options={timeOptions} selected={timeOfDay}
          onSelect={(value) => changeSetting("timeOfDay", value, setTimeOfDay)} />
        <div className="border-t border-slate-800" />
        <OptionGroup title="Environment" options={environmentOptions} selected={environment}
          onSelect={(value) => changeSetting("environment", value, setEnvironment)} />
        <div className="border-t border-slate-800" />

        <div>
          <h3 className="mb-2 text-sm font-semibold text-slate-200">Add objects</h3>
          <div className="flex flex-wrap gap-2">
            {objectOptions.map((object) => (
              <button key={object} type="button" onClick={() => addObject(object)}
                disabled={objects.includes(object)}
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-500/50 disabled:cursor-not-allowed disabled:opacity-40">
                + {object}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {objects.length ? objects.map((object) => (
              <span key={object} className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-1.5 text-xs text-cyan-200">
                {object}
                <button type="button" aria-label={`Remove ${object}`}
                  onClick={() => removeObject(object)}
                  className="font-bold hover:text-white">×</button>
              </span>
            )) : <p className="text-xs text-slate-500">No objects added yet.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
