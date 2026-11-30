//chapter page
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

const subjects: Record<
  string,
  {
    name: string;
    description: string;
    icon: string;
    color: string;
  }
> = {
  mathematics: {
    name: "Mathematics",
    description: "Explore numbers, patterns, and problem-solving.",
    icon: "🔢",
    color: "from-blue-500 to-indigo-600",
  },
  science: {
    name: "Science",
    description: "Discover nature, the human body, and the world around us.",
    icon: "🔬",
    color: "from-emerald-500 to-teal-600",
  },
  indonesian: {
    name: "Indonesian Language",
    description: "Improve your reading, writing, and communication skills.",
    icon: "📚",
    color: "from-rose-500 to-pink-600",
  },
  english: {
    name: "English",
    description: "Build your vocabulary and English communication skills.",
    icon: "🌎",
    color: "from-violet-500 to-purple-600",
  },
  "social-studies": {
    name: "Social Studies",
    description: "Explore history, geography, and society.",
    icon: "🌏",
    color: "from-amber-500 to-orange-600",
  },
  arts: {
    name: "Arts & Creativity",
    description: "Express your creativity through art and music.",
    icon: "🎨",
    color: "from-fuchsia-500 to-purple-600",
  },
};

function formatTitle(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

type LessonPageProps = {
  params: Promise<{ slug: string; chapter: string }>;
  searchParams: Promise<{ grade?: string }>;
};

async function LessonContent({
  params,
  searchParams,
}: LessonPageProps) {
  // Prevent prerendering of this route when accessing request-time data.
  await connection();

  const { slug, chapter } = await params;
  const { grade = "4" } = await searchParams;

  const subject = subjects[slug];

  if (!subject) {
    notFound();
  }

  const gradeNumber = Math.min(9, Math.max(1, Number(grade) || 4));
  const chapterTitle = formatTitle(chapter);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link
            href="/"
            className="text-2xl font-black tracking-tight text-indigo-700"
          >
            Edu<span className="text-purple-600">Able</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/accessibility"
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
            >
              Accessibility
            </Link>

            <Link
              href="/dashboard"
              className="hidden rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-indigo-700 sm:block"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        {/* Breadcrumb */}
        <nav
          className="mb-7 flex flex-wrap items-center gap-2 text-sm text-slate-500"
          aria-label="Breadcrumb"
        >
          <Link href="/dashboard" className="hover:text-indigo-600">
            Dashboard
          </Link>
          <span>/</span>
          <Link href="/subjects" className="hover:text-indigo-600">
            Subjects
          </Link>
          <span>/</span>
          <Link
            href={`/subjects/${slug}?grade=${gradeNumber}`}
            className="hover:text-indigo-600"
          >
            {subject.name}
          </Link>
          <span>/</span>
          <span className="font-semibold text-indigo-700">
            {chapterTitle}
          </span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          {/* Main Lesson Content */}
          <div>
            {/* Lesson Banner */}
            <section
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${subject.color} p-7 text-white shadow-lg md:p-10`}
            >
              <div className="relative z-10">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-2xl">
                    {subject.icon}
                  </span>
                  <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider">
                    Grade {gradeNumber}
                  </span>
                </div>

                <p className="mb-2 text-sm font-semibold text-white/80">
                  {subject.name} · Learning Chapter
                </p>

                <h1 className="mb-3 text-3xl font-black md:text-4xl">
                  {chapterTitle}
                </h1>

                <p className="max-w-2xl leading-relaxed text-white/90">
                  Welcome to this learning chapter! Explore the materials,
                  complete the activities, and test your understanding.
                </p>
              </div>

              <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
              <div className="pointer-events-none absolute -bottom-32 right-24 h-64 w-64 rounded-full bg-white/10" />
            </section>

            {/* Learning Objectives */}
            <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-xl">
                  🎯
                </span>
                <div>
                  <h2 className="text-xl font-black">Learning Objectives</h2>
                  <p className="text-sm text-slate-500">
                    What you will learn in this chapter
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {[
                  `Understand the basic concepts of ${chapterTitle.toLowerCase()}.`,
                  "Identify important information and key concepts.",
                  "Apply what you have learned through simple exercises.",
                ].map((objective, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                      ✓
                    </span>
                    <span className="text-sm leading-relaxed text-slate-600">
                      {objective}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Learning Materials */}
            <section className="mt-8">
              <div className="mb-5">
                <p className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                  Learning Materials
                </p>
                <h2 className="mt-1 text-2xl font-black">
                  Let&apos;s Start Learning!
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Read the materials below and explore the concepts at your
                  own pace.
                </p>
              </div>

              {/* Introduction */}
              <article className="mb-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-2xl">📖</span>
                  <h3 className="text-lg font-bold">Introduction</h3>
                </div>

                <p className="leading-8 text-slate-600">
                  Every new topic is an opportunity to discover something
                  interesting. In this chapter, you will explore{" "}
                  <strong className="text-indigo-700">
                    {chapterTitle.toLowerCase()}
                  </strong>{" "}
                  through simple explanations and learning activities.
                </p>

                <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50 p-5">
                  <p className="text-sm font-bold text-indigo-800">
                    💡 Learning Tip
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-indigo-700">
                    Take your time, read each explanation carefully, and
                    remember that learning at your own pace is perfectly
                    okay.
                  </p>
                </div>
              </article>

              {/* Main Concept */}
              <article className="mb-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-2xl">🧠</span>
                  <h3 className="text-lg font-bold">
                    Understanding the Concept
                  </h3>
                </div>

                <p className="leading-8 text-slate-600">
                  Understanding a new concept starts with learning its basic
                  ideas. Try to connect what you learn with things you see
                  in everyday life.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-blue-50 p-5">
                    <span className="text-2xl">🔍</span>
                    <h4 className="mt-3 font-bold text-blue-900">
                      Explore
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-blue-800">
                      Observe and identify important details about the topic.
                    </p>
                  </div>

                  <div className="rounded-xl bg-purple-50 p-5">
                    <span className="text-2xl">✏️</span>
                    <h4 className="mt-3 font-bold text-purple-900">
                      Practice
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-purple-800">
                      Try applying the concepts through simple exercises.
                    </p>
                  </div>
                </div>
              </article>

              {/* Key Takeaways */}
              <article className="rounded-2xl border border-amber-200 bg-amber-50 p-6 md:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-2xl">⭐</span>
                  <h3 className="text-lg font-bold text-amber-900">
                    Key Takeaways
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-amber-900">
                  You have explored the introduction and basic ideas of{" "}
                  <strong>{chapterTitle}</strong>. Remember the important
                  concepts and try the learning activity to strengthen your
                  understanding.
                </p>
              </article>
            </section>

            {/* Learning Activity */}
            <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-xl">
                  🎮
                </span>
                <div>
                  <h2 className="text-xl font-black">Learning Activity</h2>
                  <p className="text-sm text-slate-500">
                    Practice what you have learned
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-5">
                <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800">
                  ACTIVITY 01
                </span>

                <h3 className="mt-4 text-lg font-bold">
                  Explore and Practice
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Review the learning materials above. Think about the key
                  concepts and how you can use them in everyday situations.
                </p>

                <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <span className="text-xl">💡</span>
                  <p className="text-sm leading-relaxed text-blue-800">
                    There is no need to rush. You can review the materials
                    whenever you need.
                  </p>
                </div>
              </div>
            </section>

            {/* Navigation */}
            <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row">
              <Link
                href={`/subjects/${slug}?grade=${gradeNumber}`}
                className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-center text-sm font-bold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
              >
                ← Back to Chapters
              </Link>

              <Link
                href={`/subjects/${slug}/${chapter}/quiz?grade=${gradeNumber}`}
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-center text-sm font-bold text-white shadow-md transition hover:from-indigo-700 hover:to-purple-700"
              >
                Continue to Quiz →
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 font-black">Learning Navigation</h2>

              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-xl bg-indigo-50 p-3">
                  <span className="text-xl">📖</span>
                  <div>
                    <p className="text-sm font-bold text-indigo-700">
                      Learning Materials
                    </p>
                    <p className="text-xs text-indigo-500">Current section</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl p-3">
                  <span className="text-xl">🎮</span>
                  <div>
                    <p className="text-sm font-semibold text-slate-700">
                      Activities
                    </p>
                    <p className="text-xs text-slate-400">Practice your skills</p>
                  </div>
                </div>

                <Link
                  href={`/subjects/${slug}/${chapter}/quiz?grade=${gradeNumber}`}
                  className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-purple-50"
                >
                  <span className="text-xl">📝</span>
                  <div>
                    <p className="text-sm font-semibold text-slate-700">
                      Quizzes
                    </p>
                    <p className="text-xs text-slate-400">
                      Test your understanding
                    </p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Progress */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-black">Your Learning Progress</h2>

              <div className="mt-5 flex items-center justify-center">
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-8 border-indigo-100 bg-indigo-50">
                  <span className="text-2xl font-black text-indigo-700">
                    0%
                  </span>
                  <span className="text-xs text-slate-500">Completed</span>
                </div>
              </div>

              <p className="mt-4 text-center text-sm leading-relaxed text-slate-500">
                Start learning to track your progress in this chapter.
              </p>
            </div>

            {/* Encouragement */}
            <div className="rounded-2xl bg-gradient-to-br from-yellow-100 to-orange-100 p-6">
              <span className="text-3xl">🌟</span>
              <h3 className="mt-3 font-black text-orange-900">
                You&apos;re Doing Great!
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-orange-800">
                Every small step counts. Keep learning at your own pace!
              </p>
            </div>
          </aside>
        </div>

        {/* Sample Content Notice */}
        <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
          <strong>Development Notice:</strong> The learning materials on this
          page are sample content for interface development. Subject-specific
          lessons, interactive activities, and official curriculum content
          will be developed in later stages.
        </div>
      </div>
    </main>
  );
}

export default function LessonPage(props: LessonPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50 p-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-medium text-slate-500">
              Loading lesson...
            </p>
          </div>
        </main>
      }
    >
      <LessonContent {...props} />
    </Suspense>
  );
}