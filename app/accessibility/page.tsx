
"use client";

import Link from "next/link";
import { useAccessibility } from "./accessibility-provider";

export default function AccessibilityPage() {
  const {
    settings,
    updateSetting,
    resetSettings,
    speak,
    stopSpeaking,
  } = useAccessibility();

  const toggleItems = [
    {
      key: "highContrast" as const,
      title: "High Contrast",
      description:
        "Increase visual contrast to make text and interface elements easier to distinguish.",
      icon: "◐",
    },
    {
      key: "dyslexiaFriendly" as const,
      title: "Reading-Friendly Font",
      description:
        "Use a simpler font with additional letter and word spacing.",
      icon: "Aa",
    },
    {
      key: "focusMode" as const,
      title: "Focus Mode",
      description:
        "Reduce visual distractions from headers, sidebars, and footers.",
      icon: "◎",
    },
    {
      key: "reduceMotion" as const,
      title: "Reduce Motion",
      description:
        "Minimize animations and transitions across the website.",
      icon: "⏸",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
          <Link
            href="/"
            className="text-2xl font-black tracking-tight text-indigo-700"
          >
            Edu<span className="text-purple-600">Able</span>
          </Link>

          <Link
            href="/dashboard"
            className="text-sm font-semibold text-slate-600 hover:text-indigo-600"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 md:px-8">
        {/* Page Introduction */}
        <div className="mb-9">
          <span className="rounded-full bg-indigo-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
            Personalization
          </span>

          <h1 className="mt-5 text-3xl font-black md:text-4xl">
            Accessibility Settings
          </h1>

          <p className="mt-3 max-w-2xl leading-relaxed text-slate-500">
            Make EduAble work better for you. Customize your learning
            experience based on your preferences and needs.
          </p>
        </div>

        {/* Text Size */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl text-blue-700">
              Aa
            </span>

            <div>
              <h2 className="text-lg font-black">Text Size</h2>
              <p className="text-sm text-slate-500">
                Choose a comfortable reading size.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {(
              [
                ["small", "Small", "text-sm"],
                ["default", "Default", "text-base"],
                ["large", "Large", "text-lg"],
                ["extra-large", "Extra Large", "text-xl"],
              ] as const
            ).map(([value, label, textClass]) => (
              <button
                key={value}
                type="button"
                onClick={() => updateSetting("textSize", value)}
                aria-pressed={settings.textSize === value}
                className={`rounded-xl border-2 p-4 text-center transition focus:outline-none focus:ring-4 focus:ring-indigo-200 ${
                  settings.textSize === value
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 hover:border-indigo-300"
                }`}
              >
                <span className={`block font-black ${textClass}`}>Aa</span>
                <span className="mt-2 block text-sm font-semibold">
                  {label}
                </span>
                {settings.textSize === value && (
                  <span className="mt-1 block text-xs font-bold">
                    Selected
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Line Spacing */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-700">
              ☰
            </span>

            <div>
              <h2 className="text-lg font-black">Line Spacing</h2>
              <p className="text-sm text-slate-500">
                Adjust the space between lines of text.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {(
              [
                ["normal", "Normal"],
                ["relaxed", "Relaxed"],
                ["wide", "Wide"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => updateSetting("lineSpacing", value)}
                aria-pressed={settings.lineSpacing === value}
                className={`rounded-xl border-2 p-4 font-semibold transition focus:outline-none focus:ring-4 focus:ring-indigo-200 ${
                  settings.lineSpacing === value
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 hover:border-indigo-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        {/* Visual Preferences */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-black">Visual Preferences</h2>
            <p className="mt-1 text-sm text-slate-500">
              Adjust how the website looks and feels.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {toggleItems.map((item) => {
              const enabled = settings[item.key];

              return (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-5 py-5 first:pt-0 last:pb-0"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xl font-bold text-indigo-700">
                      {item.icon}
                    </span>

                    <div>
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-500">
                        {item.description}
                      </p>
                      <span
                        className={`mt-2 inline-block text-xs font-bold ${
                          enabled ? "text-emerald-600" : "text-slate-400"
                        }`}
                      >
                        {enabled ? "Enabled" : "Disabled"}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    aria-label={item.title}
                    onClick={() =>
                      updateSetting(item.key, !enabled)
                    }
                    className={`relative h-7 w-12 shrink-0 rounded-full transition focus:outline-none focus:ring-4 focus:ring-indigo-200 ${
                      enabled ? "bg-indigo-600" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                        enabled ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Text to Speech */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-5 flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-700">
              🔊
            </span>

            <div>
              <h2 className="text-lg font-black">Text-to-Speech</h2>
              <p className="text-sm text-slate-500">
                Listen to a sample of spoken text.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-5">
            <p className="leading-relaxed text-slate-700">
              Welcome to EduAble! Every child learns differently.
              Take your time, explore new ideas, and enjoy learning.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  speak(
                    "Welcome to EduAble! Every child learns differently. Take your time, explore new ideas, and enjoy learning."
                  )
                }
                className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
              >
                ▶ Listen
              </button>

              <button
                type="button"
                onClick={stopSpeaking}
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-indigo-200"
              >
                ■ Stop
              </button>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Voice availability depends on your browser and operating system.
            </p>
          </div>
        </section>

        {/* Preview */}
        <section className="mb-6 rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-6 md:p-8">
          <div className="mb-5 flex items-center gap-3">
            <span className="text-2xl">👀</span>
            <div>
              <h2 className="text-lg font-black text-indigo-950">
                Reading Preview
              </h2>
              <p className="text-sm text-indigo-700">
                See how your preferences affect text.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="text-xl font-black text-slate-800">
              Learning at Your Own Pace
            </h3>

            <p className="mt-3 leading-relaxed text-slate-600">
              Everyone has a different way of learning. You can adjust
              your reading preferences to make learning more comfortable.
              Remember, your learning journey is unique!
            </p>

            <div className="mt-5 rounded-lg bg-yellow-100 p-4 text-sm font-semibold text-yellow-900">
              Every small step is progress. Keep going!
            </div>
          </div>
        </section>

        {/* Save and Reset */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center md:p-8">
          <div>
            <h2 className="font-black">Your Preferences</h2>
            <p className="mt-1 text-sm text-slate-500">
              Changes are saved automatically on this device.
            </p>
          </div>

          <button
            type="button"
            onClick={resetSettings}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-4 focus:ring-indigo-200"
          >
            ↻ Reset to Default
          </button>
        </section>

        <div className="mt-8 text-center">
          <Link
            href="/dashboard"
            className="inline-flex rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-7 py-3 font-bold text-white shadow-md transition hover:from-indigo-700 hover:to-purple-700"
          >
            Back to Dashboard →
          </Link>
        </div>
      </div>
    </main>
  );
}
