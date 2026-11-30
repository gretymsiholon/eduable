
"use client";

import Link from "next/link";
import { notFound, useParams, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

type Chapter = {
  title: string;
  description: string;
  lessons: number;
  duration: string;
  progress: number;
};

type Subject = {
  name: string;
  description: string;
  color: string;
  icon: string;
  chapters: Chapter[];
};

type UserProfile = {
  displayName?: string;
  avatar?: string;
};

const DEFAULT_PROFILE: UserProfile = {
  displayName: "Alex",
  avatar: "😊",
};

const subjects: Record<string, Subject> = {
  mathematics: {
    name: "Mathematics",
    description:
      "Explore numbers, patterns, and problem-solving through interactive learning activities.",
    color: "from-blue-500 to-indigo-600",
    icon: "🔢",
    chapters: [
      {
        title: "Understanding Numbers",
        description: "Learn about numbers, place values, and number representations.",
        lessons: 5,
        duration: "45 min",
        progress: 100,
      },
      {
        title: "Addition",
        description: "Practice adding numbers using different methods.",
        lessons: 4,
        duration: "35 min",
        progress: 60,
      },
      {
        title: "Subtraction",
        description: "Understand subtraction through everyday examples.",
        lessons: 4,
        duration: "35 min",
        progress: 0,
      },
      {
        title: "Multiplication and Division",
        description: "Explore multiplication and division step by step.",
        lessons: 6,
        duration: "55 min",
        progress: 0,
      },
    ],
  },

  science: {
    name: "Science",
    description:
      "Discover nature, the human body, energy, and fascinating scientific phenomena.",
    color: "from-emerald-500 to-teal-600",
    icon: "🔬",
    chapters: [
      {
        title: "Living Things",
        description: "Explore the characteristics of living organisms.",
        lessons: 5,
        duration: "45 min",
        progress: 100,
      },
      {
        title: "The Human Body",
        description: "Discover the organs and functions of the human body.",
        lessons: 4,
        duration: "40 min",
        progress: 30,
      },
      {
        title: "Energy and Its Changes",
        description: "Understand different forms of energy and how they change.",
        lessons: 5,
        duration: "50 min",
        progress: 0,
      },
      {
        title: "Earth and the Environment",
        description: "Learn about our planet and how to protect the environment.",
        lessons: 4,
        duration: "40 min",
        progress: 0,
      },
    ],
  },

  indonesian: {
    name: "Indonesian Language",
    description:
      "Improve your reading, writing, speaking, and storytelling skills.",
    color: "from-rose-500 to-pink-600",
    icon: "📚",
    chapters: [
      {
        title: "Reading Comprehension",
        description: "Learn how to identify important information in texts.",
        lessons: 4,
        duration: "35 min",
        progress: 100,
      },
      {
        title: "Understanding Sentences",
        description: "Learn how to construct clear and meaningful sentences.",
        lessons: 5,
        duration: "40 min",
        progress: 0,
      },
      {
        title: "Creative Writing",
        description: "Develop your ideas and turn them into interesting stories.",
        lessons: 4,
        duration: "45 min",
        progress: 0,
      },
    ],
  },

  english: {
    name: "English",
    description:
      "Build your vocabulary, conversation skills, and English comprehension.",
    color: "from-violet-500 to-purple-600",
    icon: "🌎",
    chapters: [
      {
        title: "Everyday Vocabulary",
        description: "Learn useful words and expressions for everyday situations.",
        lessons: 5,
        duration: "35 min",
        progress: 100,
      },
      {
        title: "Introducing Yourself",
        description: "Learn how to introduce yourself in English.",
        lessons: 4,
        duration: "30 min",
        progress: 0,
      },
      {
        title: "Simple Sentences",
        description: "Practice building simple English sentences.",
        lessons: 5,
        duration: "40 min",
        progress: 0,
      },
    ],
  },

  "social-studies": {
    name: "Social Studies",
    description:
      "Explore communities, history, geography, and social life around the world.",
    color: "from-amber-500 to-orange-600",
    icon: "🌏",
    chapters: [
      {
        title: "Our Surroundings",
        description: "Discover the environment and communities around you.",
        lessons: 4,
        duration: "35 min",
        progress: 100,
      },
      {
        title: "Indonesian History",
        description: "Explore important events throughout Indonesian history.",
        lessons: 5,
        duration: "45 min",
        progress: 0,
      },
      {
        title: "Cultural Diversity",
        description: "Discover the rich cultural diversity of Indonesia.",
        lessons: 4,
        duration: "40 min",
        progress: 0,
      },
    ],
  },

  arts: {
    name: "Arts & Creativity",
    description:
      "Express your creativity through visual arts, music, and creative projects.",
    color: "from-fuchsia-500 to-purple-600",
    icon: "🎨",
    chapters: [
      {
        title: "Understanding Colors",
        description: "Explore colors, combinations, and creative expressions.",
        lessons: 4,
        duration: "30 min",
        progress: 100,
      },
      {
        title: "Drawing and Creating",
        description: "Express your ideas through drawing and artwork.",
        lessons: 5,
        duration: "45 min",
        progress: 0,
      },
      {
        title: "Music and Rhythm",
        description: "Discover sounds, musical notes, and rhythm.",
        lessons: 4,
        duration: "35 min",
        progress: 0,
      },
    ],
  },
};

function SubjectDetailContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();

  const slug = params.slug;
  const grade = searchParams.get("grade") || "4";
  const subject = subjects[slug];

  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);

  useEffect(() => {
    const loadProfile = () => {
      try {
        const stored = localStorage.getItem("eduable-user-profile");

        if (!stored) {
          setProfile(DEFAULT_PROFILE);
          return;
        }

        const parsed = JSON.parse(stored) as Partial<UserProfile>;

        setProfile({
          displayName: parsed.displayName || DEFAULT_PROFILE.displayName,
          avatar: parsed.avatar || DEFAULT_PROFILE.avatar,
        });
      } catch {
        setProfile(DEFAULT_PROFILE);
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

  if (!subject) {
    notFound();
  }

  const completed = subject.chapters.filter(
    (chapter) => chapter.progress === 100
  ).length;

  const totalLessons = subject.chapters.reduce(
    (sum, chapter) => sum + chapter.lessons,
    0
  );

  const gradeNumber = Math.min(9, Math.max(1, Number(grade) || 4));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <main className="min-h-screen pb-20 lg:pb-0">
        {/* Page header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur sm:px-8 lg:px-10">
          <div>
            <p className="text-xs font-semibold text-slate-400">
              Dashboard / Explore Subjects / {subject.name}
            </p>
            <h1 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
              {subject.name}
            </h1>
          </div>

          <Link
            href="/profile"
            aria-label="Open profile"
            className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-2.5 py-2 transition hover:bg-blue-50"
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
          {/* Breadcrumb */}
          <nav className="mb-7 text-sm text-slate-500" aria-label="Breadcrumb">
            <Link href="/dashboard" className="hover:text-indigo-600">
              Dashboard
            </Link>
            <span className="mx-2">/</span>
            <Link href="/subjects" className="hover:text-indigo-600">
              Explore Subjects
            </Link>
            <span className="mx-2">/</span>
            <span className="font-semibold text-indigo-700">
              {subject.name}
            </span>
          </nav>

          {/* Subject banner */}
          <section
            className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${subject.color} p-8 text-white shadow-lg md:p-12`}
          >
            <div className="relative z-10 max-w-2xl">
              <div className="mb-5 text-5xl" aria-hidden="true">
                {subject.icon}
              </div>

              <p className="mb-2 text-sm font-semibold text-white/80">
                GRADE {gradeNumber}
              </p>

              <h2 className="mb-3 text-3xl font-black md:text-4xl">
                {subject.name}
              </h2>

              <p className="max-w-xl leading-relaxed text-white/90">
                {subject.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-white/20 px-4 py-2">
                  {subject.chapters.length} Chapters
                </span>
                <span className="rounded-full bg-white/20 px-4 py-2">
                  {totalLessons} Lessons
                </span>
                <span className="rounded-full bg-white/20 px-4 py-2">
                  {completed} Chapters Completed
                </span>
              </div>
            </div>

            <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[40px] border-white/10" />
            <div className="pointer-events-none absolute -bottom-28 right-32 h-64 w-64 rounded-full bg-white/10" />
          </section>

          {/* Chapter list */}
          <section className="mt-10">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                  Learning Materials
                </p>
                <h2 className="mt-1 text-2xl font-black text-slate-800">
                  Explore Chapters
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose a chapter to start or continue learning.
                </p>
              </div>

              <span className="text-sm font-semibold text-slate-500">
                {completed} of {subject.chapters.length} chapters completed
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {subject.chapters.map((chapter, index) => (
                <article
                  key={chapter.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 font-black text-indigo-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {chapter.progress === 100 ? (
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                        ✓ Completed
                      </span>
                    ) : chapter.progress > 0 ? (
                      <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                        In Progress
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                        Not Started
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-800">
                    {chapter.title}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-500">
                    {chapter.description}
                  </p>

                  <div className="mt-5 flex gap-4 text-xs font-medium text-slate-500">
                    <span>📖 {chapter.lessons} Lessons</span>
                    <span>◷ {chapter.duration}</span>
                  </div>

                  <div className="mt-5">
                    <div className="mb-2 flex justify-between text-xs font-semibold text-slate-500">
                      <span>Progress</span>
                      <span>{chapter.progress}%</span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                        style={{ width: `${chapter.progress}%` }}
                      />
                    </div>
                  </div>

                  <Link
                    href={`/subjects/${slug}/${chapter.title
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, "")}?grade=${gradeNumber}`}
                    className="mt-6 block w-full rounded-xl bg-indigo-600 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-indigo-700"
                  >
                    {chapter.progress === 100
                      ? "Review Chapter →"
                      : "Start Learning →"}
                  </Link>
                </article>
              ))}
            </div>
          </section>

          {/* Development note */}
          <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
            <strong>Note:</strong> The learning materials on this page are
            currently sample content for interface development. The official
            curriculum and learning content will be developed in a later stage.
          </div>

          <footer className="mt-10 pb-4 text-center text-xs text-slate-400">
            © 2026 EduAble · Learning without limits.
          </footer>
        </div>
      </main>
    </div>
  );
}

export default function SubjectDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 p-8">
          <p className="text-sm font-medium text-slate-500">
            Loading subject...
          </p>
        </div>
      }
    >
      <SubjectDetailContent />
    </Suspense>
  );
}