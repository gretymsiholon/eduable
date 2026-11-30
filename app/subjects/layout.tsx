
import { Suspense } from "react";
import AppSidebar from "@/components/app-sidebar";

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800">
      <Suspense
        fallback={
          <div className="hidden w-64 shrink-0 md:block" />
        }
      >
        <AppSidebar />
      </Suspense>

      <div className="min-w-0 flex-1 pb-16 lg:pb-0">
        {children}
      </div>
    </div>
  );
}
