import { useAppStore } from "@/store/useAppStore";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, Moon, Sun } from "lucide-react";

// Main tab paths — back button is hidden on these
const MAIN_TABS = [
  "/dashboard",
  "/wallet",
  "/referral",
  "/profile",
  "/notifications",
];

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  backTo?: string;
}

export function Header({ title, showBack: showBackProp, backTo }: HeaderProps) {
  const isDarkMode = useAppStore((s) => s.isDarkMode);
  const toggleDarkMode = useAppStore((s) => s.toggleDarkMode);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  // Show back button if: explicitly requested, OR not on a main tab
  const isMainTab = MAIN_TABS.includes(pathname);
  const showBack = showBackProp !== undefined ? showBackProp : !isMainTab;

  function handleBack() {
    if (backTo) {
      navigate({ to: backTo });
    } else {
      window.history.back();
    }
  }

  return (
    <header
      data-ocid="app_header"
      className="sticky top-0 z-40 w-full bg-card border-b border-border shadow-subtle"
    >
      <div className="flex items-center justify-between px-4 h-14">
        {/* Left: back button or logo */}
        <div className="flex items-center gap-2 min-w-0">
          {showBack ? (
            <button
              type="button"
              data-ocid="header.back_link"
              onClick={handleBack}
              className="inline-flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-smooth -ml-1"
              aria-label="Go back"
            >
              <ArrowLeft size={20} />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-elevated flex-shrink-0">
                <span className="text-primary-foreground font-display font-bold text-sm">
                  ₹
                </span>
              </div>
              <span className="font-display font-bold text-foreground text-base tracking-tight">
                Fintech<span className="text-primary">Rewards</span>
              </span>
            </div>
          )}
          {title && (
            <h1 className="text-base font-display font-semibold text-foreground truncate">
              {title}
            </h1>
          )}
        </div>

        {/* Right: theme toggle */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            type="button"
            data-ocid="header.theme_toggle"
            onClick={toggleDarkMode}
            className="inline-flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-smooth"
            aria-label={
              isDarkMode ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
