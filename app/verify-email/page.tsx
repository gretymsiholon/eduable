
"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AuthShell from "@/components/auth/auth-shell";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";

  return (
    <AuthShell
      eyebrow="Email verification"
      title="Check your inbox"
      description="Your EduAble account is almost ready. Please confirm your email address to complete registration."
      footer={
        <>
          Already confirmed your email?{" "}
          <Link
            href="/login"
            className="font-bold text-blue-600 hover:text-blue-700"
          >
            Sign in
          </Link>
        </>
      }
    >
      <div className="space-y-6 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-4xl">
          ✉️
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Confirmation link sent
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            {email
              ? `We sent a confirmation link to ${email}.`
              : "We sent a confirmation link to your email address."}
          </p>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-left">
          <p className="text-sm font-semibold text-blue-900">
            What to do next
          </p>

          <ol className="mt-3 list-inside list-decimal space-y-2 text-sm leading-6 text-blue-800">
            <li>Open the confirmation email from Supabase.</li>
            <li>Click the “Confirm email address” link.</li>
            <li>You will be redirected to EduAble.</li>
          </ol>
        </div>

        <p className="text-xs leading-5 text-slate-400">
          If you cannot find the email, check your spam or junk folder.
          The confirmation link may expire.
        </p>

        <Link
          href="/login"
          className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 px-5 py-3.5 font-bold text-slate-700 transition hover:bg-slate-50"
        >
          Back to Sign In
        </Link>
      </div>
    </AuthShell>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <p className="text-sm font-medium text-slate-500">
            Loading...
          </p>
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
