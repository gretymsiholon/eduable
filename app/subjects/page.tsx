
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const grades = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const subjects = [
  {
    name: "Mathematics",
    slug: "mathematics",
    category: "Numbers & Logic",
    description: "Explore numbers, patterns, calculations, and problem solving.",
    icon: "🔢",
    color: "bg-blue-100",
    accent: "text-blue-700",
    lessons: 24,
    chapters: 6,
    progress: 75,
    gradient: "from-blue-400 to-blue-700",
  },
  {
    name: "Science",
    slug: "science",
    category: "Explore the World",
    description: "Discover nature, the human body, energy, and the universe.",
    icon: "🔬",
    color: "bg-green-100",
    accent: "text-green-700",
    lessons: 20,
    chapters: 5,
    progress: 45,
    gradient: "from-green-500 to-green-700",
  },
  {
    name: "Indonesian",
    slug: "indonesian",
    category: "Language & Literacy",
    description: "Improve reading, writing, speaking, and communication.",
    icon: "📚",
    color: "bg-red-100",
    accent: "text-red-700",
    lessons: 18,
    chapters: 5,
    progress: 60,
    gradient: "from-red-400 to-red-500",
  },
  {
    name: "English",
    slug: "english",
    category: "Language & Communication",
    description: "Build vocabulary and practice English through activities.",
    icon: "🌎",
    color: "bg-pink-100",
    accent: "text-purple-700",
    lessons: 22,
    chapters: 6,
    progress: 30,
    gradient: "from-purple-400 to-purple-700",
  },
  {
    name: "Social Studies",
    slug: "social-studies",
    category: "People & Society",
    description: "Learn about history, geography, culture, and society.",
    icon: "🌏",
    color: "bg-orange-100",
    accent: "text-orange-700",
    lessons: 16,
    chapters: 4,
    progress: 20,
    gradient: "from-yellow-500 to-orange-700",
  },
  {
    name: "Arts & Creativity",
    slug: "arts",
    category: "Create & Imagine",
    description: "Express your ideas through art, music, and creativity.",
    icon: "🎨",
    color: "bg-pink-100",
    accent: "text-pink-700",
    lessons: 14,
    chapters: 4,
    progress: 50,
    gradient: "from-pink-400 to-violet-600",
  },
];

type UserProfile = {
  fullName?: string;
  displayName?: string;
  avatar?: string;
  bio?: string;
};

const defaultProfile: UserProfile = {
  fullName: "Alex Morgan",
  displayName: "Alex",
  avatar: "😊",
  bio: "I enjoy discovering new things and learning something new every day!",
};

const PROFILE_STORAGE_KEY = "eduable-user-profile";

export default function SubjectsPage() {
  const [selectedGrade, setSelectedGrade] = useState(4);
  const [search, setSearch] = useState("");
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);

  useEffect(() => {
    const loadProfile = () => {
      try {
        const savedProfile = localStorage.getItem(PROFILE_STORAGE_KEY);

        if (savedProfile) {
          setProfile({
            ...defaultProfile,
            ...JSON.parse(savedProfile),
          });
        } else {
          setProfile(defaultProfile);
        }
      } catch {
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

  const filteredSubjects = useMemo(() => {
    return subjects.filter((subject) =>
      `${subject.name} ${subject.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <main className="min-h-screen">
        {/* Page header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur sm:px-8 lg:px-10">
          <div>
            <p className="text-xs font-semibold text-slate-400">
              Dashboard / Explore Subjects
            </p>
            <h1 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
              Explore Subjects
            </h1>
          </div>

          <Link
            href="/profile"
            className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-2.5 py-2 transition hover:bg-blue-50"
            aria-label="Open profile"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-100 text-xl">
              {profile.avatar || "😊"}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-sm font-bold text-slate-800">
                {profile.displayName || "Alex"}
              </span>
              <span className="block text-xs text-slate-400">
                My Profile
              </span>
            </span>
            <span className="hidden text-slate-400 sm:block">⌄</span>
          </Link>
        </header>

        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          {/* Page introduction */}
          <section>
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
              <Link href="/dashboard" className="hover:text-blue-600">
                Dashboard
              </Link>
              <span>/</span>
              <span className="font-semibold text-blue-700">
                Explore Subjects
              </span>
            </div>

            <div className="mt-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-violet-600">
                  Discover & Learn
                </span>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                  Explore your subjects
                </h2>
                <p className="mt-4 max-w-2xl leading-7 text-slate-500">
                  Choose a subject that interests you. Discover new topics,
                  explore lessons, and learn at your own pace.
                </p>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4">
                <p className="text-xs font-semibold text-blue-600">
                  Your learning level
                </p>
                <p className="mt-1 text-xl font-extrabold text-blue-950">
                  Grade {selectedGrade}
                </p>
              </div>
            </div>
          </section>

          {/* Grade selection */}
          <section className="mt-10 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Choose your grade
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Select your current school grade to explore suitable learning
                  materials.
                </p>
              </div>
              <span className="w-fit rounded-full bg-yellow-100 px-3 py-1.5 text-xs font-bold text-yellow-800">
                Grades 1–9
              </span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
              {grades.map((grade) => (
                <button
                  key={grade}
                  type="button"
                  onClick={() => setSelectedGrade(grade)}
                  aria-pressed={selectedGrade === grade}
                  className={`rounded-2xl border px-3 py-4 text-center transition ${
                    selectedGrade === grade
                      ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-200"
                      : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50"
                  }`}
                >
                  <span className="block text-xs font-medium opacity-80">
                    Grade
                  </span>
                  <span className="mt-1 block text-2xl font-extrabold">
                    {grade}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Subject collection */}
          <section className="mt-12">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                  Learning Collection
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Subjects for Grade {selectedGrade}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Explore {subjects.length} learning categories.
                </p>
              </div>

              <div className="relative w-full sm:max-w-xs">
                <label htmlFor="subject-search" className="sr-only">
                  Search subjects
                </label>
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  🔎
                </span>
                <input
                  id="subject-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search subjects..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredSubjects.map((subject) => (
                <article
                  key={subject.slug}
                  className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60"
                >
                  <div className={`h-2 bg-gradient-to-r ${subject.gradient}`} />

                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${subject.color}`}
                      >
                        {subject.icon}
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500">
                        Grade {selectedGrade}
                      </span>
                    </div>

                    <p
                      className={`mt-5 text-xs font-bold uppercase tracking-wider ${subject.accent}`}
                    >
                      {subject.category}
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                      {subject.name}
                    </h3>
                    <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                      {subject.description}
                    </p>

                    <div className="mt-6 flex items-center gap-5 border-t border-slate-100 pt-5">
                      <div>
                        <p className="text-lg font-extrabold text-slate-800">
                          {subject.chapters}
                        </p>
                        <p className="text-xs text-slate-400">Chapters</p>
                      </div>
                      <div>
                        <p className="text-lg font-extrabold text-slate-800">
                          {subject.lessons}
                        </p>
                        <p className="text-xs text-slate-400">Lessons</p>
                      </div>
                      <div className="ml-auto text-right">
                        <p className="text-lg font-extrabold text-blue-700">
                          {subject.progress}%
                        </p>
                        <p className="text-xs text-slate-400">
                          Sample progress
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`/subjects/${subject.slug}?grade=${selectedGrade}`}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
                    >
                      Explore subject <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {filteredSubjects.length === 0 && (
              <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <span className="text-4xl">🔎</span>
                <h3 className="mt-4 font-bold text-slate-800">
                  No subjects found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try another subject name or keyword.
                </p>
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
                >
                  Clear search
                </button>
              </div>
            )}
          </section>

          {/* Encouragement */}
          <section className="mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl border border-yellow-100 bg-yellow-50 p-7 sm:flex-row">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-yellow-200 text-3xl">
                🌟
              </div>
              <div>
                <h2 className="font-extrabold text-slate-900">
                  Learn at your own pace
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  There is no need to rush. Every learner has their own journey.
                </p>
              </div>
            </div>
            <Link
              href="/dashboard"
              className="text-sm font-bold text-yellow-800 hover:text-yellow-950"
            >
              Back to dashboard →
            </Link>
          </section>

          <footer className="mt-12 pb-4 text-center text-xs text-slate-400">
            © 2026 EduAble · Learning without limits.
          </footer>
        </div>
      </main>
    </div>
  );
}
