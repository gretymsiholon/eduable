
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { createClient } from "@/lib/supabase/client";

type WeeklySummary = {
  userId: string;
  status: "success" | "error";
  hasActivity: boolean;
  dailyCounts: number[];
  activeDays: number;
  weeklyXP: number;
};

const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getWeekStart(date: Date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);

  const day = (result.getDay() + 6) % 7;
  result.setDate(result.getDate() - day);

  return result;
}

function getDayDifference(date: Date, weekStart: Date) {
  const dateValue = Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );

  const startValue = Date.UTC(
    weekStart.getFullYear(),
    weekStart.getMonth(),
    weekStart.getDate()
  );

  return Math.floor((dateValue - startValue) / 86400000);
}

function GuestRewards() {
  return (
    <div className="mt-6 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-violet-600 p-5 text-white sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-blue-100">
            Discover the fun of learning
          </p>
          <h4 className="mt-1 text-xl font-extrabold sm:text-2xl">
            Learning Rewards
          </h4>
        </div>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl">
          🏆
        </div>
      </div>

      <p className="mt-3 text-sm leading-6 text-blue-100">
        Every step forward deserves to be celebrated. Learn, collect rewards,
        and celebrate your achievements!
      </p>

      <div className="mt-5 grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-white/10 p-3 text-center">
          <span className="text-2xl">⭐</span>
          <p className="mt-2 text-xs font-bold">Earn XP</p>
        </div>
        <div className="rounded-xl bg-white/10 p-3 text-center">
          <span className="text-2xl">🏅</span>
          <p className="mt-2 text-xs font-bold">Unlock Badges</p>
        </div>
        <div className="rounded-xl bg-white/10 p-3 text-center">
          <span className="text-2xl">🔥</span>
          <p className="mt-2 text-xs font-bold">Build Streaks</p>
        </div>
      </div>

      <Link
        href="/register"
        className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-yellow-300 px-5 py-3 font-extrabold text-blue-950 transition hover:bg-yellow-200"
      >
        Get Started <span className="ml-2">→</span>
      </Link>
    </div>
  );
}

function ProgressLoading() {
  return (
    <div className="mt-6 animate-pulse rounded-2xl bg-slate-100 p-6">
      <div className="h-4 w-32 rounded bg-slate-200" />
      <div className="mt-4 h-8 w-20 rounded bg-slate-200" />
      <div className="mt-5 h-3 rounded-full bg-slate-200" />
      <div className="mt-6 flex h-16 items-end justify-between gap-3">
        {dayLabels.map((day) => (
          <div
            key={day}
            className="h-8 w-full rounded-t-lg bg-slate-200"
          />
        ))}
      </div>
    </div>
  );
}

function WeeklyProgress({ summary }: { summary: WeeklySummary }) {
  const percentage = Math.round((summary.activeDays / 7) * 100);
  const maxCount = Math.max(...summary.dailyCounts, 1);

  return (
    <div className="mt-6 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-violet-600 p-5 text-white sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-blue-100">
            Your weekly progress
          </p>
          <h4 className="mt-1 text-xl font-extrabold">Weekly Activity</h4>
        </div>
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-blue-50">
          This week
        </span>
      </div>

      <div className="mt-5 flex items-end justify-between gap-3">
        <div>
          <span className="text-4xl font-extrabold tabular-nums">
            {percentage}%
          </span>
          <p className="mt-1 text-xs text-blue-100">
            {summary.activeDays} of 7 days active
          </p>
        </div>
        <span className="text-3xl" aria-hidden="true">
          {summary.activeDays >= 5 ? "🚀" : summary.activeDays > 0 ? "✨" : "🌱"}
        </span>
      </div>

      <div
        className="mt-4 h-3 overflow-hidden rounded-full bg-white/20"
        role="progressbar"
        aria-label="Weekly active days"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-yellow-300 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-6 flex items-end justify-between gap-2">
        {summary.dailyCounts.map((count, index) => {
          const height =
            count === 0 ? 8 : Math.max(14, (count / maxCount) * 44);

          return (
            <div
              key={dayLabels[index]}
              className="flex min-w-0 flex-1 flex-col items-center gap-2"
            >
              <div className="flex h-12 w-full items-end justify-center">
                <div
                  className={`w-full max-w-7 rounded-t-lg transition-all ${
                    count > 0 ? "bg-yellow-300" : "bg-white/25"
                  }`}
                  style={{ height: `${height}px` }}
                  title={`${count} ${count === 1 ? "quiz" : "quizzes"}`}
                />
              </div>
              <span className="text-[10px] font-medium text-blue-100 sm:text-xs">
                {dayLabels[index]}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4">
        <p className="text-xs text-blue-100">
          {summary.activeDays === 0
            ? "A new week is a new opportunity. Start learning today!"
            : "Every learning step counts. Keep it up!"}
        </p>
        <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
          +{summary.weeklyXP} XP this week
        </span>
      </div>

      {summary.activeDays === 0 && (
        <Link
          href="/subjects"
          className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-yellow-300 px-5 py-3 font-extrabold text-blue-950 transition hover:bg-yellow-200"
        >
          Explore Subjects <span className="ml-2">→</span>
        </Link>
      )}
    </div>
  );
}

function NewLearner() {
  return (
    <div className="mt-6 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-violet-600 p-5 text-white sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-blue-100">
            Your weekly progress
          </p>
          <h4 className="mt-1 text-xl font-extrabold">A Fresh Start!</h4>
        </div>
        <span className="text-3xl">🌱</span>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <div>
          <span className="text-4xl font-extrabold">0%</span>
          <p className="mt-1 text-xs text-blue-100">
            Your learning journey starts here
          </p>
        </div>
      </div>

      <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/20">
        <div className="h-full w-0 rounded-full bg-yellow-300" />
      </div>

      <p className="mt-4 text-sm leading-6 text-blue-100">
        Your learning journey is waiting! Complete your first quiz and watch
        your progress grow.
      </p>

      <Link
        href="/subjects"
        className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-yellow-300 px-5 py-3 font-extrabold text-blue-950 transition hover:bg-yellow-200"
      >
        Explore Subjects <span className="ml-2">→</span>
      </Link>
    </div>
  );
}

export default function HeroLearningCard() {
  const { user, loading: authLoading } = useAuth();
  const [summary, setSummary] = useState<WeeklySummary | null>(null);

  useEffect(() => {
    if (authLoading || !user) return;

    let cancelled = false;

    async function loadWeeklyProgress() {
      const supabase = createClient();

      const { data, error, count } = await supabase
        .from("quiz_results")
        .select("completed_at, xp_earned", { count: "exact" })
        .eq("user_id", user!.id)
        .order("completed_at", { ascending: false })
        .limit(500);

      if (cancelled) return;

      if (error) {
        setSummary({
          userId: user!.id,
          status: "error",
          hasActivity: false,
          dailyCounts: Array(7).fill(0),
          activeDays: 0,
          weeklyXP: 0,
        });
        return;
      }

      const weekStart = getWeekStart(new Date());
      const dailyCounts = Array(7).fill(0) as number[];
      let weeklyXP = 0;

      for (const result of data ?? []) {
        const completedAt = new Date(result.completed_at);
        const dayIndex = getDayDifference(completedAt, weekStart);

        if (dayIndex >= 0 && dayIndex < 7) {
          dailyCounts[dayIndex]++;
          weeklyXP += Number(result.xp_earned) || 0;
        }
      }

      setSummary({
        userId: user!.id,
        status: "success",
        hasActivity: (count ?? data?.length ?? 0) > 0,
        dailyCounts,
        activeDays: dailyCounts.filter((value) => value > 0).length,
        weeklyXP,
      });
    }

    loadWeeklyProgress();

    return () => {
      cancelled = true;
    };
  }, [authLoading, user]);

  return (
    <>
      {authLoading ? (
        <ProgressLoading />
      ) : !user ? (
        <GuestRewards />
      ) : !summary || summary.userId !== user.id ? (
        <ProgressLoading />
      ) : summary.status === "error" ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="font-bold text-slate-800">
            Your progress is temporarily unavailable.
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            You can still explore lessons and activities while we reconnect
            your learning data.
          </p>
          <Link
            href="/subjects"
            className="mt-4 inline-flex font-bold text-blue-700 hover:text-blue-800"
          >
            Explore Subjects →
          </Link>
        </div>
      ) : summary.hasActivity ? (
        <WeeklyProgress summary={summary} />
      ) : (
        <NewLearner />
      )}
    </>
  );
}
