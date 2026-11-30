
"use client";

import Link from "next/link";
import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/auth/auth-provider";
import AppSidebar from "@/components/app-sidebar";

type UserProfile = {
  displayName: string;
  avatar: string;
};

type LearningProgress = {
  subject_slug: string;
  grade: string;
  chapter_slug: string;
  lesson_slug: string;
  status: string;
  progress_percent: number;
  time_spent_seconds: number;
  xp_earned: number;
  last_accessed_at: string | null;
  completed_at: string | null;
};

type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

const defaultProfile: UserProfile = {
  displayName: "Learner",
  avatar: "😊",
};

function subscribeToHydration() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

const subjects = [
  {
    slug: "mathematics",
    name: "Mathematics",
    icon: "🔢",
    color: "bg-blue-100",
    bar: "bg-blue-600",
    text: "text-blue-700",
  },
  {
    slug: "science",
    name: "Science",
    icon: "🔬",
    color: "bg-violet-100",
    bar: "bg-violet-600",
    text: "text-violet-700",
  },
  {
    slug: "english",
    name: "English",
    icon: "🌎",
    color: "bg-yellow-100",
    bar: "bg-yellow-500",
    text: "text-yellow-700",
  },
];

function formatLabel(value: string) {
  return value
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDuration(seconds: number) {
  if (seconds < 60) return "<1 min";

  const hours = seconds / 3600;

  if (hours < 1) {
    return `${Math.round(seconds / 60)} min`;
  }

  return Number.isInteger(hours)
    ? `${hours}h`
    : `${hours.toFixed(1)}h`;
}

function formatActivityTime(
  value: string | null,
  currentTime: Date | null
) {
  if (!value || !currentTime) return "Recently";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Recently";

  const today = currentTime.toDateString();

  const yesterday = new Date(currentTime);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today) {
    return `Today, ${date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  }

  if (date.toDateString() === yesterday.toDateString()) {
    return `Yesterday, ${date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function calculateStreak(
  progress: LearningProgress[],
  currentTime: Date | null
) {
  if (!currentTime) return 0;

  const activeDays = new Set(
    progress
      .map((item) => item.last_accessed_at)
      .filter((value): value is string => Boolean(value))
      .map((value) => {
        const date = new Date(value);

        return Number.isNaN(date.getTime())
          ? ""
          : date.toDateString();
      })
      .filter(Boolean)
  );

  const today = new Date(currentTime);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  let cursor: Date;

  if (activeDays.has(today.toDateString())) {
    cursor = today;
  } else if (activeDays.has(yesterday.toDateString())) {
    cursor = yesterday;
  } else {
    return 0;
  }

  let streak = 0;

  while (activeDays.has(cursor.toDateString())) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export default function DashboardPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const { user, loading: authLoading } = useAuth();

  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [progress, setProgress] = useState<LearningProgress[]>([]);
  const [quizXP, setQuizXP] = useState(0);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isClient = useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot
  );

  const currentTime = isClient ? new Date() : null;

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    const currentUser = user;
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError("");

      try {
        const [
          profileResult,
          progressResult,
          achievementsResult,
          quizResults,
        ] = await Promise.all([
          supabase
            .from("profiles")
            .select("display_name, avatar")
            .eq("id", currentUser.id)
            .maybeSingle(),

          supabase
            .from("learning_progress")
            .select(
              "subject_slug, grade, chapter_slug, lesson_slug, status, progress_percent, time_spent_seconds, xp_earned, last_accessed_at, completed_at"
            )
            .eq("user_id", currentUser.id)
            .order("last_accessed_at", { ascending: false }),

          supabase
            .from("user_achievements")
            .select("achievement_id")
            .eq("user_id", currentUser.id),

          supabase
            .from("quiz_results")
            .select("xp_earned")
            .eq("user_id", currentUser.id),
        ]);

        if (!active) return;

        // Profile
        if (profileResult.error) {
          console.error(
            "Profile loading error:",
            profileResult.error
          );
        }

        const metadata = currentUser.user_metadata ?? {};

        const fallbackName =
          metadata.display_name ||
          metadata.full_name ||
          currentUser.email?.split("@")[0] ||
          "Learner";

        setProfile({
          displayName:
            profileResult.data?.display_name || fallbackName,
          avatar: profileResult.data?.avatar || "😊",
        });

        // Learning progress
        if (progressResult.error) {
          console.error(
            "Progress loading error:",
            progressResult.error
          );

          setProgress([]);
          setError("Unable to load your learning progress.");
        } else {
          setProgress(
            (progressResult.data ?? []) as LearningProgress[]
          );
        }

        // Quiz XP
        if (quizResults.error) {
          console.error(
            "Quiz results loading error:",
            quizResults.error
          );

          setQuizXP(0);
        } else {
          const earnedQuizXP = (quizResults.data ?? []).reduce(
            (total, result) =>
              total + (Number(result.xp_earned) || 0),
            0
          );

          setQuizXP(earnedQuizXP);
        }

        // Achievements
        if (achievementsResult.error) {
          console.error(
            "Achievement loading error:",
            achievementsResult.error
          );

          setAchievements([]);
        } else {
          const achievementIds = (
            achievementsResult.data ?? []
          ).map((item) => item.achievement_id);

          if (achievementIds.length > 0) {
            const { data, error: catalogError } = await supabase
              .from("achievements")
              .select("id, title, description, icon")
              .in("id", achievementIds);

            if (!active) return;

            if (catalogError) {
              console.error(
                "Achievement catalog error:",
                catalogError
              );

              setAchievements([]);
            } else {
              setAchievements((data ?? []) as Achievement[]);
            }
          } else {
            setAchievements([]);
          }
        }
      } catch (err) {
        console.error("Dashboard loading error:", err);

        if (active) {
          setError(
            "Something went wrong while loading your dashboard."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [authLoading, user, router, supabase]);

  const completedLessons = progress.filter(
    (item) =>
      item.status === "completed" || Boolean(item.completed_at)
  ).length;

  const totalSeconds = progress.reduce(
    (total, item) =>
      total + (Number(item.time_spent_seconds) || 0),
    0
  );

  const progressXP = progress.reduce(
    (total, item) =>
      total + (Number(item.xp_earned) || 0),
    0
  );

  const totalXP = progressXP + quizXP;

  const streak = calculateStreak(progress, currentTime);

  const subjectProgress = subjects.map((subject) => {
    const records = progress.filter(
      (item) => item.subject_slug === subject.slug
    );

    const completed = records.filter(
      (item) =>
        item.status === "completed" || Boolean(item.completed_at)
    ).length;

    const averageProgress =
      records.length > 0
        ? Math.round(
            records.reduce(
              (total, item) =>
                total + (Number(item.progress_percent) || 0),
              0
            ) / records.length
          )
        : 0;

    const latestRecord = records[0];

    return {
      ...subject,
      progress: averageProgress,
      completed,
      total: records.length,
      chapter: latestRecord
        ? formatLabel(latestRecord.chapter_slug)
        : "Start your first lesson",
    };
  });

  const activities = progress.slice(0, 3);

  const stats = [
    {
      label: "Completed Lessons",
      value: loading ? "—" : completedLessons.toString(),
      icon: "📚",
      bg: "bg-blue-50",
      change: "Lessons completed",
    },
    {
      label: "Learning Hours",
      value: loading ? "—" : formatDuration(totalSeconds),
      icon: "⏱️",
      bg: "bg-violet-50",
      change: "Time spent learning",
    },
    {
      label: "Total XP",
      value: loading ? "—" : totalXP.toLocaleString("en-US"),
      icon: "⭐",
      bg: "bg-yellow-50",
      change: "Keep earning XP",
    },
    {
      label: "Learning Streak",
      value:
        loading || !isClient ? "—" : `${streak} days`,
      icon: "🔥",
      bg: "bg-orange-50",
      change: "Consecutive learning days",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">
        <AppSidebar />

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/90 px-5 py-4 backdrop-blur-lg sm:px-8 lg:px-10">
            <div>
              <p className="text-xs font-medium text-slate-400">
                Your personal learning space
              </p>

              <h1 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                My Dashboard
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/accessibility"
                aria-label="Accessibility settings"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-lg transition hover:bg-blue-50"
              >
                ♿
              </Link>

              <Link
                href="/profile"
                className="flex items-center gap-2 rounded-xl bg-blue-50 py-1.5 pl-1.5 pr-3"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-200 text-lg">
                  {profile.avatar}
                </div>

                <span className="hidden text-sm font-bold text-slate-700 sm:block">
                  {profile.displayName}
                </span>
              </Link>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-8 px-5 py-8 pb-24 sm:px-8 lg:px-10 lg:pb-8">
            {/* Welcome */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-violet-600 p-7 text-white sm:p-9">
              <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10" />
              <div className="absolute bottom-[-90px] right-40 h-52 w-52 rounded-full bg-violet-300/20" />

              <div className="relative z-10 max-w-xl">
                <span className="inline-flex rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-blue-50">
                  ✨ Your learning journey continues
                </span>

                <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                  Hello, {profile.displayName}! 👋
                  <br />
                  Ready to learn something new?
                </h2>

                <p className="mt-3 max-w-md leading-7 text-blue-100">
                  You are doing great! Keep exploring, practicing,
                  and celebrating every achievement.
                </p>

                <Link
                  href="/subjects"
                  className="mt-6 inline-flex rounded-xl bg-yellow-300 px-6 py-3 font-bold text-blue-950 transition hover:-translate-y-0.5 hover:bg-yellow-200"
                >
                  Explore subjects →
                </Link>
              </div>

              <div className="absolute bottom-5 right-8 hidden text-8xl opacity-90 xl:block">
                🚀
              </div>
            </section>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* Overview */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Your learning overview
                </h2>

                <span className="text-xs font-medium text-slate-400">
                  All time
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <article
                    key={stat.label}
                    className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-500">
                        {stat.label}
                      </p>

                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl ${stat.bg}`}
                      >
                        {stat.icon}
                      </span>
                    </div>

                    <p className="mt-4 text-3xl font-extrabold text-slate-900">
                      {stat.value}
                    </p>

                    <p className="mt-2 text-xs font-medium text-slate-400">
                      {stat.change}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* Continue Learning */}
            <section>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Continue learning
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Pick up where you left off.
                  </p>
                </div>

                <Link
                  href="/subjects"
                  className="text-sm font-bold text-blue-600 hover:text-blue-800"
                >
                  View all →
                </Link>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {subjectProgress.map((subject) => (
                  <article
                    key={subject.slug}
                    className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${subject.color}`}
                      >
                        {subject.icon}
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${subject.color} ${subject.text}`}
                      >
                        {subject.progress}% complete
                      </span>
                    </div>

                    <h3 className="mt-5 font-extrabold text-slate-900">
                      {subject.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {subject.chapter}
                    </p>

                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${subject.bar}`}
                        style={{
                          width: `${Math.min(
                            100,
                            Math.max(0, subject.progress)
                          )}%`,
                        }}
                      />
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                      <span>
                        {subject.completed} of {subject.total} lessons
                      </span>

                      <Link
                        href={`/subjects/${subject.slug}`}
                        className="font-bold text-blue-600 hover:text-blue-800"
                      >
                        Continue →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Activity and Achievements */}
            <div className="grid gap-6 xl:grid-cols-5">
              <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-extrabold text-slate-900">
                    Recent activity
                  </h2>

                  <Link
                    href="/progress"
                    className="text-xs font-bold text-blue-600"
                  >
                    View history →
                  </Link>
                </div>

                <div className="mt-5 divide-y divide-slate-100">
                  {loading ? (
                    <p className="py-5 text-sm text-slate-400">
                      Loading your activity...
                    </p>
                  ) : activities.length > 0 ? (
                    activities.map((activity, index) => {
                      const subject = subjects.find(
                        (item) =>
                          item.slug === activity.subject_slug
                      );

                      return (
                        <div
                          key={`${activity.subject_slug}-${activity.lesson_slug}-${index}`}
                          className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                        >
                          <div
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${
                              subject?.color || "bg-blue-100"
                            }`}
                          >
                            {subject?.icon || "📚"}
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="truncate text-sm font-bold text-slate-800">
                              {formatLabel(activity.lesson_slug)}
                            </h3>

                            <p className="mt-1 text-xs text-slate-400">
                              {formatLabel(activity.subject_slug)}
                            </p>
                          </div>

                          <span className="hidden text-xs text-slate-400 sm:block">
                            {formatActivityTime(
                              activity.last_accessed_at,
                              currentTime
                            )}
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <div className="py-8 text-center">
                      <p className="text-3xl">📖</p>

                      <p className="mt-3 text-sm font-semibold text-slate-700">
                        No learning activity yet
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Your recent lessons will appear here.
                      </p>
                    </div>
                  )}
                </div>
              </section>

              <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="flex items-center justify-between">
                  <h2 className="font-extrabold text-slate-900">
                    Your achievements
                  </h2>

                  <Link
                    href="/achievements"
                    className="text-xs font-bold text-blue-600"
                  >
                    See all →
                  </Link>
                </div>

                <div className="mt-5 flex flex-col gap-4">
                  {loading ? (
                    <p className="text-sm text-slate-400">
                      Loading achievements...
                    </p>
                  ) : achievements.length > 0 ? (
                    achievements.slice(0, 4).map((achievement) => (
                      <div
                        key={achievement.id}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-50 text-2xl">
                          {achievement.icon}
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-slate-800">
                            {achievement.title}
                          </h3>

                          <p className="mt-1 text-xs text-slate-400">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-8 text-center">
                      <p className="text-3xl">🏆</p>

                      <p className="mt-3 text-sm font-semibold text-slate-700">
                        Your journey starts here!
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Complete lessons and quizzes to earn achievements.
                      </p>
                    </div>
                  )}
                </div>
              </section>
            </div>

            {/* Reminder */}
            <section className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-yellow-100 bg-yellow-50 p-6 sm:flex-row">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-200 text-2xl">
                  💡
                </div>

                <div>
                  <h2 className="font-extrabold text-slate-900">
                    A little reminder
                  </h2>

                  <p className="mt-1 text-sm text-slate-600">
                    Progress is progress, no matter how small. Keep being curious!
                  </p>
                </div>
              </div>

              <span className="text-sm font-bold text-yellow-800">
                You can do it! 🌟
              </span>
            </section>

            <footer className="pb-4 text-center text-xs text-slate-400">
              © 2026 EduAble · Learning without limits.
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}
