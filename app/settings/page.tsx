
"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type AppSettings = {
  grade: string;
  dailyGoal: string;
  preferredSubjects: string[];
  dailyReminder: boolean;
  achievementUpdates: boolean;
  weeklySummary: boolean;
  soundEffects: boolean;
  learningTips: boolean;
};

type SaveStatus = "saved" | "saving" | "error";

const defaultSettings: AppSettings = {
  grade: "4",
  dailyGoal: "30",
  preferredSubjects: ["Mathematics", "Science", "English"],
  dailyReminder: true,
  achievementUpdates: true,
  weeklySummary: false,
  soundEffects: true,
  learningTips: true,
};

const subjectOptions = [
  "Mathematics",
  "Science",
  "Indonesian Language",
  "English",
  "Social Studies",
  "Arts & Creativity",
];

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  description: string;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-4">
      <span className="min-w-0">
        <span className="block text-sm font-bold text-slate-800">
          {label}
        </span>
        <span className="mt-1 block text-xs leading-5 text-slate-500">
          {description}
        </span>
      </span>

      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />

      <span
        aria-hidden="true"
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${
          checked ? "bg-blue-600" : "bg-slate-300"
        } after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition ${
          checked ? "after:translate-x-5" : ""
        }`}
      />
    </label>
  );
}

export default function SettingsPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [userId, setUserId] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const [loadError, setLoadError] = useState("");

  const skipInitialSave = useRef(true);

  // Load the authenticated user's settings from Supabase.
  useEffect(() => {
    let active = true;

    async function loadSettings() {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (!active) return;

      if (authError || !user) {
        router.replace("/login");
        return;
      }

      setUserId(user.id);

      const { data, error } = await supabase
        .from("user_settings")
        .select(
          "grade, daily_goal, preferred_subjects, reminders, achievement_updates, weekly_summary, sound_effects, learning_tips"
        )
        .eq("user_id", user.id)
        .maybeSingle();

      if (!active) return;

      if (error) {
        setLoadError("Unable to load your settings. Please try again.");
      } else if (data) {
        setSettings({
          grade: data.grade,
          dailyGoal: String(data.daily_goal),
          preferredSubjects: data.preferred_subjects ?? [],
          dailyReminder: data.reminders,
          achievementUpdates: data.achievement_updates,
          weeklySummary: data.weekly_summary,
          soundEffects: data.sound_effects,
          learningTips: data.learning_tips,
        });
      }

      setLoaded(true);
    }

    loadSettings();

    return () => {
      active = false;
    };
  }, [router, supabase]);

  // Save changed preferences to Supabase with a short debounce.
  useEffect(() => {
    if (!loaded || !userId) return;

    if (skipInitialSave.current) {
      skipInitialSave.current = false;
      return;
    }

    const timeout = window.setTimeout(async () => {
      const { error } = await supabase.from("user_settings").upsert(
        {
          user_id: userId,
          grade: settings.grade,
          daily_goal: Number(settings.dailyGoal),
          preferred_subjects: settings.preferredSubjects,
          reminders: settings.dailyReminder,
          achievement_updates: settings.achievementUpdates,
          weekly_summary: settings.weeklySummary,
          sound_effects: settings.soundEffects,
          learning_tips: settings.learningTips,
        },
        { onConflict: "user_id" }
      );

      setSaveStatus(error ? "error" : "saved");
    }, 500);

    return () => window.clearTimeout(timeout);
  }, [settings, loaded, userId, supabase]);

  function update<K extends keyof AppSettings>(
    key: K,
    value: AppSettings[K]
  ) {
    setSettings((current) => ({
      ...current,
      [key]: value,
    }));

    setSaveStatus("saving");
  }

  function toggleSubject(subject: string) {
    const selected = settings.preferredSubjects.includes(subject);

    update(
      "preferredSubjects",
      selected
        ? settings.preferredSubjects.filter((item) => item !== subject)
        : [...settings.preferredSubjects, subject]
    );
  }

  function resetSettings() {
    setSettings(defaultSettings);
    setSaveStatus("saving");
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:px-10">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/dashboard"
              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              ← Back to Dashboard
            </Link>

            <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
              Settings
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Customize your learning preferences and how EduAble keeps you
              updated.
            </p>
          </div>

          <div
            className={`rounded-full px-4 py-2 text-xs font-bold ${
              saveStatus === "saved"
                ? "bg-emerald-50 text-emerald-700"
                : saveStatus === "saving"
                  ? "bg-blue-50 text-blue-700"
                  : "bg-red-50 text-red-700"
            }`}
            aria-live="polite"
          >
            {saveStatus === "saved"
              ? "All changes saved"
              : saveStatus === "saving"
                ? "Saving changes..."
                : "Unable to save changes"}
          </div>
        </header>

        {loadError && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {loadError}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <p className="px-3 pb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              Preferences
            </p>

            <a
              href="#learning"
              className="block rounded-xl bg-blue-50 px-3 py-2.5 text-sm font-bold text-blue-700"
            >
              Learning preferences
            </a>

            <a
              href="#notifications"
              className="mt-1 block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Notifications
            </a>

            <a
              href="#app"
              className="mt-1 block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              App preferences
            </a>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <Link
                href="/accessibility"
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                <span aria-hidden="true">♿</span>
                Accessibility
              </Link>
            </div>
          </aside>

          <div className="space-y-6">
            <fieldset
              disabled={!loaded}
              className="space-y-6 disabled:opacity-70"
            >
              <section
                id="learning"
                className="scroll-mt-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="mb-5 flex items-start gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    📚
                  </span>

                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      Learning preferences
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Set your learning level, goals, and favorite subjects.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-sm font-bold text-slate-700">
                      Current grade
                    </span>
                    <span className="mt-1 block text-xs text-slate-500">
                      Used to personalize the learning content.
                    </span>

                    <select
                      value={settings.grade}
                      onChange={(event) =>
                        update("grade", event.target.value)
                      }
                      className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      {Array.from({ length: 9 }, (_, index) =>
                        String(index + 1)
                      ).map((grade) => (
                        <option key={grade} value={grade}>
                          Grade {grade}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-sm font-bold text-slate-700">
                      Daily learning goal
                    </span>
                    <span className="mt-1 block text-xs text-slate-500">
                      Choose how long you want to learn each day.
                    </span>

                    <select
                      value={settings.dailyGoal}
                      onChange={(event) =>
                        update("dailyGoal", event.target.value)
                      }
                      className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="15">15 minutes</option>
                      <option value="20">20 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="45">45 minutes</option>
                      <option value="60">60 minutes</option>
                    </select>
                  </label>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <h3 className="text-sm font-bold text-slate-800">
                    Favorite subjects
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Choose the subjects you are most interested in.
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {subjectOptions.map((subject) => (
                      <label
                        key={subject}
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-100 px-4 py-3 text-sm font-medium text-slate-700 hover:border-blue-200 hover:bg-blue-50/50"
                      >
                        <input
                          type="checkbox"
                          checked={settings.preferredSubjects.includes(subject)}
                          onChange={() => toggleSubject(subject)}
                          className="h-4 w-4 rounded border-slate-300 accent-blue-600"
                        />
                        {subject}
                      </label>
                    ))}
                  </div>
                </div>
              </section>

              <section
                id="notifications"
                className="scroll-mt-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="mb-2 flex items-start gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-50 text-xl">
                    🔔
                  </span>

                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      Notifications
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Choose which learning updates you want to receive.
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-slate-100">
                  <Toggle
                    checked={settings.dailyReminder}
                    onChange={(value) => update("dailyReminder", value)}
                    label="Daily learning reminder"
                    description="A gentle reminder to work toward your daily learning goal."
                  />

                  <Toggle
                    checked={settings.achievementUpdates}
                    onChange={(value) => update("achievementUpdates", value)}
                    label="Achievement updates"
                    description="Get notified when you earn XP or unlock a badge."
                  />

                  <Toggle
                    checked={settings.weeklySummary}
                    onChange={(value) => update("weeklySummary", value)}
                    label="Weekly learning summary"
                    description="Receive a summary of your learning activity and progress."
                  />
                </div>

                <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">
                  These preferences are saved to your account. Actual push or
                  email notifications are not enabled yet.
                </p>
              </section>

              <section
                id="app"
                className="scroll-mt-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="mb-2 flex items-start gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-xl">
                    ⚙️
                  </span>

                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      App preferences
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Control small parts of the app experience.
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-slate-100">
                  <Toggle
                    checked={settings.soundEffects}
                    onChange={(value) => update("soundEffects", value)}
                    label="Sound effects"
                    description="Play simple sounds for learning interactions and achievements when supported."
                  />

                  <Toggle
                    checked={settings.learningTips}
                    onChange={(value) => update("learningTips", value)}
                    label="Learning tips"
                    description="Show helpful study suggestions and encouragement on the dashboard."
                  />
                </div>
              </section>
            </fieldset>

            <section className="flex flex-col gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-bold text-slate-900">
                  Need to change how content is presented?
                </h2>
                <p className="mt-1 text-sm leading-5 text-slate-600">
                  Text size, contrast, reading support, focus mode, and motion
                  preferences are managed separately.
                </p>
              </div>

              <Link
                href="/accessibility"
                className="shrink-0 rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Open Accessibility →
              </Link>
            </section>

            <div className="flex justify-end pb-5">
              <button
                type="button"
                onClick={resetSettings}
                disabled={!loaded}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
              >
                Reset preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
