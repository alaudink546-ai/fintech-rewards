import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, Home, User, Users, Wallet } from "lucide-react";

const NAV_TABS = [
  { to: "/dashboard", icon: Home, label: "Home", ocid: "nav.home_link" },
  { to: "/wallet", icon: Wallet, label: "Wallet", ocid: "nav.wallet_link" },
  {
    to: "/referral",
    icon: Users,
    label: "Referral",
    ocid: "nav.referral_link",
  },
  { to: "/profile", icon: User, label: "Profile", ocid: "nav.profile_link" },
] as const;

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const unread = useAppStore(
    (s) => s.notifications.filter((n) => !n.isRead).length,
  );

  return (
    <nav
      data-ocid="bottom_nav"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-card border-t border-border z-50"
    >
      <div className="flex items-center justify-around px-1 py-1.5">
        {NAV_TABS.map(({ to, icon: Icon, label, ocid }) => {
          const active = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              data-ocid={ocid}
              className="flex flex-col items-center gap-0.5 min-w-[56px] py-1 px-2 rounded-xl transition-smooth"
            >
              <div
                className={cn(
                  "w-9 h-9 flex items-center justify-center rounded-xl transition-smooth",
                  active
                    ? "bg-primary/20 text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon size={20} />
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium leading-none",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </Link>
          );
        })}

        {/* Notifications tab with badge */}
        <Link
          to="/notifications"
          data-ocid="nav.notifications_link"
          className="flex flex-col items-center gap-0.5 min-w-[56px] py-1 px-2 rounded-xl transition-smooth"
        >
          <div
            className={cn(
              "w-9 h-9 flex items-center justify-center rounded-xl transition-smooth relative",
              pathname === "/notifications"
                ? "bg-primary/20 text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Bell size={20} />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 bg-destructive text-destructive-foreground text-[9px] font-bold rounded-full flex items-center justify-center px-0.5">
                {unread > 9 ? "9+" : unread}
              </span>
            )}
          </div>
          <span
            className={cn(
              "text-[10px] font-medium leading-none",
              pathname === "/notifications"
                ? "text-primary"
                : "text-muted-foreground",
            )}
          >
            Alerts
          </span>
        </Link>
      </div>
    </nav>
  );
}
