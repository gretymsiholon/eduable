"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const subjects = [
  { name: "Mathematics", chapter: "Fractions & Decimals", progress: 75, lessons: "9 of 12 lessons", icon: "🔢", color: "bg-blue-100", bar: "bg-blue-600", text: "text-blue-700" },
  { name: "Science", chapter: "The Solar System", progress: 45, lessons: "5 of 11 lessons", icon: "🔬", color: "bg-violet-100", bar: "bg-violet-600", text: "text-violet-700" },
  { name: "English", chapter: "Daily Conversations", progress: 60, lessons: "6 of 10 lessons", icon: "🌎", color: "bg-yellow-100", bar: "bg-yellow-500", text: "text-yellow-700" },
];

const activities = [
  { title: "Fractions & Decimals", subject: "Mathematics", time: "Today, 09:30 AM", icon: "🔢", color: "bg-blue-100" },
  { title: "The Solar System", subject: "Science", time: "Yesterday, 02:15 PM", icon: "🔬", color: "bg-violet-100" },
  { title: "Daily Conversations", subject: "English", time: "Nov 27, 10:00 AM", icon: "🌎", color: "bg-yellow-100" },
];

const achievements = [
  { icon: "🔥", name: "3-Day Streak", detail: "Keep learning every day" },
  { icon: "⭐", name: "Quick Learner", detail: "Complete 5 lessons" },
  { icon: "🏆", name: "First Quiz", detail: "Complete your first quiz" },
];

type UserProfile = { displayName: string; avatar: string };
const defaultProfile: UserProfile = { displayName: "Alex", avatar: "😊" };

export default function DashboardPage() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);

  useEffect(() => {
    const loadProfile = () => {
      try {
        const stored = localStorage.getItem("eduable-user-profile");
        if (stored) {
          const parsed = JSON.parse(stored) as Partial<UserProfile>;
          setProfile({ ...defaultProfile, ...parsed });
        } else {
          setProfile(defaultProfile);
        }
      } catch {
        localStorage.removeItem("eduable-user-profile");
        setProfile(defaultProfile);
      }
    };
    loadProfile();
    window.addEventListener("storage", loadProfile);
    window.addEventListener("eduable-profile-updated", loadProfile);
    return () => {
      window.removeEventListener("storage", loadProfile);
      window.removeEventListener("eduable-profile-updated", loadProfile);
    };
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-100 bg-white px-5 py-7 lg:flex">
          <Link href="/" className="flex items-center gap-2.5 px-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-xl font-bold text-white">E</div>
            <span className="text-2xl font-extrabold text-slate-900">Edu<span className="text-blue-600">Able</span></span>
          </Link>

          <div className="mt-12">
            <p className="px-3 text-xs font-bold uppercase tracking-widest text-slate-400">Learning Space</p>
            <nav className="mt-4 flex flex-col gap-2">
              {[
                { label: "Dashboard", icon: "⌂", href: "/dashboard", active: true },
                { label: "Explore Subjects", icon: "◎", href: "/subjects" },
                { label: "My Progress", icon: "▥", href: "/progress" },
                { label: "Achievements", icon: "♕", href: "/achievements" },
              ].map((item) => (
                <Link key={item.label} href={item.href} aria-current={item.active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${item.active ? "bg-blue-50 text-blue-700" : "text-slate-500 hover:bg-slate-50 hover:text-blue-700"}`}>
                  <span className="text-xl" aria-hidden="true">{item.icon}</span>{item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-10">
            <p className="px-3 text-xs font-bold uppercase tracking-widest text-slate-400">Preferences</p>
            <nav className="mt-4 flex flex-col gap-2">
              <Link href="/accessibility" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-blue-700"><span className="text-xl" aria-hidden="true">♿</span>Accessibility</Link>
              <Link href="/settings" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-blue-700"><span className="text-xl" aria-hidden="true">⚙</span>Settings</Link>
            </nav>
          </div>

          <div className="mt-auto rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-5 text-white">
            <div className="text-3xl">🌈</div>
            <h3 className="mt-3 font-bold">Keep growing!</h3>
            <p className="mt-2 text-xs leading-5 text-blue-100">Every small step brings you closer to your goals.</p>
            <Link href="/subjects" className="mt-4 inline-block rounded-lg bg-yellow-300 px-4 py-2 text-xs font-bold text-blue-950 hover:bg-yellow-200">Start learning →</Link>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/90 px-5 py-4 backdrop-blur-lg sm:px-8 lg:px-10">
            <div>
              <p className="text-xs font-medium text-slate-400">Your personal learning space</p>
              <h1 className="text-lg font-extrabold text-slate-900 sm:text-xl">My Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/accessibility" aria-label="Accessibility settings" className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-lg transition hover:bg-blue-50">♿</Link>
              <button type="button" aria-label="Notifications" className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-lg hover:bg-slate-50">♧<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-yellow-400" /></button>
              <Link href="/profile" className="flex items-center gap-2 rounded-xl bg-blue-50 py-1.5 pl-1.5 pr-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-200 text-lg">{profile.avatar}</div>
                <span className="hidden text-sm font-bold text-slate-700 sm:block">{profile.displayName || "Learner"}</span>
              </Link>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-8 lg:px-10">
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-violet-600 p-7 text-white sm:p-9">
              <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10" />
              <div className="absolute bottom-[-90px] right-40 h-52 w-52 rounded-full bg-violet-300/20" />
              <div className="relative z-10 max-w-xl">
                <span className="inline-flex rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-blue-50">✨ Your learning journey continues</span>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">Hello, {profile.displayName || "Learner"}! 👋<br />Ready to learn something new?</h2>
                <p className="mt-3 max-w-md leading-7 text-blue-100">You are doing great! Keep exploring, practicing, and celebrating every achievement.</p>
                <Link href="/subjects" className="mt-6 inline-flex rounded-xl bg-yellow-300 px-6 py-3 font-bold text-blue-950 transition hover:-translate-y-0.5 hover:bg-yellow-200">Explore subjects →</Link>
              </div>
              <div className="absolute bottom-5 right-8 hidden text-8xl opacity-90 xl:block">🚀</div>
            </section>

            <section>
              <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-extrabold text-slate-900">Your learning overview</h2><span className="text-xs font-medium text-slate-400">All time</span></div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: "Completed Lessons", value: "24", icon: "📚", bg: "bg-blue-50", change: "+3 this week" },
                  { label: "Learning Hours", value: "12.5", icon: "⏱️", bg: "bg-violet-50", change: "Hours spent learning" },
                  { label: "Total XP", value: "850", icon: "⭐", bg: "bg-yellow-50", change: "Keep earning XP" },
                  { label: "Learning Streak", value: "3 days", icon: "🔥", bg: "bg-orange-50", change: "You're on a roll!" },
                ].map((stat) => (
                  <article key={stat.label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{stat.label}</p><span className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl ${stat.bg}`}>{stat.icon}</span></div>
                    <p className="mt-4 text-3xl font-extrabold text-slate-900">{stat.value}</p><p className="mt-2 text-xs font-medium text-slate-400">{stat.change}</p>
                  </article>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between"><div><h2 className="text-lg font-extrabold text-slate-900">Continue learning</h2><p className="mt-1 text-sm text-slate-500">Pick up where you left off.</p></div><Link href="/subjects" className="text-sm font-bold text-blue-600 hover:text-blue-800">View all →</Link></div>
              <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {subjects.map((subject) => (
                  <article key={subject.name} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex items-start justify-between"><div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${subject.color}`}>{subject.icon}</div><span className={`rounded-full px-3 py-1 text-xs font-bold ${subject.color} ${subject.text}`}>{subject.progress}% complete</span></div>
                    <h3 className="mt-5 font-extrabold text-slate-900">{subject.name}</h3><p className="mt-1 text-sm text-slate-500">{subject.chapter}</p>
                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${subject.bar}`} style={{ width: `${subject.progress}%` }} /></div>
                    <div className="mt-3 flex items-center justify-between text-xs text-slate-400"><span>{subject.lessons}</span><Link href="/subjects" className="font-bold text-blue-600 hover:text-blue-800">Continue →</Link></div>
                  </article>
                ))}
              </div>
            </section>

            <div className="grid gap-6 xl:grid-cols-5">
              <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-3">
                <div className="flex items-center justify-between"><h2 className="font-extrabold text-slate-900">Recent activity</h2><Link href="/progress" className="text-xs font-bold text-blue-600">View history →</Link></div>
                <div className="mt-5 divide-y divide-slate-100">
                  {activities.map((activity) => (
                    <div key={activity.title} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${activity.color}`}>{activity.icon}</div>
                      <div className="min-w-0 flex-1"><h3 className="truncate text-sm font-bold text-slate-800">{activity.title}</h3><p className="mt-1 text-xs text-slate-400">{activity.subject}</p></div>
                      <span className="hidden text-xs text-slate-400 sm:block">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </section>
              <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="flex items-center justify-between"><h2 className="font-extrabold text-slate-900">Your achievements</h2><Link href="/achievements" className="text-xs font-bold text-blue-600">See all →</Link></div>
                <div className="mt-5 flex flex-col gap-4">
                  {achievements.map((achievement) => (
                    <div key={achievement.name} className="flex items-center gap-3"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-50 text-2xl">{achievement.icon}</div><div><h3 className="text-sm font-bold text-slate-800">{achievement.name}</h3><p className="mt-1 text-xs text-slate-400">{achievement.detail}</p></div></div>
                  ))}
                </div>
              </section>
            </div>

            <section className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-yellow-100 bg-yellow-50 p-6 sm:flex-row">
              <div className="flex items-center gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-200 text-2xl">💡</div><div><h2 className="font-extrabold text-slate-900">A little reminder</h2><p className="mt-1 text-sm text-slate-600">Progress is progress, no matter how small. Keep being curious!</p></div></div>
              <span className="text-sm font-bold text-yellow-800">You can do it! 🌟</span>
            </section>

            <footer className="pb-4 text-center text-xs text-slate-400">© 2026 EduAble · Learning without limits.</footer>
          </div>
        </div>
      </div>
    </main>
  );
}
