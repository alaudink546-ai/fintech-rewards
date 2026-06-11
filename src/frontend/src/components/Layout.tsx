import { BottomNav } from "@/components/BottomNav";
import { Header } from "@/components/Header";
import { useAppStore } from "@/store/useAppStore";
import { useEffect } from "react";

interface LayoutProps {
  children: React.ReactNode;
  hideNav?: boolean;
  title?: string;
  showBack?: boolean;
  backTo?: string;
}

export function Layout({
  children,
  hideNav = false,
  title,
  showBack,
  backTo,
}: LayoutProps) {
  const isDarkMode = useAppStore((s) => s.isDarkMode);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen bg-muted/10 flex flex-col">
      {/* App shell — centered, max-w 430px */}
      <div className="relative mx-auto w-full max-w-[430px] min-h-screen flex flex-col bg-background shadow-2xl">
        <Header title={title} showBack={showBack} backTo={backTo} />

        <main className="flex-1 overflow-y-auto pb-20">{children}</main>

        {!hideNav && isAuthenticated && <BottomNav />}
      </div>
    </div>
  );
}
