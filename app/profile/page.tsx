
"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/auth/auth-provider";

type UserProfile = {
  fullName: string;
  displayName: string;
  avatar: string;
  bio: string;
};

const defaultProfile: UserProfile = {
  fullName: "",
  displayName: "",
  avatar: "😊",
  bio: "",
};

const avatars = ["😊", "😎", "🦊", "🐼", "🐸", "🦄", "🐯", "🐻"];
const STORAGE_KEY = "eduable-user-profile";

export default function ProfilePage() {
  const router = useRouter();
  const supabase = createClient();
  const { signOut } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [userId, setUserId] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setError("");

    const logoutError = await signOut();

    if (logoutError) {
      setError("Unable to log out. Please try again.");
      setLoggingOut(false);
    }
  }

  useEffect(() => {
    let active = true;
    async function handleLogout() {
      if (loggingOut) return;

      setLoggingOut(true);
      setError("");

      const logoutError = await signOut();

      if (logoutError) {
        setError("Unable to log out. Please try again.");
        setLoggingOut(false);
      }
    }
    async function loadProfile() {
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

      const { data, error: profileError } = await supabase
        .from("profiles")
        .select("full_name, display_name, avatar, bio")
        .eq("id", user.id)
        .maybeSingle();

      if (!active) return;

      if (profileError) {
        setError("Unable to load your profile. Please try again.");
      } else {
        const metadataName = user.user_metadata?.full_name ?? "";
        const initialName = data?.full_name || metadataName;

        const loadedProfile: UserProfile = {
          fullName: initialName,
          displayName:
            data?.display_name ||
            user.user_metadata?.display_name ||
            initialName.split(/\s+/)[0] ||
            "",
          avatar: data?.avatar || "😊",
          bio: data?.bio || "",
        };

        setProfile(loadedProfile);

        // Temporary compatibility with the existing sidebar profile display.
        localStorage.setItem(STORAGE_KEY, JSON.stringify(loadedProfile));
        window.dispatchEvent(new Event("eduable-profile-updated"));
      }

      setLoaded(true);
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [router, supabase]);

  function update<K extends keyof UserProfile>(
    key: K,
    value: UserProfile[K]
  ) {
    setProfile((current) => ({ ...current, [key]: value }));
    setSaved(false);
    setError("");
  }

  async function saveProfileData(nextProfile: UserProfile) {
    if (!userId) return false;

    setSaving(true);
    setSaved(false);
    setError("");

    const { error: saveError } = await supabase.from("profiles").upsert(
      {
        id: userId,
        full_name: nextProfile.fullName.trim(),
        display_name: nextProfile.displayName.trim(),
        avatar: nextProfile.avatar,
        bio: nextProfile.bio.trim(),
      },
      { onConflict: "id" }
    );

    setSaving(false);

    if (saveError) {
      setError("Unable to save your profile. Please try again.");
      return false;
    }

    setProfile(nextProfile);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProfile));
    window.dispatchEvent(new Event("eduable-profile-updated"));
    setSaved(true);

    return true;
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await saveProfileData(profile);
  }

  async function resetProfile() {
    const confirmed = window.confirm(
      "Reset your profile information to the default values?"
    );

    if (!confirmed) return;

    const reset = { ...defaultProfile };
    setProfile(reset);
    await saveProfileData(reset);
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8">
          <Link
            href="/"
            className="text-2xl font-black tracking-tight text-indigo-700"
          >
            Edu<span className="text-purple-600">Able</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className="rounded-xl bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 transition hover:bg-blue-100"
            >
              ← Dashboard
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
            >
              {loggingOut ? "Logging out..." : "Log out"}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-9 md:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold text-blue-600">YOUR ACCOUNT</p>
          <h1 className="mt-2 text-3xl font-black text-slate-900 md:text-4xl">
            My Profile
          </h1>
          <p className="mt-2 max-w-2xl leading-7 text-slate-500">
            Make your learning space feel like yours. You can update your
            profile whenever you like.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <aside className="space-y-5">
            <section className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
              <div className="h-24 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600" />

              <div className="-mt-12 px-6 pb-6">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white bg-yellow-100 text-5xl shadow-sm">
                  {profile.avatar}
                </div>

                <h2 className="mt-4 text-xl font-extrabold text-slate-900">
                  {profile.displayName || "Your name"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {profile.fullName || "Add your full name"}
                </p>

                <p className="mt-4 text-sm leading-6 text-slate-600">
                  {profile.bio || "Your personal introduction will appear here."}
                </p>

                <div className="mt-5 rounded-xl bg-emerald-50 px-4 py-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                    Profile status
                  </p>
                  <p className="mt-1 text-sm font-semibold text-emerald-900">
                    {loaded ? "Connected to your account" : "Loading profile..."}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-xl">
                  🔒
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-800">
                    Account privacy
                  </h3>
                  <p className="text-xs text-slate-500">
                    Your profile is stored in your account.
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-500">
                Your profile is associated with your authenticated EduAble
                account and protected by database access policies.
              </p>
            </section>
          </aside>

          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-7">
              <h2 className="text-xl font-extrabold text-slate-900">
                Personal Information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                These details personalize your EduAble experience.
              </p>
            </div>

            <form onSubmit={saveProfile} className="space-y-7">
              <fieldset disabled={!loaded || saving}>
                <legend className="mb-3 text-sm font-bold text-slate-800">
                  Choose your avatar
                </legend>

                <div className="flex flex-wrap gap-3">
                  {avatars.map((avatar) => (
                    <button
                      key={avatar}
                      type="button"
                      onClick={() => update("avatar", avatar)}
                      aria-label={`Choose ${avatar} avatar`}
                      aria-pressed={profile.avatar === avatar}
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border text-2xl transition hover:-translate-y-0.5 ${
                        profile.avatar === avatar
                          ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                          : "border-slate-200 bg-white hover:border-blue-300"
                      }`}
                    >
                      {avatar}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-700">
                    Full Name
                  </span>
                  <input
                    value={profile.fullName}
                    onChange={(event) =>
                      update("fullName", event.target.value)
                    }
                    maxLength={60}
                    placeholder="Enter your full name"
                    disabled={!loaded || saving}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:bg-slate-50"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-700">
                    Display Name
                  </span>
                  <input
                    value={profile.displayName}
                    onChange={(event) =>
                      update("displayName", event.target.value)
                    }
                    maxLength={24}
                    placeholder="What should we call you?"
                    disabled={!loaded || saving}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:bg-slate-50"
                  />
                  <span className="mt-1 block text-xs text-slate-400">
                    This name appears around your learning space.
                  </span>
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-700">
                  About Me
                </span>
                <textarea
                  value={profile.bio}
                  onChange={(event) => update("bio", event.target.value)}
                  maxLength={180}
                  rows={4}
                  placeholder="Tell us a little about yourself..."
                  disabled={!loaded || saving}
                  className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm leading-6 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:bg-slate-50"
                />
                <span className="mt-1 block text-right text-xs text-slate-400">
                  {profile.bio.length}/180
                </span>
              </label>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={resetProfile}
                  disabled={!loaded || saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Reset to Default
                </button>

                <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                  {saved && (
                    <span
                      role="status"
                      className="text-sm font-semibold text-emerald-600"
                    >
                      Profile saved to your account!
                    </span>
                  )}

                  <button
                    type="submit"
                    disabled={!loaded || saving}
                    className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </form>
          </section>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          Your profile is saved to your EduAble account and can be accessed
          across devices.
        </p>
      </div>
    </main>
  );
}
