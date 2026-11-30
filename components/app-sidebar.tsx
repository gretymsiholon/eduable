
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/auth/auth-provider";

type UserProfile = {
  displayName: string;
  avatar: string;
};

const DEFAULT_PROFILE: UserProfile = {
  displayName: "Learner",
  avatar: "😊",
};

const navigation = [
  { label: "Dashboard", icon: "⌂", href: "/dashboard" },
  { label: "Explore Subjects", icon: "◎", href: "/subjects" },
  { label: "My Progress", icon: "▥", href: "/progress" },
  { label: "Achievements", icon: "♕", href: "/achievements" },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { user, loading, signOut } = useAuth();
  const supabase = useMemo(() => createClient(), []);

  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const loadProfile = useCallback(async () => {
    if (!user) {
      setProfile(DEFAULT_PROFILE);
      return;
    }

    const metadata = user.user_metadata ?? {};

    const fallbackName =
      metadata.display_name ||
      metadata.full_name ||
      user.email?.split("@")[0] ||
      DEFAULT_PROFILE.displayName;

    const fallbackProfile: UserProfile = {
      displayName: fallbackName,
      avatar: metadata.avatar || DEFAULT_PROFILE.avatar,
    };

    const { data, error } = await supabase
      .from("profiles")
      .select("display_name, avatar")
      .eq("id", user.id)
      .maybeSingle();

    if (error || !data) {
      setProfile(fallbackProfile);
      return;
    }

    setProfile({
      displayName: data.display_name || fallbackName,
      avatar: data.avatar || DEFAULT_PROFILE.avatar,
    });
  }, [supabase, user]);

  useEffect(() => {
    if (loading) return;

    let active = true;

    async function load() {
      await loadProfile();
    }

    load();

    const handleProfileUpdate = () => {
      if (active) load();
    };

    window.addEventListener(
      "eduable-profile-updated",
      handleProfileUpdate
    );

    return () => {
      active = false;
      window.removeEventListener(
        "eduable-profile-updated",
        handleProfileUpdate
      );
    };
  }, [loading, loadProfile]);

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    const error = await signOut();

    if (error) {
      setLogoutError("Unable to log out. Please try again.");
      setLoggingOut(false);
    }
  }

  function isActive(href: string) {
    return href === "/subjects"
      ? pathname === "/subjects" || pathname.startsWith("/subjects/")
      : pathname === href;
  }

  return (
    <>
      <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-slate-100 bg-white px-5 py-7 lg:flex">
        <Link href="/" className="flex items-center gap-2.5 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-xl font-bold text-white">
            E
          </div>
          <span className="text-2xl font-extrabold text-slate-900">
            Edu<span className="text-blue-600">Able</span>
          </span>
        </Link>

        <div className="mt-12">
          <p className="px-3 text-xs font-bold uppercase tracking-widest text-slate-400">
            Learning Space
          </p>

          <nav className="mt-4 flex flex-col gap-2" aria-label="Main navigation">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-blue-700"
                  }`}
                >
                  <span className="text-xl" aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-10">
          <p className="px-3 text-xs font-bold uppercase tracking-widest text-slate-400">
            Preferences
          </p>

          <nav className="mt-4 flex flex-col gap-2" aria-label="Preferences">
            <Link
              href="/accessibility"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-blue-700"
            >
              <span className="text-xl" aria-hidden="true">♿</span>
              Accessibility
            </Link>

            <Link
              href="/settings"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-blue-700"
            >
              <span className="text-xl" aria-hidden="true">⚙</span>
              Settings
            </Link>
          </nav>
        </div>

        <div className="mt-auto">
          <div className="mb-4 rounded-2xl border border-slate-100 bg-slate-50 p-3">
            <Link
              href="/profile"
              className="flex items-center gap-3 rounded-xl transition hover:opacity-80"
              aria-label="Open profile"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-2xl">
                {profile.avatar}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-slate-800">
                  {loading ? "Loading..." : profile.displayName}
                </span>
                <span className="block text-xs text-slate-400">
                  View profile
                </span>
              </span>

              <span className="text-slate-400" aria-hidden="true">›</span>
            </Link>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-5 text-white">
            <div className="text-3xl">🌈</div>
            <h3 className="mt-3 font-bold">Keep growing!</h3>
            <p className="mt-2 text-xs leading-5 text-blue-100">
              Every small step brings you closer to your goals.
            </p>
            <Link
              href="/subjects"
              className="mt-4 inline-block rounded-lg bg-yellow-300 px-4 py-2 text-xs font-bold text-blue-950 hover:bg-yellow-200"
            >
              Start learning →
            </Link>
          </div>

          {logoutError && (
            <p className="mt-3 text-xs text-red-600" role="alert">
              {logoutError}
            </p>
          )}

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut || loading}
            className="mt-4 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="text-xl" aria-hidden="true">↪</span>
            {loggingOut ? "Logging out..." : "Log out"}
          </button>
        </div>
      </aside>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t border-slate-200 bg-white/95 px-1 py-2 shadow-lg backdrop-blur lg:hidden"
        aria-label="Mobile navigation"
      >
        {navigation.map((item) => {
          const active = isActive(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-w-0 flex-col items-center gap-1 rounded-lg px-1 py-1 text-[10px] font-semibold ${
                active ? "text-blue-700" : "text-slate-500"
              }`}
            >
              <span className="text-lg" aria-hidden="true">
                {item.icon}
              </span>
              <span>
                {item.label === "Explore Subjects"
                  ? "Subjects"
                  : item.label === "My Progress"
                    ? "Progress"
                    : item.label}
              </span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut || loading}
          className="flex min-w-0 flex-col items-center gap-1 rounded-lg px-1 py-1 text-[10px] font-semibold text-red-600 disabled:opacity-50"
        >
          <span className="text-lg" aria-hidden="true">↪</span>
          <span>{loggingOut ? "..." : "Log out"}</span>
        </button>
      </nav>
    </>
  );
}
