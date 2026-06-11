import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import {
  Bell,
  Check,
  CheckCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

export default function NotificationsPage() {
  const notifications = useAppStore((s) => s.notifications);
  const markRead = useAppStore((s) => s.markNotificationRead);
  const markAll = useAppStore((s) => s.markAllNotificationsRead);
  const unread = notifications.filter((n) => !n.isRead).length;

  function formatDate(dateStr: string) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getTypeIcon(type: string) {
    switch (type) {
      case "plan":
        return <Check size={18} className="text-primary" />;
      case "referral":
        return <Sparkles size={18} className="text-accent" />;
      case "reward":
        return <TrendingUp size={18} className="text-emerald-400" />;
      case "withdrawal":
        return <TrendingDown size={18} className="text-destructive" />;
      default:
        return <Bell size={18} className="text-muted-foreground" />;
    }
  }

  function getIconBg(type: string) {
    switch (type) {
      case "plan":
        return "bg-primary/15";
      case "referral":
        return "bg-accent/15";
      case "reward":
        return "bg-emerald-500/15";
      case "withdrawal":
        return "bg-destructive/15";
      default:
        return "bg-muted";
    }
  }

  return (
    <Layout title="Notifications">
      <div className="px-4 pt-4 pb-4 space-y-3">
        {/* Header row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell size={16} className="text-muted-foreground" />
            <span className="text-muted-foreground text-sm">
              {unread > 0 ? `${unread} unread` : "All caught up"}
            </span>
          </div>
          {unread > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={markAll}
              data-ocid="notifications.mark_all_button"
              className="text-primary text-xs font-semibold flex items-center gap-1 h-8 px-2"
            >
              <CheckCheck size={13} /> Mark all read
            </Button>
          )}
        </div>

        {/* List or empty state */}
        {notifications.length === 0 ? (
          <div
            data-ocid="notifications.empty_state"
            className="bg-card rounded-2xl p-10 border border-border text-center mt-4"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Bell size={32} className="text-muted-foreground" />
            </div>
            <p className="text-foreground font-semibold text-base">
              No notifications yet
            </p>
            <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
              We'll notify you about plan activations, rewards, and withdrawals
              here.
            </p>
          </div>
        ) : (
          <div data-ocid="notifications.list" className="space-y-2">
            {notifications.map((notif, idx) => (
              <button
                key={notif.id}
                type="button"
                data-ocid={`notifications.item.${idx + 1}`}
                onClick={() => markRead(notif.id)}
                className={cn(
                  "w-full text-left bg-card rounded-xl p-3 border transition-colors duration-200 cursor-pointer active:scale-[0.99]",
                  notif.isRead
                    ? "border-border"
                    : "border-primary/30 bg-primary/5",
                )}
              >
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                      getIconBg(notif.type),
                    )}
                  >
                    {getTypeIcon(notif.type)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={cn(
                          "text-sm leading-snug",
                          notif.isRead
                            ? "font-normal text-muted-foreground"
                            : "font-semibold text-foreground",
                        )}
                      >
                        {notif.title}
                      </p>
                      {!notif.isRead && (
                        <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />
                      )}
                    </div>
                    <p className="text-muted-foreground text-xs mt-0.5 line-clamp-2">
                      {notif.message}
                    </p>
                    <p className="text-muted-foreground text-[10px] mt-1">
                      {formatDate(notif.createdAt)}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
