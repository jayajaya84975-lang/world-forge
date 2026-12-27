import React, { useState } from "react";

const defaultSettings = {
  theme: "Dark",
  notifications: true,
  autoSave: true,
  quality: "High",
  simulationSpeed: "Normal",
};

export default function SettingsPanel({
  initialSettings = defaultSettings,
  onSave,
  onReset,
}) {
  const [settings, setSettings] = useState(initialSettings);
  const [saved, setSaved] = useState(false);

  const updateSetting = (key, value) => {
    setSettings((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    onSave?.(settings);
    setSaved(true);
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    setSaved(false);
    onReset?.(defaultSettings);
  };

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 text-white shadow-xl sm:p-6">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
          Preferences
        </p>
        <h2 className="mt-1 text-xl font-bold">Workspace Settings</h2>
        <p className="mt-1 text-sm text-slate-400">
          Customize the WorldForge dashboard and simulation experience.
        </p>
      </div>

      <div className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <label htmlFor="wf-theme" className="font-medium text-slate-200">
              Dashboard theme
            </label>
            <p className="mt-1 text-xs text-slate-500">
              Choose your preferred interface appearance.
            </p>
          </div>
          <select
            id="wf-theme"
            value={settings.theme}
            onChange={(event) => updateSetting("theme", event.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
          >
            <option>Dark</option>
            <option>Light</option>
            <option>System</option>
          </select>
        </div>

        <div className="h-px bg-slate-800" />

        <div className="flex items-center justify-between gap-4">
          <div>
            <label htmlFor="wf-notifications" className="font-medium text-slate-200">
              Notifications
            </label>
            <p className="mt-1 text-xs text-slate-500">
              Enable dashboard notification preferences.
            </p>
          </div>
          <input
            id="wf-notifications"
            type="checkbox"
            checked={settings.notifications}
            onChange={(event) => updateSetting("notifications", event.target.checked)}
            className="h-5 w-5 accent-cyan-400"
          />
        </div>

        <div className="h-px bg-slate-800" />

        <div className="flex items-center justify-between gap-4">
          <div>
            <label htmlFor="wf-autosave" className="font-medium text-slate-200">
              Auto-save preferences
            </label>
            <p className="mt-1 text-xs text-slate-500">
              Keep this option enabled for your workspace settings.
            </p>
          </div>
          <input
            id="wf-autosave"
            type="checkbox"
            checked={settings.autoSave}
            onChange={(event) => updateSetting("autoSave", event.target.checked)}
            className="h-5 w-5 accent-cyan-400"
          />
        </div>

        <div className="h-px bg-slate-800" />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="wf-quality" className="mb-2 block font-medium text-slate-200">
              Preview quality
            </label>
            <select
              id="wf-quality"
              value={settings.quality}
              onChange={(event) => updateSetting("quality", event.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Ultra</option>
            </select>
          </div>

          <div>
            <label htmlFor="wf-speed" className="mb-2 block font-medium text-slate-200">
              Simulation speed
            </label>
            <select
              id="wf-speed"
              value={settings.simulationSpeed}
              onChange={(event) => updateSetting("simulationSpeed", event.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
            >
              <option>Slow</option>
              <option>Normal</option>
              <option>Fast</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={handleReset}
          className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800"
        >
          Reset to default
        </button>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {saved && (
            <span role="status" className="text-xs text-emerald-400">
              Preferences saved for this session.
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            className="rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Save Settings
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Demo settings are held in component state. Connect onSave to your app
        storage or backend to persist preferences between sessions.
      </p>
    </section>
  );
}
