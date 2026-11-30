
import Link from "next/link";
import type { ReactNode } from "react";

type AuthShellProps = {
  children: ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  footer?: ReactNode;
};

export default function AuthShell({
  children,
  eyebrow,
  title,
  description,
  footer,
}: AuthShellProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-violet-200/50 blur-3xl" />

      <Link
        href="/"
        className="absolute left-6 top-6 z-10 flex items-center gap-2.5"
        aria-label="EduAble home"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-xl font-bold text-white shadow-lg shadow-blue-200">
          E
        </div>
        <span className="text-xl font-extrabold tracking-tight text-slate-900">
          Edu<span className="text-blue-600">Able</span>
        </span>
      </Link>

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-2xl shadow-blue-100/70 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-blue-700 to-violet-700 p-10 text-white lg:flex">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-violet-500/30 blur-2xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-blue-100">
              <span className="h-2 w-2 rounded-full bg-yellow-300" />
              Learning made for everyone
            </span>

            <h2 className="mt-10 text-4xl font-extrabold leading-tight">
              Every Mind
              <br />
              Learns
              <br />
              <span className="text-yellow-300">Differently.</span>
            </h2>

            <p className="mt-5 max-w-sm leading-7 text-blue-100">
              Discover a learning experience that adapts to you. Explore,
              interact, and grow at your own pace.
            </p>
          </div>

          <div className="relative mt-12 rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-300 text-2xl">
                🌟
              </span>
              <div>
                <p className="font-bold">Your journey matters</p>
                <p className="text-sm text-blue-100">
                  Learn at your own pace.
                </p>
              </div>
            </div>
            <div className="mt-5 flex gap-2 text-2xl" aria-hidden="true">
              <span>🔢</span>
              <span>🔬</span>
              <span>📚</span>
              <span>🎨</span>
              <span>🌈</span>
            </div>
          </div>
        </aside>

        <section className="flex min-w-0 flex-col justify-center p-6 sm:p-10 lg:p-12">
          <div className="mb-7 lg:hidden">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              Learning made for everyone
            </span>
          </div>

          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
              {eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 leading-7 text-slate-500">{description}</p>
          </div>

          {children}

          {footer && (
            <div className="mt-8 border-t border-slate-100 pt-6 text-center text-sm text-slate-500">
              {footer}
            </div>
          )}

          <p className="mt-8 text-center text-xs text-slate-400">
            © 2026 EduAble. Learning without limits.
          </p>
        </section>
      </div>
    </main>
  );
}

export function AuthError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
    >
      {message}
    </div>
  );
}

export function AuthSuccess({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-700"
    >
      {message}
    </div>
  );
}
