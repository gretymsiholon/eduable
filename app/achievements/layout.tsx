//layout achievemen
import AppSidebar from "@/components/app-sidebar";

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800">
      <AppSidebar />
      <div className="min-w-0 flex-1 pb-16 lg:pb-0">{children}</div>
    </div>
  );
}
