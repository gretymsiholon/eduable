
"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { useState } from "react";

export default function HomepageNavbar() {
  const { user, loading } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="EduAble home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-xl font-bold text-white shadow-lg shadow-blue-200">
            E
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Edu<span className="text-blue-600">Able</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 text-sm font-medium text-slate-600 md:flex">
          <a href="#tentang" className="transition hover:text-blue-600">
            About
          </a>
          <a href="#fitur" className="transition hover:text-blue-600">
            Features
          </a>
          <a href="#mata-pelajaran" className="transition hover:text-blue-600">
            Subjects
          </a>
          <a href="#aksesibilitas" className="transition hover:text-blue-600">
            Accessibility
          </a>
        </div>

        <div className="flex items-center gap-3">
          {loading ? (
            <div className="h-10 w-28 animate-pulse rounded-xl bg-slate-100" />
          ) : user ? (
            <>
              <Link
                href="/profile"
                className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block"
              >
                My Profile
              </Link>
              <Link
                href="/dashboard"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700"
              >
                Dashboard →
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export function SubjectAccessLink({
  targetPath,
  children,
  className,
  ariaLabel,
}: {
  targetPath: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  const { user, loading } = useAuth();

  const destination = loading
    ? "#"
    : user
      ? targetPath
      : "/login";

  return (
    <Link
      href={destination}
      className={className}
      aria-label={ariaLabel}
      aria-disabled={loading}
      onClick={(event) => {
        if (loading) event.preventDefault();
      }}
    >
      {children}
    </Link>
  );
}
