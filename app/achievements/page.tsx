// achievment page
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getLearningProgress, type LearningProgress } from "@/lib/learning-progress";

const navigation = [
  { label: "Dashboard", icon: "⌂", href: "/dashboard" },
  { label: "My Learning", icon: "▤", href: "/subjects" },
  { label: "Explore Subjects", icon: "◎", href: "/subjects" },
  { label: "My Progress", icon: "▥", href: "/progress" },
  { label: "Achievements", icon: "♕", href: "/achievements" },
];

export default function AchievementsPage() {
  const [progress, setProgress] = useState<LearningProgress>({ results: [], totalXp: 0 });
  const [loaded, setLoaded] = useState(false);

useEffect(() => {
  let isMounted = true;

  async function loadProgress() {
    try {
      const data = await getLearningProgress();

      if (isMounted) {
        setProgress(data);
      }
    } catch (error) {
      console.error("Failed to load learning progress:", error);
    } finally {
      if (isMounted) {
        setLoaded(true);
      }
    }
  }

  loadProgress();

  return () => {
    isMounted = false;
  };
}, []);

  const completedChapters = useMemo(() => new Set(progress.results.map((item) => `${item.subjectSlug}/${item.chapterSlug}/grade-${item.grade}`)).size, [progress.results]);
  const perfectScores = progress.results.filter((item) => item.percentage === 100).length;
  const subjectsExplored = new Set(progress.results.map((item) => item.subjectSlug)).size;

  const achievements = [
    { id: "first-quiz", icon: "🌱", title: "First Steps", description: "Complete your very first quiz.", target: 1, current: progress.results.length, unit: "quiz attempts", unlocked: progress.results.length >= 1, reward: 25, group: "Getting started" },
    { id: "five-quizzes", icon: "✏️", title: "Practice Makes Progress", description: "Complete 5 quiz attempts and build a learning habit.", target: 5, current: progress.results.length, unit: "quiz attempts", unlocked: progress.results.length >= 5, reward: 50, group: "Learning habits" },
    { id: "ten-quizzes", icon: "📚", title: "Curious Learner", description: "Complete 10 quizzes across your learning journey.", target: 10, current: progress.results.length, unit: "quiz attempts", unlocked: progress.results.length >= 10, reward: 100, group: "Learning habits" },
    { id: "five-chapters", icon: "🗺️", title: "Chapter Explorer", description: "Complete quizzes in 5 different chapters.", target: 5, current: completedChapters, unit: "chapters", unlocked: completedChapters >= 5, reward: 100, group: "Exploration" },
    { id: "three-subjects", icon: "🌈", title: "Knowledge Explorer", description: "Try learning in 3 different subjects.", target: 3, current: subjectsExplored, unit: "subjects", unlocked: subjectsExplored >= 3, reward: 100, group: "Exploration" },
    { id: "xp-500", icon: "⭐", title: "XP Collector", description: "Earn a total of 500 XP.", target: 500, current: progress.totalXp, unit: "XP", unlocked: progress.totalXp >= 500, reward: 100, group: "XP milestones" },
    { id: "xp-1000", icon: "🏆", title: "Rising Star", description: "Earn a total of 1,000 XP.", target: 1000, current: progress.totalXp, unit: "XP", unlocked: progress.totalXp >= 1000, reward: 200, group: "XP milestones" },
    { id: "perfect-score", icon: "💯", title: "Perfect Score", description: "Get 100% on a quiz.", target: 1, current: perfectScores, unit: "perfect quiz scores", unlocked: perfectScores >= 1, reward: 75, group: "Quiz skills" },
  ];

  const unlockedCount = achievements.filter((item) => item.unlocked).length;
  const groups = [...new Set(achievements.map((item) => item.group))];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">
        

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/90 px-5 py-4 backdrop-blur-lg sm:px-8 lg:px-10"><div><p className="text-xs font-medium text-slate-400">Celebrate every milestone</p><h1 className="text-lg font-extrabold text-slate-900 sm:text-xl">Achievements</h1></div><Link href="/dashboard" className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">Dashboard</Link></header>

          <div className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-8 lg:px-10">
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-violet-600 p-7 text-white sm:p-9"><div className="relative z-10 max-w-2xl"><span className="inline-flex rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">🏅 Your milestones</span><h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Every achievement tells a story.</h2><p className="mt-3 leading-7 text-blue-100">Celebrate your effort, curiosity, and consistency. Unlock badges as you explore subjects and complete quizzes at your own pace.</p></div><div className="absolute -bottom-8 right-8 hidden text-8xl opacity-30 sm:block">🏆</div></section>

            <section className="grid gap-4 sm:grid-cols-3"><article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><p className="text-sm font-medium text-slate-500">Badges unlocked</p><p className="mt-3 text-3xl font-extrabold text-slate-900">{loaded ? `${unlockedCount}/${achievements.length}` : "—"}</p><p className="mt-1 text-xs text-slate-400">Keep learning to collect more</p></article><article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><p className="text-sm font-medium text-slate-500">Total XP earned</p><p className="mt-3 text-3xl font-extrabold text-slate-900">{loaded ? progress.totalXp.toLocaleString("en-US") : "—"}</p><p className="mt-1 text-xs text-slate-400">Your effort adds up</p></article><article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><p className="text-sm font-medium text-slate-500">Perfect quiz scores</p><p className="mt-3 text-3xl font-extrabold text-slate-900">{loaded ? perfectScores : "—"}</p><p className="mt-1 text-xs text-slate-400">Quizzes completed with 100%</p></article></section>

            <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"><div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center"><div><h2 className="text-lg font-extrabold text-slate-900">Your badge collection</h2><p className="mt-1 text-sm text-slate-500">Unlock badges by reaching learning milestones.</p></div><span className="rounded-full bg-yellow-50 px-3 py-1.5 text-xs font-bold text-yellow-700">{loaded ? `${unlockedCount} unlocked` : "Loading…"}</span></div>
              <div className="mt-7 space-y-8">{groups.map((group) => <div key={group}><h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400">{group}</h3><div className="mt-3 grid gap-4 md:grid-cols-2">{achievements.filter((item) => item.group === group).map((item) => { const percentage = Math.min(100, Math.round((item.current / item.target) * 100)); return <article key={item.id} className={`rounded-2xl border p-5 transition ${item.unlocked ? "border-yellow-200 bg-yellow-50/60" : "border-slate-100 bg-white"}`}><div className="flex items-start gap-4"><div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl ${item.unlocked ? "bg-yellow-100" : "bg-slate-100 grayscale"}`} aria-hidden="true">{item.icon}</div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h4 className="font-extrabold text-slate-900">{item.title}</h4><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${item.unlocked ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{item.unlocked ? "Unlocked" : "In progress"}</span></div><p className="mt-1 text-sm leading-6 text-slate-500">{item.description}</p><div className="mt-4 flex items-center justify-between text-xs font-semibold text-slate-500"><span>{Math.min(item.current, item.target).toLocaleString("en-US")} / {item.target.toLocaleString("en-US")} {item.unit}</span><span>🎁 {item.reward} XP</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200"><div className={`h-full rounded-full ${item.unlocked ? "bg-emerald-500" : "bg-blue-600"}`} style={{ width: `${percentage}%` }} /></div></div></div></article>; })}</div></div>)}</div>
            </section>

            <section className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:flex-row"><div><h2 className="font-extrabold text-slate-900">Your next milestone is waiting</h2><p className="mt-1 text-sm text-slate-600">Choose a subject, try a lesson, and keep building your collection.</p></div><Link href="/subjects" className="shrink-0 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700">Explore subjects →</Link></section>
            <footer className="pb-4 text-center text-xs text-slate-400">© 2026 EduAble · Learning without limits.</footer>
          </div>
        </div>
      </div>
    </main>
  );
}
