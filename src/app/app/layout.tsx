import { Sidebar } from "@/components/shell/Sidebar";
import { MobileNav } from "@/components/shell/MobileNav";
import { MobileHeader } from "@/components/shell/MobileHeader";
import { PageTransition } from "@/components/shell/PageTransition";
import { ActiveSessionBar } from "@/components/shell/ActiveSessionBar";
import { AuthWatcher } from "@/components/auth/AuthWatcher";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <AuthWatcher />
      <Sidebar />
      <MobileHeader />
      <main className="mx-auto w-full max-w-[1180px] px-4 pb-28 pt-2 sm:px-6 lg:pb-16 lg:pl-[280px] lg:pr-8 lg:pt-8">
        <PageTransition>{children}</PageTransition>
      </main>
      <ActiveSessionBar />
      <MobileNav />
    </div>
  );
}
