//progress page
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  getLearningProgress,
  getLearningStreak,
  type LearningProgress,
  type QuizResult,
} from "@/lib/learning-progress";

const subjects = [
  { slug: "mathematics", name: "Mathematics", icon: "🔢", color: "bg-blue-100", bar: "bg-blue-600" },
  { slug: "science", name: "Science", icon: "🔬", color: "bg-violet-100", bar: "bg-violet-600" },
  { slug: "indonesian", name: "Indonesian Language", icon: "📖", color: "bg-rose-100", bar: "bg-rose-500" },
  { slug: "english", name: "English", icon: "🌎", color: "bg-yellow-100", bar: "bg-yellow-500" },
  { slug: "social-studies", name: "Social Studies", icon: "🌏", color: "bg-emerald-100", bar: "bg-emerald-600" },
  { slug: "arts", name: "Arts & Creativity", icon: "🎨", color: "bg-purple-100", bar: "bg-purple-600" },
];

const navigation = [
  { label: "Dashboard", icon: "⌂", href: "/dashboard" },
  { label: "My Learning", icon: "▤", href: "/subjects" },
  { label: "Explore Subjects", icon: "◎", href: "/subjects" },
  { label: "My Progress", icon: "▥", href: "/progress" },
  { label: "Achievements", icon: "♕", href: "/achievements" },
];

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";
  return date.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
}

export default function ProgressPage() {
  const [progress, setProgress] = useState<LearningProgress>({ results: [], totalXp: 0 });
  const [loaded, setLoaded] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState("all");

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

  const results = progress.results;
  const completedChapters = useMemo(() => new Set(results.map((item) => `${item.subjectSlug}/${item.chapterSlug}/grade-${item.grade}`)).size, [results]);
  const averageScore = results.length ? Math.round(results.reduce((sum, item) => sum + item.percentage, 0) / results.length) : 0;
  const filteredResults = subjectFilter === "all" ? results : results.filter((item) => item.subjectSlug === subjectFilter);
  const subjectStats = subjects.map((subject) => {
    const items = results.filter((result) => result.subjectSlug === subject.slug);
    const chapters = new Set(items.map((item) => `${item.chapterSlug}/grade-${item.grade}`)).size;
    return { ...subject, attempts: items.length, chapters, average: items.length ? Math.round(items.reduce((sum, item) => sum + item.percentage, 0) / items.length) : 0 };
  });

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">
        

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/90 px-5 py-4 backdrop-blur-lg sm:px-8 lg:px-10"><div><p className="text-xs font-medium text-slate-400">Your learning journey</p><h1 className="text-lg font-extrabold text-slate-900 sm:text-xl">My Progress</h1></div><div className="flex gap-2"><Link href="/dashboard" className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">Dashboard</Link><Link href="/subjects" className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">Learn more →</Link></div></header>

          <div className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-8 lg:px-10">
            <section className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-violet-600 p-7 text-white sm:p-9"><span className="inline-flex rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">📈 Your learning report</span><h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Look how far you have come!</h2><p className="mt-3 max-w-2xl leading-7 text-blue-100">Every completed quiz is a step forward. Review your activity, celebrate your effort, and see what you would like to practice next.</p></section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Completed Chapters", value: loaded ? String(completedChapters) : "—", icon: "📚", bg: "bg-blue-50" },
                { label: "Quiz Attempts", value: loaded ? String(results.length) : "—", icon: "✏️", bg: "bg-violet-50" },
                { label: "Average Score", value: loaded ? `${averageScore}%` : "—", icon: "🎯", bg: "bg-yellow-50" },
                { label: "Learning Streak", value: loaded ? `${getLearningStreak(results)} days` : "—", icon: "🔥", bg: "bg-orange-50" },
              ].map((stat) => <article key={stat.label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{stat.label}</p><span className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl ${stat.bg}`}>{stat.icon}</span></div><p className="mt-4 text-3xl font-extrabold text-slate-900">{stat.value}</p></article>)}
            </section>

            <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"><div><h2 className="text-lg font-extrabold text-slate-900">Progress by subject</h2><p className="mt-1 text-sm text-slate-500">A summary based on your saved quiz attempts and completed chapters.</p></div><div className="mt-6 grid gap-5 md:grid-cols-2">{subjectStats.map((subject) => <article key={subject.slug} className="rounded-xl border border-slate-100 p-4"><div className="flex items-center gap-3"><div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${subject.color}`}>{subject.icon}</div><div className="min-w-0 flex-1"><h3 className="font-bold text-slate-800">{subject.name}</h3><p className="text-xs text-slate-400">{subject.chapters} completed chapters · {subject.attempts} quiz attempts</p></div><span className="text-sm font-extrabold text-blue-700">{subject.average}%</span></div><div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${subject.bar}`} style={{ width: `${subject.average}%` }} /></div><p className="mt-2 text-right text-xs text-slate-400">Average quiz score</p></article>)}</div></section>

            <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h2 className="text-lg font-extrabold text-slate-900">Quiz history</h2><p className="mt-1 text-sm text-slate-500">Your latest completed quizzes appear first.</p></div><label className="text-sm font-semibold text-slate-600">Filter by subject <select value={subjectFilter} onChange={(event) => setSubjectFilter(event.target.value)} className="ml-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"><option value="all">All subjects</option>{subjects.map((subject) => <option key={subject.slug} value={subject.slug}>{subject.name}</option>)}</select></label></div>
              {filteredResults.length ? <div className="mt-5 divide-y divide-slate-100">{filteredResults.map((item: QuizResult) => { const subject = subjects.find((entry) => entry.slug === item.subjectSlug); return <article key={item.id} className="flex flex-col gap-3 py-4 first:pt-0 sm:flex-row sm:items-center"><div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${subject?.color ?? "bg-blue-100"}`}>{subject?.icon ?? "📘"}</div><div className="min-w-0 flex-1"><h3 className="font-bold text-slate-800">{item.chapterName}</h3><p className="mt-1 text-xs text-slate-400">{item.subjectName} · Grade {item.grade} · {formatDate(item.completedAt)}</p></div><div className="flex items-center gap-4 sm:text-right"><div><p className="font-extrabold text-blue-700">{item.percentage}%</p><p className="text-xs text-slate-400">{item.score}/{item.totalQuestions} correct</p></div><span className="rounded-full bg-yellow-50 px-3 py-1.5 text-xs font-bold text-yellow-700">+{item.xpEarned} XP</span></div></article>; })}</div> : <div className="mt-6 rounded-xl bg-slate-50 p-8 text-center"><div className="text-4xl">📝</div><h3 className="mt-3 font-bold text-slate-800">{results.length ? "No quizzes for this subject yet" : "Your learning story starts here"}</h3><p className="mt-2 text-sm text-slate-500">Complete a quiz and your results will be saved here automatically.</p><Link href="/subjects" className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">Explore subjects →</Link></div>}
            </section>
            <footer className="pb-4 text-center text-xs text-slate-400">© 2026 EduAble · Learning without limits.</footer>
          </div>
        </div>
      </div>
    </main>
  );
}
