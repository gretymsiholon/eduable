
const subjects = [
  { name: "Mathematics", detail: "Explore numbers and problem solving", icon: "🔢", color: "bg-blue-100", text: "text-blue-700" },
  { name: "Science", detail: "Discover how the world works", icon: "🔬", color: "bg-purple-100", text: "text-purple-700" },
  { name: "Indonesian", detail: "Read, write, and express yourself", icon: "📚", color: "bg-yellow-100", text: "text-yellow-700" },
  { name: "English", detail: "Learn a language through activities", icon: "🌎", color: "bg-pink-100", text: "text-pink-700" },
  { name: "Social Studies", detail: "Understand people and society", icon: "🌏", color: "bg-green-100", text: "text-green-700" },
  { name: "Arts & Creativity", detail: "Create, imagine, and express", icon: "🎨", color: "bg-orange-100", text: "text-orange-700" },
];

const features = [
  { icon: "🧩", title: "Interactive Learning", description: "Learn through interactive activities, visual materials, quizzes, and fun educational experiences." },
  { icon: "♿", title: "Designed for Everyone", description: "Personalize text size, contrast, reading preferences, and other accessibility settings." },
  { icon: "📈", title: "Track Your Progress", description: "See your learning journey, celebrate achievements, and discover how much you have grown." },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-800">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="flex items-center gap-2.5" aria-label="EduAble home">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-xl font-bold text-white shadow-lg shadow-blue-200">
              E
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">
              Edu<span className="text-blue-600">Able</span>
            </span>
          </a>

          <div className="hidden items-center gap-9 text-sm font-medium text-slate-600 md:flex">
            <a href="#tentang" className="transition hover:text-blue-600">About</a>
            <a href="#fitur" className="transition hover:text-blue-600">Features</a>
            <a href="#mata-pelajaran" className="transition hover:text-blue-600">Subjects</a>
            <a href="#aksesibilitas" className="transition hover:text-blue-600">Accessibility</a>
          </div>

          <div className="flex items-center gap-3">
            <a href="/login" className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block">
              Log in
            </a>
            <a href="/register" className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700">
              Get Started
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative isolate">
        <div className="absolute -right-40 -top-20 -z-10 h-[500px] w-[500px] rounded-full bg-violet-100/70 blur-3xl" />
        <div className="absolute -left-40 top-40 -z-10 h-[400px] w-[400px] rounded-full bg-blue-100/70 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              Learning made for everyone
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              Every Mind
              <br />
              Learns <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Differently.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Discover a learning experience that adapts to you. Explore,
              interact, and grow at your own pace with education designed
              for every kind of learner.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#mata-pelajaran" className="rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700">
                Explore Learning <span aria-hidden="true">→</span>
              </a>
              <a href="#tentang" className="rounded-xl border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">
                Discover EduAble
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-slate-500">
              <span className="flex items-center gap-2"><span className="text-lg">✓</span> Learn at your own pace</span>
              <span className="flex items-center gap-2"><span className="text-lg">✓</span> Inclusive by design</span>
            </div>
          </div>

          {/* Hero illustration */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-8 top-12 h-24 w-24 rounded-3xl bg-yellow-300 rotate-12" />
            <div className="absolute -right-5 bottom-12 h-28 w-28 rounded-full bg-violet-200" />

            <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-blue-200/60 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-sm font-medium text-slate-400">Your learning space</p>
                  <h3 className="mt-1 text-xl font-extrabold text-slate-800">Hello, Learner! 👋</h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-100 text-2xl">🌟</div>
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-blue-100">Your weekly progress</span>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">This week</span>
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <span className="text-4xl font-extrabold">75%</span>
                  <span className="text-2xl">🚀</span>
                </div>
                <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-3/4 rounded-full bg-yellow-300" />
                </div>
                <p className="mt-3 text-xs text-blue-100">You are making great progress. Keep going!</p>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <h4 className="font-bold text-slate-800">Explore subjects</h4>
                <span className="text-xs font-semibold text-blue-600">View all →</span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-blue-50 p-4">
                  <span className="text-2xl">🔢</span>
                  <p className="mt-3 font-bold text-slate-800">Mathematics</p>
                  <p className="mt-1 text-xs text-slate-500">12 lessons</p>
                </div>
                <div className="rounded-2xl bg-violet-50 p-4">
                  <span className="text-2xl">🔬</span>
                  <p className="mt-3 font-bold text-slate-800">Science</p>
                  <p className="mt-1 text-xs text-slate-500">8 lessons</p>
                </div>
                <div className="rounded-2xl bg-yellow-50 p-4">
                  <span className="text-2xl">📚</span>
                  <p className="mt-3 font-bold text-slate-800">Languages</p>
                  <p className="mt-1 text-xs text-slate-500">10 lessons</p>
                </div>
                <div className="rounded-2xl bg-pink-50 p-4">
                  <span className="text-2xl">🎨</span>
                  <p className="mt-3 font-bold text-slate-800">Creativity</p>
                  <p className="mt-1 text-xs text-slate-500">6 activities</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-7 top-24 hidden rounded-2xl bg-white p-4 shadow-xl sm:block">
              <span className="text-2xl">🏆</span>
              <p className="mt-1 text-xs font-bold text-slate-700">Great job!</p>
              <p className="text-xs text-slate-400">Achievement unlocked</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="tentang" className="bg-slate-50 px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Our Philosophy</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Education should adapt to the learner, not the other way around.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Every child has a unique way of understanding the world.
            EduAble creates a flexible learning environment where everyone
            can explore knowledge in a way that works best for them.
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="fitur" className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-violet-600">Why EduAble?</span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              A better way to learn
            </h2>
            <p className="mt-4 text-slate-500">Learning experiences that put every learner first.</p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <article key={feature.title} className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60">
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${index === 0 ? "bg-blue-100" : index === 1 ? "bg-violet-100" : "bg-yellow-100"}`}>
                  {feature.icon}
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-slate-900">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-500">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section id="mata-pelajaran" className="bg-blue-50/60 px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Explore & Discover</span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">Explore your interests</h2>
              <p className="mt-3 text-slate-500">Discover something new in every subject.</p>
            </div>
            <span className="text-sm font-semibold text-blue-700">Designed for Grades 1–9</span>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
              <article key={subject.name} className="group rounded-3xl border border-white bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/70">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${subject.color}`}>
                  {subject.icon}
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-slate-900">{subject.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{subject.detail}</p>
                <div className={`mt-5 text-sm font-bold ${subject.text}`}>
                  Explore subject <span className="transition group-hover:ml-2">→</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Accessibility */}
      <section id="aksesibilitas" className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-700 to-violet-700 p-8 text-white sm:p-12 lg:grid-cols-2 lg:p-16">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">Accessibility matters</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">
              Your learning. Your comfort. Your way.
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-blue-100">
              Adjust your learning environment to match your preferences.
              From text size and contrast to reading support, make EduAble
              work for you.
            </p>
            <a href="/accessibility" className="mt-8 inline-flex rounded-xl bg-yellow-300 px-6 py-3.5 font-extrabold text-blue-950 transition hover:bg-yellow-200">
              Discover accessibility features →
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "🔠", title: "Text & Display", detail: "Text size and contrast" },
              { icon: "🔊", title: "Reading Support", detail: "Text-to-speech options" },
              { icon: "⌨️", title: "Easy Navigation", detail: "Keyboard-friendly controls" },
              { icon: "🧠", title: "Focus & Reading", detail: "Personalized reading tools" },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <span className="text-3xl">{item.icon}</span>
                <h3 className="mt-4 font-bold">{item.title}</h3>
                <p className="mt-1 text-xs leading-5 text-blue-100">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-yellow-300 px-8 py-14 text-center sm:px-16">
          <span className="text-4xl">🌈</span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-blue-950 sm:text-4xl">
            Your learning journey starts here.
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-900/75">
            Discover your potential, learn at your own pace, and celebrate
            every little achievement along the way.
          </p>
          <a href="/register" className="mt-8 inline-flex rounded-xl bg-blue-700 px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-800">
            Start Learning Today →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-slate-950 px-6 py-12 text-white lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <a href="#" className="text-2xl font-extrabold">
              Edu<span className="text-blue-400">Able</span>
            </a>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Every child learns differently. Education should adapt to the learner, not the other way around.
            </p>
          </div>
          <div className="flex flex-wrap gap-12 text-sm">
            <div>
              <h3 className="font-bold">Explore</h3>
              <div className="mt-4 flex flex-col gap-3 text-slate-400">
                <a href="#mata-pelajaran" className="hover:text-white">Subjects</a>
                <a href="#fitur" className="hover:text-white">Features</a>
              </div>
            </div>
            <div>
              <h3 className="font-bold">Platform</h3>
              <div className="mt-4 flex flex-col gap-3 text-slate-400">
                <a href="#aksesibilitas" className="hover:text-white">Accessibility</a>
                <a href="/login" className="hover:text-white">Log in</a>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} EduAble. Learning without limits.
        </div>
      </footer>
    </main>
  );
}
